/**
 * Central site configuration.
 * Change the brand, domain, contact email and AdSense details here.
 */
export const SITE = {
  name: 'The Nursing Prep',
  shortName: 'Nursing Prep',
  url: 'https://thenursingprep.com',
  domain: 'thenursingprep.com',
  homeTitle: 'The Nursing Prep - Free Nursing Notes & Mock Tests',
  description:
    'Free nursing tutorials, B.Sc. Nursing notes, previous year questions and free nursing mock tests for NORCET, RRB Staff Nurse and ESIC exams. Clear explanations, diagrams, mnemonics and MCQs.',
  shortDescription:
    'Free nursing tutorials, exam-focused B.Sc. Nursing notes and free nursing mock tests for NORCET, RRB and ESIC.',
  email: 'hello@thenursingprep.com',
  ogImage: '/og-image.png',
  themeColor: '#0c6b60',
  foundedYear: 2026,
  /**
   * AdSense is optional. Paste your approved publisher ID (for example
   * "ca-pub-1234567890123456") to enable ads. Leave empty to keep the site ad-free.
   */
  adsenseClient: '',
  /**
   * Optional: public profile URLs (YouTube, Instagram, Telegram, X, LinkedIn…).
   * They are added to the Organization `sameAs` list, which always includes
   * `mailto:${email}`.
   */
  social: ['https://www.instagram.com/thenursingprep'] as string[],
} as const;

/**
 * These phrases are appended to every page's keyword list so the site keeps a
 * consistent topical focus around free nursing tutorials and mock tests.
 */
export const DEFAULT_KEYWORDS = [
  'free nursing tutorials',
  'free nursing mock test',
  'free nursing study material',
  'nursing exam preparation',
  'BSc nursing notes',
  'nursing officer exam',
  'nursing MCQs with answers',
  'nursing previous year questions',
];
