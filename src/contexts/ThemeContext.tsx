import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ThemeMode, LessonLanguage } from '../types/lesson';
import { getPreferences, updatePreferences } from '../services/storage/db';
import i18n from '../i18n';

interface ThemeContextValue {
  themeMode: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  setThemeMode: (mode: ThemeMode) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  uiLanguage: LessonLanguage;
  setUiLanguage: (lang: LessonLanguage) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getSystemReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    try {
      const cached = localStorage.getItem('learnsphere_theme_mode');
      if (cached === 'light' || cached === 'dark' || cached === 'system') return cached;
    } catch {
      // ignore
    }
    return 'system';
  });

  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>(getSystemTheme);
  const [reducedMotion, setReducedMotionState] = useState<boolean>(getSystemReducedMotion);
  const [uiLanguage, setUiLanguageState] = useState<LessonLanguage>(() => {
    try {
      return localStorage.getItem('learnsphere_ui_lang') === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const resolvedTheme = themeMode === 'system' ? systemTheme : themeMode;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolvedTheme]);

  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [reducedMotion]);

  useEffect(() => {
    getPreferences().then((prefs) => {
      if (prefs.themeMode) setThemeModeState(prefs.themeMode);
      if (typeof prefs.reducedMotion === 'boolean') {
        setReducedMotionState(prefs.reducedMotion || getSystemReducedMotion());
      }
      if (prefs.uiLanguage) {
        setUiLanguageState(prefs.uiLanguage);
        i18n.changeLanguage(prefs.uiLanguage);
      }
    });
  }, []);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    try {
      localStorage.setItem('learnsphere_theme_mode', mode);
    } catch {
      // ignore
    }
    updatePreferences({ themeMode: mode });
  };

  const setReducedMotion = (val: boolean) => {
    setReducedMotionState(val);
    updatePreferences({ reducedMotion: val });
  };

  const setUiLanguage = (lang: LessonLanguage) => {
    setUiLanguageState(lang);
    i18n.changeLanguage(lang);
    try {
      localStorage.setItem('learnsphere_ui_lang', lang);
    } catch {
      // ignore
    }
    updatePreferences({ uiLanguage: lang });
  };

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        resolvedTheme,
        setThemeMode,
        reducedMotion,
        setReducedMotion,
        uiLanguage,
        setUiLanguage,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
