# The Nursing Prep

Free nursing tutorials, B.Sc. Nursing notes, previous year questions and free nursing mock tests for
NORCET, RRB Staff Nurse and ESIC exams.

**Live domain:** https://thenursingprep.com

Built with Astro (static HTML). No database, no login, no runtime framework.

## What the site includes

- **Free nursing tutorials** — 285 chapter notes following the INC B.Sc. Nursing curriculum (2021),
  8 semesters and 32 subjects.
- **Free nursing mock tests** — timed NORCET, RRB Staff Nurse and ESIC practice tests with instant
  results and answer review.
- **Previous year questions** — 1,200+ exam-pattern questions with model answers.
- **Revision sheets** — one-page recaps for each semester.
- **Career guides** — higher education, government jobs, private hospitals and more.
- **Trust pages** — About, Contact, Editorial Policy, Privacy Policy, Terms, Disclaimer and Cookie Policy,
  ready for AdSense review.

## Run it

```bash
npm install     # first time only
npm run dev     # http://localhost:4321
npm run build   # creates dist/ — upload anywhere
npm run preview # serve the built site locally
```

`dist/` is a plain folder of HTML/CSS. It works on Netlify, Vercel, Cloudflare Pages, Hostinger, GitHub
Pages, or any static host.

## Project map

```
src/
├─ consts.ts                 brand, domain, contact email, AdSense settings
├─ data/subjects.ts          all semesters, subjects and chapter lists
├─ content/chapters/         one .mdx file per chapter
├─ components/               Header, Footer, Breadcrumbs, CookieConsent, AdSlot, MCQ, Figure…
├─ layouts/BaseLayout.astro  SEO meta tags, Open Graph, JSON-LD, consent banner
├─ pages/                    routes (year, semester, subject, chapter, mock tests, legal pages…)
└─ styles/global.css         the whole design system

public/
├─ robots.txt                crawl rules + sitemap location
├─ llms.txt                  summary for AI assistants and answer engines
├─ site.webmanifest          PWA metadata
├─ og-image.png              1200×630 social share image
├─ apple-touch-icon.png      180×180 icon
└─ favicon.svg
```

## SEO

- Canonical URLs, `robots` directives, Open Graph and Twitter Card tags on every page.
- Per-page titles, descriptions and keyword sets (including *free nursing tutorials* and
  *free nursing mock test*).
- JSON-LD structured data: Organisation, WebSite + SearchAction, BreadcrumbList, Article, CollectionPage,
  Quiz and FAQPage.
- Automatic XML sitemap via `@astrojs/sitemap`, published as a single `/sitemap.xml`.
- `public/llms.txt` for AI search and answer engines.
- Private mock-test pages (`/take/`, `/results/`) are `noindex` and excluded from the sitemap.
- Mock-test results and search-index files are disallowed in `robots.txt`.

After deploying, submit `https://thenursingprep.com/sitemap.xml` in Google Search Console and
Bing Webmaster Tools.

## Enable Google AdSense later

1. Get your publisher ID from AdSense, for example `ca-pub-1234567890123456`.
2. Open `src/consts.ts` and set `adsenseClient` to that ID.
3. Create ad units in AdSense and copy each slot ID.
4. Use the `AdSlot` component where you want an ad:

   ```astro
   import AdSlot from '@components/AdSlot.astro';
   <AdSlot slot="1234567890" />
   ```

5. Add your approved `ads.txt` file to `public/` when AdSense gives you the line to paste.
6. Keep the cookie-consent banner. Ads load only after a visitor accepts, and the Privacy/Cookie pages
   already explain Google advertising cookies.

The site stays completely ad-free while `adsenseClient` is empty.

## Add a new chapter

**1. Write the file** at the right path:

```
src/content/chapters/sem-2/applied-nutrition/vitamins.mdx
```

**2. Add front-matter** at the top:

```yaml
---
title: Vitamins
subject: applied-nutrition
semester: 2
chapterNo: 5
level: core                 # core = most important, support = good to know
summary: One line that appears in lists and search results.
tags: [nutrition, vitamins]
outcomes:
  - Classify vitamins
  - Name the deficiency disease of each vitamin
minutes: 8
updated: 2026-11-25
---
```

**3. Write the body.** Components are available from `src/components/mdx.ts`:

```mdx
import { Callout, Figure, ExamPoints, MCQ, GasExchange } from '../../../../components/mdx';

## In simple words
...

<Callout type="must" title="Exam point">...</Callout>

<Figure caption="What the diagram shows">...inline SVG...</Figure>

<ExamPoints level="core" items={['Point one', 'Point two']} />

<MCQ q="Question?" options={['A', 'B', 'C', 'D']} answer={2} explain="Why C is right." />
```

The chapter appears automatically in its subject list, search index, revision sheet and
“most important” page — no menu editing needed.

## Rules for content

- Simple English: one idea per sentence, explain any medical word the first time.
- One diagram per chapter (inline SVG, no image downloads).
- Mark only genuinely high-yield points as 🔴; keep the list to 3–7 items.
- Always add 5 MCQs with an explanation.
- Never promise a treatment protocol — say “as prescribed” and “follow hospital policy”.
- Do not copy textbook text or official question papers.

## Deploy

```bash
npm run build
# upload the dist/ folder
```

Set the domain in two places when it changes:

- `astro.config.mjs` → `site`
- `src/consts.ts` → `SITE.url` / `SITE.domain`

---

Study aid only. Always cross-check with your university syllabus, textbooks and hospital protocols.
