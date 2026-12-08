import type { ExamConfig } from './types';
import { PYQ_QUESTIONS } from './extracted_questions';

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
  const pool = PYQ_QUESTIONS.filter((q: any) => q.examTags.includes(examId));
  const available = pool.length;
  const take = Math.min(count, available);

  let selected = [...pool];
  if (shuffle) {
    selected = selected.sort(() => Math.random() - 0.5);
  }
  return selected.slice(0, take);
}

export function getAvailableQuestionCount(examId: string): number {
  return PYQ_QUESTIONS.filter((q: any) => q.examTags.includes(examId)).length;
}
