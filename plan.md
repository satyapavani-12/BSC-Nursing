# The Nursing Prep — Master Plan & Status

**Site:** Astro static build · https://thenursingprep.com
**Curriculum:** INC B.Sc. Nursing (2021) · 4 years · 8 semesters · 32 subjects · 285 chapter slots
**Local preview:** `npm run dev` → http://localhost:4321

---

## 1. How we work (repeatable cycle)

- **Two semesters per cycle.** Finish, review and build one cycle before starting the next.
- **Definition of done for a chapter**
  1. `.mdx` file exists in `src/content/chapters/sem-N/<subject>/<slug>.mdx`
  2. Front-matter complete (title, subject, semester, chapterNo, level, summary, tags, outcomes, minutes, updated)
  3. Sections: In simple words → Key points/table → 🔴 must-know → ⭐ important → memory trick → 60-second revision → 3–5 MCQs
  4. Builds with `npm run build` (no MDX errors)
  5. Status ticked in this file
- **Batch size:** one subject per batch (6–16 chapters), then build + update status.
- **Priority rule:** 🔴 chapters first inside every subject; ⭐ topics second.
- **Language:** simple English, one idea per sentence, exam wording kept.
- **Diagram policy:** one inline SVG in high-yield chapters; animation only where a process must be seen (heart, breathing, nephron, nerve, labour).

## 2. Cycle plan

| Cycle | Semesters | Subjects | Chapter slots | Status |
|---|---|---|---|---|
| A | 1 + 2 | 11 | 110 | ✅ Sem 1 done · Sem 2 done — Cycle A complete |
| B | 3 + 4 | 8 | 67 | ✅ Sem 3 done · Sem 4 done — Cycle B complete |
| C | 5 + 6 | 9 | 77 | ✅ Sem 5 done · Sem 6 done — Cycle C complete |
| D | 7 + 8 | 4 | 31 | ✅ Sem 7 done · Sem 8 done — **PROJECT COMPLETE (285/285 chapters)** |
| — | Diagrams/animations pass | — | ~40 | ✅ Sem 1–4 diagram quality pass done (116 figures reviewed; 92 redrawn as chapter maps, 24 hand-redrawn/label-fixed) |

**PROJECT COMPLETE — 285 of 285 chapter slots written and live.**

| Semester | Chapters | Subjects |
|---|---|---|
| 1 | 56 | Applied Anatomy, Applied Physiology, Applied Sociology, Applied Psychology, Communicative English, Nursing Foundation I |
| 2 | 54 | Applied Biochemistry, Applied Nutrition, Health Informatics, Nursing Foundation II, Introduction to Community Health Nursing |
| 3 | 40 | Applied Microbiology, Pharmacology I, Pathology I, Adult Health Nursing I |
| 4 | 27 | Pharmacology II, Pathology II & Genetics, Adult Health Nursing II, Professionalism & Ethics |
| 5 | 38 | Child Health I, Mental Health I, Community Health I, Educational Technology, Forensic Nursing |
| 6 | 39 | Child Health II, Mental Health II, Nursing Management, OBG Nursing I |
| 7 | 26 | Community Health II, Nursing Research & Statistics, OBG Nursing II |
| 8 | 5 | Internship (community, adult, child, mental health, midwifery) |

---

## 3. Semester 1 — Foundations (56 chapters)

| Subject | Chapters | Ready | Status |
|---|---|---|---|
| Applied Anatomy | 10 | 10 | ✅ done |
| Applied Physiology | 10 | 10 | ✅ done |
| Applied Sociology | 8 | 8 | ✅ done |
| Applied Psychology | 10 | 10 | ✅ done |
| Communicative English | 7 | 7 | ✅ done |
| Nursing Foundation I | 11 | 11 | ✅ done |

## 3b. Semester 2 — Basic Sciences & Nursing Foundation (54 chapters)

| Subject | Chapters | Ready | Status |
|---|---|---|---|
| Applied Biochemistry | 8 | 8 | ✅ done |
| Applied Nutrition & Dietetics | 13 | 13 | ✅ done |
| Nursing Foundation II | 18 | 18 | ✅ done |
| Health/Nursing Informatics | 10 | 10 | ✅ done |
| Introduction to Community Health Nursing | 5 | 5 | ✅ done |

## 3c. Semester 3 — Adult Health Nursing Begins (40 chapters)

| Subject | Chapters | Ready | Status |
|---|---|---|---|
| Applied Microbiology & Infection Control | 14 | 14 | ✅ done |
| Pharmacology I | 8 | 8 | ✅ done |
| Pathology I | 4 | 4 | ✅ done |
| Adult Health Nursing I | 14 | 14 | ✅ done |

## 3d. Semester 4 — Adult Health II & Professional Foundations (27 chapters)

| Subject | Chapters | Ready | Status |
|---|---|---|---|
| Pharmacology II | 8 | 8 | ✅ done |
| Pathology II & Genetics | 5 | 5 | ✅ done |
| Adult Health Nursing II | 11 | 11 | ✅ done |
| Professionalism, Values & Ethics | 3 | 3 | ✅ done |

<details open>
<summary><strong>Applied Anatomy — checklist</strong></summary>

- [x] `anatomical-terms` — Anatomical terms & body organisation
- [x] `respiratory-system` — Respiratory System ✅ (diagram + animation)
- [x] `digestive-system` — Digestive System ✅
- [x] `circulatory-system` — Circulatory & Lymphatic System ✅
- [x] `endocrine-system` — Endocrine System ✅
- [x] `sensory-organs` — Sensory Organs ✅
- [x] `musculoskeletal-system` — Musculoskeletal System ✅
- [x] `renal-system` — Renal System ✅
- [x] `reproductive-system` — Reproductive System ✅
- [x] `nervous-system` — Nervous System ✅

</details>

<details open>
<summary><strong>Applied Physiology — checklist</strong></summary>

- [ ] `general-physiology`
- [ ] `respiratory-physiology`
- [ ] `digestive-physiology`
- [ ] `circulatory-physiology`
- [ ] `blood`
- [ ] `endocrine-physiology`
- [ ] `special-senses`
- [ ] `musculoskeletal-physiology`
- [ ] `renal-physiology`
- [ ] `reproductive-nervous`

</details>

<details>
<summary><strong>Applied Sociology — checklist</strong></summary>

- [ ] `introduction`
- [ ] `social-structure`
- [ ] `culture`
- [ ] `family-marriage`
- [ ] `social-stratification`
- [ ] `social-organisation`
- [ ] `clinical-sociology`

</details>

<details>
<summary><strong>Applied Psychology — checklist</strong></summary>

- [ ] `introduction`
- [ ] `biological-basis`
- [ ] `mental-health-hygiene`
- [ ] `developmental-psychology`
- [ ] `personality`
- [ ] `cognitive-processes`
- [ ] `motivation-emotion`
- [ ] `psychological-assessment`
- [ ] `soft-skills`
- [ ] `self-empowerment`

</details>

<details>
<summary><strong>Communicative English — checklist</strong></summary>

- [ ] `communication`
- [ ] `lsrw`
- [ ] `listening`
- [ ] `speaking`
- [ ] `reading`
- [ ] `writing`
- [ ] `integrated-skills`

</details>

<details open>
<summary><strong>Nursing Foundation I — checklist</strong></summary>

- [ ] `health-and-illness`
- [ ] `health-care-delivery`
- [ ] `history-of-nursing`
- [ ] `communication`
- [ ] `documentation`
- [x] `vital-signs` ✅ (animation)
- [ ] `equipment-linen`
- [ ] `infection-control`
- [ ] `comfort-rest-sleep-pain`
- [ ] `safety-first-aid`

</details>

---

## 4. Semester 2 — historical checklist (superseded by section 3b)

> The unchecked list below is kept only as a record of the original writing plan.
> Current status: all 54 semester-2 chapters are written and live — see section 3b.

| Subject | Chapters | Ready | Status |
|---|---|---|---|
| Applied Biochemistry | 8 | 8 | ✅ done |
| Applied Nutrition & Dietetics | 13 | 13 | ✅ done |
| Nursing Foundation II | 18 | 18 | ✅ done |
| Health/Nursing Informatics | 10 | 10 | ✅ done |
| Introduction to Community Health Nursing | 5 | 5 | ✅ done |

<details>
<summary><strong>Applied Biochemistry — checklist</strong></summary>

- [ ] `carbohydrates`
- [ ] `lipids`
- [ ] `proteins`
- [ ] `clinical-enzymology`
- [ ] `acid-base-balance`
- [ ] `heme-catabolism`
- [ ] `organ-function-tests`
- [ ] `immunochemistry`

</details>

<details>
<summary><strong>Applied Nutrition — checklist</strong></summary>

- [ ] `introduction`
- [ ] `carbohydrates`
- [ ] `proteins`
- [ ] `fats`
- [ ] `vitamins`
- [ ] `minerals`
- [ ] `balanced-diet`
- [ ] `deficiency-disorders`
- [ ] `therapeutic-diets`
- [ ] `cookery-preservation`
- [ ] `nutrition-assessment`
- [ ] `national-nutrition-programs`
- [ ] `food-safety`

</details>

<details open>
<summary><strong>Nursing Foundation II — checklist</strong></summary>

- [ ] `health-assessment`
- [ ] `nursing-process`
- [ ] `nutritional-needs`
- [ ] `hygiene`
- [ ] `elimination`
- [ ] `diagnostic-testing`
- [ ] `oxygenation`
- [ ] `fluid-electrolyte`
- [ ] `medication-administration`
- [ ] `sensory-needs`
- [ ] `terminal-care`
- [ ] `self-concept`
- [ ] `sexuality`
- [ ] `stress-adaptation`
- [ ] `cultural-diversity`
- [ ] `nursing-theories`

</details>

<details>
<summary><strong>Health/Nursing Informatics — checklist</strong></summary>

- [ ] `computers-in-nursing`
- [ ] `health-informatics`
- [ ] `health-information-systems`
- [ ] `electronic-records`
- [ ] `patient-safety`
- [ ] `clinical-decision-support`
- [ ] `ehealth`
- [ ] `information-management`
- [ ] `information-law`
- [ ] `quality-ebp`

</details>

---

## 5. Later cycles (subject list only)

**Sem 3:** Applied Microbiology (14) · Pharmacology I (8) · Pathology I (4) · Adult Health Nursing I (14)
**Sem 4:** Pharmacology II (8) · Pathology II & Genetics (5) · Adult Health Nursing II (11) · Professionalism Values & Ethics (3)
**Sem 5:** Child Health I (7) · Mental Health I (8) · Community Health I (10) · Educational Technology (8) · Forensic Nursing (5)
**Sem 6:** Child Health II (9) · Mental Health II (8) · Nursing Management (14) · OBG Nursing I (8)
**Sem 7:** Community Health II (12) · Nursing Research (9) · OBG Nursing II (5)
**Sem 8:** Internship (5)

---

## 6. Diagram & animation backlog

| Item | Type | Semester | Status |
|---|---|---|---|
| Respiratory system | SVG + gas exchange animation | 1 | ✅ |
| Pulse wave | animation | 1 | ✅ |
| Heart & circulation | SVG | 1 | ✅ |
| Digestive tract | SVG | 1 | ✅ |
| Nephron | SVG + filtration animation | 1 | ✅ |
| Neuron & synapse | SVG + impulse animation | 1 | ✅ |
| Menstrual cycle | SVG | 1/6 | ✅ |
| Cardiac cycle | animation | 3 | ⬜ (backlog) |
| Labour mechanism | SVG | 6 | ⬜ (backlog) |
| IMNCI danger signs | table-graphic | 5 | ⬜ (backlog) |

**Diagram quality pass (2026-11-26):** 163 figures audited. 92 broken generic "blob" diagrams (Sem 1–4) replaced with clean, chapter-specific **concept maps** that keep each chapter's own labels; 20 figures had overlapping or floating labels — 15 converted to concept maps, 5 hand-redrawn (blood composition, menstrual cycle + neuron, synovial joint + muscle/tendon/bone, urinary tract + nephron, brain/spinal cord + meninges); `anatomical-terms` got a new direction-words + body-cavities diagram. Remaining known item: rotated y-axis label in `respiratory-physiology` flagged by the automated overlap checker — verified as a false positive.

**Rule for new chapters:** one figure per chapter. Use the concept-map layout (title → numbered cards → legend) unless the topic needs a real drawing (anatomy, process, cycle). No blobs, no labels floating outside shapes.

---

## 7. Work log

| Date | Batch | Result |
|---|---|---|
| 2026-11-25 | Project scaffold, search, 2 showcase chapters | 58 pages, build OK |
| 2026-11-25 | Cycle A started (Sem 1 + 2) | this file created |
| 2026-11-25 | Semester 1 complete (all 6 subjects, 54 chapters) | 111 pages, build OK — Cycle A Sem 1 ✅ done; Sem 2 next |
| 2026-11-25 | Sem 2 Applied Biochemistry (8 chapters) | +8 pages, build OK |
| 2026-11-25 | Sem 2 Applied Nutrition & Dietetics (13 chapters) | +13 pages, build OK — Sem 2 half done |
| 2026-11-25 | Sem 2 Nursing Foundation II (16) + Health Informatics (10) | Sem 2 complete — Cycle A done, 101 chapters, 157 pages |
| 2026-11-25 | Sem 3 Applied Microbiology & Infection Control (14 chapters) | Cycle B started, 115 chapters, 171 pages |
| 2026-11-25 | Sem 3 Pharmacology I (8) + Pathology I (3) + Adult Health Nursing I (11) | Sem 3 complete — Cycle A Sem 3 done, 151 chapters, 197 pages |
| 2026-11-25 | Sem 4 Pharmacology II (8) + Pathology II (5) + Adult Health II (11) + Prof Ethics (3) | Sem 4 complete — Cycle B done, Sem 1-4 complete, 164 chapters, 215 pages |
| 2026-11-26 | Fixed Sem 4 Professionalism, Values & Ethics "Soon" bug | Folder renamed to match subject slug `professionalism`; 3 chapters rewritten (professionalism, professional-values, ethics-bioethics) — all show Ready, build OK, 221 pages |
| 2026-11-26 | Sem 1–4 subject + chapter audit | All 18 subjects / 165 chapter files match `subjects.ts` (slug, folder, subject, semester, chapterNo) — 0 mismatches |
| 2026-11-26 | Sem 1–4 diagram quality pass | 92 broken "blob" figures → clean chapter maps; 5 figures hand-redrawn (blood, menstrual cycle + neuron, joint/muscle-tendon, urinary tract + nephron, brain + meninges); 10 audit issues fixed (titles, chapterNo, 3 → 6 MCQs, missing figure); 1 remaining item is a verified false positive |
| 2026-11-26 | `plan.md` refreshed | Totals Ready: 165; diagram backlog updated; 10 audit issues fixed; Sem 5–6 status sections still pending (Sem 5 had 1 chapter written) |
| 2026-11-26 | Semester 5 complete (38 chapters) | Child Health I (7), Mental Health I (8), Community Health I (10), Educational Technology (8), Forensic Nursing (5) - build OK, no "Soon" in Sem 5 |
| 2026-11-26 | Semester 6 complete (28 chapters) | Child Health II (4), Mental Health II (7), Nursing Management (10), OBG Nursing I (7) — Cycle C done, Sem 1-6 complete, 229 chapters, 285 pages, no "Soon" anywhere |
| 2026-11-26 | Final Sem 5-6 audit | All subjects/chapterNo/titles/MCQ counts verified against `subjects.ts`; only remaining exception is `vital-signs` (animations instead of a figure, accepted) |

| 2026-11-26 | Cycle D: Sem 7 complete (26 chapters) | Community Health Nursing II (12), Nursing Research & Statistics (9), OBG Nursing II (5) — build OK |
| 2026-11-26 | Sem 8 complete (5 chapters) | Internship: community, adult, child, mental health, midwifery — build OK |
| 2026-11-26 | **PROJECT COMPLETE** | All 285 chapter slots written; audit passes all chapters (subject, semester, chapterNo, 5 MCQs, ExamPoints); 0 "Soon" rows anywhere on the site |
| 2026-12-08 | Previous Year Question bank + model answers | 4 or more exam-pattern questions per chapter (10-mark essay/case, 5-mark short note, 2 × 3-mark short answers) across all 285 chapters = 1,274 questions, each with a detailed full-marks model answer (intro, numbered marking-scheme points, conclusion, examTip); rendered at the end of every chapter page and on /pyq/; build OK |
| 2026-12-08 | Mock Exam section | Added NORCET, RRB Staff Nurse, and ESIC Nursing mock test banks with timed tests, configurable question counts, replica exam timer, answer review with explanations, and result scoring. Shared pool of 1,900+ verified questions. |
| 2026-12-12 | Mental Health Nursing PYQ audit | Analysed 24 previous-question papers (2009–2023) + unit-wise question bank; repeated-question ranking, duplicate list, 16-chapter topic-gap audit and PYQ backlog added as Section 8 |
| 2026-12-13 | Maintenance pass | Analytics (GTM, GA4, Clarity) now load only after cookie consent; privacy and cookie policies updated; docs corrected to 285 chapters / 32 subjects / 1,274 PYQs; 15 chapters raised to 5 MCQs and 11 chapters given diagrams; heading, encoding and BOM inconsistencies fixed; deterministic build; sitemap published only as `/sitemap.xml` |
| 2026-12-13 | Mock exam fixes (local test) | 20 duplicate question IDs made unique; 25- and 50-question tests now load a pool large enough for the chosen length; results review renders the exact questions asked from session data instead of filtering the bank by ID, cutting the results page from ~680 KB to ~16 KB; added `npm run validate` content checks and GitHub Actions CI |

---

## 8. Mental Health Nursing — PYQ audit & action plan (2026-12-12)

**Source:** `C:\Users\majay\Downloads\MENTAL HEALTH NURSING Previous question papers.pdf` (41 pages, scanned; OCR text used for analysis).

**Scope:** Sem 5 `mental-health-nursing-i` (8 chapters) + Sem 6 `mental-health-nursing-ii` (8 chapters).

### 8.1 What the PDF contains

| Part | Content |
|---|---|
| Papers | **24 distinct papers** — Mar 2023, Feb 2022, Feb 2021, Aug 2021, Nov/Jun 2019, Nov/Jun 2018, Nov/Jun 2017, Nov/Jun 2016, Nov/Jun 2015, Nov/Jun 2014, Dec 2013, Jun 2013, Nov/Jun 2012, Nov/Jun 2011, Jun 2010, Nov 2009 |
| Duplicate scans | Feb 2021, Nov 2019, Nov 2018, Jun 2018 and Nov 2017 each appear twice in the PDF — count once |
| Question bank | Pages 8–19: unit-wise question bank, Units 1–15 (introduction → community mental health) |
| Pattern | 75 marks: 2 × 15 essay + 5 × 5 short notes + 10 × 2 brief answers. Older papers (2009–2012): answer any 5 × 15 |

### 8.2 Current site coverage

| Item | Current |
|---|---|
| Chapters | 16 (8 + 8) |
| PYQs | **62** — 4 per chapter, except ECT = 2 |
| Well covered | Depression, mania, schizophrenia case, OCD, PTSD, crisis steps, alcohol withdrawal, delirium/dementia, MHCA 2017, ECT care |
| Not covered at all | Therapeutic impasse, Johari window, occupational therapy, psychodrama, milieu/TC, grief theories, Lunacy Act/forensic psychiatry, levels of prevention, mental health team, standards/qualities of psychiatric nurse, paranoid-schizophrenia essay, mania nursing care plan, ADS essay, communication-technique essay, mental retardation causes/prevention |

### 8.3 Repeated questions (asked in 3 or more papers)

| Topic | Papers | Years (examples) | Chapter | PYQ today |
|---|---:|---|---|---|
| Schizophrenia (general) | 14 | 2009–2023 | schizophrenia | 1 case |
| Psychotropic drugs (antipsychotics/antidepressants/lithium) | 14 | 2009–2019 | treatment-modalities | 1 lithium |
| ECT — define, indications, contraindications, nurse role | 13 | 2009–2023 | electroconvulsive-therapy | 2 |
| Depression — features, treatment, nursing | 12 | 2009–2021 | mood-disorders | 1 case |
| Crisis intervention — process, types, nurse role | 12 | 2009–2023 | psychiatric-emergencies | 1 (steps) |
| Mania — features, stages, nursing care plan | 11 | 2010–2022 | mood-disorders | 1 (features) |
| Mental retardation — classification, causes, management | 10 | 2011–2023 | childhood-adolescent | 1 (IQ levels) |
| Types of delusions | 10 | 2012–2023 | schizophrenia | 0 |
| Anorexia/bulimia/eating disorders | 10 | 2009–2019 | personality-sexual (content sits in childhood) | 1 (in childhood) |
| OCD — features, psychopathology, nursing | 9 | 2010–2023 | neurotic-disorders | 1 |
| National Mental Health Programme | 9 | 2012–2022 | community-mental-health | 1 (DMHP) |
| Levels of prevention / preventive psychiatry | 9 | 2013–2022 | introduction | 0 |
| Alcohol / substance dependence | 9 | 2009–2022 | substance-use | 1 case |
| Admission / discharge procedure | 9 | 2009–2022 | mental-health-law | 1 (admission case) |
| Psychiatric emergencies — types and management | 8 | 2010–2022 | psychiatric-emergencies | 1 case |
| Phobia — types, features, management | 8 | 2010–2018 | neurotic-disorders | 0 |
| Mental Health Act / legal issues | 8 | 2009–2023 | mental-health-law | 3 |
| Types of hallucinations | 8 | 2013–2023 | schizophrenia | 0 |
| Dementia — stages, features, nursing | 8 | 2014–2019 | organic-brain | 1 |
| Therapeutic communication techniques | 7 | 2009–2021 | therapeutic-communication | 2 |
| Paranoid schizophrenia — etiology, features, management | 7 | 2011–2021 | schizophrenia | 0 |
| Phases of nurse–patient relationship | 7 | 2009–2022 | therapeutic-communication | 1 |
| Rehabilitation / halfway home | 7 | 2011–2021 | community-mental-health | 1 |
| Sexual disorders — classification, nursing | 6 | 2014–2022 | personality-sexual | 1 |
| Rights of the mentally ill | 6 | 2010–2019 | mental-health-law | 1 |
| Methods of psychiatric assessment | 6 | 2011–2023 | assessment | 1 |
| MSE / MMSE | 6 | 2011–2022 | assessment | 2 |
| Grief / grieving theories | 6 | 2013–2023 | psychiatric-emergencies | 0 |
| Bipolar / manic-depressive psychosis | 6 | 2011–2021 | mood-disorders | 0 |
| PTSD | 5 | 2009–2021 | neurotic-disorders | 1 |
| Occupational therapy | 5 | 2010–2023 | treatment-modalities | 0 |
| Neurosis vs psychosis | 5 | 2011–2021 | concepts-principles | 1 |
| Autism — features and nursing management | 5 | 2015–2021 | childhood-adolescent | 0 |
| Therapeutic impasse | 4 | 2014–2023 | therapeutic-communication | 0 |
| Suicide — risk, prevention, management | 4 | 2009–2019 | mood / emergencies | 1 (precautions) |
| Milieu therapy / therapeutic community | 4 | 2011–2023 | treatment-modalities | 0 |
| Johari window | 4 | 2012–2022 | therapeutic-communication | 0 |
| Behaviour therapy | 4 | 2011–2019 | treatment-modalities | 0 |
| Anxiety / panic disorder | 4 | 2010–2021 | neurotic-disorders | 1 |
| Psychodrama | 3 | 2016–2023 | treatment-modalities | 0 |
| Personality disorders | 3 | 2010–2015 | personality-sexual | 1 |
| Group therapy | 3 | 2009–2014 | treatment-modalities | 0 |
| EPS / tardive dyskinesia / akathisia | 3 | 2017–2019 | treatment-modalities | 0 (NMS only) |
| Delirium | 3 | 2012–2017 | organic-brain | 1 |
| Aggression / overactive patient | 3 | 2014–2022 | psychiatric-emergencies | 1 |

### 8.4 Must-know questions (highest yield)

**15-mark essays (learn first)**
1. Paranoid schizophrenia — etiology, clinical features, medical + nursing management (7 papers).
2. ECT — definition, indications, contraindications, nurse's role (13 papers).
3. Mania — features, stages, nursing care plan (11 papers).
4. Depression — causes, features, treatment, nursing management (12 papers).
5. Alcohol dependence syndrome — features, management, family education (5 papers).
6. Crisis intervention — process, types, nurse's role (12 papers).
7. Nursing management of a child with autism (essay in 2 papers; autism appears in 5).
8. Mental retardation — causes, classification, management (3 essays; 10 papers overall).
9. Principles of mental health nursing (4 papers).
10. Phases + techniques of therapeutic communication / nurse–patient relationship (7 papers each).
11. Preventive psychiatry + nurse's role in primary prevention (6 papers).
12. Psychiatric emergencies — types and management (8 papers).

**5-mark short notes**
- Therapeutic impasse · Johari window · occupational therapy · psychodrama · milieu therapy/therapeutic community · behaviour therapy · group therapy · family therapy
- NMHP · levels of prevention · mental health team · standards of psychiatric nursing · qualities of psychiatric nurse
- Admission and discharge procedure · Mental Health Act · rights of mentally ill · forensic psychiatry · Lunacy Act 1912
- Types of delusions · types of hallucinations · Schneider first-rank symptoms · Bleuler's 4 A's · ICD-10 schizophrenia
- Stages of dementia · delirium · Wernicke–Korsakoff · neurological assessment
- Phobia · PTSD · dissociative disorders · OCD · anxiety disorder
- Grief · crisis · suicide prevention · aggression management
- Anorexia nervosa · bulimia · sexual disorders · personality disorder clusters
- Mania stages · BPAD · dysthymia/cyclothymia · lithium · antidepressants

**2-mark briefs (definitions asked again and again)**
Confabulation · tangentiality · circumstantiality · neologism · echolalia · echopraxia · ambivalence · waxy flexibility · thought block · thought broadcasting · insight · anhedonia · déjà vu · transference · countertransference · projection · repression · reaction formation · conversion · catharsis · autism (thinking) · word salad · depersonalization · hypochondriasis · dhat · fetish · voyeurism · narcolepsy · EPS · dystonia · SSRI · disulfiram · mental retardation · dementia · crisis · grief · hallucination types · delusion types.

### 8.5 Duplicate / overlapping PYQs to clean up

| Duplicate | Where | Action |
|---|---|---|
| “Write short notes on neuroleptic malignant syndrome” appears **twice**, word-for-word | `treatment-modalities` (sem-5a) and `psychiatric-emergencies` (sem-6a) | Keep in **psychiatric-emergencies**; replace the sem-5 copy with “Extrapyramidal side effects and their nursing management” |
| ECT nursing care before/during/after | `treatment-modalities` (10-mark case) and `electroconvulsive-therapy` (5-mark) | Keep full care in **ECT**; change sem-5 question to “Modified ECT vs direct ECT — indications and procedure” |
| Mental Healthcare Act 2017 | `introduction` (5-mark) and `mental-health-law` (3 questions) | Keep law questions in **mental-health-law**; change introduction to “Mental health vs mental illness — components and indicators” |
| Suicide risk / precautions | `assessment`, `mood-disorders`, `psychiatric-emergencies` | Keep **risk assessment** in assessment, **warning signs** in mood, **ward precautions/management** in emergencies — rewrite to remove overlap |
| Eating disorders | Content + PYQ live in `childhood-adolescent`, but syllabus Unit 10 places them in **personality-sexual** | Add a formal “Eating disorders” section to personality-sexual and make it the canonical PYQ chapter; keep adolescent screening note + cross-link |

### 8.6 Missing topics by chapter

Priority: **P1** = asked repeatedly in papers, **P2** = question-bank only, **P3** = depth/enrichment.

| Chapter | P1 topics to add | P2/P3 |
|---|---|---|
| introduction | Levels of prevention; mental health team & functions; roles of psychiatric nurse in contemporary settings; prevalence/incidence | Standards of mental health nursing; Maslow/Erikson; mental health policy |
| concepts-principles | Psychopathology of mental disorders; four models in detail (psychoanalytic, behavioural, interpersonal, existential); qualities + standards of psychiatric nurse | Mental health team (cross-ref); neurosis vs psychosis table (expand) |
| assessment | Methods of psychiatric assessment; psychological tests; neurological examination; EEG/MRI/CT and nursing considerations; interview stages | MMSE detail (expand); investigations table |
| therapeutic-communication | **Therapeutic impasse**; **Johari window**; process recording (purpose + procedure); self-understanding as a therapeutic tool; nurse–patient contract | Types of relationships; goals/principles; barriers (expand) |
| treatment-modalities | **Occupational therapy**; **milieu therapy/therapeutic community**; **psychodrama**; behaviour therapy; group/family therapy; EPS/tardive dyskinesia and lithium toxicity | Music/dance/recreation/play/light therapy; yoga/pranayama; hypnosis; TMS/rTMS; carbamazepine, valproate, benzodiazepines, antiparkinson drugs, clonidine, methylphenidate; neurotransmitters |
| schizophrenia | **ICD-10/DSM-5 classification**; **Schneider first-rank symptoms**; **Bleuler's 4 A's**; disorders of thought and perception; delusional disorders | Home care/rehabilitation; antipsychotic side effects/EPS |
| mood-disorders | **Stages of mania / levels of elevated mood**; **BPAD forms**; depression classification; **grief and grieving theories** | Dysthymia/cyclothymia; FIND strategy; geriatric considerations; continuum of mood |
| neurotic-disorders | **Dissociative disorders** (amnesia, fugue, identity); hysteria/pseudoseizures vs epilepsy; phobia types; anxiety/panic nursing management | Neurasthenia; depersonalization; dhat; catharsis; geriatric/follow-up |
| substance-use | Dependence-producing drug classification; etiological factors; opioid/cannabis/cocaine/barbiturate disorders; detoxification | Agencies for alcohol problems; nicotine/hypnotic withdrawal; disulfiram contraindications; complications; geriatric |
| personality-sexual | **Eating disorders section** (anorexia, bulimia, BED); gender dysphoria (expand); homosexuality; paraphilia detail; sexual dysfunction treatment | Sleep disorders (insomnia, narcolepsy); dyspareunia; fetish/voyeurism/frotteurism; stimulus-control therapy |
| childhood-adolescent | Mental retardation — causes, classification, IQ formula, prevention, diagnostic measures; autism management; ADHD/hyperkinetic disorder | Tics/Tourette; enuresis/encopresis; PDD/Asperger/Rett; separation anxiety; elective mutism; stuttering; dyslexia; conduct disorder/juvenile delinquency |
| organic-brain | Classification of organic brain disorders; four stages of dementia; neurological assessment | Amnestic disorders; multi-infarct dementia; delusion of reference vs guilt |
| psychiatric-emergencies | Types/phases of crisis; stress adaptation model; grief types/stages/counselling; aggression + signs of impending attack; suicide prevention and at-risk groups | Restraint/seclusion; debriefing; anger/aggression; hysteric furor; coping mechanisms |
| mental-health-law | Admission and discharge procedure in detail; Indian Lunacy Act 1912 vs MHA 1987; forensic psychiatry | NDPS Act; nursing malpractice; asylum/criminal lunatic/prisoner/parole; legal role of nurse |
| community-mental-health | Community mental health facilities in India; role of nurse in community MHN; institutionalization vs deinstitutionalization | Vocational rehabilitation; quarter-way/long-stay/day-care homes; mental health agencies; elderly victims of violence/abuse |
| electroconvulsive-therapy | History; types (direct, modified, unilateral, bilateral); special situations (elderly, cardiac; pregnancy exists) | Memory effects; legal/consent (expand); documentation; comparison with pharmacotherapy |

### 8.7 Missing PYQs to add (by chapter)

Rule: append new `PyqSet` blocks at the end of `src/data/pyq/sem-5a.ts`, `sem-6a.ts`, `sem-6b.ts`; `index.ts` merges duplicate chapter ids. Each question needs a full model answer (intro → numbered points → conclusion → examTip).

**introduction (0 → 6)**
- [ ] Define mental health and mental illness; list components and indicators (5)
- [ ] Explain the three levels of prevention in psychiatry and the nurse's role (15)
- [ ] Write short notes on the mental health team and functions of each member (5)
- [ ] Describe the roles of the psychiatric mental health nurse in contemporary settings (5)
- [ ] Explain the scope and new trends in mental health nursing (5)
- [ ] Define prevalence and incidence; discuss the burden of mental disorders in India (5)

**concepts-principles (0 → 7)**
- [ ] Explain the general principles of mental health nursing (15)
- [ ] Explain the psychopathology of mental disorders (10)
- [ ] Describe the psychoanalytic, behavioural, interpersonal and existential models (10)
- [ ] List the qualities and standards of a psychiatric nurse (5)
- [ ] Differentiate neurosis from psychosis (5)
- [ ] Explain five defence mechanisms with examples (5)
- [ ] Describe Maslow's hierarchy and Erikson's stages in mental health (5)

**assessment (0 → 6)**
- [ ] Explain the methods of psychiatric assessment and discuss the MSE in detail (15)
- [ ] Write short notes on psychological tests used in psychiatry and the nurse's role (5)
- [ ] Describe neurological examination and the nurse's role during EEG/MRI (5)
- [ ] Write short notes on the MMSE (5)
- [ ] Explain the stages of the psychiatric interview (5)
- [ ] List the investigations used in psychiatry (3)

**therapeutic-communication (0 → 6)**
- [ ] Explain the phases of the therapeutic nurse–patient relationship and the nurse's role in each (15)
- [ ] Explain therapeutic communication techniques with examples (10)
- [ ] What is therapeutic impasse? Explain types and management (5)
- [ ] Explain the Johari window and its four aspects (5)
- [ ] Write short notes on process recording — purposes and procedure (5)
- [ ] Explain self-understanding and the nurse–patient contract as therapeutic tools (5)

**treatment-modalities (0 → 10)**
- [ ] Define occupational therapy; explain goals, process, advantages and nurse's role (5)
- [ ] Explain milieu therapy and therapeutic community (5)
- [ ] What is psychodrama? Explain principles and advantages (5)
- [ ] Explain behaviour therapy (5)
- [ ] Explain group therapy and family/marital therapy (5)
- [ ] Classify psychotropic drugs; write side effects of antipsychotics and antidepressants (10)
- [ ] Write short notes on lithium — indications, toxicity and nursing implications (5)
- [ ] Explain music, dance, recreation, play and light therapy (5)
- [ ] Write short notes on carbamazepine, sodium valproate, benzodiazepines and antiparkinson drugs (5)
- [ ] Explain TMS/rTMS, hypnosis and alternative systems of medicine (5)

**schizophrenia (0 → 7)**
- [ ] Discuss etiological factors and clinical features of paranoid schizophrenia; medical and nursing management (15)
- [ ] Classify schizophrenia (ICD-10) and explain the types (5)
- [ ] Explain Schneider's first-rank symptoms and Bleuler's four A's (5)
- [ ] Explain disorders of thought and perception (5)
- [ ] Write short notes on types of delusional disorders (5)
- [ ] List types of hallucinations and delusions with examples (3)
- [ ] Describe the nursing management of a patient with schizophrenia (10)

**mood-disorders (0 → 7)**
- [ ] Discuss mania — signs, symptoms and nursing management (15)
- [ ] Explain the stages of mania / levels of elevated mood (5)
- [ ] Define BPAD; explain types, etiology and management (10)
- [ ] Explain depression — causes, clinical features, treatment and nursing management (15)
- [ ] Write short notes on dysthymia and cyclothymia (3)
- [ ] Explain grief and the theories/stages of grieving (5)
- [ ] Describe suicide risk assessment and prevention (5)

**neurotic-disorders (0 → 8)**
- [ ] Classify neurotic disorders and explain their etiology (10)
- [ ] Write short notes on phobia — types, clinical features and management (5)
- [ ] Explain OCD — psychopathology, clinical features and nursing management (10)
- [ ] Explain dissociative disorders and conversion disorder (5)
- [ ] Write short notes on PTSD (5)
- [ ] Differentiate epileptic seizures from pseudoseizures (5)
- [ ] Explain anxiety and panic disorder with nursing management (10)
- [ ] Define hypochondriasis, neurasthenia, depersonalization and dhat syndrome (3)

**substance-use (0 → 6)**
- [ ] Define alcohol dependence syndrome; explain features, management and family education (15)
- [ ] Explain acute alcohol withdrawal and its nursing management (5)
- [ ] Write short notes on disulfiram — action and contraindications (5)
- [ ] Explain opioid, cannabis and cocaine use disorders (5)
- [ ] Classify dependence-producing drugs and list complications of drug abuse (5)
- [ ] Explain detoxification and rehabilitation in substance use (5)

**personality-sexual (0 → 6)**
- [ ] Classify personality disorders and explain nursing management (10)
- [ ] Write short notes on antisocial and borderline personality disorder (5)
- [ ] Classify sexual disorders and explain nursing management (5)
- [ ] Explain gender dysphoria and homosexuality (5)
- [ ] Explain anorexia nervosa and bulimia nervosa — causes, features and management (10)
- [ ] Write short notes on sleep disorders — insomnia and narcolepsy (3)

**childhood-adolescent (0 → 8)**
- [ ] Define mental retardation; classify, state causes, diagnostic measures and prevention (15)
- [ ] Explain nursing management and rehabilitation of a child with mental retardation (10)
- [ ] Discuss the nursing management of a child with autism (15)
- [ ] Explain ADHD/hyperkinetic disorder — etiology, features and management (10)
- [ ] Write short notes on enuresis, encopresis and tic disorders (5)
- [ ] Explain conduct disorder and juvenile delinquency (5)
- [ ] Write short notes on Asperger syndrome, Rett syndrome and PDD (3)
- [ ] Explain separation anxiety disorder and school refusal (3)

**organic-brain (0 → 6)**
- [ ] Differentiate delirium from dementia (5)
- [ ] Explain the stages of dementia and nursing management (10)
- [ ] Define delirium; explain causes, clinical features and management (10)
- [ ] Describe neurological assessment and investigations of organic brain disorders (5)
- [ ] Write short notes on amnestic disorders, Wernicke–Korsakoff and multi-infarct dementia (5)
- [ ] List causes and clinical features of dementia (3)

**psychiatric-emergencies (0 → 8)**
- [ ] Explain the types of psychiatric emergencies and their management (15)
- [ ] Explain crisis — types, phases and principles of crisis intervention (10)
- [ ] Explain nursing management of an aggressive patient and signs of an impending attack (5)
- [ ] Explain suicide prevention, at-risk groups and management of a suicidal client (5)
- [ ] Explain grief — types, stages, nursing management and counselling (5)
- [ ] Explain stress, the stress adaptation model and coping mechanisms (5)
- [ ] Write short notes on restraint and seclusion (5)
- [ ] Define debriefing and catharsis (2)

**mental-health-law (0 → 6)**
- [ ] Explain the Mental Healthcare Act 2017 — rights and admission (10)
- [ ] Compare the Indian Lunacy Act 1912 with the Mental Health Act 1987 (10)
- [ ] Explain admission and discharge procedures in a psychiatric hospital (5)
- [ ] Define forensic psychiatry; explain legal responsibilities of the mentally ill and the nurse (10)
- [ ] Write short notes on the NDPS Act, nursing malpractice and rights of the mentally ill (5)
- [ ] Define asylum, criminal lunatic, mentally ill prisoner and parole (3)

**community-mental-health (0 → 7)**
- [ ] Explain community mental health nursing and the role of the nurse (15)
- [ ] Write short notes on the National Mental Health Programme and DMHP (5)
- [ ] Explain institutionalization vs deinstitutionalization (5)
- [ ] Write short notes on halfway homes, quarter-way homes, long-stay homes and day-care centres (5)
- [ ] Explain psychiatric and vocational rehabilitation (5)
- [ ] Explain mental health issues of elderly victims of violence and abuse (5)
- [ ] List the mental health agencies in India (3)

**electroconvulsive-therapy (2 → 8)**
- [ ] Define ECT; enumerate indications and contraindications (10)
- [ ] Explain the role of the nurse before, during and after ECT (15)
- [ ] Explain types of ECT (direct, modified, unilateral, bilateral) and mechanism (5)
- [ ] Write short notes on side effects and complications of ECT (5)
- [ ] Explain informed consent and legal aspects of ECT (5)
- [ ] Describe ECT in special situations — pregnancy, elderly, cardiac disease (3)

**Backlog total: 110 new PYQs → 172 for the two subjects.**

### 8.8 Execution plan

**Phase 1 — Content gaps that block existing questions (P1)**
1. `src/content/chapters/sem-5/mental-health-nursing-i/therapeutic-communication.mdx` — impasse, Johari, process recording, self-understanding/contract.
2. `src/content/chapters/sem-5/mental-health-nursing-i/treatment-modalities.mdx` — OT, milieu/TC, psychodrama, behaviour/group/family therapy, drug groups/neurotransmitters.
3. `src/content/chapters/sem-5/mental-health-nursing-i/mood-disorders.mdx` — mania stages, BPAD, dysthymia/cyclothymia, grief, geriatric note.
4. `src/content/chapters/sem-5/mental-health-nursing-i/neurotic-disorders.mdx` — dissociative disorders, pseudoseizures, phobia types, somatoform set.
5. `src/content/chapters/sem-5/mental-health-nursing-i/schizophrenia.mdx` — ICD-10/DSM, Schneider, Bleuler, thought/perception, delusional disorders.
6. `src/content/chapters/sem-5/mental-health-nursing-i/assessment.mdx` — methods, psychological tests, neurological exam, EEG/MRI.
7. `src/content/chapters/sem-5/mental-health-nursing-i/introduction.mdx` — prevention levels, mental health team, roles, prevalence.
8. `src/content/chapters/sem-5/mental-health-nursing-i/concepts-principles.mdx` — psychopathology, four models, qualities/standards.
9. `src/content/chapters/sem-6/mental-health-nursing-ii/childhood-adolescent.mdx` — MR causes/prevention, autism management, ADHD, tics, enuresis, PDD, separation anxiety, conduct.
10. `src/content/chapters/sem-6/mental-health-nursing-ii/personality-sexual.mdx` — eating disorders section, gender identity/homosexuality, paraphilias, sexual dysfunction, sleep.
11. `src/content/chapters/sem-6/mental-health-nursing-ii/organic-brain.mdx` — classification, dementia stages, delirium causes, neurological assessment.
12. `src/content/chapters/sem-6/mental-health-nursing-ii/psychiatric-emergencies.mdx` — crisis types/phases, stress adaptation, grief, aggression/impending attack, suicide prevention.
13. `src/content/chapters/sem-6/mental-health-nursing-ii/mental-health-law.mdx` — Lunacy Act 1912, MHA 1987, admission/discharge, forensic, NDPS.
14. `src/content/chapters/sem-6/mental-health-nursing-ii/community-mental-health.mdx` — facilities, nurse's role, deinstitutionalization, vocational rehab, agencies, elderly abuse.
15. `src/content/chapters/sem-6/mental-health-nursing-ii/substance-use.mdx` — drug classification, opioid/cannabis/cocaine/barbiturate, detoxification, agencies.
16. `src/content/chapters/sem-6/mental-health-nursing-ii/electroconvulsive-therapy.mdx` — mechanism/types, special situations, memory effects, legal aspects.

**Phase 1 progress** (done)
- [x] `introduction.mdx` — prevention levels, mental health team, roles, prevalence
- [x] `concepts-principles.mdx` — four models in detail, psychopathology, qualities/standards
- [x] `assessment.mdx` — methods/interview stages, psychological tests, neuro exam, EEG/MRI
- [x] `therapeutic-communication.mdx` — impasse, Johari, process recording, self-understanding/contract
- [x] `treatment-modalities.mdx` — OT, milieu/TC, psychodrama, behaviour/group/family therapy
- [x] `mood-disorders.mdx` — mania stages, BPAD, dysthymia/cyclothymia, grief
- [x] `neurotic-disorders.mdx` — dissociative disorders, pseudoseizures, phobia types
- [x] `schizophrenia.mdx` — ICD-10/DSM, Schneider, Bleuler, thought/perception
- [x] `childhood-adolescent.mdx` — MR causes/prevention, autism, ADHD, tics, enuresis, PDD
- [x] `personality-sexual.mdx` — eating disorders section, gender dysphoria, paraphilias
- [x] `organic-brain.mdx` — classification, dementia stages, delirium, neuro assessment
- [x] `psychiatric-emergencies.mdx` — crisis types/phases, stress adaptation, grief, aggression
- [x] `mental-health-law.mdx` — Lunacy Act 1912, MHA 1987, admission/discharge, forensic
- [x] `community-mental-health.mdx` — facilities, nurse's role, deinstitutionalization
- [x] `substance-use.mdx` — drug classification, opioid/cannabis/cocaine, detoxification
- [x] `electroconvulsive-therapy.mdx` — mechanism/types, special situations

**Phase 1 complete — all 16 chapters updated.**

**Phase 2 — PYQ bank (2 batches of 8 chapters)**
- Batch A: introduction, concepts-principles, assessment, therapeutic-communication, treatment-modalities, schizophrenia, mood-disorders, neurotic-disorders (sem-5a).
- Batch B: substance-use, personality-sexual, childhood-adolescent, organic-brain, psychiatric-emergencies, mental-health-law, community-mental-health, ECT (sem-6a + sem-6b).
- Keep the existing 62; only add. Target ≥ 6 per chapter.

**Phase 2 complete — 110 PYQs added (62 → 172 total); all 16 MHN chapters have ≥ 6 PYQs; build passes 373 pages; only cross-chapter duplicate is the pre-known NMS pair (Phase 3).**

**Phase 3 complete — dedupe rewrites done; 0 cross-chapter exact duplicates remain.**
- Replaced sem-5 `treatment-modalities` NMS copy (5-mark short note) with "Extrapyramidal side effects of antipsychotics and their nursing management"; NMS kept only in `psychiatric-emergencies`.
- Replaced sem-5 `treatment-modalities` ECT before/during/after case (10-mark) with "Compare modified ECT and direct ECT — indications, procedure and nursing considerations"; full ECT nursing care kept only in `electroconvulsive-therapy`.
- Replaced sem-5 `introduction` MHCA 2017 short note (5-mark) with "Differentiate mental health from mental illness; list components and indicators"; MHCA law questions kept only in `mental-health-law`.
- Suicide questions already differentiated by chapter/skill: `assessment` = risk assessment, `mood-disorders` = warning signs, `psychiatric-emergencies` = ward precautions.

**Phase 4 — Verify + deploy**
```powershell
$env:PATH = "$env:TEMP\node22\node-v22.23.5-win-x64;" + $env:PATH
npx astro build
node scripts/audit-pyq.mjs   # duplicate + count check (to be added)
```
- Check: 373 pages, 0 literal `**`, one `-` in titles, no duplicate question text among the 16 MHN chapters.
- Rebuild `dist/`, then upload.

### 8.9 Acceptance checklist

- [x] All P1 topics above have a heading in their chapter, and every PYQ topic added in Phase 2 has matching topic explanation (verified by keyword audit; only wording variations remain).
- [x] Every MHN chapter has ≥ 6 PYQs (ECT included); total ≥ 172.
- [ ] Every topic in 8.3 has at least one PYQ in its chapter.
- [x] 0 duplicate question text across the 16 chapters (exact or > 0.75 similarity).
- [x] Eating disorders has one canonical chapter (personality-sexual) + cross-link, with full topic explanation.
- [x] Mental retardation (intellectual disability) chapter has full topic explanation (causes, IQ bands, diagnosis, prevention, nursing, rehabilitation).
- [x] New answers follow the 4-part model-answer format, with correct marks/type.
- [x] Build passes; 373 pages; no literal `**`; sitemap 366 URLs.
- [ ] `dist/` rebuilt and ready for upload.
