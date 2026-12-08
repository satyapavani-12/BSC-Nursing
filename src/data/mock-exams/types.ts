export interface MockQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index 0-3
  explanation?: string;
  subject: string;
  examTags: string[]; // e.g. ['norcet', 'rrb', 'esic']
  source?: string;
}

export interface ExamConfig {
  id: string;
  name: string;
  fullName: string;
  durationMinutes: number;
  defaultQuestions: number;
  markingScheme: string;
  negativeMarking: string;
  description: string;
}

export interface MockResult {
  examId: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  score: number;
  percentage: number;
  timeTakenSeconds: number;
  durationMinutes: number;
  answers: Record<string, number>; // questionId -> selected option index
  correctAnswers: Record<string, number>; // questionId -> correct option index
  date: string;
}
