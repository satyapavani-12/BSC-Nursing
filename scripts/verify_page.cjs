const fs = require('fs');
const html = fs.readFileSync('dist/mock-exams/norcet/take/index.html', 'utf-8');
const match = html.match(/<div id="questions-data"[^>]*>(.*?)<\/div>/s);
if (match) {
  const data = JSON.parse(match[1]);
  console.log('Total questions:', data.length);
  const tagged = data.filter(q => q.examTags && q.examTags.includes('norcet')).length;
  const untagged = data.filter(q => !q.examTags || q.examTags.length === 0).length;
  console.log('Tagged (norcet/PDF):', tagged, '=' + Math.round(tagged/data.length*100) + '%');
  console.log('Untagged (chapter):', untagged, '=' + Math.round(untagged/data.length*100) + '%');
  console.log('Has undefined questions:', data.some(q => q.question === undefined || q.question === 'undefined'));
  console.log('Has -1 answers:', data.filter(q => q.correctAnswer === -1).length);
  console.log('Sample tagged:', (data.filter(q => q.examTags?.includes('norcet'))[0]?.question || '').substring(0,60));
  console.log('Sample untagged:', (data.filter(q => !q.examTags || q.examTags.length === 0)[0]?.question || '').substring(0,60));
} else {
  console.log('questions-data not found');
}