# Top Bright Academy (`topbright.lk`)

A Next.js 14 (App Router + TypeScript + Tailwind CSS) web platform for **Top Bright Academy** — offering online and physical ICT classes in Batticaloa and across Sri Lanka for **Grades 6–13** (Tamil & English Medium), taught by **Lavanya, BICT (Hons)**.

---

## Features

### Public Website & Student Resources
- **Home (`/`)**: Hero with 2027 intake quick-select buttons, curriculum roadmap & delivery matrix, direct Study Vault file downloads, testimonials, FAQs, and CTA sections.
- **About (`/about`)**: Educator credentials (BICT Hons, University of Jaffna; former Visiting Lecturer), teaching methodology, curriculum matrix table, and FAQs.
- **Class Timetable (`/timetable`)**: Complete Grades 6–13 weekly schedule across Online, Physical (Kallady Center), Group, and One-to-One modes with interactive Grade & Mode filters.
- **Enrollment (`/enroll`)**: Dedicated student registration page with 2027 O/L, 2027 A/L, and Junior batch quick-selectors, URL prefill (`?batch=&grade=&mode=`), Nodemailer email alerts, and WhatsApp follow-up.
- **Resources Hub (`Resources ▾` dropdown)**:
  - **Downloads (`/downloads`)**: URL-routed Study Vault (`?category=&grade=&term=&q=`) with instant search, G.C.E. O/L & A/L past papers, textbooks, unit notes, and Python/SQL cheat sheets.
  - **Unit Notes & Python Sheets (`/notes`)**: Searchable, stage-filterable ICT revision notes with printable study sheets.
  - **Quizzes & Online Exams (`/exams`)**: Public 5-question auto-marked ICT challenge plus a catalog of published Student Portal unit exams.
  - **Videos (`/videos`)**: On-demand YouTube lecture archive organized by grade and topic.
- **Contact (`/contact`)**: WhatsApp quick-message form (Grades 6–13), support channels directory table, and admissions FAQs.
- **Legal (`/privacy`, `/terms`)**: Privacy Policy and Terms of Service.
- **Floating WhatsApp Button**: Persistent bottom-right direct chat button linking to `+94 71 431 6092`.

### Student Portal & Admin Panel
- **Student Portal (`/login`, `/signup`, `/dashboard`, `/exam/[id]`)**:
  - Unique Student ID + bcrypt-hashed password authentication using HTTP-only JWT cookies.
  - Timed online MCQ exams with instant auto-grading, answer review, and persistent score history.
  - Unit exam answer sheet uploads (auto-expiring after 30 days) and fee status tracking.
- **Admin Panel (`/admin`, `/admin/login`, `/admin/students`, `/admin/fees`, `/admin/submissions`)**:
  - Manage students, approve registrations, log monthly fee payments, review unit exam submissions, publish MCQ exams, upload downloads/videos, and edit the timetable.

### SEO & AI Search Optimization (GEO)
- Unified brand identity (`Top Bright Academy`) with local ICT keyword page titles (`ICT Classes in Batticaloa, Grades 6–13`).
- Dynamic `sitemap.xml` (`app/sitemap.ts`) and `robots.txt` (`app/robots.ts`) allowing major search and AI crawlers (`Googlebot`, `Bingbot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).
- Structured JSON-LD schemas (`EducationalOrganization` with entity disambiguation & GeoCoordinates, `Person`, `Course`, `ContactPage`, `FAQPage`).
- AI knowledge base files at `/llms.txt` and `/llms-full.txt`.
- Instant Bing/IndexNow submission endpoint at `/api/indexnow`.

---

## Fee Structure (`lib/feeCalculator.ts`)

Base fees are centrally managed in `lib/feeCalculator.ts` and shared across student signup, admin panels, and APIs:

| Stage | Base Fee (Tamil Medium) | English Medium (+LKR 100) |
| :--- | :--- | :--- |
| **Grades 6–9 (Junior ICT)** | LKR 400 | LKR 500 |
| **Grades 10–11 (G.C.E. O/L)** | LKR 600 | LKR 700 |
| **Grades 12–13 (G.C.E. A/L)** | LKR 1,000 | LKR 1,100 |

---

## Tech Stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS 3 (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Storage:** Upstash Redis / Vercel KV (`@upstash/redis`) in production with automatic local JSON fallback (`data/*.json`) in development
- **Auth & Security:** `bcryptjs` password hashing + `jsonwebtoken` HTTP-only cookies
- **Email:** `nodemailer` (Gmail SMTP for enrollment notifications)

---

## Local Development

Requires **Node.js 18+**.

```bash
npm install
cp .env.example .env.local   # fill in your environment variables
npm run seed                 # creates demo student logins
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables (`.env.local` & Vercel)

```env
# Site URL (used for canonical URLs, sitemap, robots.txt, and OpenGraph)
NEXT_PUBLIC_SITE_URL=https://topbright.lk

# Authentication
AUTH_SECRET=change-this-to-a-long-random-string
ADMIN_PASSWORD=your-strong-admin-password

# Upstash Redis / Vercel KV (production persistence; optional locally)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Gmail SMTP for /api/enroll email notifications
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password
```

> **Note on Redis Seeding:** On first request in production, `lib/db.ts` automatically seeds Upstash Redis from the local `data/*.json` files if a key does not exist yet. If you update `data/timetable.json` or `data/downloads.json` in Git and want production to reflect those JSON changes, clear the corresponding key in Upstash or update it via `/admin`.

---

## Project Structure

```text
app/
  about/                About page + Educator profile & curriculum matrix
  admin/                Password-protected Admin dashboard (students, fees, submissions, exams, uploads)
  api/                  REST API routes (auth, enroll, exams, student, admin, timetable, videos, indexnow)
  contact/              Contact page + WhatsApp form + support directory
  dashboard/            Authenticated Student Portal
  downloads/            URL-routed Study Vault (past papers, books, notes, Python sheets)
  enroll/               Dedicated 2027 intake enrollment page
  exam/[id]/            Timed auto-marked MCQ exam session
  exams/                Public ICT quizzes & published portal exams hub
  login/ & signup/      Student authentication pages
  notes/                Interactive ICT Unit Notes & Python reference hub
  privacy/ & terms/     Privacy Policy & Terms of Service
  timetable/            Grades 6–13 filterable weekly class schedule
  videos/               YouTube video lesson library
  layout.tsx            Root layout, metadata, and EducationalOrganization JSON-LD
  page.tsx              Homepage
  robots.ts             Crawler rules
  sitemap.ts            Dynamic XML sitemap
components/             Navbar, Footer, DownloadsList, TimetableClient, EnrollForm, QuickPracticeQuiz, NotesHubClient, ContactForm, WhatsAppButton
sections/home/          Homepage sections (Hero, StudyVault, AcademicRoadmap, WhyChooseUs, FAQ, etc.)
lib/                    db.ts (Redis + JSON storage), auth.ts, feeCalculator.ts, types.ts, compressor.ts
data/                   Starter JSON datasets & settings (settings, timetable, downloads, exams, videos, faqs)
public/                 Static assets, uploaded PDFs/study-sheets, llms.txt, llms-full.txt, IndexNow key
scripts/seed.mjs        Seeds demo student accounts
```

---

## Deploying to Vercel

1. Push to GitHub and import the repository in [Vercel](https://vercel.com).
2. Configure the environment variables listed above (including Upstash Redis / Vercel KV for persistent student, exam, fee, and content storage).
3. Deploy — Vercel auto-detects Next.js 14.
4. After deploying, visit `https://topbright.lk/api/indexnow` to notify Bing/IndexNow and submit `https://topbright.lk/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
