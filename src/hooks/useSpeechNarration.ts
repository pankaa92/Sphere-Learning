import { useCallback, useEffect, useRef, useState } from 'react';
import type { LessonLanguage } from '../types/lesson';
import {
  getAvailableVoicesForLanguage,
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
      return localStorage.getItem(VOICE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const sentences =
    subtitleSentences && subtitleSentences.length > 0
      ? subtitleSentences
      : splitIntoSentences(narrationScript);

  const sessionTokenRef = useRef<number>(0);
  const speedRef = useRef<number>(speed);
  speedRef.current = speed;
  const onCompleteRef = useRef(onNarrationComplete);
  onCompleteRef.current = onNarrationComplete;
  const selectedVoiceRef = useRef(selectedVoiceURI);
  selectedVoiceRef.current = selectedVoiceURI;

  useEffect(() => {
    if (!supported) return;
    const refreshVoices = () => {
      const list = getAvailableVoicesForLanguage(language);
      setVoices(list);
      if (list.length > 0) {
        const currentMatches = list.some((v) => v.voiceURI === selectedVoiceRef.current);
        if (!currentMatches) {
          const best = selectBestVoice(language);
          if (best) setSelectedVoiceURIState(best.voiceURI);
        }
      }
    };
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices);
    };
  }, [supported, language]);

  // Clean up speech whenever scene changes or unmounts; NEVER auto-play on mount
  useEffect(() => {
    sessionTokenRef.current += 1;
    stopAllSpeech();
    setStatus('idle');
    setActiveSentenceIndex(0);
    return () => {
      sessionTokenRef.current += 1;
      stopAllSpeech();
    };
  }, [sceneId, language]);

  const setSelectedVoiceURI = useCallback((uri: string) => {
    setSelectedVoiceURIState(uri);
    selectedVoiceRef.current = uri;
    try {
      localStorage.setItem(VOICE_STORAGE_KEY, uri);
    } catch {
      // Ignore storage failures
    }
  }, []);

  const speakFromIndex = useCallback(
    (startIndex: number) => {
      if (!supported || sentences.length === 0) return;
      stopAllSpeech();
      const token = ++sessionTokenRef.current;

      const speakNext = (idx: number) => {
        if (token !== sessionTokenRef.current) return;
        if (idx >= sentences.length) {
          setStatus('ended');
          setActiveSentenceIndex(0);
          onCompleteRef.current?.();
          return;
        }

        setActiveSentenceIndex(idx);
        setStatus('playing');

        const utterance = new SpeechSynthesisUtterance(sentences[idx]);
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        utterance.rate = speedRef.current;

        const voice = selectBestVoice(language, selectedVoiceRef.current);
        if (voice) utterance.voice = voice;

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

        utterance.onerror = () => {
          if (token === sessionTokenRef.current) {
            setStatus('idle');
          }
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNext(startIndex);
    },
    [supported, sentences, language],
  );

  const previewVoice = useCallback(
    (voiceURI: string, sampleText: string) => {
      if (!supported) return;
      sessionTokenRef.current += 1;
      stopAllSpeech();
      setStatus('idle');
      const utterance = new SpeechSynthesisUtterance(sampleText);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = speedRef.current;
      const voice = selectBestVoice(language, voiceURI);
      if (voice) utterance.voice = voice;
      window.speechSynthesis.speak(utterance);
    },
    [supported, language],
  );

  const play = useCallback(() => {
    if (!supported) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }
    speakFromIndex(status === 'ended' ? 0 : activeSentenceIndex);
  }, [supported, status, speakFromIndex, activeSentenceIndex]);

  const pause = useCallback(() => {
    if (!supported) return;
    if (status === 'playing') {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [supported, status]);

  const replay = useCallback(() => {
    if (!supported) return;
    speakFromIndex(0);
  }, [supported, speakFromIndex]);

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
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
