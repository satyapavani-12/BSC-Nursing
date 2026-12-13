# How the Previous Year Question (PYQ) bank works

Each chapter page ends with a **📝 Previous Year Questions** section. The questions and their detailed full-marks model answers live in
`src/data/pyq/sem-*.ts`, grouped by semester and subject.

The browser page is `/pyq/` (linked in the header as **PYQs**).

## Where the questions and answers live

| File | Contents |
|---|---|
| `src/data/pyq/types.ts` | TypeScript types for questions and answers |
| `src/data/pyq/sem-1a.ts` … `sem-8.ts` | The question bank with full model answers, split into small files |
| `src/data/pyq/index.ts` | Merges every file and exposes `getPyq(chapterId)` |
| `src/components/PreviousQuestions.astro` | Renders the Q&A section on each chapter page |
| `src/pages/pyq/index.astro` | Browse all PYQs by semester → subject → chapter |

A chapter id looks like `sem-1/nursing-foundation-i/vital-signs`. It must match the folder path
under `src/content/chapters/` exactly.

## Answer format (already complete for all 1,274 questions)

Every question has an `answer` object with:

```ts
answer: {
  intro: 'One or two sentences defining/introducing the topic.',
  points: [
    '**Bold lead-in:** explanation sentence.',   // one scoring mark each
    '**Bold lead-in:** explanation sentence.',
  ],
  conclusion: 'One sentence closing line.',
  examTip: 'One sentence tip for scoring full marks.',
},
```

- **10-mark essay/case:** 8–10 points
- **5-mark short note:** 4–5 points
- **3-mark short answer:** 2–3 points

Inline HTML (`<strong>`, `<em>`) is allowed inside `intro`, `points` and `conclusion`.

## Check your work

```bash
node -e "..."  # verify all answers present (see scripts/)
npm run build
```

## Status

- **285 chapters** across semesters 1–8
- **1,274 questions** in 326 question sets (4 or more per chapter)
- **1,274 detailed model answers** (one per question)
- Build passes cleanly (373 pages)
