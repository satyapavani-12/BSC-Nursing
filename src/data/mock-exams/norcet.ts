import type { MockQuestion, ExamConfig } from './types';

export const norcetQuestions: MockQuestion[] = [
  {
    id: 'norcet_001',
    question: 'A patient with acute myocardial infarction is admitted to the ICU. Which of the following is the PRIORITY nursing intervention in the first 24 hours?',
    options: [
      'Encourage ambulation to prevent complications',
      'Continuous ECG monitoring and assessment of chest pain',
      'Provide high-fiber diet immediately',
      'Administer oral hypoglycemic agents'
    ],
    correctAnswer: 1,
    explanation: 'Continuous cardiac monitoring is essential in the first 24 hours post-MI to detect arrhythmias, reinfarction, and changes in cardiac status. Chest pain assessment guides timely intervention.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_002',
    question: 'The normal adult blood pressure is:',
    options: [
      '90/60 mmHg',
      '120/80 mmHg',
      '140/90 mmHg',
      '160/100 mmHg'
    ],
    correctAnswer: 1,
    explanation: 'Normal adult blood pressure is approximately 120/80 mmHg. 140/90 or higher indicates hypertension.',
    subject: 'Anatomy & Physiology'
  },
  {
    id: 'norcet_003',
    question: 'Which of the following is a sign of impending eclampsia?',
    options: [
      'Proteinuria and edema',
      'Hyperreflexia and severe headache',
      'Hemoglobin 11 g/dL',
      'Weight gain of 1 kg/month'
    ],
    correctAnswer: 1,
    explanation: 'Hyperreflexia, severe headache, visual disturbances, and epigastric pain are warning signs of impending eclampsia. Immediate medical attention is required.',
    subject: 'OBG Nursing'
  },
  {
    id: 'norcet_004',
    question: 'The priority nursing action for a patient with anaphylaxis is:',
    options: [
      'Apply ice packs',
      'Administer epinephrine IM immediately',
      'Encourage deep breathing exercises',
      'Give oral antihistamines only'
    ],
    correctAnswer: 1,
    explanation: 'Epinephrine is the first-line drug for anaphylaxis. It reverses bronchospasm, vasodilation, and angioedema rapidly.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_005',
    question: 'Apgar score is assessed at:',
    options: [
      'Birth only',
      '1 minute and 5 minutes after birth',
      '10 minutes after birth only',
      '24 hours after birth'
    ],
    correctAnswer: 1,
    explanation: 'Apgar score is assessed at 1 minute and 5 minutes after birth to evaluate newborn heart rate, respiratory effort, muscle tone, reflex irritability, and color.',
    subject: 'OBG Nursing'
  },
  {
    id: 'norcet_006',
    question: 'The most common cause of community-acquired pneumonia is:',
    options: [
      'Streptococcus pneumoniae',
      'Pseudomonas aeruginosa',
      'Mycobacterium tuberculosis',
      'Candida albicans'
    ],
    correctAnswer: 0,
    explanation: 'Streptococcus pneumoniae is the most common causative agent of community-acquired pneumonia.',
    subject: 'Microbiology'
  },
  {
    id: 'norcet_007',
    question: 'Normal urine output for an adult is:',
    options: [
      'Less than 400 mL/day',
      '30-50 mL/hour',
      '800-2000 mL/day',
      'More than 3000 mL/day'
    ],
    correctAnswer: 2,
    explanation: 'Normal adult urine output is approximately 800-2000 mL/day (about 30-50 mL/hour). Less than 400 mL/day is oliguria.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_008',
    question: 'Which electrolyte imbalance is most associated with cardiac arrhythmias?',
    options: [
      'Sodium imbalance',
      'Potassium imbalance',
      'Magnesium imbalance',
      'Phosphate imbalance'
    ],
    correctAnswer: 1,
    explanation: 'Potassium imbalance (hypokalemia or hyperkalemia) significantly affects cardiac conduction and can cause life-threatening arrhythmias.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_009',
    question: 'The primary purpose of a nursing care plan is to:',
    options: [
      'Document hospital revenue',
      'Provide individualized, goal-directed patient care',
      'Replace physician orders',
      'Serve as legal evidence only'
    ],
    correctAnswer: 1,
    explanation: 'A nursing care plan provides a systematic, individualized approach to patient care with specific goals, interventions, and evaluation criteria.',
    subject: 'Nursing Foundation'
  },
  {
    id: 'norcet_010',
    question: 'The most common site for pressure ulcer development is:',
    options: [
      'Elbow',
      'Sacrum',
      'Hand',
      'Abdomen'
    ],
    correctAnswer: 1,
    explanation: 'Bony prominences such as the sacrum, heels, hips, and elbows are common pressure ulcer sites, with the sacrum being most common in bedridden patients.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_011',
    question: 'IM injection in an adult is commonly given at:',
    options: [
      'Deltoid site',
      'Gluteus maximus site',
      'Vastus lateralis site',
      'All of the above'
    ],
    correctAnswer: 3,
    explanation: 'Common IM injection sites in adults include deltoid, ventrogluteal, dorsogluteal (gluteus maximus), and vastus lateralis.',
    subject: 'Nursing Foundation'
  },
  {
    id: 'norcet_012',
    question: 'Normal fetal heart rate is:',
    options: [
      '60-80 bpm',
      '110-160 bpm',
      '180-200 bpm',
      '40-60 bpm'
    ],
    correctAnswer: 1,
    explanation: 'Normal fetal heart rate ranges from 110-160 beats per minute. Rates outside this range may indicate fetal distress.',
    subject: 'OBG Nursing'
  },
  {
    id: 'norcet_013',
    question: 'The priority intervention for a patient having a generalized tonic-clonic seizure is:',
    options: [
      'Restrain the patient tightly',
      'Insert an airway forcefully',
      'Protect from injury and maintain airway',
      'Give oral fluids immediately'
    ],
    correctAnswer: 2,
    explanation: 'During a seizure, protect the patient from injury, loosen tight clothing, position on side, and maintain airway. Never restrain or insert objects into the mouth.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_014',
    question: 'Which vaccine is given at birth?',
    options: [
      'DPT',
      'MMR',
      'BCG and Hepatitis B',
      'Typhoid'
    ],
    correctAnswer: 2,
    explanation: 'BCG (Bacillus Calmette-Guérin) and Hepatitis B vaccines are typically administered at birth as part of the national immunization schedule.',
    subject: 'Child Health Nursing'
  },
  {
    id: 'norcet_015',
    question: 'The normal pH of blood is:',
    options: [
      '6.8-7.0',
      '7.35-7.45',
      '7.50-7.60',
      '7.70-7.80'
    ],
    correctAnswer: 1,
    explanation: 'Normal arterial blood pH is 7.35-7.45. Below 7.35 is acidosis; above 7.45 is alkalosis.',
    subject: 'Anatomy & Physiology'
  },
  {
    id: 'norcet_016',
    question: 'Which of the following is the most important nursing action to prevent hospital-acquired infection?',
    options: [
      'Administer antibiotics routinely',
      'Hand hygiene before and after patient contact',
      'Keep all patients in isolation',
      'Use sterile gloves for all procedures'
    ],
    correctAnswer: 1,
    explanation: 'Hand hygiene is the single most effective measure to prevent hospital-acquired (nosocomial) infections.',
    subject: 'Microbiology'
  },
  {
    id: 'norcet_017',
    question: 'The antidote for heparin overdose is:',
    options: [
      'Protamine sulfate',
      'Vitamin K',
      'Naloxone',
      'Flumazenil'
    ],
    correctAnswer: 0,
    explanation: 'Protamine sulfate is the specific antidote for heparin overdose. Vitamin K reverses warfarin.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_018',
    question: 'Postoperative care priority after thyroidectomy includes assessing for:',
    options: [
      'Hyperglycemia',
      'Respiratory distress and hemorrhage',
      'Joint stiffness',
      'Hyperthermia only'
    ],
    correctAnswer: 1,
    explanation: 'After thyroidectomy, monitor for respiratory distress due to laryngeal edema or hemorrhage, and signs of thyroid crisis or hypocalcemia.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_019',
    question: 'The primary nutrient needed for wound healing is:',
    options: [
      'Vitamin C',
      'Protein',
      'Carbohydrate',
      'Fat'
    ],
    correctAnswer: 1,
    explanation: 'Protein is essential for tissue repair, collagen synthesis, and wound healing. Vitamin C supports collagen formation but protein is primary.',
    subject: 'Nutrition'
  },
  {
    id: 'norcet_020',
    question: 'Normal serum sodium level is:',
    options: [
      '135-145 mEq/L',
      '3.5-5.0 mEq/L',
      '8.5-10.5 mg/dL',
      '135-145 mmol/L'
    ],
    correctAnswer: 0,
    explanation: 'Normal serum sodium is 135-145 mEq/L (or mmol/L). Hyponatremia is below 135; hypernatremia is above 145.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_021',
    question: 'The first stage of labor begins with:',
    options: [
      'Delivery of the baby',
      'Delivery of the placenta',
      'Onset of regular uterine contractions',
      'Rupture of membranes only'
    ],
    correctAnswer: 2,
    explanation: 'The first stage of labor begins with regular uterine contractions and ends with full cervical dilation (10 cm).',
    subject: 'OBG Nursing'
  },
  {
    id: 'norcet_022',
    question: 'Which position is best for a patient in shock?',
    options: [
      'High Fowler',
      'Supine with legs elevated (Trendelenburg modified)',
      'Prone',
      'Left lateral'
    ],
    correctAnswer: 1,
    explanation: 'In shock, place patient supine with legs elevated to improve venous return and vital organ perfusion, unless contraindicated.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_023',
    question: 'The normal respiratory rate for an adult is:',
    options: [
      '5-10 breaths/min',
      '12-20 breaths/min',
      '30-40 breaths/min',
      '50-60 breaths/min'
    ],
    correctAnswer: 1,
    explanation: 'Normal adult respiratory rate is 12-20 breaths per minute. Tachypnea is >20; bradypnea is <12.',
    subject: 'Anatomy & Physiology'
  },
  {
    id: 'norcet_024',
    question: 'Which of the following is NOT a sign of dehydration?',
    options: [
      'Decreased urine output',
      'Increased skin turgor',
      'Dry mucous membranes',
      'Orthostatic hypotension'
    ],
    correctAnswer: 1,
    explanation: 'Decreased skin turgor (tenting) is a sign of dehydration. Increased skin turgor is not.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_025',
    question: 'The best method to verify NG tube placement is:',
    options: [
      'Listen for air insufflation sound',
      'Check aspirate pH and confirm with X-ray',
      'Ask patient if they feel it',
      'Check tube length externally only'
    ],
    correctAnswer: 1,
    explanation: 'The most reliable methods are checking gastric aspirate pH (acidic) and confirming with radiography/X-ray.',
    subject: 'Nursing Foundation'
  },
  {
    id: 'norcet_026',
    question: 'The leading cause of maternal mortality worldwide is:',
    options: [
      'Anemia',
      'Postpartum hemorrhage',
      'Gestational diabetes',
      'Urinary tract infection'
    ],
    correctAnswer: 1,
    explanation: 'Postpartum hemorrhage (obstetric hemorrhage) is a leading cause of maternal mortality globally.',
    subject: 'OBG Nursing'
  },
  {
    id: 'norcet_027',
    question: 'Which vaccine is contraindicated in pregnancy?',
    options: [
      'Tetanus toxoid',
      'Hepatitis B',
      'MMR (live vaccine)',
      'Influenza (inactivated)'
    ],
    correctAnswer: 2,
    explanation: 'Live vaccines such as MMR are contraindicated during pregnancy due to theoretical risk to the fetus.',
    subject: 'Community Health Nursing'
  },
  {
    id: 'norcet_028',
    question: 'The normal range of serum creatinine for adults is approximately:',
    options: [
      '0.6-1.2 mg/dL',
      '5-10 mg/dL',
      '15-20 mg/dL',
      '30-50 mg/dL'
    ],
    correctAnswer: 0,
    explanation: 'Normal serum creatinine is about 0.6-1.2 mg/dL (varies by lab, age, sex, and muscle mass).',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_029',
    question: 'The priority nursing diagnosis for a patient with COPD is:',
    options: [
      'Impaired gas exchange',
      'Excess fluid volume',
      'Impaired skin integrity',
      'Deficient knowledge about nutrition'
    ],
    correctAnswer: 0,
    explanation: 'COPD primarily affects gas exchange due to airway obstruction and alveolar damage. Impaired gas exchange is the priority nursing diagnosis.',
    subject: 'Medical Surgical Nursing'
  },
  {
    id: 'norcet_030',
    question: 'The first step in the nursing process is:',
    options: [
      'Implementation',
      'Assessment',
      'Evaluation',
      'Diagnosis'
    ],
    correctAnswer: 1,
    explanation: 'Assessment is the first step of the nursing process, involving systematic collection of patient data.',
    subject: 'Nursing Foundation'
  }
];

export const norcetConfig: ExamConfig = {
  id: 'norcet',
  name: 'NORCET',
  fullName: 'Nursing Officer Recruitment Common Eligibility Test',
  durationMinutes: 90,
  defaultQuestions: 60,
  markingScheme: '1 mark per correct answer',
  negativeMarking: 'No negative marking (varies by institute)',
  description: 'NORCET is conducted by AIIMS for recruitment of Nursing Officers across AIIMS institutes and other central government hospitals. The exam tests nursing knowledge, aptitude, and clinical reasoning.',
  questions: norcetQuestions
};
