import { useCallback, useEffect, useRef, useState } from 'react';
import type { LessonLanguage } from '../types/lesson';
import {
  getAvailableVoicesForLanguage,
  isKnownFemaleVoice,
  isSpeechSynthesisSupported,
  selectBestVoice,
  splitIntoSentences,
  stopAllSpeech,
} from '../services/speech/speechService';

export type NarrationStatus = 'idle' | 'playing' | 'paused' | 'ended';

interface UseSpeechNarrationOptions {
  sceneId: string;
  narrationScript: string;
  subtitleSentences: string[];
  language: LessonLanguage;
  initialSpeed?: number;
  onNarrationComplete?: () => void;
}

const VOICE_STORAGE_KEY = 'learnsphere_preferred_voice_uri';
const VOICE_USER_CHOSEN_KEY = 'learnsphere_voice_user_chosen';

export function useSpeechNarration({
  sceneId,
  narrationScript,
  subtitleSentences,
  language,
  initialSpeed = 1,
  onNarrationComplete,
}: UseSpeechNarrationOptions) {
  const supported = isSpeechSynthesisSupported();
  const [status, setStatus] = useState<NarrationStatus>('idle');
  const [speed, setSpeed] = useState<number>(initialSpeed);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number>(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURIState] = useState<string>(() => {
    try {
      const manuallyChosen = localStorage.getItem(VOICE_USER_CHOSEN_KEY) === '1';
      return manuallyChosen ? localStorage.getItem(VOICE_STORAGE_KEY) || '' : '';
    } catch {
      return '';
    }
  });

  const sentences =
    subtitleSentences && subtitleSentences.length > 0
      ? subtitleSentences.flatMap((s) => splitIntoSentences(s))
      : splitIntoSentences(narrationScript);

  const sessionTokenRef = useRef<number>(0);
  const speedRef = useRef<number>(speed);
  speedRef.current = speed;
  const onCompleteRef = useRef(onNarrationComplete);
  onCompleteRef.current = onNarrationComplete;
  const selectedVoiceRef = useRef(selectedVoiceURI);
  selectedVoiceRef.current = selectedVoiceURI;
  // Retain active SpeechSynthesisUtterance reference to prevent mobile/Chrome GC from dropping `onend`
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const interruptTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!supported) return;
    const refreshVoices = () => {
      const list = getAvailableVoicesForLanguage(language);
      setVoices(list);
      if (list.length > 0) {
        let manuallyChosen = false;
        try {
          manuallyChosen = localStorage.getItem(VOICE_USER_CHOSEN_KEY) === '1';
        } catch {
          manuallyChosen = false;
        }
        const currentMatches =
          manuallyChosen && list.some((v) => v.voiceURI === selectedVoiceRef.current);
        if (!currentMatches) {
          const best = selectBestVoice(language);
          if (best) {
            setSelectedVoiceURIState(best.voiceURI);
            selectedVoiceRef.current = best.voiceURI;
          }
        }
      }
    };

    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    // iOS Safari and Android WebView sometimes populate voices asynchronously without firing voiceschanged
    const pollA = window.setTimeout(refreshVoices, 250);
    const pollB = window.setTimeout(refreshVoices, 900);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
      window.clearTimeout(pollA);
      window.clearTimeout(pollB);
    };
  }, [supported, language]);

  // Clean up speech whenever scene changes or unmounts; NEVER auto-play on mount
  useEffect(() => {
    sessionTokenRef.current += 1;
    if (interruptTimerRef.current !== null) {
      window.clearTimeout(interruptTimerRef.current);
      interruptTimerRef.current = null;
    }
    activeUtteranceRef.current = null;
    stopAllSpeech();
    setStatus('idle');
    setActiveSentenceIndex(0);
    return () => {
      sessionTokenRef.current += 1;
      if (interruptTimerRef.current !== null) {
        window.clearTimeout(interruptTimerRef.current);
        interruptTimerRef.current = null;
      }
      activeUtteranceRef.current = null;
      stopAllSpeech();
    };
  }, [sceneId, language]);

  const setSelectedVoiceURI = useCallback((uri: string) => {
    setSelectedVoiceURIState(uri);
    selectedVoiceRef.current = uri;
    try {
      localStorage.setItem(VOICE_STORAGE_KEY, uri);
      localStorage.setItem(VOICE_USER_CHOSEN_KEY, '1');
    } catch {
      // Ignore storage failures
    }
  }, []);

  const speakFromIndex = useCallback(
    (startIndex: number) => {
      if (!supported || sentences.length === 0) return;

      if (interruptTimerRef.current !== null) {
        window.clearTimeout(interruptTimerRef.current);
        interruptTimerRef.current = null;
      }

      const wasActive =
        window.speechSynthesis.speaking ||
        window.speechSynthesis.pending ||
        window.speechSynthesis.paused;

      if (wasActive) {
        stopAllSpeech();
      }

      const token = ++sessionTokenRef.current;

      const speakNext = (idx: number) => {
        if (token !== sessionTokenRef.current) return;
        if (idx >= sentences.length) {
          activeUtteranceRef.current = null;
          setStatus('ended');
          setActiveSentenceIndex(0);
          onCompleteRef.current?.();
          return;
        }

        setActiveSentenceIndex(idx);
        setStatus('playing');

        const utterance = new SpeechSynthesisUtterance(sentences[idx]);
        activeUtteranceRef.current = utterance;
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        utterance.rate = speedRef.current;

        const voice = selectBestVoice(language, selectedVoiceRef.current);
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang || utterance.lang;
          // Keep known female voices natural; slightly brighten generic fallback voices
          utterance.pitch = isKnownFemaleVoice(voice) ? 1.0 : 1.08;
        } else {
          utterance.pitch = 1.08;
        }

        utterance.onboundary = () => {
          if (token === sessionTokenRef.current) {
            setActiveSentenceIndex(idx);
          }
        };

        utterance.onend = () => {
          if (token === sessionTokenRef.current) {
            speakNext(idx + 1);
          }
        };

        utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
          // Ignore intentional cancellations triggered by switching scenes or pausing
          if (event?.error === 'canceled' || event?.error === 'interrupted') {
            return;
          }
          if (token === sessionTokenRef.current) {
            activeUtteranceRef.current = null;
            setStatus('idle');
          }
        };

        // Ensure Chrome paused queues are cleared cleanly before speaking
        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        } catch {
          // Ignore
        }
        window.speechSynthesis.speak(utterance);
      };

      // Only defer slightly if interrupting active speech (fixes Android Chrome cancel+speak race),
      // while speaking synchronously on initial tap so iOS Safari grants user-gesture audio unlock.
      if (wasActive) {
        interruptTimerRef.current = window.setTimeout(() => {
          interruptTimerRef.current = null;
          speakNext(startIndex);
        }, 50);
      } else {
        speakNext(startIndex);
      }
    },
    [supported, sentences, language],
  );

  const previewVoice = useCallback(
    (voiceURI: string, sampleText: string) => {
      if (!supported) return;
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;
      const wasActive =
        window.speechSynthesis.speaking ||
        window.speechSynthesis.pending ||
        window.speechSynthesis.paused;
      if (wasActive) stopAllSpeech();
      setStatus('idle');

      const runPreview = () => {
        if (token !== sessionTokenRef.current) return;
        const utterance = new SpeechSynthesisUtterance(sampleText);
        activeUtteranceRef.current = utterance;
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        utterance.rate = speedRef.current;
        const voice = selectBestVoice(language, voiceURI);
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang || utterance.lang;
          utterance.pitch = isKnownFemaleVoice(voice) ? 1.0 : 1.08;
        }
        utterance.onend = () => {
          if (token === sessionTokenRef.current) {
            activeUtteranceRef.current = null;
          }
        };
        window.speechSynthesis.speak(utterance);
      };

      if (wasActive) {
        window.setTimeout(runPreview, 50);
      } else {
        runPreview();
      }
    },
    [supported, language],
  );

  const play = useCallback(() => {
    if (!supported) return;
    // Always re-speak from current activeSentenceIndex rather than relying on
    // speechSynthesis.resume(), which silently drops audio on Android Chrome and iOS Safari.
    speakFromIndex(status === 'ended' ? 0 : activeSentenceIndex);
  }, [supported, status, speakFromIndex, activeSentenceIndex]);

  const pause = useCallback(() => {
    if (!supported) return;
    if (status === 'playing') {
      sessionTokenRef.current += 1;
      activeUtteranceRef.current = null;
      stopAllSpeech();
      setStatus('paused');
    }
  }, [supported, status]);

  const replay = useCallback(() => {
    if (!supported) return;
    speakFromIndex(0);
  }, [supported, speakFromIndex]);

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    if (interruptTimerRef.current !== null) {
      window.clearTimeout(interruptTimerRef.current);
      interruptTimerRef.current = null;
    }
    activeUtteranceRef.current = null;
    stopAllSpeech();
    setStatus('idle');
    setActiveSentenceIndex(0);
  }, []);

  const jumpToSentence = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, sentences.length - 1));
      setActiveSentenceIndex(clamped);
      if (status === 'playing') {
        speakFromIndex(clamped);
      }
    },
    [sentences.length, status, speakFromIndex],
  );

  const changeSpeed = useCallback(
    (nextSpeed: number) => {
      setSpeed(nextSpeed);
      speedRef.current = nextSpeed;
      if (status === 'playing') {
        speakFromIndex(activeSentenceIndex);
      }
    },
    [status, activeSentenceIndex, speakFromIndex],
  );

  return {
    supported,
    status,
    speed,
    setSpeed: changeSpeed,
    sentences,
    activeSentenceIndex,
    currentSubtitle: sentences[activeSentenceIndex] ?? sentences[0] ?? '',
    voices,
    selectedVoiceURI,
    setSelectedVoiceURI,
    previewVoice,
    jumpToSentence,
    play,
    pause,
    replay,
    stop,
  };
}
