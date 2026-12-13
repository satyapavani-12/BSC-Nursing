const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, '..', 'extracted_questions');
// Staging output: review these questions and merge the verified ones into
// extracted_questions.ts. This file is not imported by the site.
const outputFile = path.join(__dirname, '..', 'src', 'data', 'mock-exams', 'extracted-pdf-questions.ts');

// Read all text files
const files = fs.readdirSync(inputDir).filter(f => f.endsWith('_raw.txt'));

let allQuestions = [];
let questionId = 41; // Start after existing 40 manual questions

for (const file of files) {
  const content = fs.readFileSync(path.join(inputDir, file), 'utf-8');
  
  // Split into question blocks by number pattern "1.", "2.", etc.
  const questionBlocks = content.split(/(?=\n\d+\.\s)/);
  
  for (const block of questionBlocks) {
    if (!block.trim()) continue;
    
    const lines = block.split('\n').map(l => l.trim()).filter(l => l);
    
    if (lines.length === 0) continue;
    
    // Find question number line (e.g., "1." or "1.")
    let qNumMatch = block.match(/^(\d+)\.\s*/m);
    if (!qNumMatch) continue;
    
    // Extract question text - everything between question number and first option
    const questionMatch = block.match(/^\d+\.\s*(.*?)(?=\n\s*\([a-d]\))/ims);
    if (!questionMatch) continue;
    
    let questionText = questionMatch[1].replace(/\s+/g, ' ').trim();
    
    // Skip if question text is too short or looks like header/footer
    if (questionText.length < 10) continue;
    
    // Extract options
    const options = [];
    const optionRegex = /\(([a-d])\)\s*([^\n]+(?:\n[^\n]*)*?)(?=\n\s*\([a-d]\)|\n\d+\.|$)/gims;
    
    let optMatch;
    while ((optMatch = optionRegex.exec(block)) !== null) {
      const optText = optMatch[2].replace(/\s+/g, ' ').trim();
      if (optText.length > 0) {
        options.push(optText);
      }
    }
    
    // Must have exactly 4 options
    if (options.length !== 4) continue;
    
    // Find source file info for exam tag
    let examTags = ['norcet', 'rrb', 'esic'];
    
    // Try to extract subject from file name or content
    let subject = 'Medical Surgical Nursing';
    const fileName = file.toLowerCase();
    if (fileName.includes('obg') || fileName.includes('obstet') || fileName.includes('maternal')) {
      subject = 'OBG Nursing';
    } else if (fileName.includes('child') || fileName.includes('pediatric') || fileName.includes('neonate')) {
      subject = 'Child Health Nursing';
    } else if (fileName.includes('mental') || fileName.includes('psych')) {
      subject = 'Mental Health Nursing';
    } else if (fileName.includes('community')) {
      subject = 'Community Health Nursing';
    } else if (fileName.includes('nutrition')) {
      subject = 'Nutrition';
    } else if (fileName.includes('microbio')) {
      subject = 'Microbiology';
    } else if (fileName.includes('pharm')) {
      subject = 'Pharmacology';
    } else if (fileName.includes('anat') || fileName.includes('physio')) {
      subject = 'Anatomy & Physiology';
    }
    
    allQuestions.push({
      id: `q_${String(questionId).padStart(3, '0')}`,
      question: questionText,
      options: options,
      correctAnswer: -1, // UNKNOWN - needs manual verification
      explanation: 'Answer needs verification from reliable nursing source.',
      subject: subject,
      examTags: ['norcet', 'rrb', 'esic'],
      source: 'PDF-extracted'
    });
    
    questionId++;
  }
}

console.log(`Parsed ${allQuestions.length} questions from PDF extracts.`);

// Write TypeScript file
const tsContent = `import type { MockQuestion } from './types';

export const EXTRACTED_PDF_QUESTIONS: MockQuestion[] = [
${allQuestions.map(q => `  {
    id: '${q.id}',
    question: ${JSON.stringify(q.question)},
    options: ${JSON.stringify(q.options)},
    correctAnswer: ${q.correctAnswer}, // ⚠️ NEEDS VERIFICATION - currently -1
    explanation: ${JSON.stringify(q.explanation)},
    subject: ${JSON.stringify(q.subject)},
    examTags: ${JSON.stringify(q.examTags)},
    source: ${JSON.stringify(q.source)}
  }`).join(',\n')}
];
`;

fs.writeFileSync(outputFile, tsContent);
console.log(`Written ${allQuestions.length} questions to ${outputFile}`);
console.log('\n⚠️  NOTE: All correctAnswer values are set to -1 (unknown).');
console.log('⚠️  You must manually verify each answer from reliable nursing sources.');
console.log('⚠️  Questions marked with -1 will NOT appear in mock exams until verified.');