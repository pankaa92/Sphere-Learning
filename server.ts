import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import {
  ALL_APPROVED_TEMPLATES,
  GeneratedLessonPayloadSchema,
  GenerateRequestSchema,
  normalizeTemplateId,
} from './src/schemas/lessonSchema';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Sliding-window rate limit + per-IP cooldown
const ipRequestLog = new Map<string, number[]>();
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 6;
const COOLDOWN_MS = 8_000;

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const timestamps = (ipRequestLog.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);

  if (timestamps.length > 0) {
    const last = timestamps[timestamps.length - 1];
    if (now - last < COOLDOWN_MS) {
      return { allowed: false, retryAfterSec: Math.ceil((COOLDOWN_MS - (now - last)) / 1000) };
    }
  }

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = timestamps[0];
    return { allowed: false, retryAfterSec: Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000) };
  }

  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);
  return { allowed: true };
}

function buildLessonSystemInstruction(language: 'en' | 'hi', difficulty: string, durationMinutes: number): string {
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

const LESSON_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    description: { type: Type.STRING },
    category: {
      type: Type.STRING,
      enum: ['ai', 'cs', 'networking', 'space', 'physics', 'engineering', 'cybersecurity', 'digital'],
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
                      enum: ['input', 'process', 'output', 'storage', 'satellite', 'receiver', 'security', 'core'],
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

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/generate-lesson', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return res.status(429).json({
        error: 'Rate limit reached. Please wait briefly before generating another lesson.',
        retryAfterSec: rate.retryAfterSec,
      });
    }

    const parsedReq = GenerateRequestSchema.safeParse(req.body);
    if (!parsedReq.success) {
      return res.status(400).json({
        error: 'Invalid lesson generation parameters. Please enter a topic between 2 and 160 characters.',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: 'AI lesson generation is not configured on the server yet. Built-in demo lessons remain fully available offline.',
      });
    }

    const { topic, language, difficulty, durationMinutes } = parsedReq.data;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate an animated visual educational lesson on the topic: "${topic}".`,
        config: {
          systemInstruction: buildLessonSystemInstruction(language, difficulty, durationMinutes),
          responseMimeType: 'application/json',
          responseSchema: LESSON_RESPONSE_SCHEMA,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText || rawText.length > 150_000) {
        return res.status(502).json({
          error: 'Received an empty or oversized response from the AI service.',
        });
      }

      const rawJson = JSON.parse(rawText);
      const validated = GeneratedLessonPayloadSchema.safeParse(rawJson);
      if (!validated.success) {
        return res.status(502).json({
          error: 'The AI response did not match the required structured lesson schema. Please try again.',
        });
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

      const lesson = {
        ...validated.data,
        id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        topic,
        language,
        difficulty,
        durationMinutes,
        scenes: normalizedScenes,
        isDemo: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      return res.json({ lesson });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      const status = (err as { status?: number })?.status;

      if (status === 429 || /RESOURCE_EXHAUSTED|quota|429/i.test(message)) {
        return res.status(429).json({
          error: 'AI generation quota has been reached. Please try again later or explore our built-in lessons.',
        });
      }

      if (status === 401 || status === 403 || /PERMISSION_DENIED|API_KEY_INVALID/i.test(message)) {
        return res.status(503).json({
          error: 'The server AI credential is unavailable or invalid. Please check your environment configuration.',
        });
      }

      return res.status(500).json({
        error: 'Unable to generate lesson right now. Please try again shortly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LearnSphere AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
