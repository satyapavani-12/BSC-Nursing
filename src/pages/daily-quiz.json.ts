import type { APIRoute } from 'astro';
import { DAILY_DECK } from '@data/daily-quiz';

/**
 * Machine-readable copy of the daily quiz deck.
 *
 * The push Worker fetches this once a day to find the question for the
 * current date, so it never has to keep its own copy of the questions.
 * The rotation is deterministic (day number modulo deck length), so this file
 * stays correct even when the site has not been rebuilt for a while.
 */
export const GET: APIRoute = () => {
  const body = JSON.stringify({
    generatedOn: new Date().toISOString().slice(0, 10),
    rotation: 'day-number-modulo-deck-length',
    deckSize: DAILY_DECK.length,
    deck: DAILY_DECK.map((question) => ({
      id: question.id,
      question: question.question,
      options: question.options,
      answer: question.correctAnswer,
      explanation: question.explanation ?? '',
      subject: question.subject,
    })),
  });

  return new Response(body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
