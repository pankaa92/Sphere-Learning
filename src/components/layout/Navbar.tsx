import React, { useState } from 'react';
import { BookMarked, Compass, Home, Menu, Sparkles, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export type AppRoute =
  | { page: 'home' }
  | { page: 'explore'; category?: string }
  | { page: 'generate'; initialTopic?: string; initialLang?: 'en' | 'hi' }
  | { page: 'my-lessons' }
  | { page: 'lesson'; lessonId: string };

interface NavbarProps {
  currentPage: AppRoute['page'];
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ page: AppRoute['page']; label: string }> = [
    { page: 'home', label: t('nav.home') },
    { page: 'explore', label: t('nav.explore') },
    { page: 'generate', label: t('nav.generate') },
    { page: 'my-lessons', label: t('nav.myLessons') },
  ];

  const handleNav = (page: AppRoute['page']) => {
    setMobileOpen(false);
    onNavigate({ page } as AppRoute);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 dark:bg-[#0B1020]/95 backdrop-blur-md border-b border-[#E8E5E2] dark:border-slate-800/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#191919] dark:text-slate-100 whitespace-nowrap shrink-0 min-h-[44px] flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A0A] dark:focus-visible:ring-indigo-500 rounded"
        >
          LearnSphere AI
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  active
                    ? 'text-[#F05A0A] dark:text-cyan-300 border-[#F05A0A] dark:border-cyan-400 font-semibold'
                    : 'text-[#707987] dark:text-slate-300 border-transparent hover:text-[#191919] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('generate')}
            className="inline-flex items-center px-3.5 sm:px-4 min-h-[38px] sm:min-h-0 py-2 rounded-lg text-xs font-semibold bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            {t('nav.startLearning')}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#191919] dark:text-slate-200 hover:bg-[#FFF0E5] dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8E5E2] dark:border-slate-800 bg-white dark:bg-[#141C30] px-4 py-3 space-y-1 shadow-lg">
          {navItems.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`block w-full text-left px-3 min-h-[44px] py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-[#FFF0E5] dark:bg-indigo-500/15 text-[#F05A0A] dark:text-cyan-300'
                    : 'text-[#707987] dark:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

export function MobileBottomNav({ currentPage, onNavigate }: NavbarProps) {
  const { t } = useTranslation();

  // Hide bottom tab bar inside the immersive lesson player so controls stay unobstructed
  if (currentPage === 'lesson') return null;

  const tabs: Array<{ page: AppRoute['page']; label: string; icon: React.ReactNode }> = [
    { page: 'home', label: t('nav.home'), icon: <Home className="w-5 h-5" /> },
    { page: 'explore', label: t('nav.explore'), icon: <Compass className="w-5 h-5" /> },
    { page: 'generate', label: t('nav.generate'), icon: <Sparkles className="w-5 h-5" /> },
    { page: 'my-lessons', label: t('nav.myLessons'), icon: <BookMarked className="w-5 h-5" /> },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0B1020]/95 backdrop-blur-md border-t border-[#E8E5E2] dark:border-slate-800 pb-safe"
    >
      <div className="grid grid-cols-4 h-14 items-center">
        {tabs.map((tab) => {
          const active = currentPage === tab.page;
          return (
            <button
              key={tab.page}
              type="button"
              onClick={() => onNavigate({ page: tab.page } as AppRoute)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active
                  ? 'text-[#F05A0A] dark:text-cyan-300 font-semibold'
                  : 'text-[#707987] dark:text-slate-400'
              }`}
            >
              {tab.icon}
              <span className="text-[10px] leading-tight truncate max-w-[78px] px-1">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
