import Dexie, { type Table } from 'dexie';
import type { Lesson, UserPreferences } from '../../types/lesson';

class LearnSphereDB extends Dexie {
  lessons!: Table<Lesson, string>;
  preferences!: Table<UserPreferences, string>;

  constructor() {
    super('LearnSphereDB');
    this.version(1).stores({
      lessons: 'id, category, language, difficulty, isDemo, createdAt, lastViewedAt, title',
      preferences: 'id',
    });
    this.version(2).stores({
      lessons: 'id, category, language, difficulty, isDemo, createdAt, updatedAt, lastViewedAt, title',
      preferences: 'id',
    });
  }
}

export const db = new LearnSphereDB();

export const DEFAULT_PREFERENCES: UserPreferences = {
  id: 'default',
  themeMode: 'system',
  uiLanguage: 'en',
  narrationSpeed: 1,
  subtitlesVisible: true,
  reducedMotion: false,
};

export async function getPreferences(): Promise<UserPreferences> {
  try {
    const existing = await db.preferences.get('default');
    if (existing) return existing;
    await db.preferences.put(DEFAULT_PREFERENCES);
    return DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export async function updatePreferences(partial: Partial<UserPreferences>): Promise<UserPreferences> {
  const current = await getPreferences();
  const next = { ...current, ...partial, id: 'default' };
  try {
    await db.preferences.put(next);
  } catch {
    // Fallback gracefully if IndexedDB is restricted
  }
  return next;
}

export async function saveLessonToDb(lesson: Lesson): Promise<Lesson> {
  const record: Lesson = {
    ...lesson,
    updatedAt: Date.now(),
  };
  await db.lessons.put(record);
  return record;
}

export async function getAllSavedLessons(): Promise<Lesson[]> {
  try {
    return await db.lessons.orderBy('updatedAt').reverse().toArray();
  } catch {
    const all = await db.lessons.toArray();
    return all.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
  }
}

/**
 * Strict read used by the search-first generator so storage/IndexedDB errors
 * are reported to the user rather than silently falling back to AI generation.
 */
export async function getSavedLessonsStrict(): Promise<Lesson[]> {
  const all = await db.lessons.toArray();
  return all.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
}

export async function getLessonFromDb(id: string): Promise<Lesson | undefined> {
  return db.lessons.get(id);
}

export async function deleteLessonFromDb(id: string): Promise<void> {
  await db.lessons.delete(id);
}

export async function updateLessonProgress(
  id: string,
  sceneIndex: number,
  completedSceneId?: string,
  fallbackLesson?: Lesson,
): Promise<void> {
  const existing = await db.lessons.get(id);
  const target = existing ?? fallbackLesson;
  if (!target) return;

  const completedSet = new Set(target.completedSceneIds ?? []);
  if (completedSceneId) completedSet.add(completedSceneId);

  await db.lessons.put({
    ...target,
    lastViewedAt: Date.now(),
    lastOpenedSceneIndex: sceneIndex,
    completedSceneIds: Array.from(completedSet),
    updatedAt: target.updatedAt ?? Date.now(),
  });
}

export async function getRecentlyViewedLessons(limit = 4): Promise<Lesson[]> {
  const all = await db.lessons.toArray();
  return all
    .filter((l) => typeof l.lastViewedAt === 'number' && l.lastViewedAt > 0)
    .sort((a, b) => (b.lastViewedAt ?? 0) - (a.lastViewedAt ?? 0))
    .slice(0, limit);
}
