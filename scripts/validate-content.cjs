/**
 * Lightweight content checks for CI.
 *
 * This is not a replacement for `astro check`; it catches the mistakes that
 * have actually happened in this repository: broken frontmatter, chapters with
 * too few MCQs, legacy heading variants, BOMs, and chapters with no PYQs.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const chaptersDir = path.join(root, 'src', 'content', 'chapters');
const pyqDir = path.join(root, 'src', 'data', 'pyq');

const errors = [];
const warnings = [];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const data = { __raw: match[1] };
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (pair) data[pair[1]] = pair[2].trim();
  }
  return data;
}

const chapterFiles = walk(chaptersDir);
const chapterIds = new Set();

for (const file of chapterFiles) {
  const relative = path.relative(chaptersDir, file).replace(/\\/g, '/').replace(/\.mdx$/, '');
  const source = fs.readFileSync(file, 'utf8');
  chapterIds.add(relative);

  if (source.charCodeAt(0) === 0xfeff) {
    errors.push(`${relative}: file starts with a UTF-8 BOM`);
  }

  const frontmatter = parseFrontmatter(source);
  if (!frontmatter) {
    errors.push(`${relative}: missing frontmatter`);
    continue;
  }

  for (const key of ['title', 'subject', 'semester', 'chapterNo', 'level', 'summary', 'tags', 'minutes', 'updated']) {
    if (!frontmatter[key]) errors.push(`${relative}: frontmatter is missing "${key}"`);
  }
  if (!/^outcomes:/m.test(frontmatter.__raw)) {
    errors.push(`${relative}: frontmatter is missing "outcomes"`);
  }

  const semester = Number(frontmatter.semester);
  if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
    errors.push(`${relative}: semester must be an integer from 1 to 8`);
  }

  const expectedPrefix = `sem-${frontmatter.semester}/${frontmatter.subject}/`;
  if (!relative.startsWith(expectedPrefix)) {
    errors.push(`${relative}: path does not match subject "${frontmatter.subject}" and semester "${frontmatter.semester}"`);
  }

  const mcqCount = (source.match(/<MCQ\b/g) || []).length;
  if (mcqCount < 5) {
    errors.push(`${relative}: has ${mcqCount} MCQs (expected at least 5)`);
  }

  if (/^##\s+(In simple terms|Quick review)\s*$/m.test(source)) {
    errors.push(`${relative}: uses a legacy heading ("In simple terms" or "Quick review")`);
  }

  if (/â€|Ã|Â/.test(source)) {
    errors.push(`${relative}: contains mojibake characters`);
  }
}

// Previous-year question coverage.
const chapterRefs = new Set();
let pyqSets = 0;
let pyqQuestions = 0;

for (const file of fs.readdirSync(pyqDir)) {
  if (!file.endsWith('.ts') || file === 'index.ts' || file === 'types.ts') continue;
  const source = fs.readFileSync(path.join(pyqDir, file), 'utf8');
  for (const match of source.matchAll(/chapter:\s*'([^']+)'/g)) {
    chapterRefs.add(match[1]);
    pyqSets += 1;
  }
  pyqQuestions += (source.match(/\bq:\s*'/g) || []).length;
}

for (const id of chapterIds) {
  if (!chapterRefs.has(id)) errors.push(`${id}: no previous-year questions`);
}

for (const id of chapterRefs) {
  if (!chapterIds.has(id)) errors.push(`PYQ entry "${id}" does not match a chapter file`);
}

// Mock-exam pool checks that are safe to enforce today.
const poolPath = path.join(root, 'src', 'data', 'mock-exams', 'extracted_questions.ts');
if (fs.existsSync(poolPath)) {
  const source = fs.readFileSync(poolPath, 'utf8');
  const ids = [...source.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  if (duplicates.size > 0) {
    warnings.push(`mock-exam pool has ${duplicates.size} duplicate question id(s) — these can collide in a test`);
  }
}

console.log(`Chapters: ${chapterIds.size}`);
console.log(`PYQ entries: ${pyqSets} sets / ${pyqQuestions} questions`);
console.log(`Chapter MCQ checks: ${chapterFiles.length}`);

for (const warning of warnings) console.warn(`warning: ${warning}`);
for (const error of errors) console.error(`error: ${error}`);

if (errors.length > 0) {
  console.error(`\nValidation failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log('\nContent validation passed.');
