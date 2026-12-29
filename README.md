# FluentPath 120 — A2 to B2 English Mastery PWA

**FluentPath 120** is a 100% offline-first, mobile-first Progressive Web App (PWA) engineered to take Arabic-speaking learners from **CEFR A2** to **CEFR B2** in **120 structured days** across all 6 core language skills.

---

## Core Highlights

- **Complete 120-Day CEFR Curriculum (Zero Placeholders)**
  - **Phase 1 (Days 1–30 · A2 → A2+):** Foundation Bridge — core tenses, everyday survival, modals, present perfect, high-frequency vocabulary (`src/data/phase1.ts`).
  - **Phase 2 (Days 31–60 · B1):** Lower-Intermediate — narrative tenses, conditionals 0/1/2, phrasal verbs, passive basics, structured paragraphs (`src/data/phase2.ts`).
  - **Phase 3 (Days 61–90 · B1+):** Upper-Intermediate Transition — advanced passives, reported speech, academic & workplace collocations, opinion essays (`src/data/phase3.ts`).
  - **Phase 4 (Days 91–120 · B2):** Mastery & Fluency — mixed conditionals, inversion, idioms, nuance, debating, complex listening, formal reports & proposals (`src/data/phase4.ts`).
- **5 CEFR Milestone Exams (`src/data/milestoneExams.ts`):** Day 0 (Placement Check), Day 30 (A2+ Gate), Day 60 (B1 Gate), Day 90 (B1+ Gate), and Day 120 (Final B2 Mastery Exam) with scoring and CEFR readiness feedback.
- **6 Daily Interactive Skill Modules:**
  1. **Vocabulary & SM-2 SRS:** 10 contextual words/collocations per day (1,200 curated entries total) with IPA phonetics, Arabic translation, example sentences, audio playback, and SM-2 spaced repetition (`Again / Hard / Good / Easy`).
  2. **Grammar Studio:** Concise English rule + toggleable Arabic explanation (*شرح بالعربي*) + Arabic-interference mistake alerts + Multiple Choice, Fill-in-the-Blank, and Tap Sentence Builder drills.
  3. **Listening Lab (Android-Safe Audio):** Browser Web Speech API (`speechSynthesis`) with US/UK voice selector, `0.75x / 1.0x / 1.2x` speed controls, `cancel()`-before-speak Android fix, synchronized transcript toggle, visual fallback, comprehension quiz, and precision dictation.
  4. **Reading Room:** CEFR-graded passages with tap-to-reveal Arabic definitions for highlighted key words, live reading timer, and comprehension quiz.
  5. **Speaking Coach:** Shadowing model audio, built-in `MediaRecorder` voice recording & side-by-side playback, graceful `Web Speech Recognition` transcript check, and optional AI Roleplay.
  6. **Writing Workshop:** Guided A2→B2 prompts, live word counter, auto-detected target vocabulary & grammar checklist, model answer comparison, self-check rubric, auto-saved drafts, and optional AI Evaluator.
- **100% Offline Persistence & Portability:** IndexedDB with automatic `localStorage` fallback + one-click **Export / Import Progress (JSON)** in Settings.
- **Optional BYO Gemini AI Tutor:** Paste your own Gemini API key locally in Settings to unlock *AI Writing Evaluator* and *AI Speaking Roleplay* with zero backend required.
- **Bilingual Typography & PWA:** `Inter` (LTR) + `Cairo` (RTL), Light & Dark modes, mobile bottom navigation bar, desktop sidebar, `manifest.json`, PNG icons, and offline Service Worker (`public/sw.js`).

---

## Run Locally

### Prerequisites
- Node.js **18+** (tested with Node 22) and `npm`.

### Steps
```bash
# 1. Unzip fluentpath-120.zip (if downloaded as archive) and enter the directory
cd fluentpath-120

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Type-Check & Production Build
```bash
npm run typecheck
npm run build
npm run preview
```

---

## Deploy for Free (Static Hosting — Zero Backend Required)

The precompiled production build is already included in `dist/`, and `vite.config.ts` uses `base: './'` so it works cleanly on any static host or subpath.

### Option 1: Vercel (Recommended — 1 Minute)
1. Push this folder to a GitHub repository (or install Vercel CLI: `npm i -g vercel`).
2. Visit [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework Preset: **Vite** | Build Command: `npm run build` | Output Directory: `dist`.
4. Click **Deploy**.

### Option 2: Netlify (Drag & Drop or Git)
- **Instant Drag & Drop:** Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist/` folder directly into the browser window.
- **Git Deploy:** Connect your repository with Build Command `npm run build` and Publish Directory `dist`.

### Option 3: GitHub Pages
1. Push this repository to GitHub.
2. Go to **Repository Settings → Pages**.
3. Set Source to **GitHub Actions** (Vite static workflow) or push `dist/` to a `gh-pages` branch using:
   ```bash
   npx gh-pages -d dist
   ```
4. Once live over HTTPS, open the URL on Android Chrome and tap **"Install app" / "Add to Home Screen"** to install FluentPath 120 as a native-like offline PWA.

---

## Project Structure

```text
fluentpath-120/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── public/
│   ├── manifest.json
│   ├── sw.js
│   ├── favicon.svg
│   └── icons/ (icon-192.png, icon-512.png)
└── src/
    ├── main.tsx, App.tsx, index.css
    ├── types/curriculum.ts
    ├── lib/ (storage.ts, srs.ts, speech.ts, gemini.ts)
    ├── context/AppContext.tsx
    ├── data/
    │   ├── curriculumEngine.ts
    │   ├── phase1.ts (Days 1–30)
    │   ├── phase2.ts (Days 31–60)
    │   ├── phase3.ts (Days 61–90)
    │   ├── phase4.ts (Days 91–120)
    │   └── milestoneExams.ts (Days 0, 30, 60, 90, 120)
    └── components/
        ├── Layout.tsx, DashboardView.tsx, DaySessionView.tsx
        ├── MapView.tsx, SrsReviewView.tsx, ExamsView.tsx, SettingsView.tsx
        └── modules/
            ├── VocabModule.tsx
            ├── GrammarModule.tsx
            ├── ListeningModule.tsx
            ├── ReadingModule.tsx
            ├── SpeakingModule.tsx
            └── WritingModule.tsx
```
