import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { GenerateRequestSchema } from './src/schemas/lessonSchema';
import {
  buildLessonSystemInstruction,
  LESSON_RESPONSE_SCHEMA,
  mapGeminiError,
  parseAndValidateGeneratedLesson,
} from './src/services/ai/lessonPromptConfig';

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

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
    res.json({
      ok: true,
      runtime: 'node-express',
      aiConfigured: Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY'),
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

    const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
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

      const result = parseAndValidateGeneratedLesson(response.text ?? '', parsedReq.data);
      if (!result.ok) {
        return res.status(result.status).json({ error: result.error });
      }

      return res.json({ lesson: result.lesson });
    } catch (err: unknown) {
      const mapped = mapGeminiError(err);
      return res.status(mapped.status).json({ error: mapped.error });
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
