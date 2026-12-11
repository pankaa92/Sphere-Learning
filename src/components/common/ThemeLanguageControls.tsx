import React from 'react';
import { Sun, Moon, Monitor, Accessibility } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';
import type { ThemeMode } from '../../types/lesson';

interface ThemeLanguageControlsProps {
  compact?: boolean;
}

export function ThemeLanguageControls({ compact = false }: ThemeLanguageControlsProps) {
  const { t } = useTranslation();
  const {
    themeMode,
    setThemeMode,
    uiLanguage,
    setUiLanguage,
    reducedMotion,
    setReducedMotion,
  } = useTheme();

  const modes: Array<{ value: ThemeMode; label: string; icon: React.ReactNode }> = [
    { value: 'light', label: t('preferences.light'), icon: <Sun className="w-3.5 h-3.5" /> },
    { value: 'dark', label: t('preferences.dark'), icon: <Moon className="w-3.5 h-3.5" /> },
    { value: 'system', label: t('preferences.system'), icon: <Monitor className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs">
      {/* Theme Mode Selector */}
      <div
        role="group"
        aria-label={t('preferences.theme')}
        className="inline-flex items-center p-1 rounded-lg bg-[#FAF8F5] dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800"
      >
        {modes.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => setThemeMode(m.value)}
            aria-label={m.label}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap ${
              themeMode === m.value
                ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-600 dark:text-white shadow-xs'
                : 'text-[#707987] dark:text-slate-400 hover:text-[#191919] dark:hover:text-slate-100'
            }`}
          >
            {m.icon}
            {!compact && <span>{m.label}</span>}
          </button>
        ))}
      </div>

      {/* UI Language Selector */}
      <div
        role="group"
        aria-label={t('preferences.uiLanguage')}
        className="inline-flex items-center p-1 rounded-lg bg-[#FAF8F5] dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800"
      >
        <button
          type="button"
          onClick={() => setUiLanguage('en')}
          className={`px-2.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap ${
            uiLanguage === 'en'
              ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-600 dark:text-white shadow-xs'
              : 'text-[#707987] dark:text-slate-400 hover:text-[#191919] dark:hover:text-slate-100'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => setUiLanguage('hi')}
          className={`px-2.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap ${
            uiLanguage === 'hi'
              ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-600 dark:text-white shadow-xs'
              : 'text-[#707987] dark:text-slate-400 hover:text-[#191919] dark:hover:text-slate-100'
          }`}
        >
          हिंदी
        </button>
      </div>

      {!compact && (
        <button
          type="button"
          onClick={() => setReducedMotion(!reducedMotion)}
          aria-pressed={reducedMotion}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border font-medium transition-colors whitespace-nowrap ${
            reducedMotion
              ? 'bg-[#FFF0E5] border-[#F05A0A]/40 text-[#F05A0A] dark:bg-indigo-500/15 dark:border-indigo-500/40 dark:text-cyan-300'
              : 'bg-white dark:bg-[#141C30] border-[#E8E5E2] dark:border-slate-800 text-[#707987] dark:text-slate-400 hover:text-[#191919] dark:hover:text-slate-100'
          }`}
        >
          <Accessibility className="w-3.5 h-3.5" />
          <span>{t('preferences.reducedMotion')}</span>
        </button>
      )}
    </div>
  );
}
