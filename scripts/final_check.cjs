const fs = require('fs');
const c = fs.readFileSync('src/data/mock-exams/extracted_questions.ts', 'utf-8');
const pdf = (c.match(/source: "pdf_/g) || []).length;
const chapter = (c.match(/source: "chapter_/g) || []).length;
console.log('PDF questions:', pdf);
console.log('Chapter questions:', chapter);
console.log('Total:', pdf + chapter);
console.log('\nSplit examples:');
for (const n of [10, 20, 30, 50, 60]) {
  const pdfTake = Math.ceil(n * 0.7);
  const chapterTake = n - pdfTake;
  console.log(`  ${n} questions: ${pdfTake} PDF (${Math.round(pdfTake/n*100)}%) + ${chapterTake} Chapter (${Math.round(chapterTake/n*100)}%)`);
}
// Verify pool can satisfy splits
const neededPdf = Math.ceil(60 * 0.7);
const neededChapter = 60 - neededPdf;
console.log(`\nPool can satisfy 60 questions: PDF ${pdf >= neededPdf ? 'YES' : 'NO'} (need ${neededPdf}, have ${pdf}), Chapter ${chapter >= neededChapter ? 'YES' : 'NO'} (need ${neededChapter}, have ${chapter})`);