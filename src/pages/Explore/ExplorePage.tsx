import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Compass, Play, Search, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { CategoryId, Lesson, LessonLanguage } from '../../types/lesson';
import { listAllAvailableLessons } from '../../services/lessons/lessonService';
import { localizeDemoLesson } from '../../data/demoLessons';
import { CURRICULUM_PATHS, localizePathText } from '../../data/curriculumPaths';
import { LessonCard } from '../../components/common/LessonCard';
import { ThemeLanguageControls } from '../../components/common/ThemeLanguageControls';
import { useTheme } from '../../contexts/ThemeContext';

interface ExplorePageProps {
  initialCategory?: string;
  onOpenLesson: (lessonId: string) => void;
  onGenerateTopic: (topic: string, lang: LessonLanguage) => void;
}

const FILTER_CATEGORIES: Array<'all' | CategoryId> = [
  'all',
  'ai',
  'cs',
  'networking',
  'space',
  'physics',
  'engineering',
  'cybersecurity',
  'digital',
  'languages',
  'kids',
  'math',
];

export function ExplorePage({
  initialCategory,
  onOpenLesson,
  onGenerateTopic,
}: ExplorePageProps) {
  const { t } = useTranslation();
  const { uiLanguage } = useTheme();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');

  useEffect(() => {
    if (initialCategory) setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    listAllAvailableLessons().then(({ saved, demos }) => {
      setLessons([...saved, ...demos]);
    });
  }, []);

  const localizedLessons = useMemo(
    () => lessons.map((l) => (l.isDemo ? localizeDemoLesson(l, uiLanguage) : l)),
    [lessons, uiLanguage],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedLessons.filter((lesson) => {
      const catMatch = selectedCategory === 'all' || lesson.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.description.toLowerCase().includes(q) ||
        lesson.topic.toLowerCase().includes(q)
      );
    });
  }, [localizedLessons, query, selectedCategory]);

  const visiblePaths = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURRICULUM_PATHS.filter((path) => {
      if (selectedCategory !== 'all' && path.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const matchPath =
        path.titleEn.toLowerCase().includes(q) ||
        path.titleHi.toLowerCase().includes(q) ||
        path.summaryEn.toLowerCase().includes(q);
      const matchItem = path.items.some(
        (item) =>
          item.titleEn.toLowerCase().includes(q) || item.titleHi.toLowerCase().includes(q),
      );
      return matchPath || matchItem;
    });
  }, [query, selectedCategory]);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-12">
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#191919] dark:text-slate-100">
              {t('explore.title')}
            </h1>
            <p className="text-sm text-[#707987] dark:text-slate-300">
              {t('explore.subtitle')}
            </p>
          </div>
          <ThemeLanguageControls compact />
        </div>

        {/* Search & Category Tabs */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#89909B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('explore.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-base sm:text-sm text-[#191919] dark:text-slate-100 placeholder:text-[#89909B] focus:outline-none focus:ring-2 focus:ring-[#F05A0A] dark:focus:ring-indigo-500 shadow-[0_2px_10px_-2px_rgba(25,25,25,0.04)] dark:shadow-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
            {FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 min-h-[38px] sm:min-h-0 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#F05A0A] text-white dark:bg-indigo-600'
                      : 'bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-[#707987] dark:text-slate-300 hover:border-[#F05A0A] hover:text-[#F05A0A] dark:hover:border-indigo-500'
                  }`}
                >
                  {t(`categories.${cat}`)}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-center space-y-3 shadow-[0_4px_16px_-4px_rgba(25,25,25,0.04)] dark:shadow-none">
            <p className="text-sm text-[#707987] dark:text-slate-300">{t('explore.noResults')}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white"
            >
              {t('explore.resetFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onOpen={onOpenLesson}
              />
            ))}
          </div>
        )}
      </div>

      {/* Structured Curriculum Learning Paths */}
      {visiblePaths.length > 0 && (
        <section className="pt-8 border-t border-[#E8E5E2] dark:border-slate-800 space-y-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F05A0A] dark:text-cyan-400">
              <Compass className="w-4 h-4" />
              <span>{t('explore.learningPathsTitle')}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#191919] dark:text-slate-100">
              {t('explore.learningPathsTitle')}
            </h2>
            <p className="text-sm text-[#707987] dark:text-slate-300">
              {t('explore.learningPathsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visiblePaths.map((path) => (
              <article
                key={path.id}
                className="p-5 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="text-xs text-[#89909B] dark:text-slate-400 flex items-center gap-2">
                    <span className="font-medium text-[#F05A0A] dark:text-cyan-400">
                      {t(`categories.${path.category}`)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{path.items.length} modules</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#191919] dark:text-slate-100">
                    {localizePathText(path.titleEn, path.titleHi, uiLanguage)}
                  </h3>
                  <p className="text-xs text-[#707987] dark:text-slate-300 leading-relaxed">
                    {localizePathText(path.summaryEn, path.summaryHi, uiLanguage)}
                  </p>
                </div>

                <ul className="divide-y divide-[#E8E5E2] dark:divide-slate-800/80 border-t border-[#E8E5E2] dark:border-slate-800 pt-1">
                  {path.items.map((item) => {
                    const isBuiltIn = Boolean(item.demoLessonId);
                    const title = localizePathText(item.titleEn, item.titleHi, uiLanguage);
                    return (
                      <li key={item.id} className="py-2 first:pt-2 last:pb-0">
                        <button
                          type="button"
                          onClick={() => {
                            if (item.demoLessonId) {
                              onOpenLesson(item.demoLessonId);
                            } else if (item.aiPromptTopic) {
                              onGenerateTopic(item.aiPromptTopic, uiLanguage);
                            }
                          }}
                          className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left group py-1.5 rounded-lg hover:bg-[#FAF8F5] dark:hover:bg-slate-800/40 px-2 -mx-2 transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {isBuiltIn ? (
                              <Play className="w-3.5 h-3.5 text-[#F05A0A] dark:text-cyan-400 shrink-0" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 text-[#F4770B] dark:text-indigo-400 shrink-0" />
                            )}
                            <span className="text-xs font-medium text-[#191919] dark:text-slate-200 group-hover:text-[#F05A0A] dark:group-hover:text-cyan-300 line-clamp-2 sm:truncate transition-colors">
                              {title}
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#89909B] group-hover:text-[#F05A0A] dark:group-hover:text-cyan-300 whitespace-nowrap shrink-0 transition-colors">
                            <span>
                              {isBuiltIn
                                ? t('explore.interactiveReady')
                                : t('explore.generateTopicLabel')}
                            </span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
