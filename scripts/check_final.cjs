const fs = require('fs');
const html = fs.readFileSync('dist/mock-exams/norcet/take/index.html', 'utf-8');
const match = html.match(/<div id="questions-data"[^>]*>(.*?)<\/div>/s);
if (match) {
  const data = JSON.parse(match[1]);
  const pdf = data.filter(q => q.source.startsWith('pdf_')).length;
  const chapter = data.filter(q => q.source.startsWith('chapter_')).length;
  console.log('Build-time embedded: PDF=' + pdf + ' Chapter=' + chapter + ' Total=' + data.length);
  const allPdf = data.filter(q => q.source.startsWith('pdf_'));
  const allChapter = data.filter(q => q.source.startsWith('chapter_'));
  console.log('Available in embedded pool: PDF=' + allPdf.length + ' Chapter=' + allChapter.length);
  // Check the actual question content
  if (allPdf.length > 0) {
    console.log('First PDF question:', allPdf[0].question.substring(0, 60));
  }
  if (allChapter.length > 0) {
    console.log('First Chapter question:', allChapter[0].question.substring(0, 60));
  }
} else {
  console.log('questions-data not found');
}