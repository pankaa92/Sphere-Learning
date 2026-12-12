import type { Lesson, LessonLanguage } from '../../types/lesson';
import { DEMO_LESSONS, localizeDemoLesson } from '../../data/demoLessons';
import { getSavedLessonsStrict } from '../storage/db';

export class LessonSearchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LessonSearchError';
  }
}

export type MatchType = 'exact' | 'strong' | 'related';

export interface LessonMatchResult {
  lesson: Lesson;
  score: number;
  matchType: MatchType;
  source: 'library' | 'builtin';
  matchedTerms: string[];
}

export interface SmartSearchOptions {
  language?: LessonLanguage;
  similarityThreshold?: number;
  exactThreshold?: number;
  strongThreshold?: number;
  maxResults?: number;
}

export interface SmartSearchResponse {
  query: string;
  matches: LessonMatchResult[];
  searchedCount: number;
  hasExactOrStrongMatch: boolean;
}

export const DEFAULT_SEARCH_OPTIONS: Required<SmartSearchOptions> = {
  language: 'en',
  similarityThreshold: 0.36,
  exactThreshold: 0.85,
  strongThreshold: 0.56,
  maxResults: 5,
};

const STOP_WORDS = new Set([
  'how',
  'what',
  'why',
  'when',
  'where',
  'who',
  'which',
  'is',
  'are',
  'was',
  'were',
  'do',
  'does',
  'did',
  'can',
  'could',
  'the',
  'a',
  'an',
  'to',
  'of',
  'in',
  'on',
  'at',
  'for',
  'with',
  'and',
  'or',
  'by',
  'from',
  'into',
  'about',
  'vs',
  'work',
  'works',
  'working',
  'explain',
  'explained',
  'understand',
  'learn',
  'intro',
  'introduction',
  'basics',
  'basic',
  'overview',
  'guide',
  'tutorial',
  'lesson',
  'lessons',
  'technology',
  'tech',
  'system',
  'systems',
  'concept',
  'concepts',
  'behind',
  'really',
  'actually',
  'modern',
  // Hindi common filler words
  'कैसे',
  'क्या',
  'क्यों',
  'कब',
  'काम',
  'करता',
  'करती',
  'करते',
  'है',
  'हैं',
  'के',
  'की',
  'का',
  'को',
  'में',
  'से',
  'और',
  'या',
  'पर',
  'समझें',
  'जानें',
  'परिचय',
  'तकनीक',
]);

// High-precision semantic concept clusters for matching domain paraphrases
// without triggering false positives on generic words.
const CONCEPT_CLUSTERS: Record<string, string[]> = {
  llm: ['llm', 'chatgpt', 'gpt', 'transformer', 'attention', 'token', 'tokenization', 'language', 'prompt', 'rlhf'],
  rag: ['rag', 'retrieval', 'embedding', 'vector', 'semantic', 'hnsw', 'chunking', 'grounding'],
  agents: ['agent', 'agents', 'mcp', 'react', 'tool', 'autonomous', 'orchestration'],
  finetuning: ['finetune', 'finetuning', 'lora', 'qlora', 'adapter', 'quantization', 'dpo', 'weights'],
  gps: ['gps', 'trilateration', 'navigation', 'atomic', 'positioning', 'gnss', 'satnav'],
  satellite: ['satellite', 'satellites', 'transponder', 'uplink', 'downlink', 'leo', 'geo', 'geostationary', 'उपग्रह'],
  internet: ['internet', 'dns', 'tcp', 'ip', 'http', 'https', 'tls', 'routing', 'packet', 'fiber', 'इंटरनेट'],
  api: ['api', 'gateway', 'redis', 'cache', 'caching', 'load', 'balancer', 'endpoint', 'rate'],
  database: ['sharding', 'shard', 'replication', 'replica', 'cap', 'partition', 'hashing', 'consistency'],
  queues: ['queue', 'queues', 'kafka', 'rabbitmq', 'pubsub', 'broker', 'event', 'dlq', 'consumer'],
  auth: ['auth', 'authentication', 'authorization', 'mfa', 'jwt', 'rbac', 'session', 'hashing'],
  oauth: ['oauth', 'oidc', 'openid', 'pkce', 'zerotrust', 'mtls', 'sso', 'identity'],
  cloud: ['cloud', 'kubernetes', 'k8s', 'docker', 'container', 'containers', 'cicd', 'devops', 'pod', 'क्लाउड'],
  observability: ['aiops', 'observability', 'opentelemetry', 'tracing', 'telemetry', 'metrics', 'circuit'],
  dsa: ['dsa', 'algorithm', 'algorithms', 'bigo', 'hashtable', 'hashmap', 'trie', 'graph', 'binary'],
  adlc: ['sdlc', 'adlc', 'eval', 'evals', 'guardrail', 'guardrails', 'probabilistic'],
  cpu: ['cpu', 'processor', 'transistor', 'transistors', 'alu', 'register', 'fetch', 'decode', 'pipeline'],
  gravity: ['gravity', 'spacetime', 'curvature', 'orbit', 'orbits', 'freefall', 'planet', 'गुरुत्वाकर्षण'],
  english_course: ['english', 'grammar', 'tense', 'tenses', 'phonics', 'svo', 'noun', 'verb', 'fluency', 'अंग्रेज़ी'],
  hindi_course: ['hindi', 'devanagari', 'matra', 'matras', 'karak', 'sov', 'हिंदी', 'व्याकरण', 'मात्रा'],
  kids_en_alphabet: ['abc', 'alphabet', 'alphabets', 'atoz', 'letter', 'letters', 'vowel', 'vowels', 'kids', 'अक्षर'],
  kids_hi_alphabet: ['varnamala', 'swar', 'vyanjan', 'वर्णमाला', 'स्वर', 'व्यंजन', 'अ', 'ज्ञ', 'कखग'],
  maths: ['math', 'maths', 'mathematics', 'plus', 'minus', 'multiply', 'multiplication', 'divide', 'division', 'addition', 'subtraction', 'arithmetic', 'bodmas', 'pemdas', 'गणित', 'जोड़', 'घटाना', 'गुणा', 'भाग'],
};

const TERM_TO_CLUSTER = new Map<string, string>();
for (const [cluster, terms] of Object.entries(CONCEPT_CLUSTERS)) {
  for (const term of terms) {
    TERM_TO_CLUSTER.set(term, cluster);
  }
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s+-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stemToken(token: string): string {
  if (token.length <= 3 || /[^\x00-\x7F]/.test(token)) return token;
  let s = token;
  if (s.endsWith('ies') && s.length > 4) s = `${s.slice(0, -3)}y`;
  else if (s.endsWith('ing') && s.length > 5) s = s.slice(0, -3);
  else if (s.endsWith('ed') && s.length > 4) s = s.slice(0, -2);
  else if (s.endsWith('s') && !s.endsWith('ss') && s.length > 3) s = s.slice(0, -1);
  return s;
}

function extractTokens(input: string): string[] {
  const norm = normalizeText(input);
  if (!norm) return [];
  const rawParts = norm.split(/\s+/);
  const tokens: string[] = [];

  for (const raw of rawParts) {
    const cleaned = raw.replace(/^[-+]+|[-+]+$/g, '');
    if (!cleaned || STOP_WORDS.has(cleaned)) continue;
    tokens.push(cleaned);
    const stemmed = stemToken(cleaned);
    if (stemmed !== cleaned && !STOP_WORDS.has(stemmed)) {
      tokens.push(stemmed);
    }
    // Split hyphenated terms like "zero-trust" -> ["zero", "trust", "zerotrust"]
    if (cleaned.includes('-')) {
      const joined = cleaned.replace(/-/g, '');
      if (!STOP_WORDS.has(joined)) tokens.push(joined);
      for (const sub of cleaned.split('-')) {
        if (sub && !STOP_WORDS.has(sub)) tokens.push(stemToken(sub));
      }
    }
  }
  return Array.from(new Set(tokens));
}

function extractCoreQueryTerms(input: string): string[] {
  const norm = normalizeText(input);
  if (!norm) return [];
  const rawParts = norm.split(/\s+/);
  const core: string[] = [];
  for (const raw of rawParts) {
    const cleaned = raw.replace(/^[-+]+|[-+]+$/g, '');
    if (!cleaned || STOP_WORDS.has(cleaned)) continue;
    core.push(cleaned);
  }
  return Array.from(new Set(core));
}

function diceBigrams(str: string): string[] {
  const clean = str.replace(/\s+/g, '');
  if (clean.length < 2) return clean ? [clean] : [];
  const bigrams: string[] = [];
  for (let i = 0; i < clean.length - 1; i++) {
    bigrams.push(clean.slice(i, i + 2));
  }
  return bigrams;
}

function stringSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const ba = diceBigrams(a);
  const bb = diceBigrams(b);
  if (ba.length === 0 || bb.length === 0) return 0;
  const counts = new Map<string, number>();
  for (const g of ba) counts.set(g, (counts.get(g) ?? 0) + 1);
  let overlap = 0;
  for (const g of bb) {
    const c = counts.get(g) ?? 0;
    if (c > 0) {
      overlap++;
      counts.set(g, c - 1);
    }
  }
  return (2 * overlap) / (ba.length + bb.length);
}

function scoreLessonCandidate(
  query: string,
  coreTerms: string[],
  queryTokens: string[],
  lesson: Lesson,
  enVariant?: Lesson,
  hiVariant?: Lesson,
): { score: number; matchedTerms: string[] } {
  const normQuery = normalizeText(query);
  const corePhrase = coreTerms.join(' ');

  const candidateTitles = Array.from(
    new Set(
      [lesson.title, lesson.topic, enVariant?.title, enVariant?.topic, hiVariant?.title]
        .filter((s): s is string => Boolean(s))
        .map(normalizeText),
    ),
  );

  // 1. Exact full or core-phrase title/topic match
  for (const title of candidateTitles) {
    if (title === normQuery) {
      return { score: 1.0, matchedTerms: coreTerms };
    }
    const titleCore = extractCoreQueryTerms(title).join(' ');
    if (corePhrase && titleCore && (titleCore === corePhrase || (corePhrase.length >= 3 && titleCore.includes(corePhrase) && coreTerms.length >= 1 && corePhrase.length / titleCore.length >= 0.55))) {
      return { score: 0.94, matchedTerms: coreTerms };
    }
  }

  // 2. Gather weighted fields across lesson + localized variants
  const titleSet = new Set<string>();
  const conceptSet = new Set<string>();
  const bodySet = new Set<string>();

  const variants = [lesson, enVariant, hiVariant].filter((v): v is Lesson => Boolean(v));
  for (const v of variants) {
    for (const tok of extractTokens(`${v.title} ${v.topic}`)) titleSet.add(tok);
    for (const obj of v.learningObjectives ?? []) {
      for (const tok of extractTokens(obj)) conceptSet.add(tok);
    }
    for (const scene of v.scenes ?? []) {
      for (const tok of extractTokens(scene.title)) conceptSet.add(tok);
      for (const kc of scene.keyConcepts ?? []) {
        for (const tok of extractTokens(kc)) conceptSet.add(tok);
      }
      for (const term of scene.terminology ?? []) {
        for (const tok of extractTokens(term.term)) conceptSet.add(tok);
      }
    }
    for (const tok of extractTokens(`${v.description} ${v.introduction} ${v.summary}`)) {
      bodySet.add(tok);
    }
  }

  const allLessonTokens = new Set<string>([...titleSet, ...conceptSet, ...bodySet]);

  // Identify query semantic clusters
  const queryClusters = new Set<string>();
  for (const qt of queryTokens) {
    const cluster = TERM_TO_CLUSTER.get(qt);
    if (cluster) queryClusters.add(cluster);
  }
  const lessonClusters = new Set<string>();
  for (const lt of titleSet) {
    const cluster = TERM_TO_CLUSTER.get(lt);
    if (cluster) lessonClusters.add(cluster);
  }
  for (const lt of conceptSet) {
    const cluster = TERM_TO_CLUSTER.get(lt);
    if (cluster) lessonClusters.add(cluster);
  }

  if (coreTerms.length === 0) {
    return { score: 0, matchedTerms: [] };
  }

  let matchedCoreCount = 0;
  let titleHits = 0;
  let conceptHits = 0;
  let bodyHits = 0;
  const matchedTerms: string[] = [];

  for (const term of coreTerms) {
    const stemmed = stemToken(term);
    const cluster = TERM_TO_CLUSTER.get(term) ?? TERM_TO_CLUSTER.get(stemmed);
    const inTitle = titleSet.has(term) || titleSet.has(stemmed);
    const inConcept = conceptSet.has(term) || conceptSet.has(stemmed);
    const inBody = bodySet.has(term) || bodySet.has(stemmed);
    const viaCluster = Boolean(cluster && lessonClusters.has(cluster));

    if (inTitle || inConcept || inBody || viaCluster) {
      matchedCoreCount++;
      matchedTerms.push(term);
    }
    if (inTitle) titleHits++;
    else if (inConcept) conceptHits++;
    else if (inBody) bodyHits++;
  }

  const coverageRatio = matchedCoreCount / coreTerms.length;

  // Guard against false positives when an unfamiliar primary subject (e.g. "Quantum" in "Quantum Computing")
  // only shares a generic secondary word ("Computing").
  if (coreTerms.length >= 2 && coverageRatio < 0.5) {
    return { score: 0, matchedTerms: [] };
  }
  if (coreTerms.length === 2 && matchedCoreCount === 1 && titleHits === 0) {
    return { score: 0, matchedTerms: [] };
  }

  // Fuzzy title similarity (helps with typos like "kubernets", "chatpgt")
  let bestTitleFuzzy = 0;
  for (const title of candidateTitles) {
    const titleCore = extractCoreQueryTerms(title).join(' ');
    const sim = stringSimilarity(corePhrase, titleCore);
    if (sim > bestTitleFuzzy) bestTitleFuzzy = sim;
  }

  // Cluster overlap bonus
  let clusterBonus = 0;
  if (queryClusters.size > 0) {
    let sharedClusters = 0;
    for (const qc of queryClusters) {
      if (lessonClusters.has(qc)) sharedClusters++;
    }
    clusterBonus = (sharedClusters / queryClusters.size) * 0.34;
  }

  const weightedCoverage =
    (titleHits * 1.0 + conceptHits * 0.65 + bodyHits * 0.35) / coreTerms.length;

  let combined = weightedCoverage * 0.62 + clusterBonus + bestTitleFuzzy * 0.28;

  // Strong reward when all core terms match the title directly
  if (titleHits === coreTerms.length && coreTerms.length >= 1) {
    combined = Math.max(combined, 0.88);
  }

  // Penalize partial multi-word queries where an unknown subject term didn't match at all
  if (coreTerms.length >= 2 && coverageRatio < 1.0) {
    combined *= 0.55 + 0.45 * coverageRatio;
  }

  // Extra check: ensure at least 1 meaningful token or fuzzy title match
  if (matchedCoreCount === 0 && bestTitleFuzzy < 0.55 && allLessonTokens.size > 0) {
    return { score: 0, matchedTerms: [] };
  }

  return {
    score: Math.min(1, Number(combined.toFixed(3))),
    matchedTerms: Array.from(new Set(matchedTerms)),
  };
}

/**
 * Searches the Central Learning Library (saved custom/AI lessons in IndexedDB +
 * built-in interactive lessons) BEFORE triggering AI generation.
 * Throws LessonSearchError if reading the local database fails.
 */
export async function searchExistingLessons(
  rawQuery: string,
  options: SmartSearchOptions = {},
): Promise<SmartSearchResponse> {
  const opts = { ...DEFAULT_SEARCH_OPTIONS, ...options };
  const query = rawQuery.trim();
  const coreTerms = extractCoreQueryTerms(query);
  const queryTokens = extractTokens(query);

  let savedAll: Lesson[];
  try {
    savedAll = await getSavedLessonsStrict();
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Database read failed';
    throw new LessonSearchError(`Unable to search existing lesson database: ${detail}`);
  }

  const demoIds = new Set(DEMO_LESSONS.map((d) => d.id));
  const progressMap = new Map(savedAll.map((l) => [l.id, l]));
  const savedCustom = savedAll.filter((l) => !l.isDemo || !demoIds.has(l.id));

  interface CandidateEntry {
    lesson: Lesson;
    source: 'library' | 'builtin';
    enVariant?: Lesson;
    hiVariant?: Lesson;
  }

  const candidates: CandidateEntry[] = [
    ...savedCustom.map((lesson) => ({
      lesson,
      source: 'library' as const,
    })),
    ...DEMO_LESSONS.map((demo) => {
      const progress = progressMap.get(demo.id);
      const localized = localizeDemoLesson(demo, opts.language);
      const merged: Lesson = progress
        ? {
            ...localized,
            lastViewedAt: progress.lastViewedAt,
            lastOpenedSceneIndex: progress.lastOpenedSceneIndex,
            completedSceneIds: progress.completedSceneIds,
          }
        : localized;
      return {
        lesson: merged,
        source: 'builtin' as const,
        enVariant: demo,
        hiVariant: localizeDemoLesson(demo, 'hi'),
      };
    }),
  ];

  if (!query || coreTerms.length === 0) {
    return {
      query,
      matches: [],
      searchedCount: candidates.length,
      hasExactOrStrongMatch: false,
    };
  }

  const ranked: LessonMatchResult[] = [];
  for (const candidate of candidates) {
    const { score, matchedTerms } = scoreLessonCandidate(
      query,
      coreTerms,
      queryTokens,
      candidate.lesson,
      candidate.enVariant,
      candidate.hiVariant,
    );

    if (score >= opts.similarityThreshold) {
      const matchType: MatchType =
        score >= opts.exactThreshold
          ? 'exact'
          : score >= opts.strongThreshold
            ? 'strong'
            : 'related';

      ranked.push({
        lesson: candidate.lesson,
        score,
        matchType,
        source: candidate.source,
        matchedTerms,
      });
    }
  }

  ranked.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // Prefer custom library lessons matching exact requested language on tie
    if (a.lesson.language === opts.language && b.lesson.language !== opts.language) return -1;
    if (b.lesson.language === opts.language && a.lesson.language !== opts.language) return 1;
    return 0;
  });

  const topMatches = ranked.slice(0, opts.maxResults);

  return {
    query,
    matches: topMatches,
    searchedCount: candidates.length,
    hasExactOrStrongMatch: topMatches.some(
      (m) => m.matchType === 'exact' || m.matchType === 'strong',
    ),
  };
}
