/**
 * Career paths after B.Sc. Nursing.
 * Used by the homepage listing and the /career/[slug] detail pages.
 */

export interface CareerPath {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  details: string[];
}

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'higher-education',
    title: 'Higher Education',
    subtitle: 'M.Sc. Nursing · PhD · Fellowship',
    body: 'Specialise in Medical-Surgical, OBG, Paediatric, Psychiatric or Community Health Nursing. M.Sc. opens teaching and advanced practice roles; PhD leads to research and professor positions.',
    details: [
      'M.Sc. Nursing (2 years): Specialise in Medical-Surgical Nursing, Obstetric & Gynaecological Nursing, Paediatric Nursing, Psychiatric Nursing, Community Health Nursing, or Obstetric Nursing.',
      'Eligibility: B.Sc. Nursing with minimum 55% aggregate and registration as a Registered Nurse (RN).',
      'Admission: Based on entrance exams (AIIMS, JIPMER, CMC, state nursing councils) and/or merit.',
      'PhD in Nursing: 3–5 years research doctorate for teaching, research, and leadership roles in nursing education and policy.',
      'Fellowships: Post-M.Sc. fellowships in critical care, oncology, neonatal, or emergency nursing.',
      'Career outcome: Nursing tutor, assistant professor, professor, principal of nursing college, nurse researcher, or nurse educator.',
    ],
  },
  {
    id: 'govt-jobs',
    title: 'Government Jobs',
    subtitle: 'Staff Nurse · Nursing Officer · CHO · NORCET',
    body: 'Apply through UPSC, SSC, State PSC, NHM and NORCET. Roles include Staff Nurse, Nursing Officer, Community Health Officer (CHO), Military Nursing Service and Railway/ESIC hospitals.',
    details: [
      'Staff Nurse / Nursing Officer: Central government hospitals (AIIMS, Safdarjung, Ram Manohar Lohia, ESI hospitals) through UPSC or SSC.',
      'NORCET: Nursing Officer Recruitment Common Eligibility Test conducted by AIIMS for Nursing Officer posts across all AIIMS institutes and other central government hospitals.',
      'Community Health Officer (CHO): National Health Mission (NHM) and Ayushman Bharat Health & Wellness Centres through State NHM.',
      'State Government Jobs: State PSC exams for Staff Nurse and Nursing Officer posts in state-run hospitals and medical colleges.',
      'Military Nursing Service (MNS): Commission in Indian Army, Navy, or Air Force through MNS entrance exam.',
      'Railway / ESIC / Defence hospitals: Regular recruitment notifications for nursing staff.',
      'Eligibility: B.Sc. Nursing or GNM with valid RN registration; age limits vary by post.',
      'Career outcome: Permanent government position with pension, allowances, and structured promotions.',
    ],
  },
  {
    id: 'private-hospitals',
    title: 'Private Hospitals',
    subtitle: 'Staff Nurse · ICU · OT · Emergency',
    body: 'Work in corporate and private hospitals in wards, ICUs, operation theatres, emergency and casualty. Good starting point to gain clinical experience before specialising.',
    details: [
      'Roles: Staff Nurse, Senior Staff Nurse, Nursing Supervisor, Floor Nurse.',
      'Departments: Medical wards, surgical wards, ICU, CCU, NICU, PICU, OT, Emergency/Casualty, Labour Room, Dialysis unit.',
      'Top recruiters: Apollo, Fortis, Max, Manipal, Medanta, Narayana Health, Fortis, and other corporate hospital chains.',
      'Shift work: Rotating morning, evening, and night shifts; weekend and holiday duties.',
      'Career progression: Staff Nurse → Senior Staff Nurse → Nursing Supervisor → Nursing Manager.',
      'Salary: Varies by city, hospital, and experience; metro cities pay higher than tier-2/3 towns.',
      'Benefit: Rapid clinical skill exposure and experience for higher studies or jobs abroad.',
    ],
  },
  {
    id: 'nursing-abroad',
    title: 'Nursing Abroad',
    subtitle: 'UK · USA · Canada · Australia · Gulf',
    body: 'Clear licensing exams (NCLEX, OET, IELTS, CBT, HAAD, DHA, Prometric) and work as a registered nurse overseas with higher salaries and settlement options.',
    details: [
      'United Kingdom: NMC registration via CBT + OSCE, IELTS/OET English test, then apply for Tier 2 (Health and Care Worker) visa.',
      'USA: NCLEX-RN exam, CGFNS credentials evaluation, state board of nursing licensure, and H-1B or EB-3 visa.',
      'Canada: NCLEX-RN, NNAS assessment, provincial registration, IELTS/CELPIP, then Express Entry or PNP immigration.',
      'Australia: AHPRA registration, NCLEX-RN, OET/IELTS, and skilled migration visa.',
      'Gulf Countries (UAE, Saudi Arabia, Qatar, Kuwait, Oman): HAAD (Abu Dhabi), DHA (Dubai), Prometric (Saudi/Qatar), and MOH exams.',
      'Eligibility: B.Sc. Nursing with valid RN registration, minimum 1–2 years experience, and English proficiency.',
      'Career outcome: Registered Nurse abroad with significantly higher salaries and permanent residency pathways.',
    ],
  },
  {
    id: 'teaching-academia',
    title: 'Teaching & Academia',
    subtitle: 'Nursing Tutor · Clinical Instructor',
    body: 'Join nursing colleges as a tutor or clinical instructor after M.Sc. Nursing. Teach B.Sc. Nursing and GNM students, supervise clinical postings and guide research projects.',
    details: [
      'Nursing Tutor / Clinical Instructor: M.Sc. Nursing required; teach in B.Sc. Nursing, GNM, and ANM schools.',
      'Lecturer / Assistant Professor: M.Sc. Nursing with teaching experience; UGC NET sometimes required for government colleges.',
      'Professor / Principal: PhD in Nursing plus years of teaching and administrative experience.',
      'Responsibilities: Theory classes, laboratory demonstrations, clinical supervision, student evaluation, curriculum development, and research guidance.',
      'Institutions: Government and private nursing colleges, schools of nursing, and hospital-affiliated training centres.',
      'Career outcome: Stable academic career with scope to become Head of Department, Dean, or Principal.',
    ],
  },
  {
    id: 'public-health',
    title: 'Public Health & Community',
    subtitle: 'Public Health Nurse · CHNO',
    body: 'Work in national health programmes, rural health missions, NGOs and government schemes as a Community Health Nurse Officer, focusing on prevention and health education.',
    details: [
      'Community Health Officer (CHO): NHM Health & Wellness Centres; primary care, maternal-child health, immunisation, and disease screening.',
      'Public Health Nurse: Work with district health offices, national programmes (TB, HIV, malaria, immunisation, maternal health).',
      'NGOs and International Bodies: WHO, UNICEF, Red Cross, CARE, and other health-focused non-profits.',
      'School Health Nurse: Health screening, health education, and first aid in schools.',
      'Epidemiology support: Data collection, outbreak investigation support, and health surveys.',
      'Career outcome: Community health leadership, district health programme roles, and public health policy support.',
    ],
  },
  {
    id: 'specialty-certifications',
    title: 'Specialty Certifications',
    subtitle: 'Critical Care · Oncology · Neonatal',
    body: 'Add certifications in Critical Care Nursing, Oncology Nursing, Neonatal Nursing, Dialysis or Emergency Nursing to move into high-dependency and specialist units.',
    details: [
      'Critical Care Nursing: CCRN or Indian critical care certificate; work in ICU, CCU, and emergency departments.',
      'Oncology Nursing: Chemotherapy administration, palliative care, and cancer patient management.',
      'Neonatal Nursing: NICU care, preterm infant management, and neonatal resuscitation (NRP).',
      'Dialysis Nursing: Hemodialysis and peritoneal dialysis unit care.',
      'Emergency Nursing: Trauma care, triage, and disaster response.',
      'Duration: 3–12 months certificate or diploma programmes offered by hospitals and nursing councils.',
      'Career outcome: Specialist nurse roles with higher pay in tertiary care and super-specialty hospitals.',
    ],
  },
  {
    id: 'nursing-management',
    title: 'Nursing Management',
    subtitle: 'Nurse Manager · CNO · Administration',
    body: 'Progress from staff nurse to Nursing Supervisor, Nurse Manager and Chief Nursing Officer (CNO). Handles hospital nursing operations, staffing and quality.',
    details: [
      'Nursing Supervisor: Ward-level supervision, rostering, and patient care coordination.',
      'Nurse Manager / Nursing Superintendent: Department or hospital-wide nursing operations, budgeting, and staffing.',
      'Chief Nursing Officer (CNO): Executive role overseeing all nursing services in a hospital or healthcare group.',
      'Required skills: Leadership, communication, quality assurance, NABH/JCI accreditation support, and staff development.',
      'Qualifications: M.Sc. Nursing plus years of clinical experience; MBA in Hospital Administration helps.',
      'Career outcome: Executive healthcare administration with strategic decision-making responsibility.',
    ],
  },
  {
    id: 'defence-nursing',
    title: 'Defence Nursing',
    subtitle: 'Military Nursing Service',
    body: 'Join the Armed Forces Nursing Service (Army, Navy, Air Force) through commission. Serves military personnel and veterans with structured career progression.',
    details: [
      'Military Nursing Service (MNS): Commission as a Lieutenant in the Indian Army through the MNS entrance exam.',
      'Eligibility: Female candidates (10+2 with PCB or B.Sc. Nursing), age 17–24, medical fitness, and SSB interview.',
      'Training: Basic military training followed by nursing orientation at Armed Forces Medical College (AFMC) or designated centres.',
      'Roles: Military hospitals, field hospitals, base hospitals, and veteran care centres.',
      'Benefits: Rank progression (Lieutenant → Colonel), pension, accommodation, medical facilities, and post-retirement opportunities.',
      'Career outcome: Respected commissioned officer role serving the armed forces with structured career growth.',
    ],
  },
  {
    id: 'clinical-research',
    title: 'Clinical Research',
    subtitle: 'Research Nurse · CRA',
    body: 'Work in clinical trials and research organisations as a Research Nurse or Clinical Research Associate. Supports drug/device trials and evidence-based practice.',
    details: [
      'Research Nurse: Patient recruitment, informed consent, data collection, and monitoring in clinical trials.',
      'Clinical Research Associate (CRA): Site monitoring, protocol compliance, and trial documentation.',
      'Employers: CROs (Quintiles, Parexel, ICON, Syneos), pharmaceutical companies, hospitals, and academic research centres.',
      'Training: Good Clinical Practice (GCP) certification; diploma or degree in Clinical Research helps.',
      'Tasks: Protocol adherence, adverse event reporting, source data verification, and liaison with investigators.',
      'Career outcome: Research coordination, clinical trial management, and pharmacovigilance roles in the pharma industry.',
    ],
  },
  {
    id: 'occupational-health',
    title: 'Occupational Health',
    subtitle: 'Industrial Nurse · OH Nurse',
    body: 'Work in factories, IT parks and corporates as an Occupational Health Nurse, handling employee health, first aid, safety and wellness programmes.',
    details: [
      'Industrial Nurse: Factory and manufacturing plant health centres; first aid, injury management, and health screening.',
      'Occupational Health Nurse: Corporate offices and IT parks; ergonomics, wellness programmes, and health check-ups.',
      'Responsibilities: Pre-placement and periodic medical examinations, sickness absence management, and workplace injury prevention.',
      'Settings: Factories, construction sites, mines, oil & gas, IT companies, and large corporate offices.',
      'Qualifications: B.Sc. Nursing; certificate or diploma in Occupational Health Nursing is preferred.',
      'Career outcome: Corporate health roles with regular daytime hours and good work-life balance.',
    ],
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    subtitle: 'Nursing Bureau · Home Care · Clinic',
    body: 'Start your own nursing bureau, home healthcare service, elder-care clinic or wellness centre. Become a nurse entrepreneur serving your local community.',
    details: [
      'Nursing Bureau: Provide trained nurses for home care, hospital duty, and event medical cover.',
      'Home Healthcare: Post-operative care, elderly care, wound care, physiotherapy support, and chronic disease management at home.',
      'Elder Care / Old Age Home: Assisted living, dementia care, and palliative care services.',
      'Wellness Clinic: Health screening, vaccination, and lifestyle disease management clinics.',
      'Requirements: Business registration, local health department licence, qualified nursing staff, and liability insurance.',
      'Steps: Market research, business plan, funding, staff recruitment, and marketing to hospitals and communities.',
      'Career outcome: Nurse entrepreneur owning and managing a healthcare business with scalable income.',
    ],
  },
];

export function getCareerById(id: string): CareerPath | undefined {
  return CAREER_PATHS.find((c) => c.id === id);
}
