const fs = require('fs');
const text = fs.readFileSync('src/content/chapters/sem-1/applied-anatomy/circulatory-system.mdx', 'utf-8');
const mcqRe = /<MCQ\s+q="([^"]*)"\s+options=\{\s*\[([^\]]*)\]\s*\}\s+answer=\s*\{(\d+)\}\s+explain="([^"]*)"\s*\/>/g;
let count = 0;
let m;
while ((m = mcqRe.exec(text)) !== null) {
  count++;
  console.log('Found:', m[1].substring(0, 60));
}
console.log('Total:', count);