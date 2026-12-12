import React, { useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Lesson } from '../../types/lesson';

interface LessonCardProps {
  lesson: Lesson;
  onOpen: (lessonId: string) => void;
  actionSlot?: React.ReactNode;
}

export function ProceduralThumbSvg({ category }: { category: string }) {
  if (category === 'languages') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full object-cover bg-[#FAF8F5] dark:bg-[#0B1020]"
        aria-hidden="true"
      >
        <rect width="320" height="180" className="fill-[#FAF8F5] dark:fill-[#0B1020]" />
        <rect x="44" y="34" width="104" height="112" rx="14" className="fill-white dark:fill-[#141C30] stroke-[#F05A0A]/45 dark:stroke-indigo-400/50" strokeWidth="1.8" />
        <text x="96" y="96" textAnchor="middle" className="fill-[#F05A0A] dark:fill-cyan-300 font-display font-bold" style={{ fontSize: '42px' }}>
          Aa
        </text>
        <text x="96" y="126" textAnchor="middle" className="fill-[#707987] dark:fill-slate-400 font-medium" style={{ fontSize: '12px' }}>
          English
        </text>
        <rect x="172" y="34" width="104" height="112" rx="14" className="fill-white dark:fill-[#141C30] stroke-[#F59E0B]/55 dark:stroke-cyan-400/50" strokeWidth="1.8" />
        <text x="224" y="96" textAnchor="middle" className="fill-[#E94B0A] dark:fill-indigo-300 font-display font-bold" style={{ fontSize: '42px' }}>
          अ
        </text>
        <text x="224" y="126" textAnchor="middle" className="fill-[#707987] dark:fill-slate-400 font-medium" style={{ fontSize: '12px' }}>
          हिंदी
        </text>
      </svg>
    );
  }

  if (category === 'kids') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full object-cover bg-[#FAF8F5] dark:bg-[#0B1020]"
        aria-hidden="true"
      >
        <rect width="320" height="180" className="fill-[#FAF8F5] dark:fill-[#0B1020]" />
        {[
          { x: 26, char: 'A', sub: 'Apple' },
          { x: 118, char: 'B', sub: 'Ball' },
          { x: 210, char: 'अ', sub: 'अनार' },
        ].map((item) => (
          <g key={item.char} transform={`translate(${item.x}, 36)`}>
            <rect width="84" height="108" rx="14" className="fill-white dark:fill-[#141C30] stroke-[#F4770B]/55 dark:stroke-cyan-400/50" strokeWidth="1.8" />
            <text x="42" y="60" textAnchor="middle" className="fill-[#F05A0A] dark:fill-cyan-300 font-display font-bold" style={{ fontSize: '38px' }}>
              {item.char}
            </text>
            <text x="42" y="88" textAnchor="middle" className="fill-[#707987] dark:fill-slate-400 font-semibold" style={{ fontSize: '12px' }}>
              {item.sub}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (category === 'math') {
    return (
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full object-cover bg-[#FAF8F5] dark:bg-[#0B1020]"
        aria-hidden="true"
      >
        <rect width="320" height="180" className="fill-[#FAF8F5] dark:fill-[#0B1020]" />
        {[
          { x: 30, y: 26, sym: '+', label: 'Plus' },
          { x: 168, y: 26, sym: '−', label: 'Minus' },
          { x: 30, y: 98, sym: '×', label: 'Multiply' },
          { x: 168, y: 98, sym: '÷', label: 'Divide' },
        ].map((op) => (
          <g key={op.label} transform={`translate(${op.x}, ${op.y})`}>
            <rect width="122" height="58" rx="12" className="fill-white dark:fill-[#141C30] stroke-[#F05A0A]/45 dark:stroke-indigo-400/50" strokeWidth="1.6" />
            <text x="34" y="39" textAnchor="middle" className="fill-[#F05A0A] dark:fill-cyan-300 font-display font-bold" style={{ fontSize: '30px' }}>
              {op.sym}
            </text>
            <text x="84" y="34" textAnchor="middle" className="fill-[#707987] dark:fill-slate-300 font-semibold" style={{ fontSize: '13px' }}>
              {op.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full h-full object-cover bg-[#FAF8F5] dark:bg-[#0B1020]"
      aria-hidden="true"
    >
      <rect width="320" height="180" className="fill-[#FAF8F5] dark:fill-[#0B1020]" />
      <circle
        cx="160"
        cy="90"
        r="56"
        fill="none"
        className="stroke-[#F05A0A]/40 dark:stroke-indigo-500/45"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle
        cx="160"
        cy="90"
        r="34"
        fill="none"
        className="stroke-[#F4770B]/70 dark:stroke-cyan-400/65"
        strokeWidth="1.5"
      />
      <circle cx="160" cy="90" r="10" className="fill-[#F05A0A] dark:fill-indigo-500" fillOpacity="0.85" />
      <circle cx="216" cy="90" r="5" className="fill-[#FFB000] dark:fill-cyan-400" />
      <circle cx="118" cy="124" r="4" className="fill-[#E94B0A] dark:fill-indigo-400" />
    </svg>
  );
}

export function LessonCard({ lesson, onOpen, actionSlot }: LessonCardProps) {
  const { t } = useTranslation();
  const [imgError, setImgError] = useState(false);

  const hasResume =
    typeof lesson.lastOpenedSceneIndex === 'number' && lesson.lastOpenedSceneIndex > 0;

  return (
    <article className="group flex flex-col justify-between bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl overflow-hidden shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <button
          type="button"
          onClick={() => onOpen(lesson.id)}
          className="block w-full aspect-[16/9] overflow-hidden bg-[#FAF8F5] dark:bg-[#0B1020] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A0A] dark:focus-visible:ring-indigo-500"
        >
          {lesson.coverImage && !imgError ? (
            <img
              src={lesson.coverImage}
              alt={lesson.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <ProceduralThumbSvg category={lesson.category} />
          )}
        </button>

        <div className="p-5">
          {/* Unboxed clean typographic metadata with · separators */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#89909B] dark:text-slate-400">
            <span className="font-semibold text-[#F05A0A] dark:text-cyan-400">
              {t(`categories.${lesson.category}`)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t('explore.scenesCount', { count: lesson.scenes.length })}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t('generator.minutes', { count: lesson.durationMinutes })}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t(`difficulty.${lesson.difficulty}`)}</span>
          </div>

          <h3 className="font-display text-lg font-semibold text-[#191919] dark:text-slate-100 mt-2 leading-snug">
            <button
              type="button"
              onClick={() => onOpen(lesson.id)}
              className="text-left hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors"
            >
              {lesson.title}
            </button>
          </h3>

          <p className="text-sm text-[#707987] dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
            {lesson.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 flex items-center justify-between gap-3 border-t border-[#E8E5E2] dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => onOpen(lesson.id)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline whitespace-nowrap"
        >
          <PlayCircle className="w-4 h-4" />
          <span>
            {hasResume
              ? t('explore.continueLesson', { scene: (lesson.lastOpenedSceneIndex ?? 0) + 1 })
              : t('explore.openLesson')}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {actionSlot}
      </div>
    </article>
  );
}
