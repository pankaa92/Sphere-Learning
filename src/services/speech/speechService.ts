import type { LessonLanguage } from '../../types/lesson';

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function splitIntoSentences(text: string): string[] {
  if (!text) return [];
  const raw = text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return raw.length > 0 ? raw : [text.trim()];
}

export function getAvailableVoicesForLanguage(language: LessonLanguage): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  const prefix = language === 'hi' ? 'hi' : 'en';
  const matched = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  return matched.length > 0 ? matched : voices;
}

export function selectBestVoice(
  language: LessonLanguage,
  preferredVoiceURI?: string,
): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;

  if (preferredVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (exact) return exact;
  }

  const targetPrefix = language === 'hi' ? 'hi' : 'en';
  const langMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(targetPrefix));
  if (langMatches.length > 0) {
    const preferred = langMatches.find(
      (v) =>
        v.name.toLowerCase().includes('natural') ||
        v.name.toLowerCase().includes('google') ||
        v.localService,
    );
    return preferred ?? langMatches[0];
  }

  return voices[0] ?? null;
}

export function stopAllSpeech(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}
