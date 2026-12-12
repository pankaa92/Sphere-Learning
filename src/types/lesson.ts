export type LessonLanguage = 'en' | 'hi';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type DurationOption = 5 | 10 | 15;
export type ThemeMode = 'system' | 'light' | 'dark';

export type CategoryId =
  | 'ai'
  | 'cs'
  | 'networking'
  | 'space'
  | 'physics'
  | 'engineering'
  | 'cybersecurity'
  | 'digital'
  | 'languages'
  | 'kids'
  | 'math';

export type TemplateId2D =
  | 'neural-network-2d'
  | 'network-flow-2d'
  | 'satellite-signal-2d'
  | 'process-flow-2d'
  | 'computer-architecture-2d'
  | 'security-encryption-2d'
  | 'math-process-2d'
  | 'alphabet-board-2d'
  | 'arithmetic-visual-2d';

export type TemplateId3D =
  | 'earth-orbit-3d'
  | 'solar-system-3d'
  | 'molecular-structure-3d'
  | 'gravity-simulation-3d'
  | 'earth-rotation-3d';

export type VisualTemplateId = TemplateId2D | TemplateId3D;

export interface VisualNode {
  id: string;
  label: string;
  sublabel?: string;
  role?: 'input' | 'process' | 'output' | 'storage' | 'satellite' | 'receiver' | 'security' | 'core';
  x?: number;
  y?: number;
  layer?: number;
  highlight?: boolean;
  description?: string;
}

export interface VisualLink {
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
  bidirectional?: boolean;
  protocol?: string;
}

export interface VisualAnnotation {
  label: string;
  value?: string;
  targetId?: string;
}

export interface ThreeDParams {
  preset?: string;
  objectCount?: number;
  orbitCount?: number;
  axialTiltDeg?: number;
  massRatio?: number;
  moleculeFormula?: string;
  showGrid?: boolean;
  showOrbits?: boolean;
  focusObject?: string;
  highlightedObjects?: string[];
  labels?: Array<{ id: string; title: string; detail: string }>;
}

export interface SceneVisualData {
  nodes?: VisualNode[];
  links?: VisualLink[];
  stages?: Array<{ step: string; title: string; detail: string }>;
  formula?: string;
  metrics?: Array<{ label: string; value: string }>;
  annotations?: VisualAnnotation[];
  threeDParams?: ThreeDParams;
}

export interface TerminologyItem {
  term: string;
  definition: string;
}

export interface StoryAnalogy {
  storyTitle: string;
  narrative: string;
}

export interface KnowledgeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonScene {
  id: string;
  order: number;
  title: string;
  summary: string;
  detailedExplanation: string;
  narrationScript: string;
  subtitleSentences: string[];
  keyConcepts: string[];
  terminology: TerminologyItem[];
  realWorldExample: string;
  storyAnalogy?: StoryAnalogy;
  knowledgeCheck?: KnowledgeCheck;
  visualType: '2d' | '3d';
  templateId: VisualTemplateId;
  animationInstructions: string;
  visualData: SceneVisualData;
}

export interface Lesson {
  id: string;
  title: string;
  topic: string;
  description: string;
  category: CategoryId;
  language: LessonLanguage;
  difficulty: Difficulty;
  durationMinutes: DurationOption;
  coverImage?: string;
  learningObjectives: string[];
  introduction: string;
  scenes: LessonScene[];
  realWorldExamples: string[];
  summary: string;
  isDemo?: boolean;
  createdAt: number;
  updatedAt: number;
  lastViewedAt?: number;
  lastOpenedSceneIndex?: number;
  completedSceneIds?: string[];
}

export interface UserPreferences {
  id: string;
  themeMode: ThemeMode;
  uiLanguage: LessonLanguage;
  narrationSpeed: number;
  subtitlesVisible: boolean;
  reducedMotion: boolean;
  preferredVoiceURI?: string;
}

export interface GenerateLessonRequest {
  topic: string;
  language: LessonLanguage;
  difficulty: Difficulty;
  durationMinutes: DurationOption;
}
