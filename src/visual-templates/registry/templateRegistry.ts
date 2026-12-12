import type { z } from 'zod';
import {
  SceneVisualDataSchema,
  normalizeTemplateId,
} from '../../schemas/lessonSchema';
import type {
  SceneVisualData,
  TemplateId2D,
  VisualTemplateId,
} from '../../types/lesson';

export interface TemplateDefinition {
  id: VisualTemplateId;
  visualType: '2d' | '3d';
  title: string;
  description: string;
  requiredDataSchema: z.ZodTypeAny;
  defaultAnimation: {
    speedMultiplier: number;
    loop: boolean;
  };
  supportedInteractions: string[];
  themeCompatible: boolean;
  mobileFallbackTemplate: TemplateId2D;
}

export const TEMPLATE_REGISTRY: Record<VisualTemplateId, TemplateDefinition> = {
  'neural-network-2d': {
    id: 'neural-network-2d',
    visualType: '2d',
    title: 'Neural Network & AI Layers',
    description: 'Animated multi-layer perceptron, transformer attention, and activation pulses.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'neural-network-2d',
  },
  'network-flow-2d': {
    id: 'network-flow-2d',
    visualType: '2d',
    title: 'Network & Cloud Data Flow',
    description: 'Packet routing, DNS resolution, and distributed server topology.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'network-flow-2d',
  },
  'satellite-signal-2d': {
    id: 'satellite-signal-2d',
    visualType: '2d',
    title: 'Satellite & Radio Signal Transmission',
    description: 'Orbital satellite beams, ground dishes, and electromagnetic wave propagation.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'satellite-signal-2d',
  },
  'process-flow-2d': {
    id: 'process-flow-2d',
    visualType: '2d',
    title: 'Process Flowchart & Timeline',
    description: 'Step-by-step architectural pipelines, scientific processes, and timelines.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'process-flow-2d',
  },
  'computer-architecture-2d': {
    id: 'computer-architecture-2d',
    visualType: '2d',
    title: 'Computer & CPU Architecture',
    description: 'Control unit, ALU, registers, cache hierarchy, and system bus cycles.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'computer-architecture-2d',
  },
  'security-encryption-2d': {
    id: 'security-encryption-2d',
    visualType: '2d',
    title: 'Security, Cryptography & Circuits',
    description: 'Encryption keys, cryptographic verification boundaries, and logic gates.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'security-encryption-2d',
  },
  'math-process-2d': {
    id: 'math-process-2d',
    visualType: '2d',
    title: 'Mathematical & Geometric Visualization',
    description: 'Trilateration circles, wave harmonics, equations, and coordinate plots.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'math-process-2d',
  },
  'alphabet-board-2d': {
    id: 'alphabet-board-2d',
    visualType: '2d',
    title: 'Interactive Alphabet & Language Board',
    description: 'Tappable phonics, script character cards (A–Z, हिंदी वर्णमाला), and grammar concept tiles.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'alphabet-board-2d',
  },
  'arithmetic-visual-2d': {
    id: 'arithmetic-visual-2d',
    visualType: '2d',
    title: 'Interactive Arithmetic & Number Operations',
    description: 'Visual blocks, number lines, multiplication arrays, fair-share baskets, and BODMAS steps.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['play-pause', 'restart', 'inspect-node'],
    themeCompatible: true,
    mobileFallbackTemplate: 'arithmetic-visual-2d',
  },
  'earth-orbit-3d': {
    id: 'earth-orbit-3d',
    visualType: '3d',
    title: '3D Earth & Satellite Orbits',
    description: 'Interactive 3D Earth globe with inclined MEO/GEO satellite constellations.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['orbit', 'zoom', 'reset-camera', 'play-pause', 'speed', 'toggle-labels', 'inspect-object'],
    themeCompatible: true,
    mobileFallbackTemplate: 'satellite-signal-2d',
  },
  'solar-system-3d': {
    id: 'solar-system-3d',
    visualType: '3d',
    title: '3D Solar System & Planetary Motion',
    description: 'Interactive heliocentric planetary orbits and relative orbital speeds.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['orbit', 'zoom', 'reset-camera', 'play-pause', 'speed', 'toggle-labels', 'inspect-object'],
    themeCompatible: true,
    mobileFallbackTemplate: 'math-process-2d',
  },
  'molecular-structure-3d': {
    id: 'molecular-structure-3d',
    visualType: '3d',
    title: '3D Atomic & Molecular Structure',
    description: 'Interactive 3D covalent bond geometry and electron orbital shells.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['orbit', 'zoom', 'reset-camera', 'play-pause', 'speed', 'toggle-labels', 'inspect-object'],
    themeCompatible: true,
    mobileFallbackTemplate: 'process-flow-2d',
  },
  'gravity-simulation-3d': {
    id: 'gravity-simulation-3d',
    visualType: '3d',
    title: '3D Gravity & Spacetime Curvature',
    description: 'Deformed spacetime potential well demonstrating orbital mechanics.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['orbit', 'zoom', 'reset-camera', 'play-pause', 'speed', 'toggle-labels', 'inspect-object'],
    themeCompatible: true,
    mobileFallbackTemplate: 'math-process-2d',
  },
  'earth-rotation-3d': {
    id: 'earth-rotation-3d',
    visualType: '3d',
    title: '3D Earth Rotation & Surface Coverage',
    description: '23.4° tilted Earth spinning through day/night illumination with surface beacons.',
    requiredDataSchema: SceneVisualDataSchema,
    defaultAnimation: { speedMultiplier: 1, loop: true },
    supportedInteractions: ['orbit', 'zoom', 'reset-camera', 'play-pause', 'speed', 'toggle-labels', 'inspect-object'],
    themeCompatible: true,
    mobileFallbackTemplate: 'satellite-signal-2d',
  },
};

export function resolveApprovedTemplate(
  rawTemplateId: string,
  visualData: SceneVisualData,
): {
  definition: TemplateDefinition;
  sanitizedData: SceneVisualData;
} {
  const { templateId } = normalizeTemplateId(rawTemplateId);
  const definition = TEMPLATE_REGISTRY[templateId];
  const parsed = definition.requiredDataSchema.safeParse(visualData);
  return {
    definition,
    sanitizedData: parsed.success ? (parsed.data as SceneVisualData) : {},
  };
}
