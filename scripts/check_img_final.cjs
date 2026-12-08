const fs = require('fs');
const html = fs.readFileSync('dist/mock-exams/norcet/take/index.html', 'utf-8');
const match = html.match(/<div id="questions-data"[^>]*>(.*?)<\/div>/s);
if (match) {
  const data = JSON.parse(match[1]);
  const imgKeywords = ['image', 'x-ray', 'ecg', 'ekg', 'radiograph', 'scan', 'ultrasound', 'mri', 'ct ', 'figure', 'diagram', 'shown in', 'as shown', 'tracing', 'strip'];
  const imgQuestions = data.filter(q => {
    const combined = (q.question + ' ' + (q.options||[]).join(' ') + ' ' + q.explanation).toLowerCase();
    return imgKeywords.some(k => combined.includes(k));
  });
  imgQuestions.forEach((q, i) => {
    console.log(`\nImage Q${i+1}:`);
    console.log('  Question:', q.question);
    console.log('  Options:', q.options.join(' | '));
    console.log('  Source:', q.source);
    console.log('  Tags:', q.examTags);
  });
} else {
  console.log('questions-data not found');
}