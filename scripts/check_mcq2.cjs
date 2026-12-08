const fs = require('fs');
const path = require('path');
const re = /<MCQ\s+q="([^"]*)"\s+options=\{\s*\[([^\]]*)\]\s*\}\s+answer=\s*\{(\d+)\}\s+explain="([^"]*)"\s*\/>/g;

const dir = 'src/content/chapters';
let total = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.mdx')) {
      const text = fs.readFileSync(full, 'utf-8');
      let m;
      while ((m = re.exec(text)) !== null) {
        total++;
      }
    }
  }
}
walk(dir);
console.log('Total MCQ questions found:', total);