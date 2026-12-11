import type { Lesson, LessonLanguage } from '../../types/lesson';
import { DEMO_LESSONS, getDemoLessonById } from '../../data/demoLessons';
import {
  deleteLessonFromDb,
  getAllSavedLessons,
  getLessonFromDb,
  saveLessonToDb,
  updateLessonProgress,
} from '../storage/db';
import { FullLessonImportSchema, normalizeTemplateId } from '../../schemas/lessonSchema';

export async function loadLessonById(
  id: string,
  preferredLang: LessonLanguage = 'en',
): Promise<Lesson | undefined> {
  const saved = await getLessonFromDb(id);
  if (saved) return saved;
  return getDemoLessonById(id, preferredLang);
}

export async function listAllAvailableLessons(): Promise<{
  saved: Lesson[];
  demos: Lesson[];
}> {
  const savedAll = await getAllSavedLessons();
  const demoIds = new Set(DEMO_LESSONS.map((d) => d.id));
  const savedCustom = savedAll.filter((l) => !l.isDemo || !demoIds.has(l.id));
  const progressMap = new Map(savedAll.map((l) => [l.id, l]));

  const demosWithProgress = DEMO_LESSONS.map((demo) => {
    const progress = progressMap.get(demo.id);
    if (!progress) return demo;
    return {
      ...demo,
      lastViewedAt: progress.lastViewedAt,
      lastOpenedSceneIndex: progress.lastOpenedSceneIndex,
      completedSceneIds: progress.completedSceneIds,
    };
  });

  return { saved: savedCustom, demos: demosWithProgress };
}

export async function saveLessonCopy(lesson: Lesson): Promise<Lesson> {
  const copyId = lesson.isDemo ? `saved-${lesson.id}-${Date.now()}` : lesson.id;
  const copy: Lesson = {
    ...lesson,
    id: copyId,
    isDemo: false,
    createdAt: lesson.createdAt || Date.now(),
    updatedAt: Date.now(),
  };
  return saveLessonToDb(copy);
}

export async function removeSavedLesson(id: string): Promise<void> {
  await deleteLessonFromDb(id);
}

export async function recordSceneProgress(
  lesson: Lesson,
  sceneIndex: number,
  completedSceneId?: string,
): Promise<void> {
  await updateLessonProgress(lesson.id, sceneIndex, completedSceneId, lesson);
}

export function exportLessonAsJson(lesson: Lesson): void {
  const payload = JSON.stringify(lesson, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = lesson.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'learnsphere-lesson';
  link.href = url;
  link.download = `${slug}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function importLessonFromJsonText(jsonText: string): Promise<Lesson> {
  const raw = JSON.parse(jsonText);
  const parsed = FullLessonImportSchema.parse(raw);

  const normalizedScenes = parsed.scenes.map((scene, idx) => {
    const { templateId, visualType } = normalizeTemplateId(scene.templateId);
    return {
      ...scene,
      order: idx + 1,
      visualType,
      templateId,
    };
  });

  const lesson: Lesson = {
    ...parsed,
    id: `imported-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    scenes: normalizedScenes,
    isDemo: false,
    createdAt: parsed.createdAt ?? Date.now(),
    updatedAt: Date.now(),
  };

  return saveLessonToDb(lesson);
}
