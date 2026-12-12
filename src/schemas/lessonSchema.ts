import { z } from 'zod';
import type { VisualTemplateId } from '../types/lesson';

export const APPROVED_2D_TEMPLATES = [
  'neural-network-2d',
  'network-flow-2d',
  'satellite-signal-2d',
  'process-flow-2d',
  'computer-architecture-2d',
  'security-encryption-2d',
  'math-process-2d',
  'alphabet-board-2d',
  'arithmetic-visual-2d',
] as const;

export const APPROVED_3D_TEMPLATES = [
  'earth-orbit-3d',
  'solar-system-3d',
  'molecular-structure-3d',
  'gravity-simulation-3d',
  'earth-rotation-3d',
] as const;

export const ALL_APPROVED_TEMPLATES = [
  ...APPROVED_2D_TEMPLATES,
  ...APPROVED_3D_TEMPLATES,
] as const;

export const VisualNodeSchema = z.object({
  id: z.string().min(1).max(60),
  label: z.string().min(1).max(80),
  sublabel: z.string().max(100).optional(),
  role: z
    .enum(['input', 'process', 'output', 'storage', 'satellite', 'receiver', 'security', 'core'])
    .optional(),
  x: z.number().min(0).max(800).optional(),
  y: z.number().min(0).max(480).optional(),
  layer: z.number().int().min(0).max(6).optional(),
  highlight: z.boolean().optional(),
  description: z.string().max(240).optional(),
});

export const VisualLinkSchema = z.object({
  from: z.string().min(1).max(60),
  to: z.string().min(1).max(60),
  label: z.string().max(80).optional(),
  animated: z.boolean().optional(),
  bidirectional: z.boolean().optional(),
  protocol: z.string().max(40).optional(),
});

export const SceneVisualDataSchema = z.object({
  nodes: z.array(VisualNodeSchema).max(24).optional(),
  links: z.array(VisualLinkSchema).max(36).optional(),
  stages: z
    .array(
      z.object({
        step: z.string().max(20),
        title: z.string().max(80),
        detail: z.string().max(220),
      }),
    )
    .max(8)
    .optional(),
  formula: z.string().max(160).optional(),
  metrics: z
    .array(
      z.object({
        label: z.string().max(60),
        value: z.string().max(60),
      }),
    )
    .max(6)
    .optional(),
  annotations: z
    .array(
      z.object({
        label: z.string().max(80),
        value: z.string().max(100).optional(),
        targetId: z.string().max(60).optional(),
      }),
    )
    .max(8)
    .optional(),
  threeDParams: z
    .object({
      preset: z.string().max(60).optional(),
      objectCount: z.number().int().min(1).max(24).optional(),
      orbitCount: z.number().int().min(1).max(12).optional(),
      axialTiltDeg: z.number().min(0).max(90).optional(),
      massRatio: z.number().min(0.1).max(10).optional(),
      moleculeFormula: z.string().max(40).optional(),
      showGrid: z.boolean().optional(),
      showOrbits: z.boolean().optional(),
      focusObject: z.string().max(60).optional(),
      highlightedObjects: z.array(z.string().max(60)).max(8).optional(),
      labels: z
        .array(
          z.object({
            id: z.string().max(60),
            title: z.string().max(80),
            detail: z.string().max(200),
          }),
        )
        .max(10)
        .optional(),
    })
    .optional(),
});

export const LessonSceneSchema = z.object({
  id: z.string().min(1).max(80),
  order: z.number().int().min(1).max(12),
  title: z.string().min(1).max(120),
  summary: z.string().min(1).max(320),
  detailedExplanation: z.string().min(1).max(2400),
  narrationScript: z.string().min(1).max(2400),
  subtitleSentences: z.array(z.string().min(1).max(400)).min(1).max(20),
  keyConcepts: z.array(z.string().min(1).max(160)).min(1).max(8),
  terminology: z
    .array(
      z.object({
        term: z.string().min(1).max(80),
        definition: z.string().min(1).max(280),
      }),
    )
    .max(8),
  realWorldExample: z.string().max(400),
  storyAnalogy: z
    .object({
      storyTitle: z.string().min(1).max(120),
      narrative: z.string().min(1).max(1200),
    })
    .optional(),
  knowledgeCheck: z
    .object({
      question: z.string().min(1).max(300),
      options: z.array(z.string().min(1).max(180)).min(2).max(4),
      correctIndex: z.number().int().min(0).max(3),
      explanation: z.string().min(1).max(400),
    })
    .optional(),
  visualType: z.enum(['2d', '3d']),
  templateId: z.string(),
  animationInstructions: z.string().max(320),
  visualData: SceneVisualDataSchema,
});

export const GeneratedLessonPayloadSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().min(5).max(500),
  category: z.enum([
    'ai',
    'cs',
    'networking',
    'space',
    'physics',
    'engineering',
    'cybersecurity',
    'digital',
    'languages',
    'kids',
    'math',
  ]),
  learningObjectives: z.array(z.string().min(2).max(200)).min(2).max(8),
  introduction: z.string().min(10).max(1000),
  scenes: z.array(LessonSceneSchema).min(4).max(10),
  realWorldExamples: z.array(z.string().min(2).max(300)).min(1).max(6),
  summary: z.string().min(10).max(1000),
});

export const GenerateRequestSchema = z.object({
  topic: z.string().trim().min(2).max(160),
  language: z.enum(['en', 'hi']),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  durationMinutes: z.union([z.literal(5), z.literal(10), z.literal(15)]),
});

export function normalizeTemplateId(templateId: string): {
  templateId: VisualTemplateId;
  visualType: '2d' | '3d';
} {
  if ((APPROVED_3D_TEMPLATES as readonly string[]).includes(templateId)) {
    return { templateId: templateId as VisualTemplateId, visualType: '3d' };
  }
  if ((APPROVED_2D_TEMPLATES as readonly string[]).includes(templateId)) {
    return { templateId: templateId as VisualTemplateId, visualType: '2d' };
  }
  return { templateId: 'process-flow-2d', visualType: '2d' };
}

export const FullLessonImportSchema = GeneratedLessonPayloadSchema.extend({
  id: z.string().min(1).max(100),
  topic: z.string().min(1).max(160),
  language: z.enum(['en', 'hi']),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  durationMinutes: z.union([z.literal(5), z.literal(10), z.literal(15)]),
  createdAt: z.number().optional(),
  updatedAt: z.number().optional(),
});
