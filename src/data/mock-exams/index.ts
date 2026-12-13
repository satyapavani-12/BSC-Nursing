import type { ExamConfig, MockQuestion } from './types';
import { EXTRACTED_PDF_QUESTIONS } from './extracted_questions';

export const MOCK_EXAMS: Record<string, ExamConfig> = {
  norcet: {
    id: 'norcet',
    name: 'NORCET',
    fullName: 'Nursing Officer Recruitment Common Eligibility Test',
    durationMinutes: 90,
    defaultQuestions: 60,
    markingScheme: '1 mark per correct answer',
    negativeMarking: 'No negative marking',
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

export const EXAM_IDS = Object.keys(MOCK_EXAMS);

export function getExamConfig(examId: string): ExamConfig | undefined {
  return MOCK_EXAMS[examId];
}

export function getQuestionCountOptions(totalQuestions: number): number[] {
  const options = [10, 25, 50];
  return options.filter((n) => n <= totalQuestions && n <= 50);
}

export function getAvailableQuestionCount(_examId: string): number {
  return EXTRACTED_PDF_QUESTIONS.filter(
    (q: MockQuestion) => q.correctAnswer !== -1,
  ).length;
}
