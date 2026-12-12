import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Globe,
  Lock,
  Orbit,
  Atom,
  BrainCircuit,
  Wrench,
  Binary,
  Sparkles,
  Code2,
  Mail,
  ExternalLink,
  Languages,
  BookOpen,
  Calculator,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { CategoryId, Lesson, LessonLanguage } from '../../types/lesson';
import type { AppRoute } from '../../components/layout/Navbar';
import { DEMO_LESSONS, localizeDemoLesson } from '../../data/demoLessons';
import { getRecentlyViewedLessons } from '../../services/storage/db';
import { LessonCard } from '../../components/common/LessonCard';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ThemeLanguageControls } from '../../components/common/ThemeLanguageControls';
import { useTheme } from '../../contexts/ThemeContext';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  focusSection?: 'about';
}

const CATEGORIES: Array<{ id: CategoryId; icon: React.ReactNode }> = [
  { id: 'ai', icon: <BrainCircuit className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'cs', icon: <Cpu className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'networking', icon: <Globe className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'space', icon: <Orbit className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'physics', icon: <Atom className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'engineering', icon: <Wrench className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'cybersecurity', icon: <Lock className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'digital', icon: <Binary className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'languages', icon: <Languages className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'kids', icon: <BookOpen className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
  { id: 'math', icon: <Calculator className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400" /> },
];

export function HomePage({ onNavigate, focusSection }: HomePageProps) {
  const { t } = useTranslation();
  const { uiLanguage } = useTheme();
  const [topicInput, setTopicInput] = useState('');
  const [lessonLang, setLessonLang] = useState<LessonLanguage>(uiLanguage);
  const [recentLessons, setRecentLessons] = useState<Lesson[]>([]);
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    setLessonLang(uiLanguage);
  }, [uiLanguage]);

  useEffect(() => {
    getRecentlyViewedLessons(3).then(setRecentLessons);
  }, []);

  useEffect(() => {
    if (focusSection === 'about') {
      const el = document.getElementById('about-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [focusSection]);

  const suggestedTopics = t('hero.suggestedTopics', { returnObjects: true }) as string[];
  const howItWorksItems = t('home.howItWorksItems', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  const featuredDemos = DEMO_LESSONS.slice(0, 4).map((l) => localizeDemoLesson(l, uiLanguage));

  const handleGenerateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({
      page: 'generate',
      initialTopic: topicInput.trim(),
      initialLang: lessonLang,
    });
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-12 space-y-10 sm:space-y-16">
      {/* Compact Workspace Controls Strip above the fold */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-3 border-b border-[#E8E5E2] dark:border-slate-800/80">
        <p className="font-display text-sm sm:text-base font-bold tracking-tight text-[#191919] dark:text-slate-100">
          {t('tagline')}
        </p>
        <ThemeLanguageControls compact />
      </div>

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6">
          <div className="space-y-3 sm:space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#F05A0A] dark:text-cyan-400">
              {t('hero.kicker')}
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#191919] dark:text-slate-100 leading-[1.12] max-w-2xl"
              style={{ textWrap: 'balance' }}
            >
              {uiLanguage === 'hi' ? (
                <>
                  जानें कि <span className="ls-orange-gradient-text">तकनीक</span> वास्तव में कैसे काम करती है।
                </>
              ) : (
                <>
                  Discover How <span className="ls-orange-gradient-text">Technology</span> Really Works.
                </>
              )}
            </h1>
            <p className="text-sm sm:text-lg text-[#707987] dark:text-slate-300 max-w-xl leading-relaxed">
              {t('hero.description')}
            </p>
          </div>

          {/* Topic Input + Language Selector + Generate Button */}
          <form
            onSubmit={handleGenerateSubmit}
            className="bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-2xl shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none"
          >
            <input
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder={t('hero.topicPlaceholder')}
              aria-label={t('generator.topicLabel')}
              className="flex-1 min-w-0 px-3 py-2.5 bg-transparent text-base sm:text-sm text-[#191919] dark:text-slate-100 placeholder:text-[#89909B] dark:placeholder:text-slate-400 focus:outline-none"
            />

            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <div className="flex items-center p-0.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent">
                <button
                  type="button"
                  onClick={() => setLessonLang('en')}
                  className={`px-3 py-2 sm:px-2.5 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    lessonLang === 'en'
                      ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-[#141C30] dark:text-slate-100 shadow-xs'
                      : 'text-[#707987] dark:text-slate-400'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLessonLang('hi')}
                  className={`px-3 py-2 sm:px-2.5 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    lessonLang === 'hi'
                      ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-[#141C30] dark:text-slate-100 shadow-xs'
                      : 'text-[#707987] dark:text-slate-400'
                  }`}
                >
                  हिं
                </button>
              </div>

              <button
                type="submit"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] sm:min-h-0 py-2.5 rounded-lg text-xs font-semibold ls-orange-gradient-bg hover:opacity-95 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-opacity whitespace-nowrap shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('hero.generateBtn')}</span>
              </button>
            </div>
          </form>

          {/* Suggested Topics */}
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#89909B] dark:text-slate-400">
              {t('hero.suggestedLabel')}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'generate',
                      initialTopic: topic,
                      initialLang: lessonLang,
                    })
                  }
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] hover:text-[#F05A0A] dark:hover:border-cyan-400 dark:hover:text-cyan-300 transition-colors whitespace-nowrap shadow-[0_2px_8px_-2px_rgba(25,25,25,0.04)] dark:shadow-none"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Visual Anchor: Flagship Mixed 2D + 3D GPS Atlas */}
        <div className="lg:col-span-5 flex">
          <div className="w-full bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between shadow-[0_8px_28px_-6px_rgba(25,25,25,0.08)] dark:shadow-none">
            <div className="relative flex-1 min-h-[240px] bg-[#191919] dark:bg-[#0B1020] overflow-hidden">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_orbital_atlas_1796990525381.jpg"
                  alt="GPS Orbital Constellation Visual"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#F05A0A] dark:text-cyan-400">
                  <Orbit className="w-16 h-16" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#191919]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs text-[#FFB000] dark:text-cyan-300 font-medium">
                  {t('categories.space')} · 2D + 3D Interactive
                </p>
                <p className="font-display text-lg font-bold mt-0.5">
                  {uiLanguage === 'hi' ? 'GPS कैसे काम करता है' : 'How GPS Works'}
                </p>
              </div>
            </div>

            <div className="p-4 flex items-center justify-between gap-4 bg-white dark:bg-[#141C30] border-t border-[#E8E5E2] dark:border-slate-800">
              <span className="text-xs text-[#707987] dark:text-slate-300">
                6 interactive scenes · 3D orbit + 2D trilateration
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'lesson', lessonId: 'demo-gps-works' })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t('explore.openLesson')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#191919] dark:text-slate-100">
            {t('home.popularCategories')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'explore' })}
            className="text-xs font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline whitespace-nowrap"
          >
            {t('home.viewAll')}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate({ page: 'explore', category: cat.id })}
              className="flex items-center gap-2.5 sm:gap-3 p-3.5 sm:p-4 min-h-[54px] rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 hover:border-[#F05A0A] dark:hover:border-cyan-400 text-left shadow-[0_4px_16px_-4px_rgba(25,25,25,0.04)] dark:shadow-none transition-colors"
            >
              <span className="p-2 sm:p-2.5 rounded-lg bg-[#FFF0E5] dark:bg-slate-800 shrink-0">
                {cat.icon}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#191919] dark:text-slate-100 leading-snug">
                {t(`categories.${cat.id}`)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Lessons */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#191919] dark:text-slate-100">
            {t('home.featuredLessons')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'explore' })}
            className="text-xs font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline whitespace-nowrap"
          >
            {t('home.viewAll')}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredDemos.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onOpen={(id) => onNavigate({ page: 'lesson', lessonId: id })}
            />
          ))}
        </div>
      </section>

      {/* Recently Explored Lessons */}
      <section className="space-y-5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#191919] dark:text-slate-100">
          {t('home.recentLessons')}
        </h2>

        {recentLessons.length === 0 ? (
          <div className="p-6 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-sm text-[#707987] dark:text-slate-300 shadow-[0_4px_16px_-4px_rgba(25,25,25,0.04)] dark:shadow-none">
            {t('home.emptyRecent')}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentLessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                onOpen={(id) => onNavigate({ page: 'lesson', lessonId: id })}
              />
            ))}
          </div>
        )}
      </section>

      {/* Architecture Clarity Strip */}
      <section className="space-y-5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#191919] dark:text-slate-100">
          {t('home.howItWorksTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {howItWorksItems.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 space-y-2.5 shadow-[0_4px_20px_-4px_rgba(25,25,25,0.05)] dark:shadow-none"
            >
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-mono-tech font-semibold bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-500/15 dark:text-cyan-400">
                0{idx + 1}.
              </span>
              <h3 className="font-display text-base font-semibold text-[#191919] dark:text-slate-100">
                {item.title}
              </h3>
              <p className="text-sm text-[#707987] dark:text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about-section"
        className="scroll-mt-24 pt-2"
        aria-labelledby="about-heading"
      >
        <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <BrandLogo markSize={40} textClassName="text-xl sm:text-2xl font-bold tracking-tight" />
            <div className="space-y-2">
              <h2
                id="about-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[#191919] dark:text-slate-100"
              >
                {t('home.about.title')}
              </h2>
              <p className="text-sm sm:text-base text-[#707987] dark:text-slate-300 leading-relaxed max-w-2xl">
                {t('home.about.subtitle')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 divide-y divide-[#E8E5E2] dark:divide-slate-800 border-t lg:border-t-0 lg:border-l border-[#E8E5E2] dark:border-slate-800 pt-5 lg:pt-0 lg:pl-8">
            <div className="pb-4 flex items-center gap-3.5">
              <span className="p-2.5 rounded-lg bg-[#FFF0E5] dark:bg-slate-800 text-[#F05A0A] dark:text-cyan-400 shrink-0">
                <Code2 className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#89909B] dark:text-slate-400">
                  {t('home.about.developersLabel')}
                </p>
                <p className="text-sm font-semibold text-[#191919] dark:text-slate-100 truncate">
                  {t('home.about.developersValue')}
                </p>
              </div>
            </div>

            <div className="py-4 flex items-center gap-3.5">
              <span className="p-2.5 rounded-lg bg-[#FFF0E5] dark:bg-slate-800 text-[#F05A0A] dark:text-cyan-400 shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#89909B] dark:text-slate-400">
                  {t('home.about.emailLabel')}
                </p>
                <a
                  href={`mailto:${t('home.about.emailValue')}`}
                  className="text-sm font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline break-all"
                >
                  {t('home.about.emailValue')}
                </a>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3.5">
              <span className="p-2.5 rounded-lg bg-[#FFF0E5] dark:bg-slate-800 text-[#F05A0A] dark:text-cyan-400 shrink-0">
                <ExternalLink className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#89909B] dark:text-slate-400">
                  {t('home.about.instagramLabel')}
                </p>
                <a
                  href={t('home.about.instagramUrl')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline break-all"
                >
                  <span>{t('home.about.instagramHandle')}</span>
                  <span className="text-xs font-normal text-[#707987] dark:text-slate-400">
                    ({t('home.about.instagramUrl')})
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
