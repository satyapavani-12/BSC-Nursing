import type { PyqQuestion, PyqSet } from './types';
import { sem1a } from './sem-1a';
import { sem1b } from './sem-1b';
import { sem2a } from './sem-2a';
import { sem2b } from './sem-2b';
import { sem3a } from './sem-3a';
import { sem3b } from './sem-3b';
import { sem4a } from './sem-4a';
import { sem4b } from './sem-4b';
import { sem5a } from './sem-5a';
import { sem5b } from './sem-5b';
import { sem6a } from './sem-6a';
import { sem6b } from './sem-6b';
import { sem7 } from './sem-7';
import { sem8 } from './sem-8';

const allSets: PyqSet[] = [
  ...sem1a,
  ...sem1b,
  ...sem2a,
  ...sem2b,
  ...sem3a,
  ...sem3b,
  ...sem4a,
  ...sem4b,
  ...sem5a,
  ...sem5b,
  ...sem6a,
  ...sem6b,
  ...sem7,
  ...sem8,
];

const byChapter = new Map<string, PyqQuestion[]>();

for (const set of allSets) {
  if (byChapter.has(set.chapter)) {
    // Merge instead of silently dropping a duplicate entry.
    byChapter.get(set.chapter)!.push(...set.questions);
  } else {
    byChapter.set(set.chapter, [...set.questions]);
  }
}

/** Questions for one chapter id (`sem-1/subject/slug`), or an empty list. */
export function getPyq(chapterId: string): PyqQuestion[] {
  return byChapter.get(chapterId) ?? [];
}

/** Total number of question sets written so far (useful for progress pages). */
export const pyqChapterCount = byChapter.size;

/** Total number of questions written so far. */
export const pyqQuestionCount = allSets.reduce((sum, set) => sum + set.questions.length, 0);

export type { PyqAnswer, PyqQuestion, PyqSet, PyqType } from './types';
