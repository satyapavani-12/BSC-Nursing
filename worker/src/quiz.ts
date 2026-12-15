/**
 * Picking the question for a given day.
 *
 * The website rotates the deck by day number: `dayNumber % deck.length`.
 * The reminder must land on the question the reader will see at 7 am, so it
 * uses the same rule, computed in India Standard Time (UTC+5:30, no DST).
 */

export interface DeckQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
  subject: string;
}

export interface DailyQuizFeed {
  generatedOn?: string;
  rotation?: string;
  deckSize: number;
  deck: DeckQuestion[];
}

export const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 86_400_000;

/** Whole days since the Unix epoch, in India Standard Time. */
export function istDayIndex(date: Date): number {
  const shifted = new Date(date.getTime() + IST_OFFSET_MS);
  return Math.floor(
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()) / DAY_MS,
  );
}

/** The question the site shows on that IST calendar day. */
export function questionForDay(feed: DailyQuizFeed, date: Date): DeckQuestion {
  const size = feed.deck.length;
  const index = ((istDayIndex(date) % size) + size) % size;
  return feed.deck[index];
}
