import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpenCheck,
  PlayCircle,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Difficulty, DurationOption, Lesson, LessonLanguage } from '../../types/lesson';
import {
  generateStructuredLesson,
  getRemainingCooldownSeconds,
} from '../../services/ai/lessonGeneratorService';
import {
  LessonSearchError,
  searchExistingLessons,
  type LessonMatchResult,
} from '../../services/lessons/lessonSearchService';
import { ThemeLanguageControls } from '../../components/common/ThemeLanguageControls';
import { ProceduralThumbSvg } from '../../components/common/LessonCard';

interface GeneratePageProps {
  initialTopic?: string;
  initialLang?: LessonLanguage;
  onLessonGenerated: (lessonId: string) => void;
  onBrowseDemos: () => void;
}

function MatchThumbnail({ lesson }: { lesson: Lesson }) {
  const [imgError, setImgError] = useState(false);

  if (lesson.coverImage && !imgError) {
    return (
      <img
        src={lesson.coverImage}
        alt={lesson.title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  return <ProceduralThumbSvg category={lesson.category} />;
}

export function GeneratePage({
  initialTopic = '',
  initialLang = 'en',
  onLessonGenerated,
  onBrowseDemos,
}: GeneratePageProps) {
  const { t } = useTranslation();

  const [topic, setTopic] = useState(initialTopic);
  const [language, setLanguage] = useState<LessonLanguage>(initialLang);
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [durationMinutes, setDurationMinutes] = useState<DurationOption>(5);

  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [matchedLessons, setMatchedLessons] = useState<LessonMatchResult[]>([]);
  const [searchedTopic, setSearchedTopic] = useState<string>('');
  const [hasSearchedExplicitly, setHasSearchedExplicitly] = useState(false);

  const [loadingAi, setLoadingAi] = useState(false);
  const [aiErrorMsg, setAiErrorMsg] = useState<string | null>(null);
  const [noMatchAutoGenerating, setNoMatchAutoGenerating] = useState(false);

  const activeRequestIdRef = useRef(0);
  const handledInitialTopicRef = useRef<string | null>(null);
  const matchesSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setLanguage(initialLang);
  }, [initialLang]);

  const suggestedTopics = t('hero.suggestedTopics', { returnObjects: true }) as string[];

  const runAiGeneration = useCallback(
    async (topicToGenerate: string, lang: LessonLanguage, diff: Difficulty, mins: DurationOption) => {
      const cooldown = getRemainingCooldownSeconds();
      if (cooldown > 0) {
        setAiErrorMsg(t('generator.cooldownWait', { seconds: cooldown }));
        setNoMatchAutoGenerating(false);
        return;
      }

      setAiErrorMsg(null);
      setLoadingAi(true);

      try {
        const created = await generateStructuredLesson({
          topic: topicToGenerate,
          language: lang,
          difficulty: diff,
          durationMinutes: mins,
        });
        onLessonGenerated(created.id);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Unable to generate lesson.';
        if (msg.startsWith('COOLDOWN:')) {
          const sec = msg.split(':')[1] ?? '5';
          setAiErrorMsg(t('generator.cooldownWait', { seconds: sec }));
        } else {
          setAiErrorMsg(msg);
        }
      } finally {
        setLoadingAi(false);
        setNoMatchAutoGenerating(false);
      }
    },
    [onLessonGenerated, t],
  );

  const executeSearchFirst = useCallback(
    async (
      rawTopic: string,
      opts: { autoGenerateIfMissing: boolean; lang: LessonLanguage; diff: Difficulty; mins: DurationOption },
    ) => {
      const cleaned = rawTopic.trim();
      if (cleaned.length < 2) return;

      const reqId = ++activeRequestIdRef.current;
      setSearching(true);
      setSearchError(null);
      setAiErrorMsg(null);
      setNoMatchAutoGenerating(false);

      try {
        const result = await searchExistingLessons(cleaned, { language: opts.lang });
        if (reqId !== activeRequestIdRef.current) return;

        setSearchedTopic(cleaned);
        setHasSearchedExplicitly(true);
        setMatchedLessons(result.matches);

        if (result.matches.length === 0 && opts.autoGenerateIfMissing) {
          setNoMatchAutoGenerating(true);
          await runAiGeneration(cleaned, opts.lang, opts.diff, opts.mins);
        } else if (result.matches.length > 0) {
          window.requestAnimationFrame(() => {
            matchesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          });
        }
      } catch (err: unknown) {
        if (reqId !== activeRequestIdRef.current) return;
        const msg =
          err instanceof LessonSearchError
            ? err.message
            : 'Unable to search existing lessons right now.';
        setSearchError(msg);
        setMatchedLessons([]);
        setHasSearchedExplicitly(true);
      } finally {
        if (reqId === activeRequestIdRef.current) {
          setSearching(false);
        }
      }
    },
    [runAiGeneration],
  );

  // When navigated from HomePage or ExplorePage with an initialTopic,
  // check existing lessons FIRST before deciding whether to generate with AI.
  useEffect(() => {
    const cleaned = initialTopic.trim();
    if (cleaned.length < 2) return;
    setTopic(cleaned);
    const key = `${cleaned}::${initialLang}`;
    if (handledInitialTopicRef.current === key) return;
    handledInitialTopicRef.current = key;

    void executeSearchFirst(cleaned, {
      autoGenerateIfMissing: true,
      lang: initialLang,
      diff: 'beginner',
      mins: 5,
    });
  }, [initialTopic, initialLang, executeSearchFirst]);

  // Live debounced library lookup while typing (never triggers AI automatically)
  useEffect(() => {
    const cleaned = topic.trim();
    if (cleaned.length < 2) {
      setMatchedLessons([]);
      setSearchError(null);
      setHasSearchedExplicitly(false);
      setSearchedTopic('');
      return;
    }

    if (cleaned === searchedTopic && hasSearchedExplicitly) return;

    const timer = window.setTimeout(async () => {
      const reqId = ++activeRequestIdRef.current;
      try {
        const result = await searchExistingLessons(cleaned, { language });
        if (reqId !== activeRequestIdRef.current) return;
        setSearchedTopic(cleaned);
        setMatchedLessons(result.matches);
        setSearchError(null);
      } catch (err: unknown) {
        if (reqId !== activeRequestIdRef.current) return;
        if (err instanceof LessonSearchError) {
          setSearchError(err.message);
        }
      }
    }, 240);

    return () => window.clearTimeout(timer);
  }, [topic, language, searchedTopic, hasSearchedExplicitly]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = topic.trim();
    if (cleaned.length < 2 || searching || loadingAi) return;

    await executeSearchFirst(cleaned, {
      autoGenerateIfMissing: true,
      lang: language,
      diff: difficulty,
      mins: durationMinutes,
    });
  };

  const handleForceGenerate = async () => {
    const cleaned = topic.trim();
    if (cleaned.length < 2 || loadingAi) return;
    setNoMatchAutoGenerating(false);
    await runAiGeneration(cleaned, language, difficulty, durationMinutes);
  };

  const handleSelectSuggestedTopic = (item: string) => {
    setTopic(item);
    void executeSearchFirst(item, {
      autoGenerateIfMissing: false,
      lang: language,
      diff: difficulty,
      mins: durationMinutes,
    });
  };

  const matchTypeLabel = (matchType: LessonMatchResult['matchType']) => {
    if (matchType === 'exact') return t('generator.exactMatchLabel');
    if (matchType === 'strong') return t('generator.strongMatchLabel');
    return t('generator.relatedMatchLabel');
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#191919] dark:text-slate-100">
            {t('generator.title')}
          </h1>
          <p className="text-sm text-[#707987] dark:text-slate-300">
            {t('generator.subtitle')}
          </p>
        </div>
        <ThemeLanguageControls compact />
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl p-4 sm:p-6 space-y-6 shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none"
      >
        <div className="space-y-2">
          <label
            htmlFor="topic-input"
            className="block text-sm font-semibold text-[#191919] dark:text-slate-100"
          >
            {t('generator.topicLabel')}
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#89909B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="topic-input"
              type="text"
              required
              minLength={2}
              maxLength={160}
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setHasSearchedExplicitly(false);
                setAiErrorMsg(null);
              }}
              placeholder={t('hero.topicPlaceholder')}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF8F5] dark:bg-[#0B1020] border border-[#E8E5E2] dark:border-slate-700 text-base sm:text-sm text-[#191919] dark:text-slate-100 placeholder:text-[#89909B] focus:outline-none focus:ring-2 focus:ring-[#F05A0A] dark:focus:ring-indigo-500"
            />
          </div>
          <p className="text-xs text-[#89909B] dark:text-slate-400">
            {t('generator.topicHint')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Language */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#707987] dark:text-slate-300">
              {t('generator.languageLabel')}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(['en', 'hi'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`min-h-[44px] sm:min-h-0 py-2 px-3 rounded-lg text-xs font-medium border transition-colors ${
                    language === lang
                      ? 'bg-[#FFF0E5] border-[#F05A0A] text-[#F05A0A] dark:bg-indigo-600 dark:border-indigo-600 dark:text-white font-semibold'
                      : 'bg-[#FAF8F5] dark:bg-[#0B1020] border-[#E8E5E2] dark:border-slate-700 text-[#707987] dark:text-slate-200'
                  }`}
                >
                  {t(`languages.${lang}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#707987] dark:text-slate-300">
              {t('generator.difficultyLabel')}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['beginner', 'intermediate', 'advanced'] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`min-h-[44px] sm:min-h-0 py-2 px-2 rounded-lg text-xs font-medium border transition-colors truncate ${
                    difficulty === diff
                      ? 'bg-[#FFF0E5] border-[#F05A0A] text-[#F05A0A] dark:bg-indigo-600 dark:border-indigo-600 dark:text-white font-semibold'
                      : 'bg-[#FAF8F5] dark:bg-[#0B1020] border-[#E8E5E2] dark:border-slate-700 text-[#707987] dark:text-slate-200'
                  }`}
                >
                  {t(`difficulty.${diff}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#707987] dark:text-slate-300">
              {t('generator.durationLabel')}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {([5, 10, 15] as const).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setDurationMinutes(mins)}
                  className={`min-h-[44px] sm:min-h-0 py-2 px-2 rounded-lg text-xs font-medium border transition-colors ${
                    durationMinutes === mins
                      ? 'bg-[#FFF0E5] border-[#F05A0A] text-[#F05A0A] dark:bg-indigo-600 dark:border-indigo-600 dark:text-white font-semibold'
                      : 'bg-[#FAF8F5] dark:bg-[#0B1020] border-[#E8E5E2] dark:border-slate-700 text-[#707987] dark:text-slate-200'
                  }`}
                >
                  {t('generator.minutes', { count: mins })}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 1 Loading State: Searching Existing Library */}
        {searching && (
          <div className="p-5 rounded-xl bg-[#FAF8F5] dark:bg-[#0B1020] border border-[#E8E5E2] dark:border-slate-800 flex items-center gap-4">
            <div className="w-5 h-5 rounded-full border-2 border-[#F05A0A] dark:border-cyan-400 border-t-transparent animate-spin shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#191919] dark:text-slate-100">
                {t('generator.searchingLibrary')}
              </p>
              <p className="text-xs text-[#707987] dark:text-slate-300 mt-0.5">
                {t('generator.searchingLibraryHint')}
              </p>
            </div>
          </div>
        )}

        {/* Database Search Failure State (Separate from No-Match) */}
        {searchError && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-3">
            <div className="flex items-start gap-2.5 text-amber-800 dark:text-amber-300">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="text-xs space-y-1">
                <p className="font-semibold">{t('generator.searchErrorTitle')}</p>
                <p>{searchError}</p>
                <p className="text-[#707987] dark:text-slate-300">{t('generator.searchErrorHint')}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  executeSearchFirst(topic, {
                    autoGenerateIfMissing: false,
                    lang: language,
                    diff: difficulty,
                    mins: durationMinutes,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t('generator.retrySearch')}</span>
              </button>
              <button
                type="button"
                onClick={handleForceGenerate}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#707987] dark:text-slate-300 hover:text-[#191919] dark:hover:text-white underline"
              >
                <span>{t('generator.generateAnyway')}</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2 Loading State: AI Generation (only when no match or explicit user override) */}
        {loadingAi && (
          <div className="p-5 rounded-xl bg-[#FFF0E5] dark:bg-indigo-500/10 border border-[#F05A0A]/25 dark:border-indigo-500/25 flex items-center gap-4">
            <div className="w-6 h-6 rounded-full border-2 border-[#F05A0A] dark:border-indigo-500 border-t-transparent animate-spin shrink-0" />
            <div>
              {noMatchAutoGenerating && (
                <p className="text-xs font-medium text-[#707987] dark:text-slate-300 mb-1">
                  {t('generator.noMatchNote')}
                </p>
              )}
              <p className="text-sm font-semibold text-[#F05A0A] dark:text-cyan-300">
                {t('generator.generating')}
              </p>
              <p className="text-xs text-[#707987] dark:text-slate-300 mt-0.5">
                {t('generator.generatingHint')}
              </p>
            </div>
          </div>
        )}

        {/* Graceful AI Generation Error + Offline Demo Fallback */}
        {aiErrorMsg && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2.5">
            <div className="flex items-start gap-2.5 text-rose-700 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="text-xs space-y-1">
                <p className="font-semibold">{t('generator.errorTitle')}</p>
                <p>{aiErrorMsg}</p>
                <p className="text-[#707987] dark:text-slate-300">{t('generator.quotaHint')}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onBrowseDemos}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline"
            >
              <span>{t('generator.exploreDemoFallback')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3">
          {matchedLessons.length > 0 && (
            <button
              type="button"
              disabled={loadingAi || searching || topic.trim().length < 2}
              onClick={handleForceGenerate}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 rounded-xl text-xs font-semibold bg-[#FAF8F5] dark:bg-[#0B1020] border border-[#E8E5E2] dark:border-slate-700 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] hover:text-[#F05A0A] dark:hover:border-cyan-400 dark:hover:text-cyan-300 disabled:opacity-50 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('generator.submitGenerateNew')}</span>
            </button>
          )}
          <button
            type="submit"
            disabled={loadingAi || searching || topic.trim().length < 2}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-xl text-sm font-semibold ls-orange-gradient-bg hover:opacity-95 dark:bg-indigo-600 dark:hover:bg-indigo-500 disabled:opacity-50 text-white transition-opacity shadow-sm"
          >
            {matchedLessons.length > 0 ? (
              <Search className="w-4 h-4" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>{t('generator.submit')}</span>
          </button>
        </div>
      </form>

      {/* Existing Content First Results Panel */}
      {matchedLessons.length > 0 && !searchError && (
        <section
          ref={matchesSectionRef}
          aria-labelledby="existing-matches-heading"
          className="bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5 shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none"
        >
          <div className="border-b border-[#E8E5E2] dark:border-slate-800 pb-4 space-y-1">
            <h2
              id="existing-matches-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#191919] dark:text-slate-100 flex items-center gap-2"
            >
              <BookOpenCheck className="w-5 h-5 text-[#F05A0A] dark:text-cyan-400 shrink-0" />
              <span>{t('generator.matchesFoundTitle')}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#707987] dark:text-slate-300">
              {t('generator.matchesFoundSubtitle', { topic: searchedTopic || topic })}
            </p>
          </div>

          <div className="divide-y divide-[#E8E5E2] dark:divide-slate-800">
            {matchedLessons.map((match) => {
              const { lesson } = match;
              return (
                <article
                  key={lesson.id}
                  className="py-4 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                >
                  <button
                    type="button"
                    onClick={() => onLessonGenerated(lesson.id)}
                    className="sm:col-span-4 aspect-[16/9] rounded-lg overflow-hidden bg-[#FAF8F5] dark:bg-[#0B1020] border border-[#E8E5E2] dark:border-slate-800 block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A0A] dark:focus-visible:ring-indigo-500"
                  >
                    <MatchThumbnail lesson={lesson} />
                  </button>

                  <div className="sm:col-span-8 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      {/* Clean unboxed typographic metadata */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#89909B] dark:text-slate-400">
                        <span className="font-semibold text-[#F05A0A] dark:text-cyan-400">
                          {matchTypeLabel(match.matchType)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {match.source === 'library'
                            ? t('generator.librarySourceSaved')
                            : t('generator.librarySourceBuiltIn')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(`difficulty.${lesson.difficulty}`)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {t('generator.minutes', { count: lesson.durationMinutes })}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {t('explore.scenesCount', { count: lesson.scenes.length })}
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#191919] dark:text-slate-100 leading-snug">
                        <button
                          type="button"
                          onClick={() => onLessonGenerated(lesson.id)}
                          className="text-left hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors"
                        >
                          {lesson.title}
                        </button>
                      </h3>

                      <p className="text-xs sm:text-sm text-[#707987] dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {lesson.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onLessonGenerated(lesson.id)}
                        className="inline-flex items-center gap-1.5 px-4 min-h-[38px] py-2 rounded-lg text-xs font-semibold bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors whitespace-nowrap"
                      >
                        <PlayCircle className="w-4 h-4" />
                        <span>{t('generator.startLearning')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E8E5E2] dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBrowseDemos}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline"
            >
              <span>{t('generator.exploreRelated')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={loadingAi}
              onClick={handleForceGenerate}
              className="inline-flex items-center gap-1.5 px-4 min-h-[38px] py-2 rounded-lg text-xs font-semibold bg-[#FAF8F5] dark:bg-[#0B1020] border border-[#E8E5E2] dark:border-slate-700 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] hover:text-[#F05A0A] dark:hover:border-cyan-400 dark:hover:text-cyan-300 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('generator.submitGenerateNew')}</span>
            </button>
          </div>
        </section>
      )}

      {/* Popular Example Prompts */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-[#707987] dark:text-slate-300">
          {t('generator.examplesTitle')}
        </h2>
        <div className="flex flex-wrap gap-2">
          {suggestedTopics.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleSelectSuggestedTopic(item)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] hover:text-[#F05A0A] dark:hover:border-indigo-500 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
