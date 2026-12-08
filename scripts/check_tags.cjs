const fs = require('fs');
const c = fs.readFileSync('src/data/mock-exams/extracted_questions.ts', 'utf-8');
const tagged = (c.match(/examTags: \["norcet"\]/g) || []).length;
const empty = (c.match(/examTags: \[\]/g) || []).length;
console.log('Tagged norcet:', tagged);
console.log('Tagged empty:', empty);
console.log('Total:', tagged + empty);
// Show first few entries
const lines = c.split('\n');
let count = 0;
for (let i = 0; i < lines.length && count < 5; i++) {
  if (lines[i].includes('examTags')) {
    console.log(lines[i]);
    count++;
  }
}