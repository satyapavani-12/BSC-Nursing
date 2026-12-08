const fs = require('fs');
const c = fs.readFileSync('src/data/mock-exams/extracted_questions.ts', 'utf-8');
const pdfCount = (c.match(/source: "pdf_/g) || []).length;
const chapterCount = (c.match(/source: "chapter_/g) || []).length;
console.log('PDF questions in pool:', pdfCount);
console.log('Chapter questions in pool:', chapterCount);
console.log('Total:', pdfCount + chapterCount);
// Check for -1 answers in PDF questions specifically
const pdfMinus1 = c.match(/source: "pdf_[^"]*"[^}]*correctAnswer: -1/g) || [];
console.log('PDF questions with -1 answer:', pdfMinus1.length);
// Check for image keywords in remaining PDF questions
const strictImgKeywords = [
  'shown in the image', 'shown in image', 'in the image', 'this image', 'image below', 'image above',
  'identify the', 'image shows', 'image depicts', 'image reveals', 'as shown in', 'in the figure',
  'figure shows', 'radiograph', 'x-ray', 'xray', 'ecg strip', 'ekg strip', 'ct scan', 'mri scan',
  'ultrasound', 'sonogram', 'mammogram', 'angiogram', 'echocardiogram', 'ctg ', 'fetal heart tracing',
  'ecg ', 'ekg ', 'trace the', 'tracing shows', 'strip shows', 'diagnostic image',
  'medical image', 'clinical image', 'image identification', 'identify from image',
  'what is shown', 'shown below', 'shown above', 'picture of', 'photo of',
  'identify the medical', 'identify the structure', 'identify the organ',
  'identify the part', 'identify the site', 'identify the area',
  'look at the image', 'look at the figure', 'look at the picture',
  'observe the image', 'observe the figure', 'observe the picture',
  'examine the image', 'examine the figure', 'study the image',
  'study the figure', 'image identification', 'visual identification'
];
const lines = c.split('\n');
let imgPdfCount = 0;
let currentPdfQ = null;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('source: "pdf_')) {
    currentPdfQ = lines[i];
  }
  if (currentPdfQ && strictImgKeywords.some(k => lines[i].toLowerCase().includes(k))) {
    imgPdfCount++;
    if (imgPdfCount <= 3) console.log('IMG PDF:', lines[i].trim().substring(0, 80));
    currentPdfQ = null;
  }
}
console.log('PDF questions matching image keywords:', imgPdfCount);