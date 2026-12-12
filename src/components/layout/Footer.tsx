import React from 'react';
import { useTranslation } from 'react-i18next';
import { ThemeLanguageControls } from '../common/ThemeLanguageControls';
import { BrandLogo } from '../common/BrandLogo';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 border-t border-[#E8E5E2] dark:border-slate-800 bg-[#FAF8F5] dark:bg-[#0B1020]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <BrandLogo markSize={24} textClassName="text-base font-bold tracking-tight" />
            <span aria-hidden="true" className="text-[#89909B]">·</span>
            <span className="text-xs text-[#707987] dark:text-slate-400">
              {t('tagline')}
            </span>
          </div>
          <p className="text-xs text-[#89909B] dark:text-slate-400">
            {t('footer.note')} {t('footer.privacy')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#707987] dark:text-slate-300">
            <button type="button" onClick={() => onNavigate({ page: 'explore' })} className="hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors whitespace-nowrap">
              {t('nav.explore')}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'generate' })} className="hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors whitespace-nowrap">
              {t('nav.generate')}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'my-lessons' })} className="hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors whitespace-nowrap">
              {t('nav.myLessons')}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'home', section: 'about' })} className="hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors whitespace-nowrap">
              {t('nav.about')}
            </button>
          </div>
          <ThemeLanguageControls />
        </div>
      </div>
    </footer>
  );
}
