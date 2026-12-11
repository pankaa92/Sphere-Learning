import type { GenerateLessonRequest, Lesson } from '../../types/lesson';
import { saveLessonToDb } from '../storage/db';

let lastGenerationTs = 0;
const CLIENT_COOLDOWN_MS = 8_000;

export function getRemainingCooldownSeconds(): number {
  const elapsed = Date.now() - lastGenerationTs;
  if (elapsed >= CLIENT_COOLDOWN_MS) return 0;
  return Math.ceil((CLIENT_COOLDOWN_MS - elapsed) / 1000);
}

export async function generateStructuredLesson(
  params: GenerateLessonRequest,
): Promise<Lesson> {
  const waitSec = getRemainingCooldownSeconds();
  if (waitSec > 0) {
    throw new Error(`COOLDOWN:${waitSec}`);
  }

  lastGenerationTs = Date.now();

  const res = await fetch('/api/generate-lesson', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.lesson) {
    throw new Error(data.error || 'Unable to generate lesson.');
  }

  const saved = await saveLessonToDb(data.lesson as Lesson);
  return saved;
}
