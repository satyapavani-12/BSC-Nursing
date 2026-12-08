const fs = require('fs');
const path = require('path');
const dir = 'src/content/chapters';

function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.mdx')) {
      const text = fs.readFileSync(full, 'utf-8');
      const matches = text.match(/<MCQ[\s\S]*?\/>/g);
      if (matches) {
        matches.forEach(m => {
          const relPath = full.split('src/content/chapters/')[1];
          console.log(relPath + ' | ' + m.substring(0, 100).replace(/\n/g, '\\n'));
        });
      }
    }
  }
}
walk(dir);