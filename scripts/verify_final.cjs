const fs = require('fs');
const html = fs.readFileSync('dist/mock-exams/norcet/take/index.html', 'utf-8');
const match = html.match(/<div id="questions-data"[^>]*>(.*?)<\/div>/s);
if (match) {
  const data = JSON.parse(match[1]);
  console.log('Total questions:', data.length);
  const pdf = data.filter(q => q.source.startsWith('pdf_')).length;
  const chapter = data.filter(q => q.source.startsWith('chapter_')).length;
  console.log('PDF (70%):', pdf, '=' + Math.round(pdf/data.length*100) + '%');
  console.log('Chapter (30%):', chapter, '=' + Math.round(chapter/data.length*100) + '%');
  const tagged = data.filter(q => q.examTags && q.examTags.includes('norcet')).length;
  console.log('All tagged norcet:', tagged);
  console.log('Has undefined questions:', data.some(q => q.question === undefined || q.question === 'undefined'));
  console.log('Has -1 answers:', data.filter(q => q.correctAnswer === -1).length);
  // More precise image detection - actual image references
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
  const imgQuestions = data.filter(q => {
    const combined = (q.question + ' ' + q.explanation).toLowerCase();
    return strictImgKeywords.some(k => combined.includes(k));
  });
  console.log('Image-based questions (strict):', imgQuestions.length);
  imgQuestions.forEach((q, i) => {
    console.log(`  Img Q${i+1}: ${q.question.substring(0,80)} [${q.source}]`);
  });
  console.log('\nSample PDF:', (data.find(q => q.source.startsWith('pdf_'))?.question || '').substring(0,60));
  console.log('Sample Chapter:', (data.find(q => q.source.startsWith('chapter_'))?.question || '').substring(0,60));
} else {
  console.log('questions-data not found');
}