import React from 'react';
import { CheckCircle2, Circle, Box, Layers } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { LessonScene } from '../../types/lesson';

interface SceneSidebarProps {
  lessonTitle: string;
  scenes: LessonScene[];
  activeIndex: number;
  completedSceneIds: string[];
  onSelectScene: (index: number) => void;
}

export function SceneSidebar({
  lessonTitle,
  scenes,
  activeIndex,
  completedSceneIds,
  onSelectScene,
}: SceneSidebarProps) {
  const { t } = useTranslation();

  return (
    <aside className="w-full lg:w-72 shrink-0 bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none">
      <div className="px-4 py-3.5 border-b border-[#E8E5E2] dark:border-slate-800 bg-[#FAF8F5] dark:bg-transparent">
        <p className="text-xs font-medium text-[#89909B] dark:text-slate-400">
          {t('player.scenes')} · {scenes.length}
        </p>
        <h2 className="text-sm font-semibold text-[#191919] dark:text-slate-100 mt-0.5 line-clamp-2">
          {lessonTitle}
        </h2>
      </div>

      <nav aria-label={t('player.scenes')} className="divide-y divide-[#E8E5E2] dark:divide-slate-800/80 overflow-y-auto max-h-[420px] lg:max-h-[calc(100vh-280px)]">
        {scenes.map((scene, index) => {
          const isActive = index === activeIndex;
          const isCompleted = completedSceneIds.includes(scene.id);
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelectScene(index)}
              className={`w-full text-left px-4 py-3 transition-colors flex items-start gap-3 ${
                isActive
                  ? 'bg-[#FFF0E5] dark:bg-indigo-500/15'
                  : 'hover:bg-[#FAF8F5] dark:hover:bg-slate-800/40'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-500" />
                ) : (
                  <Circle
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#F05A0A] dark:text-cyan-400' : 'text-[#89909B]/50 dark:text-slate-600'
                    }`}
                  />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#89909B] dark:text-slate-400 font-mono-tech">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1">
                    {scene.visualType === '3d' ? (
                      <>
                        <Box className="w-3 h-3 text-[#F05A0A] dark:text-cyan-500" />
                        <span>3D</span>
                      </>
                    ) : (
                      <>
                        <Layers className="w-3 h-3 text-[#F4770B] dark:text-indigo-500" />
                        <span>2D</span>
                      </>
                    )}
                  </span>
                </div>
                <p
                  className={`text-xs font-medium mt-0.5 leading-snug ${
                    isActive
                      ? 'text-[#F05A0A] dark:text-cyan-200 font-semibold'
                      : 'text-[#191919] dark:text-slate-200'
                  }`}
                >
                  {scene.title}
                </p>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
