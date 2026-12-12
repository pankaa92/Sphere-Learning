import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Download,
  Pause,
  Volume2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Lesson, LessonLanguage } from '../../types/lesson';
import { useTheme } from '../../contexts/ThemeContext';
import { useSpeechNarration } from '../../hooks/useSpeechNarration';
import {
  exportLessonAsJson,
  loadLessonById,
  recordSceneProgress,
  saveLessonCopy,
} from '../../services/lessons/lessonService';
import { localizeDemoLesson } from '../../data/demoLessons';
import { HybridVisualEngine } from '../../engines/visualization/HybridVisualEngine';
import { SceneSidebar } from '../../components/lesson-player/SceneSidebar';
import { ExplanationPanel } from '../../components/lesson-player/ExplanationPanel';
import { PlaybackControlBar } from '../../components/controls/PlaybackControlBar';

interface LessonPlayerPageProps {
  lessonId: string;
  onNavigateBack: () => void;
}

export function LessonPlayerPage({ lessonId, onNavigateBack }: LessonPlayerPageProps) {
  const { t } = useTranslation();
  const { reducedMotion } = useTheme();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [completedSceneIds, setCompletedSceneIds] = useState<string[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  // Mobile collapsible scene drawer
  const [mobileScenesOpen, setMobileScenesOpen] = useState(false);

  // Independent Animation & Guided Playback State
  const [animationPlaying, setAnimationPlaying] = useState(true);
  const [restartKey, setRestartKey] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [subtitlesVisible, setSubtitlesVisible] = useState(true);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [lessonLanguage, setLessonLanguage] = useState<LessonLanguage>('en');
  const pendingAutoNarrateRef = useRef(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadLessonById(lessonId, 'en').then((loaded) => {
      if (!active) return;
      if (loaded) {
        setLesson(loaded);
        setLessonLanguage(loaded.language);
        const startIdx = Math.min(
          loaded.lastOpenedSceneIndex ?? 0,
          Math.max(loaded.scenes.length - 1, 0),
        );
        setActiveSceneIndex(startIdx);
        setCompletedSceneIds(loaded.completedSceneIds ?? []);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [lessonId]);

  const activeLesson = lesson
    ? lesson.isDemo
      ? localizeDemoLesson(lesson, lessonLanguage)
      : lesson
    : null;

  const activeScene = activeLesson?.scenes[activeSceneIndex];
  const nextScene =
    activeLesson && activeSceneIndex < activeLesson.scenes.length - 1
      ? activeLesson.scenes[activeSceneIndex + 1]
      : undefined;

  // Record last opened scene in IndexedDB
  useEffect(() => {
    if (!activeLesson || !activeScene) return;
    recordSceneProgress(activeLesson, activeSceneIndex);
  }, [activeLesson?.id, activeSceneIndex]);

  const handleGuidedNext = useCallback(() => {
    if (!autoAdvance || !activeLesson) return;
    if (activeSceneIndex < activeLesson.scenes.length - 1) {
      pendingAutoNarrateRef.current = true;
      setActiveSceneIndex((idx) => idx + 1);
      setRestartKey((k) => k + 1);
    }
  }, [autoAdvance, activeLesson, activeSceneIndex]);

  // Independent Speech Narration (NEVER auto-plays on load or manual scene change)
  const narration = useSpeechNarration({
    sceneId: activeScene?.id ?? 'none',
    narrationScript: activeScene?.narrationScript ?? '',
    subtitleSentences: activeScene?.subtitleSentences ?? [],
    language: lessonLanguage,
    initialSpeed: playbackSpeed,
    onNarrationComplete: handleGuidedNext,
  });

  // Continue narration automatically ONLY when triggered by guided auto-advance between scenes
  useEffect(() => {
    if (pendingAutoNarrateRef.current && activeScene) {
      pendingAutoNarrateRef.current = false;
      const timer = setTimeout(() => {
        narration.replay();
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [activeScene?.id]);

  const handleSpeedChange = (nextSpeed: number) => {
    setPlaybackSpeed(nextSpeed);
    narration.setSpeed(nextSpeed);
  };

  const handleSelectScene = useCallback(
    (index: number) => {
      pendingAutoNarrateRef.current = false;
      narration.stop();
      setActiveSceneIndex(index);
      setRestartKey((k) => k + 1);
      setMobileScenesOpen(false);
    },
    [narration],
  );

  const handleMarkComplete = () => {
    if (!activeLesson || !activeScene) return;
    const next = Array.from(new Set([...completedSceneIds, activeScene.id]));
    setCompletedSceneIds(next);
    recordSceneProgress(activeLesson, activeSceneIndex, activeScene.id);
  };

  const handleSaveCopy = async () => {
    if (!activeLesson) return;
    await saveLessonCopy(activeLesson);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  // Keyboard navigation: Space (play/pause animation), Left/Right arrows (scenes)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === ' ' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        setAnimationPlaying((p) => !p);
      } else if (
        e.key === 'ArrowRight' &&
        activeLesson &&
        activeSceneIndex < activeLesson.scenes.length - 1
      ) {
        handleSelectScene(activeSceneIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeSceneIndex > 0) {
        handleSelectScene(activeSceneIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLesson, activeSceneIndex, handleSelectScene]);

  if (loading) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-4">
        <div className="h-8 w-52 rounded-lg bg-[#E8E5E2] dark:bg-slate-800 animate-pulse" />
        <div className="h-[460px] rounded-xl bg-[#E8E5E2] dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  if (!activeLesson || !activeScene) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center space-y-4">
        <p className="text-[#707987] dark:text-slate-300">Lesson not found.</p>
        <button
          type="button"
          onClick={onNavigateBack}
          className="px-4 py-2 rounded-lg bg-[#F05A0A] hover:bg-[#E94B0A] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
        >
          {t('player.backToExplore')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-5 space-y-3.5 sm:space-y-4">
      {/* Top Player Utility Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onNavigateBack}
          className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 px-1 text-sm font-medium text-[#707987] dark:text-slate-300 hover:text-[#F05A0A] dark:hover:text-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('player.backToExplore')}</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden md:inline text-xs text-[#89909B] dark:text-slate-400">
            {t('player.shortcutsHint')}
          </span>

          <button
            type="button"
            onClick={handleSaveCopy}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] sm:min-h-0 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] dark:hover:border-indigo-500 transition-colors"
          >
            {savedNotice ? (
              <BookmarkCheck className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Bookmark className="w-3.5 h-3.5 text-[#F05A0A] dark:text-indigo-500" />
            )}
            <span>{savedNotice ? t('player.savedInLibrary') : t('player.saveToLibrary')}</span>
          </button>

          <button
            type="button"
            onClick={() => exportLessonAsJson(activeLesson)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] sm:min-h-0 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-[#191919] dark:text-slate-200 hover:border-[#F05A0A] dark:hover:border-indigo-500 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#F05A0A] dark:text-cyan-500" />
            <span className="hidden sm:inline">{t('myLessons.exportJson')}</span>
            <span className="sm:hidden">JSON</span>
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Scene Switcher */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileScenesOpen((v) => !v)}
          className="w-full min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 text-xs sm:text-sm font-semibold text-[#191919] dark:text-slate-100"
        >
          <span className="min-w-0 flex-1 text-left truncate">
            {activeLesson.title} · {t('player.sceneLabel', { current: activeSceneIndex + 1, total: activeLesson.scenes.length })}
          </span>
          {mobileScenesOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
        </button>
        {mobileScenesOpen && (
          <div className="mt-2">
            <SceneSidebar
              lessonTitle={activeLesson.title}
              scenes={activeLesson.scenes}
              activeIndex={activeSceneIndex}
              completedSceneIds={completedSceneIds}
              onSelectScene={handleSelectScene}
            />
          </div>
        )}
      </div>

      {/* Main 3-Column Player Workspace */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch">
        {/* LEFT: Desktop Scene List */}
        <div className="hidden lg:flex">
          <SceneSidebar
            lessonTitle={activeLesson.title}
            scenes={activeLesson.scenes}
            activeIndex={activeSceneIndex}
            completedSceneIds={completedSceneIds}
            onSelectScene={handleSelectScene}
          />
        </div>

        {/* CENTER: Visual Stage + Synchronized Interactive Subtitles */}
        <div className="flex-1 min-w-0 flex flex-col gap-3">
          <div className="flex-1 min-h-[280px] sm:min-h-[360px] md:min-h-[440px]">
            <HybridVisualEngine
              sceneId={activeScene.id}
              sceneTitle={activeScene.title}
              sceneOrder={activeSceneIndex + 1}
              totalScenes={activeLesson.scenes.length}
              templateId={activeScene.templateId}
              visualData={activeScene.visualData}
              isPlaying={animationPlaying}
              speed={playbackSpeed}
              restartKey={restartKey}
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Synchronized Subtitle Strip with Interactive Sentence Seek */}
          {subtitlesVisible && (
            <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#141C30] border border-[#E8E5E2] dark:border-slate-800 shadow-[0_4px_16px_-4px_rgba(25,25,25,0.04)] dark:shadow-none space-y-2">
              {!narration.supported && (
                <p className="text-[11px] text-[#F05A0A] dark:text-amber-300 text-center">
                  {t('player.voiceUnavailable')}
                </p>
              )}
              <p className="text-sm text-[#191919] dark:text-slate-100 leading-relaxed text-center font-medium">
                {narration.currentSubtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {narration.supported && (
                  <button
                    type="button"
                    onClick={narration.status === 'playing' ? narration.pause : narration.play}
                    className="lg:hidden inline-flex items-center gap-1.5 px-3 min-h-[36px] py-1.5 rounded-lg text-xs font-semibold bg-[#191919] hover:bg-[#191919]/90 dark:bg-cyan-600 dark:hover:bg-cyan-500 text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {narration.status === 'playing' ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>{t('player.pauseNarration')}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {narration.status === 'paused'
                            ? t('player.resumeNarration')
                            : t('player.playNarration')}
                        </span>
                      </>
                    )}
                  </button>
                )}

                {narration.sentences.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {narration.sentences.map((_, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => narration.jumpToSentence(sIdx)}
                        aria-label={t('player.sentenceCounter', {
                          current: sIdx + 1,
                          total: narration.sentences.length,
                        })}
                        className={`h-1.5 rounded-full transition-all ${
                          sIdx === narration.activeSentenceIndex
                            ? 'w-5 bg-[#F05A0A] dark:bg-cyan-400'
                            : 'w-2 bg-[#E8E5E2] dark:bg-slate-700 hover:bg-[#F4770B]/60'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {narration.status === 'idle' && narration.supported && (
                  <p className="text-[11px] text-[#89909B] dark:text-slate-400 text-center">
                    {t('player.narrationPrompt')}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Explanation, Story Analogy Mode, Knowledge Check & Up Next */}
        <ExplanationPanel
          scene={activeScene}
          isCompleted={completedSceneIds.includes(activeScene.id)}
          onMarkComplete={handleMarkComplete}
          nextSceneTitle={nextScene?.title}
          onGoNextScene={
            nextScene ? () => handleSelectScene(activeSceneIndex + 1) : undefined
          }
        />
      </div>

      {/* BOTTOM: Independent Playback Control Bar */}
      <PlaybackControlBar
        currentSceneIndex={activeSceneIndex}
        totalScenes={activeLesson.scenes.length}
        onPrevScene={() => handleSelectScene(Math.max(0, activeSceneIndex - 1))}
        onNextScene={() =>
          handleSelectScene(Math.min(activeLesson.scenes.length - 1, activeSceneIndex + 1))
        }
        onSelectScene={handleSelectScene}
        animationPlaying={animationPlaying}
        onToggleAnimation={() => setAnimationPlaying((p) => !p)}
        onRestartAnimation={() => {
          setAnimationPlaying(true);
          setRestartKey((k) => k + 1);
        }}
        narrationSupported={narration.supported}
        narrationStatus={narration.status}
        onPlayNarration={narration.play}
        onPauseNarration={narration.pause}
        onReplayNarration={narration.replay}
        voices={narration.voices}
        selectedVoiceURI={narration.selectedVoiceURI}
        onSelectVoice={narration.setSelectedVoiceURI}
        onPreviewVoice={(uri) => narration.previewVoice(uri, t('player.voiceSampleText'))}
        autoAdvance={autoAdvance}
        onToggleAutoAdvance={() => setAutoAdvance((v) => !v)}
        speed={playbackSpeed}
        onChangeSpeed={handleSpeedChange}
        subtitlesVisible={subtitlesVisible}
        onToggleSubtitles={() => setSubtitlesVisible((v) => !v)}
        lessonLanguage={lessonLanguage}
        onChangeLessonLanguage={setLessonLanguage}
      />
    </div>
  );
}
