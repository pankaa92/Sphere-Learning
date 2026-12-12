import { Type } from '@google/genai';
import {
  ALL_APPROVED_TEMPLATES,
  GeneratedLessonPayloadSchema,
  normalizeTemplateId,
} from '../../schemas/lessonSchema';
import type { Difficulty, DurationOption, Lesson, LessonLanguage } from '../../types/lesson';

export function buildLessonSystemInstruction(
  language: LessonLanguage,
  difficulty: Difficulty | string,
  durationMinutes: DurationOption | number,
): string {
  const targetScenes = durationMinutes === 5 ? '5 to 6' : durationMinutes === 15 ? '8 to 10' : '6 to 8';
  const langLabel = language === 'hi' ? 'Hindi (written naturally in Devanagari script)' : 'English';

  return `You are an expert technical educator creating structured interactive visual lessons for LearnSphere AI.
Generate a complete educational lesson strictly in ${langLabel} at ${difficulty} difficulty for roughly ${durationMinutes} minutes (${targetScenes} scenes).

CRITICAL RULES:
1. Never output HTML, JavaScript, SVG code, or Three.js code. Output pure structured educational JSON matching the schema.
2. Select visualType and templateId ONLY from this approved registry:
   2D templates (use by default):
   - "neural-network-2d": neural networks, transformers, AI layers
   - "network-flow-2d": internet, servers, packets, cloud infrastructure, APIs
   - "satellite-signal-2d": GPS, satellites, wireless RF signal transmission
   - "process-flow-2d": step-by-step workflows, pipelines, timelines, scientific cycles
   - "computer-architecture-2d": CPU, memory, cache, hardware buses
   - "security-encryption-2d": cryptography, TLS, blockchain, logic gates, circuits
   - "math-process-2d": equations, trilateration, waves, mathematical plots
   - "alphabet-board-2d": interactive alphabet tiles, script charts, vocabulary or grammar matrices
   - "arithmetic-visual-2d": addition, subtraction, multiplication arrays, division grouping, and number lines
   3D templates (use ONLY when spatial 3D motion genuinely helps, e.g. 1-2 scenes max):
   - "earth-orbit-3d": satellites orbiting Earth
   - "solar-system-3d": planetary orbits around the Sun
   - "molecular-structure-3d": 3D molecules and atomic bonds
   - "gravity-simulation-3d": spacetime gravity well and orbits
   - "earth-rotation-3d": tilted Earth rotation and global coverage
3. For 2D scenes, provide 3 to 6 concise visualData.nodes (with id, label, sublabel, role, layer or x/y in 80..720 x 80..380) and visualData.links where helpful.
4. For 3D scenes, set visualData.threeDParams appropriately (e.g. orbitCount, moleculeFormula, massRatio, axialTiltDeg).
5. Break each scene's narrationScript into clear spoken sentences and include them in subtitleSentences.
6. For EVERY scene, include a relatable everyday "storyAnalogy" (storyTitle + narrative comparing the concept to a familiar real-life scenario like a café, post office, bank, or highway) AND a "knowledgeCheck" (a quick 3-option comprehension question with correctIndex 0..2 and concise explanation).`;
}

export const LESSON_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    description: { type: Type.STRING },
    category: {
      type: Type.STRING,
      enum: ['ai', 'cs', 'networking', 'space', 'physics', 'engineering', 'cybersecurity', 'digital', 'languages', 'kids', 'math'],
    },
    learningObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
    introduction: { type: Type.STRING },
    realWorldExamples: { type: Type.ARRAY, items: { type: Type.STRING } },
    summary: { type: Type.STRING },
    scenes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          order: { type: Type.INTEGER },
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          detailedExplanation: { type: Type.STRING },
          narrationScript: { type: Type.STRING },
          subtitleSentences: { type: Type.ARRAY, items: { type: Type.STRING } },
          keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
          terminology: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                term: { type: Type.STRING },
                definition: { type: Type.STRING },
              },
              required: ['term', 'definition'],
            },
          },
          realWorldExample: { type: Type.STRING },
          storyAnalogy: {
            type: Type.OBJECT,
            properties: {
              storyTitle: { type: Type.STRING },
              narrative: { type: Type.STRING },
            },
            required: ['storyTitle', 'narrative'],
          },
          knowledgeCheck: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
            },
            required: ['question', 'options', 'correctIndex', 'explanation'],
          },
          visualType: { type: Type.STRING, enum: ['2d', '3d'] },
          templateId: { type: Type.STRING, enum: [...ALL_APPROVED_TEMPLATES] },
          animationInstructions: { type: Type.STRING },
          visualData: {
            type: Type.OBJECT,
            properties: {
              formula: { type: Type.STRING },
              nodes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    label: { type: Type.STRING },
                    sublabel: { type: Type.STRING },
                    role: {
                      type: Type.STRING,
                      enum: [
                        'input',
                        'process',
                        'output',
                        'storage',
                        'satellite',
                        'receiver',
                        'security',
                        'core',
                      ],
                    },
                    x: { type: Type.NUMBER },
                    y: { type: Type.NUMBER },
                    layer: { type: Type.INTEGER },
                    description: { type: Type.STRING },
                  },
                  required: ['id', 'label'],
                },
              },
              links: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    from: { type: Type.STRING },
                    to: { type: Type.STRING },
                    label: { type: Type.STRING },
                  },
                  required: ['from', 'to'],
                },
              },
              metrics: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.STRING },
                  },
                  required: ['label', 'value'],
                },
              },
              threeDParams: {
                type: Type.OBJECT,
                properties: {
                  orbitCount: { type: Type.INTEGER },
                  axialTiltDeg: { type: Type.NUMBER },
                  massRatio: { type: Type.NUMBER },
                  moleculeFormula: { type: Type.STRING },
                  showOrbits: { type: Type.BOOLEAN },
                },
              },
            },
          },
        },
        required: [
          'id',
          'order',
          'title',
          'summary',
          'detailedExplanation',
          'narrationScript',
          'subtitleSentences',
          'keyConcepts',
          'terminology',
          'realWorldExample',
          'storyAnalogy',
          'knowledgeCheck',
          'visualType',
          'templateId',
          'animationInstructions',
          'visualData',
        ],
      },
    },
  },
  required: [
    'title',
    'description',
    'category',
    'learningObjectives',
    'introduction',
    'scenes',
    'realWorldExamples',
    'summary',
  ],
};

export function parseAndValidateGeneratedLesson(
  rawText: string,
  params: {
    topic: string;
    language: LessonLanguage;
    difficulty: Difficulty;
    durationMinutes: DurationOption;
  },
): { ok: true; lesson: Lesson } | { ok: false; error: string; status: number } {
  const trimmed = rawText.trim();
  if (!trimmed || trimmed.length > 150_000) {
    return {
      ok: false,
      status: 502,
      error: 'Received an empty or oversized response from the AI service.',
    };
  }

  // Strip optional markdown code fences in case any gateway wraps JSON output
  const cleanedJson = trimmed
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();

  let rawJson: unknown;
  try {
    rawJson = JSON.parse(cleanedJson);
  } catch {
    return {
      ok: false,
      status: 502,
      error: 'The AI service returned malformed JSON. Please try again.',
    };
  }

  const validated = GeneratedLessonPayloadSchema.safeParse(rawJson);
  if (!validated.success) {
    return {
      ok: false,
      status: 502,
      error: 'The AI response did not match the required structured lesson schema. Please try again.',
    };
  }

  const normalizedScenes = validated.data.scenes.slice(0, 10).map((scene, idx) => {
    const { templateId, visualType } = normalizeTemplateId(scene.templateId);
    return {
      ...scene,
      id: `${scene.id || 'scene'}-${idx + 1}`,
      order: idx + 1,
      visualType,
      templateId,
    };
  });

  const now = Date.now();
  const lesson: Lesson = {
    ...validated.data,
    id: `ai-${now}-${Math.random().toString(36).slice(2, 7)}`,
    topic: params.topic,
    language: params.language,
    difficulty: params.difficulty,
    durationMinutes: params.durationMinutes,
    scenes: normalizedScenes,
    isDemo: false,
    createdAt: now,
    updatedAt: now,
  };

  return { ok: true, lesson };
}

export function mapGeminiError(err: unknown): { status: number; error: string } {
  const message = err instanceof Error ? err.message : String(err);
  const status = (err as { status?: number })?.status;

  if (status === 429 || /RESOURCE_EXHAUSTED|quota|429/i.test(message)) {
    return {
      status: 429,
      error: 'AI generation quota has been reached. Please try again later or explore our built-in lessons.',
    };
  }

  if (status === 401 || status === 403 || /PERMISSION_DENIED|API_KEY_INVALID/i.test(message)) {
    return {
      status: 503,
      error: 'The server AI API key is unavailable, invalid, or restricted. Please verify GEMINI_API_KEY in your deployment settings.',
    };
  }

  if (status === 404 || /NOT_FOUND|model.*not found/i.test(message)) {
    return {
      status: 502,
      error: 'The configured AI model is unavailable for this API key. Please check your Gemini API project access.',
    };
  }

  return {
    status: 500,
    error: 'Unable to generate lesson right now. Please try again shortly.',
  };
}
