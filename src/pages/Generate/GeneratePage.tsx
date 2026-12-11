import React, { useEffect, useState } from 'react';
import { Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Difficulty, DurationOption, LessonLanguage } from '../../types/lesson';
import {
  generateStructuredLesson,
  getRemainingCooldownSeconds,
} from '../../services/ai/lessonGeneratorService';
import { ThemeLanguageControls } from '../../components/common/ThemeLanguageControls';

interface GeneratePageProps {
  initialTopic?: string;
  initialLang?: LessonLanguage;
  onLessonGenerated: (lessonId: string) => void;
  onBrowseDemos: () => void;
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
  const [durationMinutes, setDurationMinutes] = useState<DurationOption>(10);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialTopic) setTopic(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    setLanguage(initialLang);
  }, [initialLang]);

  const suggestedTopics = t('hero.suggestedTopics', { returnObjects: true }) as string[];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = topic.trim();
    if (cleaned.length < 2) return;

    const cooldown = getRemainingCooldownSeconds();
    if (cooldown > 0) {
      setErrorMsg(t('generator.cooldownWait', { seconds: cooldown }));
      return;
    }

    setErrorMsg(null);
    setLoading(true);

    try {
      const created = await generateStructuredLesson({
        topic: cleaned,
        language,
        difficulty,
        durationMinutes,
      });
      onLessonGenerated(created.id);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to generate lesson.';
      if (msg.startsWith('COOLDOWN:')) {
        const sec = msg.split(':')[1] ?? '5';
        setErrorMsg(t('generator.cooldownWait', { seconds: sec }));
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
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
          <input
            id="topic-input"
            type="text"
            required
            minLength={2}
            maxLength={160}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={t('hero.topicPlaceholder')}
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] dark:bg-[#0B1020] border border-[#E8E5E2] dark:border-slate-700 text-base sm:text-sm text-[#191919] dark:text-slate-100 placeholder:text-[#89909B] focus:outline-none focus:ring-2 focus:ring-[#F05A0A] dark:focus:ring-indigo-500"
          />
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

        {/* Loading State */}
        {loading && (
          <div className="p-5 rounded-xl bg-[#FFF0E5] dark:bg-indigo-500/10 border border-[#F05A0A]/25 dark:border-indigo-500/25 flex items-center gap-4">
            <div className="w-6 h-6 rounded-full border-2 border-[#F05A0A] dark:border-indigo-500 border-t-transparent animate-spin shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#F05A0A] dark:text-cyan-300">
                {t('generator.generating')}
              </p>
              <p className="text-xs text-[#707987] dark:text-slate-300 mt-0.5">
                {t('generator.generatingHint')}
              </p>
            </div>
          </div>
        )}

        {/* Graceful Error + Offline Demo Fallback */}
        {errorMsg && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2.5">
            <div className="flex items-start gap-2.5 text-rose-700 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="text-xs space-y-1">
                <p className="font-semibold">{t('generator.errorTitle')}</p>
                <p>{errorMsg}</p>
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

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || topic.trim().length < 2}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] py-2.5 rounded-xl text-sm font-semibold ls-orange-gradient-bg hover:opacity-95 dark:bg-indigo-600 dark:hover:bg-indigo-500 disabled:opacity-50 text-white transition-opacity shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t('generator.submit')}</span>
          </button>
        </div>
      </form>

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
              onClick={() => setTopic(item)}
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
