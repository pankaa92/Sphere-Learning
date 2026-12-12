import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  Captions,
  CaptionsOff,
  SlidersHorizontal,
  FastForward,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { LessonLanguage } from '../../types/lesson';
import type { NarrationStatus } from '../../hooks/useSpeechNarration';

interface PlaybackControlBarProps {
  currentSceneIndex: number;
  totalScenes: number;
  onPrevScene: () => void;
  onNextScene: () => void;
  onSelectScene: (idx: number) => void;
  animationPlaying: boolean;
  onToggleAnimation: () => void;
  onRestartAnimation: () => void;
  narrationSupported: boolean;
  narrationStatus: NarrationStatus;
  onPlayNarration: () => void;
  onPauseNarration: () => void;
  onReplayNarration: () => void;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  onSelectVoice: (uri: string) => void;
  onPreviewVoice: (uri: string) => void;
  autoAdvance: boolean;
  onToggleAutoAdvance: () => void;
  speed: number;
  onChangeSpeed: (s: number) => void;
  subtitlesVisible: boolean;
  onToggleSubtitles: () => void;
  lessonLanguage: LessonLanguage;
  onChangeLessonLanguage: (lang: LessonLanguage) => void;
}

const SPEEDS = [0.75, 1, 1.25, 1.5];

export function PlaybackControlBar({
  currentSceneIndex,
  totalScenes,
  onPrevScene,
  onNextScene,
  onSelectScene,
  animationPlaying,
  onToggleAnimation,
  onRestartAnimation,
  narrationSupported,
  narrationStatus,
  onPlayNarration,
  onPauseNarration,
  onReplayNarration,
  voices,
  selectedVoiceURI,
  onSelectVoice,
  onPreviewVoice,
  autoAdvance,
  onToggleAutoAdvance,
  speed,
  onChangeSpeed,
  subtitlesVisible,
  onToggleSubtitles,
  lessonLanguage,
  onChangeLessonLanguage,
}: PlaybackControlBarProps) {
  const { t } = useTranslation();
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);
  const voiceMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!voiceMenuOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (voiceMenuRef.current && !voiceMenuRef.current.contains(e.target as Node)) {
        setVoiceMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [voiceMenuOpen]);

  return (
    <div className="bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 rounded-xl px-3 sm:px-4 py-3 space-y-3 shadow-[0_6px_24px_-6px_rgba(25,25,25,0.06)] dark:shadow-none">
      {/* Scene Timeline */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <span className="text-xs font-mono-tech tabular-nums text-[#89909B] dark:text-slate-400 whitespace-nowrap">
          {t('player.sceneLabel', { current: currentSceneIndex + 1, total: totalScenes })}
        </span>
        <div className="flex-1 flex items-center gap-1 sm:gap-1.5">
          {Array.from({ length: totalScenes }, (_, idx) => {
            const active = idx === currentSceneIndex;
            const past = idx < currentSceneIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectScene(idx)}
                aria-label={`Go to scene ${idx + 1}`}
                className="flex-1 py-2 flex items-center group"
              >
                <span
                  className={`h-2 w-full rounded-full transition-colors ${
                    active
                      ? 'bg-[#F05A0A] dark:bg-cyan-400'
                      : past
                        ? 'bg-[#F4770B]/45 dark:bg-cyan-500/40'
                        : 'bg-[#E8E5E2] dark:bg-slate-700 group-hover:bg-[#89909B]/40 dark:group-hover:bg-slate-600'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Row */}
      <div className="flex flex-col md:flex-row md:flex-wrap md:items-center justify-between gap-2.5 sm:gap-3">
        {/* Scene Step + Animation Playback */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onPrevScene}
            disabled={currentSceneIndex === 0}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent text-[#191919] dark:text-slate-100 hover:bg-[#FFF0E5] hover:text-[#F05A0A] dark:hover:bg-slate-700 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <SkipBack className="w-3.5 h-3.5" />
            <span>{t('player.previous')}</span>
          </button>

          <button
            type="button"
            onClick={onNextScene}
            disabled={currentSceneIndex >= totalScenes - 1}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent text-[#191919] dark:text-slate-100 hover:bg-[#FFF0E5] hover:text-[#F05A0A] dark:hover:bg-slate-700 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t('player.next')}</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <div className="h-5 w-px bg-[#E8E5E2] dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* Independent Animation Controls */}
          <span className="text-[11px] font-medium text-[#89909B] dark:text-slate-400 hidden sm:inline whitespace-nowrap">
            {t('player.animation')}:
          </span>
          <button
            type="button"
            onClick={onToggleAnimation}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white transition-colors whitespace-nowrap shrink-0"
          >
            {animationPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{animationPlaying ? t('player.pauseAnimation') : t('player.playAnimation')}</span>
          </button>
          <button
            type="button"
            onClick={onRestartAnimation}
            aria-label={t('player.restartAnimation')}
            className="inline-flex items-center gap-1.5 px-2.5 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent text-[#707987] dark:text-slate-200 hover:bg-[#FFF0E5] hover:text-[#F05A0A] dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t('player.restartAnimation')}</span>
          </button>
        </div>

        {/* Independent Narration + Voice + Auto-Advance + Speed + Subtitles + Language */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-[11px] font-medium text-[#89909B] dark:text-slate-400 hidden sm:inline whitespace-nowrap">
            {t('player.narration')}:
          </span>

          {narrationSupported && (
            <>
              {narrationStatus === 'playing' ? (
                <button
                  type="button"
                  onClick={onPauseNarration}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#191919] hover:bg-[#191919]/90 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>{t('player.pauseNarration')}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onPlayNarration}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#191919] hover:bg-[#191919]/90 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>
                    {narrationStatus === 'paused'
                      ? t('player.resumeNarration')
                      : t('player.playNarration')}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={onReplayNarration}
                aria-label={t('player.replayNarration')}
                className="inline-flex items-center gap-1 px-2.5 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent text-[#707987] dark:text-slate-200 hover:bg-[#FFF0E5] hover:text-[#F05A0A] dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">{t('player.replayNarration')}</span>
              </button>

              {/* Narrator Voice Picker Popover */}
              <div className="relative" ref={voiceMenuRef}>
                <button
                  type="button"
                  onClick={() => setVoiceMenuOpen((v) => !v)}
                  aria-expanded={voiceMenuOpen}
                  aria-label={t('player.voiceLabel')}
                  className={`inline-flex items-center gap-1.5 px-2.5 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    voiceMenuOpen
                      ? 'bg-[#FFF0E5] border-[#F05A0A]/40 text-[#F05A0A] dark:bg-indigo-500/15 dark:border-indigo-500/40 dark:text-cyan-300'
                      : 'bg-[#FAF8F5] dark:bg-slate-800 border-[#E8E5E2] dark:border-transparent text-[#707987] dark:text-slate-200 hover:bg-[#FFF0E5] hover:text-[#F05A0A] dark:hover:bg-slate-700'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">{t('player.voiceLabel')}</span>
                </button>

                {voiceMenuOpen && (
                  <div className="fixed inset-x-3 bottom-20 sm:inset-auto sm:absolute sm:right-0 sm:bottom-full sm:mb-2 sm:w-72 p-3 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-700 shadow-xl z-50 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#191919] dark:text-slate-100">
                        {t('player.voiceLabel')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onPreviewVoice(selectedVoiceURI)}
                        className="text-[11px] font-semibold text-[#F05A0A] dark:text-cyan-300 hover:underline whitespace-nowrap"
                      >
                        {t('player.voicePreview')}
                      </button>
                    </div>

                    {voices.length === 0 ? (
                      <p className="text-xs text-[#707987] dark:text-slate-400">
                        {t('player.noVoices')}
                      </p>
                    ) : (
                      <div className="max-h-44 overflow-y-auto space-y-1 pr-1" role="radiogroup" aria-label={t('player.voiceLabel')}>
                        {voices.slice(0, 12).map((voice) => {
                          const selected = voice.voiceURI === selectedVoiceURI;
                          return (
                            <button
                              key={voice.voiceURI}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => {
                                onSelectVoice(voice.voiceURI);
                                onPreviewVoice(voice.voiceURI);
                              }}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                                selected
                                  ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-500/20 dark:text-cyan-300 font-semibold'
                                  : 'text-[#191919] dark:text-slate-200 hover:bg-[#FAF8F5] dark:hover:bg-slate-800'
                              }`}
                            >
                              <span className="truncate">{voice.name}</span>
                              <span className="text-[10px] font-mono-tech text-[#89909B] shrink-0">
                                {voice.lang}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Guided Auto-Advance Toggle */}
              <button
                type="button"
                onClick={onToggleAutoAdvance}
                aria-pressed={autoAdvance}
                className={`inline-flex items-center gap-1.5 px-2.5 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  autoAdvance
                    ? 'bg-[#FFF0E5] text-[#F05A0A] border border-[#F05A0A]/30 dark:bg-indigo-500/15 dark:border-cyan-500/30 dark:text-cyan-300'
                    : 'bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent text-[#707987] dark:text-slate-400 hover:text-[#191919]'
                }`}
              >
                <FastForward className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">
                  {autoAdvance ? t('player.autoAdvanceOn') : t('player.autoAdvanceOff')}
                </span>
              </button>
            </>
          )}

          {/* Subtitles toggle */}
          <button
            type="button"
            onClick={onToggleSubtitles}
            className={`inline-flex items-center gap-1.5 px-2.5 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              subtitlesVisible
                ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-indigo-500/15 dark:text-cyan-300'
                : 'bg-[#FAF8F5] dark:bg-slate-800 text-[#707987] dark:text-slate-400'
            }`}
          >
            {subtitlesVisible ? (
              <Captions className="w-3.5 h-3.5" />
            ) : (
              <CaptionsOff className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {subtitlesVisible ? t('player.subtitlesOn') : t('player.subtitlesOff')}
            </span>
          </button>

          {/* Speed selector */}
          <select
            aria-label={t('player.speed')}
            value={speed}
            onChange={(e) => onChangeSpeed(Number(e.target.value))}
            className="px-2.5 min-h-[40px] sm:min-h-0 py-2 rounded-lg text-xs font-mono-tech tabular-nums bg-[#FAF8F5] dark:bg-slate-800 text-[#191919] dark:text-slate-100 border border-[#E8E5E2] dark:border-transparent focus:outline-none focus:ring-2 focus:ring-[#F05A0A] dark:focus:ring-indigo-500"
          >
            {SPEEDS.map((s) => (
              <option key={s} value={s}>
                {s}x
              </option>
            ))}
          </select>

          {/* Independent Lesson Language selector */}
          <div className="flex items-center p-0.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-800 border border-[#E8E5E2] dark:border-transparent">
            <button
              type="button"
              onClick={() => onChangeLessonLanguage('en')}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                lessonLanguage === 'en'
                  ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-[#141C30] dark:text-slate-100 shadow-xs'
                  : 'text-[#707987] dark:text-slate-400'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLessonLanguage('hi')}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                lessonLanguage === 'hi'
                  ? 'bg-[#FFF0E5] text-[#F05A0A] dark:bg-[#141C30] dark:text-slate-100 shadow-xs'
                  : 'text-[#707987] dark:text-slate-400'
              }`}
            >
              हिं
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
