const fs = require('fs');
const c = fs.readFileSync('src/data/mock-exams/extracted_questions.ts', 'utf-8');
const taggedNorcet = (c.match(/examTags: \["norcet"\]/g) || []).length;
const taggedEmpty = (c.match(/examTags: \[\]/g) || []).length;
console.log('Tagged norcet:', taggedNorcet);
console.log('Tagged empty:', taggedEmpty);
// Find image-based questions
const imgPattern = /image|X-ray|ECG|EKG|radiograph|scan|ultrasound|MRI|CT scan|shown in the figure|as shown|diagram|strip|tracing/gi;
const lines = c.split('\n');
let imgCount = 0;
for (let i = 0; i < lines.length; i++) {
  if (imgPattern.test(lines[i])) {
    imgCount++;
    if (imgCount <= 5) console.log('IMG:', lines[i].trim().substring(0, 100));
  }
}
console.log('Lines mentioning image:', imgCount);