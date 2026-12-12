/**
 * Cloudflare Pages Function adapter for LearnSphere AI.
 * Handles POST /api/generate-lesson on Cloudflare Pages.
 * Requires GEMINI_API_KEY configured under Cloudflare Pages > Settings > Variables and Secrets
 * (for both Production and Preview environments), followed by a new deployment.
 */
import { GoogleGenAI, ThinkingLevel } from '@google/genai/web';
import { GenerateRequestSchema } from '../../src/schemas/lessonSchema';
import {
  buildLessonSystemInstruction,
  LESSON_RESPONSE_SCHEMA,
  mapGeminiError,
  parseAndValidateGeneratedLesson,
} from '../../src/services/ai/lessonPromptConfig';

interface Env {
  GEMINI_API_KEY?: string;
  GOOGLE_API_KEY?: string;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: JSON_HEADERS,
  });
}

export const onRequestOptions = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    let body: unknown;
    try {
      body = await context.request.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
    }

    const parsedReq = GenerateRequestSchema.safeParse(body);
    if (!parsedReq.success) {
      return jsonResponse(
        { error: 'Invalid lesson generation parameters. Please enter a topic between 2 and 160 characters.' },
        400,
      );
    }

    const apiKey = (context.env?.GEMINI_API_KEY || context.env?.GOOGLE_API_KEY || '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return jsonResponse(
        {
          error:
            'AI generation is not configured on this Cloudflare deployment. Add GEMINI_API_KEY in Cloudflare Pages > Settings > Variables and Secrets (for both Production and Preview), then trigger a new deployment.',
        },
        503,
      );
    }

    const { topic, language, difficulty, durationMinutes } = parsedReq.data;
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
      return jsonResponse({ error: result.error }, result.status);
    }

    return jsonResponse({ lesson: result.lesson }, 200);
  } catch (err: unknown) {
    const mapped = mapGeminiError(err);
    return jsonResponse({ error: mapped.error }, mapped.status);
  }
};
