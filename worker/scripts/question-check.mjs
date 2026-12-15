import { questionForDay } from '../src/quiz.ts';

const feed = await (await fetch('http://localhost:4321/daily-quiz.json')).json();
const page = await (await fetch('http://localhost:4321/daily-quiz/')).text();
const rendered = page.match(/id="dq-question"[^>]*>([^<]+)</)?.[1]?.trim();
const picked = questionForDay(feed, new Date());

console.log({
  istNow: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  renderedQuestion: rendered?.slice(0, 60),
  workerQuestion: picked.question.slice(0, 60),
  match: rendered === picked.question,
  deckSize: feed.deckSize,
  deckLength: feed.deck.length,
});
