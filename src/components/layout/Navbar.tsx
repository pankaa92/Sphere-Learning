import React, { useState } from 'react';
import { BookMarked, Compass, Home, Menu, Sparkles, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '../common/BrandLogo';

export type AppRoute =
  | { page: 'home'; section?: 'about' }
  | { page: 'explore'; category?: string }
  | { page: 'generate'; initialTopic?: string; initialLang?: 'en' | 'hi' }
  | { page: 'my-lessons' }
  | { page: 'lesson'; lessonId: string };

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ key: string; label: string; route: AppRoute; isActive: boolean }> = [
    {
      key: 'home',
      label: t('nav.home'),
      route: { page: 'home' },
      isActive: currentRoute.page === 'home' && currentRoute.section !== 'about',
    },
    {
      key: 'explore',
      label: t('nav.explore'),
      route: { page: 'explore' },
      isActive: currentRoute.page === 'explore',
    },
    {
      key: 'generate',
      label: t('nav.generate'),
      route: { page: 'generate' },
      isActive: currentRoute.page === 'generate',
    },
    {
      key: 'my-lessons',
      label: t('nav.myLessons'),
      route: { page: 'my-lessons' },
      isActive: currentRoute.page === 'my-lessons',
    },
    {
      key: 'about',
      label: t('nav.about'),
      route: { page: 'home', section: 'about' },
      isActive: currentRoute.page === 'home' && currentRoute.section === 'about',
    },
  ];

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 dark:bg-[#0B1020]/95 backdrop-blur-md border-b border-[#E8E5E2] dark:border-slate-800/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav({ page: 'home' })}
          className="whitespace-nowrap shrink-0 min-h-[44px] flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A0A] dark:focus-visible:ring-indigo-500 rounded"
        >
          <BrandLogo markSize={28} />
        </button>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                item.isActive
                  ? 'text-[#F05A0A] dark:text-cyan-300 border-[#F05A0A] dark:border-cyan-400 font-semibold'
                  : 'text-[#707987] dark:text-slate-300 border-transparent hover:text-[#191919] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({ page: 'generate' })}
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
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`block w-full text-left px-3 min-h-[44px] py-2.5 rounded-lg text-sm font-medium ${
                item.isActive
                  ? 'bg-[#FFF0E5] dark:bg-indigo-500/15 text-[#F05A0A] dark:text-cyan-300'
                  : 'text-[#707987] dark:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

export function MobileBottomNav({ currentRoute, onNavigate }: NavbarProps) {
  const { t } = useTranslation();

  // Hide bottom tab bar inside the immersive lesson player so controls stay unobstructed
  if (currentRoute.page === 'lesson') return null;
  const currentPage = currentRoute.page;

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
