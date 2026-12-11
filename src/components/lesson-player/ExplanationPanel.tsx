import React, { useEffect, useState } from 'react';
import {
  Check,
  BookOpen,
  Lightbulb,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { LessonScene } from '../../types/lesson';

export type ExplanationViewMode = 'technical' | 'story';

interface ExplanationPanelProps {
  scene: LessonScene;
  isCompleted: boolean;
  onMarkComplete: () => void;
  nextSceneTitle?: string;
  onGoNextScene?: () => void;
}

export function ExplanationPanel({
  scene,
  isCompleted,
  onMarkComplete,
  nextSceneTitle,
  onGoNextScene,
}: ExplanationPanelProps) {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState<ExplanationViewMode>('technical');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  // Reset selected quiz option when changing scenes
  useEffect(() => {
    setSelectedOption(null);
  }, [scene.id]);

  const hasStory = Boolean(scene.storyAnalogy || scene.realWorldExample);
  const check = scene.knowledgeCheck;
  const isCorrectAnswer =
    check && selectedOption !== null && selectedOption === check.correctIndex;

  return (
    <aside className="w-full lg:w-80 xl:w-96 shrink-0 bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none">
      {/* Panel Header */}
      <div className="px-4 py-3.5 border-b border-[#E8E5E2] dark:border-slate-800 bg-[#FAF8F5] dark:bg-transparent flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#191919] dark:text-slate-100">
          <BookOpen className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400 shrink-0" />
          <span className="truncate">{t('player.explanation')}</span>
        </div>

        <button
          type="button"
          onClick={onMarkComplete}
          className={`inline-flex items-center gap-1.5 px-3 min-h-[36px] sm:min-h-0 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'bg-[#FFF0E5] dark:bg-slate-800 text-[#F05A0A] dark:text-slate-300 hover:bg-[#F05A0A] hover:text-white dark:hover:bg-indigo-500/15 dark:hover:text-cyan-300'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          <span>{isCompleted ? t('player.completed') : t('player.markComplete')}</span>
        </button>
      </div>

      {/* Perspective Switcher: Technical vs Story Analogy */}
      {hasStory && (
        <div className="px-4 py-2.5 border-b border-[#E8E5E2] dark:border-slate-800 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-[#89909B] dark:text-slate-400 whitespace-nowrap">
            {t('player.modeLabel')}:
          </span>
          <div
            role="group"
            aria-label={t('player.modeLabel')}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-800/80 border border-[#E8E5E2] dark:border-slate-700"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'technical'}
              onClick={() => setViewMode('technical')}
              className={`px-3 min-h-[34px] sm:min-h-0 sm:px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                viewMode === 'technical'
                  ? 'bg-white dark:bg-[#141C30] text-[#F05A0A] dark:text-cyan-300 shadow-xs'
                  : 'text-[#707987] dark:text-slate-400 hover:text-[#191919] dark:hover:text-slate-200'
              }`}
            >
              {t('player.technicalMode')}
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'story'}
              onClick={() => setViewMode('story')}
              className={`px-3 min-h-[34px] sm:min-h-0 sm:px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                viewMode === 'story'
                  ? 'bg-white dark:bg-[#141C30] text-[#F05A0A] dark:text-cyan-300 shadow-xs'
                  : 'text-[#707987] dark:text-slate-400 hover:text-[#191919] dark:hover:text-slate-200'
              }`}
            >
              {t('player.storyMode')}
            </button>
          </div>
        </div>
      )}

      {/* Scrollable Explanation Body */}
      <div className="p-4 space-y-5 overflow-y-auto lg:max-h-[calc(100vh-310px)] text-sm">
        <div>
          <h3 className="font-semibold text-[#191919] dark:text-slate-100 text-base">
            {scene.title}
          </h3>

          {viewMode === 'story' ? (
            <div className="mt-2.5 p-3.5 rounded-xl bg-[#FFF0E5]/70 dark:bg-indigo-500/10 border border-[#F05A0A]/20 dark:border-indigo-500/25 space-y-1.5">
              {scene.storyAnalogy?.storyTitle && (
                <p className="text-xs font-semibold text-[#F05A0A] dark:text-cyan-300">
                  {scene.storyAnalogy.storyTitle}
                </p>
              )}
              <p className="text-[#191919] dark:text-slate-200 leading-relaxed text-[13px]">
                {scene.storyAnalogy?.narrative ?? scene.realWorldExample}
              </p>
              <p className="text-xs text-[#707987] dark:text-slate-400 pt-1 leading-relaxed">
                {scene.summary}
              </p>
            </div>
          ) : (
            <p className="text-[#707987] dark:text-slate-300 mt-2 leading-relaxed">
              {scene.detailedExplanation}
            </p>
          )}
        </div>

        {/* Key Concepts */}
        {scene.keyConcepts.length > 0 && (
          <div className="pt-4 border-t border-[#E8E5E2] dark:border-slate-800">
            <h4 className="text-xs font-semibold text-[#89909B] dark:text-slate-400 mb-2">
              {t('player.keyConcepts')}
            </h4>
            <ul className="space-y-1.5">
              {scene.keyConcepts.map((concept, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-[#191919] dark:text-slate-200 leading-relaxed"
                >
                  <span className="text-[#F05A0A] dark:text-cyan-400 font-mono-tech mt-0.5">
                    ·
                  </span>
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Interactive Quick Knowledge Check */}
        {check && check.options.length > 0 && (
          <div className="pt-4 border-t border-[#E8E5E2] dark:border-slate-800 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#191919] dark:text-slate-200">
              <HelpCircle className="w-3.5 h-3.5 text-[#F05A0A] dark:text-cyan-400 shrink-0" />
              <span>{t('player.knowledgeCheckTitle')}</span>
            </div>
            <p className="text-xs font-medium text-[#191919] dark:text-slate-100 leading-relaxed">
              {check.question}
            </p>
            <div className="space-y-1.5">
              {check.options.map((opt, idx) => {
                const chosen = selectedOption === idx;
                const isAnswer = idx === check.correctIndex;
                let buttonStyle =
                  'bg-[#FAF8F5] dark:bg-slate-800/70 border-[#E8E5E2] dark:border-slate-700 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] dark:hover:border-cyan-400';

                if (chosen && isAnswer) {
                  buttonStyle =
                    'bg-emerald-500/15 border-emerald-500/50 text-emerald-800 dark:text-emerald-200 font-medium';
                } else if (chosen && !isAnswer) {
                  buttonStyle =
                    'bg-rose-500/15 border-rose-500/50 text-rose-800 dark:text-rose-200';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full min-h-[42px] text-left px-3 py-2.5 rounded-lg border text-xs leading-snug transition-colors flex items-start justify-between gap-2 ${buttonStyle}`}
                  >
                    <span>{opt}</span>
                    {chosen && isAnswer && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    {chosen && !isAnswer && (
                      <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div
                className={`p-2.5 rounded-lg text-xs leading-relaxed border ${
                  isCorrectAnswer
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    : 'bg-[#FFF0E5] border-[#F05A0A]/25 text-[#191919] dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-200'
                }`}
              >
                <p className="font-semibold mb-0.5">
                  {isCorrectAnswer ? t('player.checkCorrect') : t('player.checkTryAgain')}
                </p>
                {isCorrectAnswer && <p>{check.explanation}</p>}
              </div>
            )}
          </div>
        )}

        {/* Key Terminology */}
        {scene.terminology.length > 0 && (
          <div className="pt-4 border-t border-[#E8E5E2] dark:border-slate-800">
            <h4 className="text-xs font-semibold text-[#89909B] dark:text-slate-400 mb-2">
              {t('player.terminology')}
            </h4>
            <dl className="space-y-2.5">
              {scene.terminology.map((item, idx) => (
                <div key={idx}>
                  <dt className="text-xs font-semibold text-[#F05A0A] dark:text-cyan-300">
                    {item.term}
                  </dt>
                  <dd className="text-xs text-[#707987] dark:text-slate-300 mt-0.5 leading-relaxed">
                    {item.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Real-World Example */}
        {scene.realWorldExample && viewMode === 'technical' && (
          <div className="pt-4 border-t border-[#E8E5E2] dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#89909B] dark:text-slate-400 mb-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-[#F4770B] dark:text-amber-500" />
              <span>{t('player.realWorldExample')}</span>
            </div>
            <p className="text-xs text-[#707987] dark:text-slate-300 leading-relaxed">
              {scene.realWorldExample}
            </p>
          </div>
        )}

        {/* Up Next Scene Preview */}
        {nextSceneTitle && onGoNextScene && (
          <div className="pt-4 border-t border-[#E8E5E2] dark:border-slate-800">
            <button
              type="button"
              onClick={onGoNextScene}
              className="w-full p-3 rounded-xl bg-[#FAF8F5] dark:bg-slate-800/60 border border-[#E8E5E2] dark:border-slate-700 hover:border-[#F05A0A] dark:hover:border-cyan-400 text-left flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#89909B] dark:text-slate-400">
                  {t('player.upNext')}
                </p>
                <p className="text-xs font-semibold text-[#191919] dark:text-slate-100 group-hover:text-[#F05A0A] dark:group-hover:text-cyan-300 truncate transition-colors">
                  {nextSceneTitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#F05A0A] dark:text-cyan-400 shrink-0" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
