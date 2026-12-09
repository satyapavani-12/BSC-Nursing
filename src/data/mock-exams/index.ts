import type { ExamConfig } from './types';
import { EXTRACTED_PDF_QUESTIONS } from './extracted_questions';

export const MOCK_EXAMS: Record<string, any> = {
  norcet: {
    id: 'norcet',
    name: 'NORCET',
    fullName: 'Nursing Officer Recruitment Common Eligibility Test',
    durationMinutes: 90,
    defaultQuestions: 60,
    markingScheme: '1 mark per correct answer',
    negativeMarking: 'No negative marking (varies by institute)',
    description: 'NORCET is conducted by AIIMS for recruitment of Nursing Officers across AIIMS institutes and other central government hospitals.',
  },
  rrb: {
    id: 'rrb',
    name: 'RRB',
    fullName: 'Railway Recruitment Board - Staff Nurse',
    durationMinutes: 90,
    defaultQuestions: 60,
    markingScheme: '1 mark per correct answer',
    negativeMarking: '1/3 mark deducted for wrong answer',
    description: 'RRB conducts Staff Nurse recruitment exams for Indian Railways.',
  },
  esic: {
    id: 'esic',
    name: 'ESIC',
    fullName: "Employees' State Insurance Corporation - Nursing",
    durationMinutes: 60,
    defaultQuestions: 50,
    markingScheme: '1 mark per correct answer',
    negativeMarking: '1/4 mark deducted for wrong answer',
    description: 'ESIC conducts recruitment for Nursing Staff in ESIC hospitals and dispensaries across India.',
  },
};

export const EXAM_CONFIGS: Record<string, any> = MOCK_EXAMS;

export const EXAM_IDS = Object.keys(MOCK_EXAMS);

export function getExamConfig(examId: string): any | undefined {
  return MOCK_EXAMS[examId];
}

export function getQuestionCountOptions(totalQuestions: number): number[] {
  const options = [10, 25, 50];
  return options.filter((n) => n <= totalQuestions && n <= 50);
}

export function getQuestionsForExam(examId: string, count: number, shuffle = true): any[] {
  const pdfPool = EXTRACTED_PDF_QUESTIONS.filter(
    (q: any) => q.source.startsWith('pdf_') && q.correctAnswer !== -1
  );
  const chapterPool = EXTRACTED_PDF_QUESTIONS.filter(
    (q: any) => q.source.startsWith('chapter_') && q.correctAnswer !== -1
  );

  // 70% from PDF (previous year questions), 30% from chapter questions
  const pdfTake = Math.ceil(count * 0.7);
  const chapterTake = count - pdfTake;

  const pdfAvailable = Math.min(pdfTake, pdfPool.length);
  const chapterAvailable = Math.min(chapterTake, chapterPool.length);

  let pdfSelected = [...pdfPool];
  let chapterSelected = [...chapterPool];

  if (shuffle) {
    pdfSelected = pdfSelected.sort(() => Math.random() - 0.5);
    chapterSelected = chapterSelected.sort(() => Math.random() - 0.5);
  }

  const result = [...pdfSelected.slice(0, pdfAvailable), ...chapterSelected.slice(0, chapterAvailable)];

  if (shuffle) {
    return result.sort(() => Math.random() - 0.5);
  }
  return result;
}

export function getAvailableQuestionCount(examId: string): number {
  return EXTRACTED_PDF_QUESTIONS.filter(
    (q: any) => q.correctAnswer !== -1
  ).length;
}

export function getPDFQuestionCount(): number {
  return EXTRACTED_PDF_QUESTIONS.filter(
    (q: any) => q.source.startsWith('pdf_') && q.correctAnswer !== -1
  ).length;
}

export function getChapterQuestionCount(): number {
  return EXTRACTED_PDF_QUESTIONS.filter(
    (q: any) => q.source.startsWith('chapter_') && q.correctAnswer !== -1
  ).length;
}
