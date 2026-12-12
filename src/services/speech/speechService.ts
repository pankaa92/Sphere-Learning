import type { LessonLanguage } from '../../types/lesson';

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Splits narration scripts into sentence chunks capped at ~220 characters so
 * mobile Chrome/Safari speech engines never hit utterance length cutoffs.
 */
export function splitIntoSentences(text: string): string[] {
  if (!text) return [];
  const raw = text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const base = raw.length > 0 ? raw : [text.trim()];

  const bounded: string[] = [];
  for (const sentence of base) {
    if (sentence.length <= 220) {
      bounded.push(sentence);
      continue;
    }
    const clauses = sentence
      .split(/(?<=[,;:])\s+/)
      .map((c) => c.trim())
      .filter(Boolean);
    let current = '';
    for (const clause of clauses) {
      if (current && current.length + clause.length + 1 > 220) {
        bounded.push(current);
        current = clause;
      } else {
        current = current ? `${current} ${clause}` : clause;
      }
    }
    if (current) bounded.push(current);
  }
  return bounded;
}

const FEMALE_VOICE_HINTS = [
  'female',
  'woman',
  'girl',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'fiona',
  'veena',
  'lekha',
  'kalpana',
  'heera',
  'swara',
  'aria',
  'jenny',
  'zira',
  'susan',
  'hazel',
  'libby',
  'sonia',
  'natasha',
  'clara',
  'ava',
  'allison',
  'kate',
  'serena',
  'catherine',
  'sara',
  'emma',
  'amy',
  'joanna',
  'salli',
  'ivy',
  'kimberly',
  'kendra',
  'nicole',
  'raveena',
  'aditi',
  'kajal',
  'ananya',
  'neerja',
  'shruti',
  'priya',
  'meera',
  'nicky',
  'stephanie',
  'susan',
  'google us english',
  'google uk english female',
  'google हिन्दी',
];

const MALE_VOICE_HINTS = [
  'male',
  'man',
  'david',
  'mark',
  'george',
  'daniel',
  'rishi',
  'madhur',
  'prabhat',
  'hemant',
  'ryan',
  'guy',
  'christopher',
  'eric',
  'roger',
  'steffan',
  'alex',
  'fred',
  'oliver',
  'arthur',
  'thomas',
  'aaron',
  'reed',
  'evan',
  'matthew',
  'justin',
  'joey',
  'russell',
  'google uk english male',
];

function containsWordOrPhrase(haystack: string, needle: string): boolean {
  if (needle.includes(' ')) return haystack.includes(needle);
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z\\u0900-\\u097f])${escaped}([^a-z\\u0900-\\u097f]|$)`, 'i').test(
    haystack,
  );
}

export function isKnownFemaleVoice(voice: SpeechSynthesisVoice): boolean {
  const signature = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  if (FEMALE_VOICE_HINTS.some((hint) => containsWordOrPhrase(signature, hint))) {
    return true;
  }
  return false;
}

export function scoreVoiceForNarration(
  voice: SpeechSynthesisVoice,
  language: LessonLanguage,
): number {
  const sig = `${voice.name} ${voice.voiceURI}`.toLowerCase();
  const langLower = voice.lang.toLowerCase();
  const targetPrefix = language === 'hi' ? 'hi' : 'en';

  let score = 0;

  if (langLower.startsWith(targetPrefix)) {
    score += 50;
  }
  if (language === 'en' && (langLower === 'en-us' || langLower === 'en-gb' || langLower === 'en-in')) {
    score += 10;
  }
  if (language === 'hi' && langLower === 'hi-in') {
    score += 15;
  }

  // Strongly prioritize female voices by default
  const isFemale = FEMALE_VOICE_HINTS.some((hint) => containsWordOrPhrase(sig, hint));
  const isMale = MALE_VOICE_HINTS.some((hint) => containsWordOrPhrase(sig, hint));

  if (isFemale && !isMale) {
    score += 120;
  } else if (isMale && !isFemale) {
    score -= 90;
  }

  // Quality cues (natural / enhanced / neural / Google voices)
  if (sig.includes('natural') || sig.includes('neural') || sig.includes('enhanced') || sig.includes('premium')) {
    score += 24;
  }
  if (sig.includes('google') || sig.includes('microsoft')) {
    score += 14;
  }
  if (voice.localService) {
    score += 6;
  }

  return score;
}

export function getAvailableVoicesForLanguage(language: LessonLanguage): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  const prefix = language === 'hi' ? 'hi' : 'en';
  const matched = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const pool = matched.length > 0 ? matched : voices;

  return [...pool].sort(
    (a, b) => scoreVoiceForNarration(b, language) - scoreVoiceForNarration(a, language),
  );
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

  const ranked = getAvailableVoicesForLanguage(language);
  return ranked[0] ?? voices[0] ?? null;
}

export function stopAllSpeech(): void {
  if (!isSpeechSynthesisSupported()) return;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending || window.speechSynthesis.paused) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore browser speech cancellation quirks
  }
}
