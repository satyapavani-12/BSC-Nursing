export type PyqType = 'essay' | 'short-note' | 'short-answer' | 'case' | 'mcq';

/**
 * A model answer is written for full marks.
 * `points` are shown as a numbered marking scheme, so each line can map to
 * one mark or one scoring point in the examiner's rubric.
 */
export interface PyqAnswer {
  /** One-line definition or opening statement. */
  intro?: string;
  /** Numbered scoring points. Inline HTML is allowed. */
  points: string[];
  /** Closing line, nursing implication or conclusion. */
  conclusion?: string;
  /** Shortcut that helps the student remember the answer. */
  examTip?: string;
}

export interface PyqQuestion {
  /** The question exactly as it should appear on the page. */
  q: string;
  /** Marks the question carries. */
  marks: number;
  type: PyqType;
  /** Leave empty until the detailed model answer is written. */
  answer?: PyqAnswer;
}

export interface PyqSet {
  /** Chapter id: sem-N/<subject>/<slug> */
  chapter: string;
  questions: PyqQuestion[];
}
