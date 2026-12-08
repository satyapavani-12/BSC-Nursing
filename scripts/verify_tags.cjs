const fs = require('fs');
const c = fs.readFileSync('src/data/mock-exams/extracted_questions.ts', 'utf-8');
const pdf = (c.match(/source: "pdf_/g) || []).length;
const chapter = (c.match(/source: "chapter_/g) || []).length;
const norcetTag = (c.match(/examTags: \["norcet"\]/g) || []).length;
console.log('PDF questions:', pdf);
console.log('Chapter questions:', chapter);
console.log('Total:', pdf + chapter);
console.log('Tagged norcet:', norcetTag);
console.log('Tagged other:', (pdf + chapter) - norcetTag);
// Count unique tags
const tagMatches = c.match(/examTags: \[.*?\]/g) || [];
const tags = {};
tagMatches.forEach(t => {
  tags[t] = (tags[t] || 0) + 1;
});
console.log('\nTag distribution:');
Object.entries(tags).forEach(([tag, count]) => {
  console.log(`  ${tag}: ${count}`);
});