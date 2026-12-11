/**
 * Cloudflare Pages Function / Worker adapter for LearnSphere AI.
 * Mirrors the Express /api/generate-lesson endpoint for free-tier Cloudflare Pages deployment.
 * Bind GEMINI_API_KEY in Cloudflare Pages Environment Variables (Secrets).
 */
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import {
  ALL_APPROVED_TEMPLATES,
  GeneratedLessonPayloadSchema,
  GenerateRequestSchema,
  normalizeTemplateId,
} from '../../src/schemas/lessonSchema';

interface Env {
  GEMINI_API_KEY?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = await context.request.json();
    const parsedReq = GenerateRequestSchema.safeParse(body);
    if (!parsedReq.success) {
      return Response.json({ error: 'Invalid lesson generation request.' }, { status: 400 });
    }

    const apiKey = context.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: 'AI generation is not configured on this Cloudflare Worker.' },
        { status: 503 },
      );
    }

    const { topic, language, difficulty, durationMinutes } = parsedReq.data;
    const ai = new GoogleGenAI({ apiKey });

    const targetScenes = durationMinutes === 5 ? '5 to 6' : durationMinutes === 15 ? '8 to 10' : '6 to 8';
    const langLabel = language === 'hi' ? 'Hindi (Devanagari)' : 'English';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Generate an animated visual educational lesson on: "${topic}" in ${langLabel} (${difficulty}, ${durationMinutes} min, ${targetScenes} scenes). Include a relatable everyday storyAnalogy and a 3-option knowledgeCheck per scene. Use only approved templateIds: ${ALL_APPROVED_TEMPLATES.join(', ')}.`,
      config: {
        responseMimeType: 'application/json',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING },
            learningObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
            introduction: { type: Type.STRING },
            realWorldExamples: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING },
            scenes: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, title: { type: Type.STRING } } } },
          },
        },
      },
    });

    const raw = JSON.parse((response.text ?? '{}').trim());
    const validated = GeneratedLessonPayloadSchema.safeParse(raw);
    if (!validated.success) {
      return Response.json({ error: 'Invalid AI schema output.' }, { status: 502 });
    }

    const scenes = validated.data.scenes.slice(0, 10).map((s, idx) => {
      const { templateId, visualType } = normalizeTemplateId(s.templateId);
      return { ...s, order: idx + 1, templateId, visualType };
    });

    return Response.json({
      lesson: {
        ...validated.data,
        id: `ai-${Date.now()}`,
        topic,
        language,
        difficulty,
        durationMinutes,
        scenes,
        isDemo: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    });
  } catch {
    return Response.json({ error: 'Lesson generation failed.' }, { status: 500 });
  }
};
