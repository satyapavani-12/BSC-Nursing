import type { MockQuestion } from './types';

export const MASTER_QUESTIONS: MockQuestion[] = [
  {
    id: 'q_001',
    question: 'A patient with acute myocardial infarction is admitted to the ICU. Which of the following is the PRIORITY nursing intervention in the first 24 hours?',
    options: [
      'Encourage ambulation to prevent complications',
      'Continuous ECG monitoring and assessment of chest pain',
      'Provide high-fiber diet immediately',
      'Administer oral hypoglycemic agents'
    ],
    correctAnswer: 1,
    explanation: 'Continuous cardiac monitoring is essential in the first 24 hours post-MI to detect arrhythmias, reinfarction, and changes in cardiac status.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_002',
    question: 'Normal adult blood pressure is:',
    options: ['90/60 mmHg', '120/80 mmHg', '140/90 mmHg', '160/100 mmHg'],
    correctAnswer: 1,
    explanation: 'Normal adult blood pressure is approximately 120/80 mmHg.',
    subject: 'Anatomy & Physiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_003',
    question: 'The most common cause of community-acquired pneumonia is:',
    options: ['Streptococcus pneumoniae', 'Pseudomonas aeruginosa', 'Mycobacterium tuberculosis', 'Candida albicans'],
    correctAnswer: 0,
    explanation: 'Streptococcus pneumoniae is the most common causative agent of community-acquired pneumonia.',
    subject: 'Microbiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_004',
    question: 'The priority intervention for a patient having a generalized tonic-clonic seizure is:',
    options: ['Restrain the patient tightly', 'Insert an airway forcefully', 'Protect from injury and maintain airway', 'Give oral fluids immediately'],
    correctAnswer: 2,
    explanation: 'During a seizure, protect the patient from injury, loosen tight clothing, position on side, and maintain airway.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_005',
    question: 'Normal urine output for an adult is:',
    options: ['Less than 400 mL/day', '800-2000 mL/day', 'More than 3000 mL/day', '100-200 mL/day'],
    correctAnswer: 1,
    explanation: 'Normal adult urine output is approximately 800-2000 mL/day.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_006',
    question: 'IM injection in an adult is commonly given at:',
    options: ['Deltoid site only', 'Gluteus maximus site only', 'Vastus lateralis site only', 'All of the above sites'],
    correctAnswer: 3,
    explanation: 'Common IM injection sites in adults include deltoid, ventrogluteal, dorsogluteal, and vastus lateralis.',
    subject: 'Nursing Foundation',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_007',
    question: 'Normal fetal heart rate is:',
    options: ['60-80 bpm', '110-160 bpm', '180-200 bpm', '40-60 bpm'],
    correctAnswer: 1,
    explanation: 'Normal fetal heart rate ranges from 110-160 beats per minute.',
    subject: 'OBG Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_008',
    question: 'Which vaccine is given at birth?',
    options: ['DPT only', 'BCG and Hepatitis B', 'MMR only', 'Typhoid only'],
    correctAnswer: 1,
    explanation: 'BCG and Hepatitis B vaccines are typically administered at birth.',
    subject: 'Child Health Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_009',
    question: 'The most important nursing action to prevent hospital-acquired infection is:',
    options: ['Administer antibiotics routinely', 'Hand hygiene before and after patient contact', 'Keep all patients in isolation', 'Use sterile gloves for all procedures'],
    correctAnswer: 1,
    explanation: 'Hand hygiene is the single most effective measure to prevent hospital-acquired infections.',
    subject: 'Microbiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_010',
    question: 'The antidote for heparin overdose is:',
    options: ['Protamine sulfate', 'Vitamin K', 'Naloxone', 'Flumazenil'],
    correctAnswer: 0,
    explanation: 'Protamine sulfate is the specific antidote for heparin overdose.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_011',
    question: 'The primary nutrient needed for wound healing is:',
    options: ['Vitamin C', 'Protein', 'Carbohydrate', 'Fat'],
    correctAnswer: 1,
    explanation: 'Protein is essential for tissue repair, collagen synthesis, and wound healing.',
    subject: 'Nutrition',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_012',
    question: 'The normal pH of blood is:',
    options: ['6.8-7.0', '7.35-7.45', '7.50-7.60', '7.70-7.80'],
    correctAnswer: 1,
    explanation: 'Normal arterial blood pH is 7.35-7.45.',
    subject: 'Anatomy & Physiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_013',
    question: 'The first stage of labor begins with:',
    options: ['Delivery of the baby', 'Delivery of the placenta', 'Onset of regular uterine contractions', 'Rupture of membranes only'],
    correctAnswer: 2,
    explanation: 'The first stage of labor begins with regular uterine contractions.',
    subject: 'OBG Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_014',
    question: 'Which position is best for a patient in shock?',
    options: ['High Fowler', 'Supine with legs elevated', 'Prone', 'Left lateral'],
    correctAnswer: 1,
    explanation: 'In shock, place patient supine with legs elevated to improve venous return.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_015',
    question: 'The normal respiratory rate for an adult is:',
    options: ['5-10 breaths/min', '12-20 breaths/min', '30-40 breaths/min', '50-60 breaths/min'],
    correctAnswer: 1,
    explanation: 'Normal adult respiratory rate is 12-20 breaths per minute.',
    subject: 'Anatomy & Physiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_016',
    question: 'Which of the following is NOT a sign of dehydration?',
    options: ['Decreased urine output', 'Increased skin turgor', 'Dry mucous membranes', 'Orthostatic hypotension'],
    correctAnswer: 1,
    explanation: 'Decreased skin turgor is a sign of dehydration. Increased skin turgor is not.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_017',
    question: 'The leading cause of maternal mortality worldwide is:',
    options: ['Anemia', 'Postpartum hemorrhage', 'Gestational diabetes', 'Urinary tract infection'],
    correctAnswer: 1,
    explanation: 'Postpartum hemorrhage is a leading cause of maternal mortality globally.',
    subject: 'OBG Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_018',
    question: 'The normal range of serum creatinine for adults is approximately:',
    options: ['0.6-1.2 mg/dL', '5-10 mg/dL', '15-20 mg/dL', '30-50 mg/dL'],
    correctAnswer: 0,
    explanation: 'Normal serum creatinine is about 0.6-1.2 mg/dL.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_019',
    question: 'The priority nursing diagnosis for a patient with COPD is:',
    options: ['Impaired gas exchange', 'Excess fluid volume', 'Impaired skin integrity', 'Deficient knowledge about nutrition'],
    correctAnswer: 0,
    explanation: 'COPD primarily affects gas exchange due to airway obstruction and alveolar damage.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_020',
    question: 'The first step in the nursing process is:',
    options: ['Implementation', 'Assessment', 'Evaluation', 'Diagnosis'],
    correctAnswer: 1,
    explanation: 'Assessment is the first step of the nursing process.',
    subject: 'Nursing Foundation',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_021',
    question: 'The most common site for pressure ulcer development is:',
    options: ['Elbow', 'Sacrum', 'Hand', 'Abdomen'],
    correctAnswer: 1,
    explanation: 'Bony prominences such as the sacrum are common pressure ulcer sites.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_022',
    question: 'The priority nursing action for a patient with anaphylaxis is:',
    options: ['Apply ice packs', 'Administer epinephrine IM immediately', 'Encourage deep breathing exercises', 'Give oral antihistamines only'],
    correctAnswer: 1,
    explanation: 'Epinephrine is the first-line drug for anaphylaxis.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_023',
    question: 'Apgar score is assessed at:',
    options: ['Birth only', '1 minute and 5 minutes after birth', '10 minutes after birth only', '24 hours after birth'],
    correctAnswer: 1,
    explanation: 'Apgar score is assessed at 1 minute and 5 minutes after birth.',
    subject: 'OBG Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_024',
    question: 'Which electrolyte imbalance is most associated with cardiac arrhythmias?',
    options: ['Sodium imbalance', 'Potassium imbalance', 'Magnesium imbalance', 'Phosphate imbalance'],
    correctAnswer: 1,
    explanation: 'Potassium imbalance significantly affects cardiac conduction.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_025',
    question: 'The primary purpose of a nursing care plan is to:',
    options: ['Document hospital revenue', 'Provide individualized, goal-directed patient care', 'Replace physician orders', 'Serve as legal evidence only'],
    correctAnswer: 1,
    explanation: 'A nursing care plan provides individualized, goal-directed patient care.',
    subject: 'Nursing Foundation',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_026',
    question: 'Normal serum sodium level is:',
    options: ['135-145 mEq/L', '3.5-5.0 mEq/L', '8.5-10.5 mg/dL', '10-20 mEq/L'],
    correctAnswer: 0,
    explanation: 'Normal serum sodium is 135-145 mEq/L.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_027',
    question: 'Postoperative care priority after thyroidectomy includes assessing for:',
    options: ['Hyperglycemia', 'Respiratory distress and hemorrhage', 'Joint stiffness', 'Hyperthermia only'],
    correctAnswer: 1,
    explanation: 'After thyroidectomy, monitor for respiratory distress due to laryngeal edema or hemorrhage.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_028',
    question: 'The antidote for warfarin overdose is:',
    options: ['Protamine sulfate', 'Vitamin K', 'Naloxone', 'Flumazenil'],
    correctAnswer: 1,
    explanation: 'Vitamin K is the antidote for warfarin overdose.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_029',
    question: 'The most common type of diabetes mellitus is:',
    options: ['Type 1 diabetes', 'Type 2 diabetes', 'Gestational diabetes', 'Secondary diabetes'],
    correctAnswer: 1,
    explanation: 'Type 2 diabetes mellitus accounts for approximately 90-95% of all diabetes cases.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_030',
    question: 'Normal adult body temperature is:',
    options: ['35.0-35.5°C', '36.1-37.2°C', '38.0-39.0°C', '39.5-40.0°C'],
    correctAnswer: 1,
    explanation: 'Normal adult body temperature is approximately 36.1-37.2°C.',
    subject: 'Anatomy & Physiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_031',
    question: 'The Glasgow Coma Scale (GCS) assesses:',
    options: ['Blood pressure and pulse', 'Eye opening, verbal response, and motor response', 'Temperature and respiration', 'Blood glucose and oxygen saturation'],
    correctAnswer: 1,
    explanation: 'GCS assesses eye opening, verbal response, and motor response.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_032',
    question: 'Which of the following is a sign of impending eclampsia?',
    options: ['Proteinuria and edema', 'Hyperreflexia and severe headache', 'Hemoglobin 11 g/dL', 'Weight gain of 1 kg/month'],
    correctAnswer: 1,
    explanation: 'Hyperreflexia, severe headache, visual disturbances are warning signs of impending eclampsia.',
    subject: 'OBG Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_033',
    question: 'Which vaccine is contraindicated in pregnancy?',
    options: ['Tetanus toxoid', 'Hepatitis B', 'MMR (live vaccine)', 'Influenza (inactivated)'],
    correctAnswer: 2,
    explanation: 'Live vaccines such as MMR are contraindicated during pregnancy.',
    subject: 'Community Health Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_034',
    question: 'The Glasgow Coma Scale (GCS) assesses:',
    options: ['Blood pressure and pulse', 'Eye opening, verbal response, and motor response', 'Temperature and respiration', 'Blood glucose and oxygen saturation'],
    correctAnswer: 1,
    explanation: 'GCS assesses eye opening, verbal response, and motor response.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_035',
    question: 'Normal adult body temperature is:',
    options: ['35.0-35.5°C', '36.1-37.2°C', '38.0-39.0°C', '39.5-40.0°C'],
    correctAnswer: 1,
    explanation: 'Normal adult body temperature is approximately 36.1-37.2°C.',
    subject: 'Anatomy & Physiology',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_036',
    question: 'Which of the following is NOT a sign of dehydration?',
    options: ['Decreased urine output', 'Increased skin turgor', 'Dry mucous membranes', 'Orthostatic hypotension'],
    correctAnswer: 1,
    explanation: 'Decreased skin turgor is a sign of dehydration.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_037',
    question: 'The priority nursing action for a patient with anaphylaxis is:',
    options: ['Apply ice packs', 'Administer epinephrine IM immediately', 'Encourage deep breathing exercises', 'Give oral antihistamines only'],
    correctAnswer: 1,
    explanation: 'Epinephrine is the first-line drug for anaphylaxis.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_038',
    question: 'Apgar score is assessed at:',
    options: ['Birth only', '1 minute and 5 minutes after birth', '10 minutes after birth only', '24 hours after birth'],
    correctAnswer: 1,
    explanation: 'Apgar score is assessed at 1 minute and 5 minutes after birth.',
    subject: 'OBG Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_039',
    question: 'Which electrolyte imbalance is most associated with cardiac arrhythmias?',
    options: ['Sodium imbalance', 'Potassium imbalance', 'Magnesium imbalance', 'Phosphate imbalance'],
    correctAnswer: 1,
    explanation: 'Potassium imbalance significantly affects cardiac conduction.',
    subject: 'Medical Surgical Nursing',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  },
  {
    id: 'q_040',
    question: 'The primary purpose of a nursing care plan is to:',
    options: ['Document hospital revenue', 'Provide individualized, goal-directed patient care', 'Replace physician orders', 'Serve as legal evidence only'],
    correctAnswer: 1,
    explanation: 'A nursing care plan provides individualized, goal-directed patient care.',
    subject: 'Nursing Foundation',
    examTags: ['norcet', 'rrb', 'esic'],
    source: 'Sample'
  }
];
