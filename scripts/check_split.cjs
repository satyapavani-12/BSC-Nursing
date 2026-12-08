const fs = require('fs');
const html = fs.readFileSync('dist/mock-exams/norcet/take/index.html', 'utf-8');
const match = html.match(/<div id="questions-data"[^>]*>(.*?)<\/div>/s);
if (match) {
  const data = JSON.parse(match[1]);
  const pdf = data.filter(q => q.source.startsWith('pdf_')).length;
  const chapter = data.filter(q => q.source.startsWith('chapter_')).length;
  console.log('Build-time embedded: PDF=' + pdf + ' Chapter=' + chapter + ' Total=' + data.length);
  // Simulate runtime split for 10 questions
  const allPdf = data.filter(q => q.source.startsWith('pdf_'));
  const allChapter = data.filter(q => q.source.startsWith('chapter_'));
  const pdfTake = Math.ceil(10 * 0.7);
  const chapterTake = 10 - pdfTake;
  console.log('Runtime split for 10: PDF=' + pdfTake + ' Chapter=' + chapterTake);
  console.log('Available: PDF=' + allPdf.length + ' Chapter=' + allChapter.length);
} else {
  console.log('questions-data not found');
}