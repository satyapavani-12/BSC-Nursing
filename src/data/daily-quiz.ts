import { MASTER_QUESTIONS } from './mock-exams/questions';
import type { MockQuestion } from './mock-exams/types';

/**
 * The daily quiz deck.
 *
 * Only questions that ship with an explanation are used, so every answer
 * teaches something instead of just scoring. The deck is fixed at build time
 * and shared by the homepage widget and the /daily-quiz archive, so both
 * always show the same question for the same day.
 */
export const DAILY_DECK: MockQuestion[] = MASTER_QUESTIONS.filter(
  (question) => question.explanation && question.explanation.trim().length > 0,
);

if (DAILY_DECK.length === 0) {
  throw new Error('Daily quiz deck is empty: mock questions need an explanation to be rotated.');
}

const DAY_MS = 86_400_000;

/** Whole days since the Unix epoch, in the visitor's own time zone. */
export function dayIndexFor(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

/** The question shown on a given calendar day. */
export function questionForDate(date: Date): MockQuestion {
  const index = ((dayIndexFor(date) % DAILY_DECK.length) + DAILY_DECK.length) % DAILY_DECK.length;
  return DAILY_DECK[index];
}

export interface PastQuestion {
  date: Date;
  /** Short label such as "14 Dec" */
  label: string;
  /** Machine-readable local date, e.g. "2026-12-14" */
  iso: string;
  item: MockQuestion;
}

const dateFormatter = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
const pad = (value: number) => String(value).padStart(2, '0');

/**
 * The questions from the last `count` days, newest first. Dates are absolute
 * on purpose: this list is rendered at build time, and a relative word like
 * "Yesterday" would be wrong on any visit after the build day.
 */
export function pastQuestions(count: number, from: Date = new Date()): PastQuestion[] {
  const out: PastQuestion[] = [];
  for (let offset = 1; offset <= count; offset += 1) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() - offset);
    out.push({
      date,
      label: dateFormatter.format(date),
      // Built from local parts: toISOString() would shift the day in UTC+ offsets.
      iso: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
      item: questionForDate(date),
    });
  }
  return out;
}

/** "A" to "D" label for an option index. */
export function optionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
