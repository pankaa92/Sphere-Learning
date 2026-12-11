import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Search, Trash2, Upload, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Lesson } from '../../types/lesson';
import {
  exportLessonAsJson,
  importLessonFromJsonText,
  listAllAvailableLessons,
  removeSavedLesson,
} from '../../services/lessons/lessonService';
import { LessonCard } from '../../components/common/LessonCard';
import { ThemeLanguageControls } from '../../components/common/ThemeLanguageControls';

interface MyLessonsPageProps {
  onOpenLesson: (lessonId: string) => void;
  onNavigateGenerate: () => void;
}

export function MyLessonsPage({
  onOpenLesson,
  onNavigateGenerate,
}: MyLessonsPageProps) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [savedLessons, setSavedLessons] = useState<Lesson[]>([]);
  const [query, setQuery] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const refresh = async () => {
    const { saved } = await listAllAvailableLessons();
    setSavedLessons(saved);
  };

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return savedLessons;
    return savedLessons.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.topic.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q),
    );
  }, [savedLessons, query]);

  const handleDelete = async (id: string) => {
    await removeSavedLesson(id);
    await refresh();
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importLessonFromJsonText(text);
      setFeedback({ type: 'ok', text: t('myLessons.importSuccess') });
      await refresh();
    } catch {
      setFeedback({ type: 'err', text: t('myLessons.importError') });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#191919] dark:text-slate-100">
            {t('myLessons.title')}
          </h1>
          <p className="text-sm text-[#707987] dark:text-slate-300">
            {t('myLessons.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ThemeLanguageControls compact />
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] py-2 rounded-lg text-xs font-semibold bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-[#191919] dark:text-slate-100 hover:border-[#F05A0A] hover:text-[#F05A0A] dark:hover:border-indigo-500 transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-[#F05A0A] dark:text-cyan-500" />
            <span>{t('myLessons.importJson')}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`px-4 py-3 rounded-xl text-xs font-medium border ${
            feedback.type === 'ok'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {savedLessons.length > 0 && (
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#89909B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('myLessons.searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-base sm:text-sm text-[#191919] dark:text-slate-100 placeholder:text-[#89909B] focus:outline-none focus:ring-2 focus:ring-[#F05A0A] dark:focus:ring-indigo-500"
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-center space-y-4 shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none">
          <h2 className="font-display text-lg font-semibold text-[#191919] dark:text-slate-100">
            {t('myLessons.emptyTitle')}
          </h2>
          <p className="text-sm text-[#707987] dark:text-slate-300 max-w-md mx-auto">
            {t('myLessons.emptyDesc')}
          </p>
          <button
            type="button"
            onClick={onNavigateGenerate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('myLessons.generateFirst')}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onOpen={onOpenLesson}
              actionSlot={
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => exportLessonAsJson(lesson)}
                    aria-label={t('myLessons.exportJson')}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#707987] hover:text-[#F05A0A] hover:bg-[#FFF0E5] dark:hover:text-cyan-400 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(lesson.id)}
                    aria-label={t('myLessons.delete')}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#707987] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              }
            />
          ))}
        </div>
      )}
    </main>
  );
}
