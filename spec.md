# Specification

## Summary
**Goal:** Build "Biology Board Exam Quest" — a single-user RPG-themed Class 12 PSEB Biology study app for Angel, with gamified chapter progression, quizzes, revision modes, and exam simulation.

**Planned changes:**

### Backend
- Persistent player profile for Angel (name, class, board, XP, rank, streak, weak chapters, mistake tracker)
- Data model for all 12 PSEB Class 12 Biology chapters organized into 4 Kingdoms (Reproduction Realm, Genetics Empire, Biotechnology Lab, Ecology World), each with RPG character mappings, Level 1/2/3 missions, XP rewards, rapid revision bullets, probable board questions, and tricky terms
- Seeded quiz content per chapter: 5 MCQs, 2 short-answer, 1 long-answer question with correct answers and plain-language explanations
- XP accumulation (+500 per chapter, +100 per diagram, +50 per correct quiz batch) and rank computation (Bronze → Silver → Gold → Topper)
- Daily study streak tracker storing chapter completed, time studied, and weak areas per session
- Timer session records (start time, chapter, completion flag) for 45-min focus sprints
- Mistake tracker storing incorrectly answered questions per user

### Frontend
- **Home Screen:** Personalized welcome header, XP progress bar, rank badge, streak count, and 4 Kingdom quick-access buttons
- **Kingdom Map Screen:** Chapter cards per kingdom showing name, boss probability (flame icons), hero/final boss names, completion status, XP reward badge, and priority highlight for weak chapters
- **Chapter Mission Screen:** 5 sections — World Introduction, Characters Panel (hero/villain/sidekick/final boss mapped to bio terms), Level System (1/2/3 mark stages), Boss Battle (5-mark questions with answer outline and keywords), XP reward display
- **Rapid Revision Mode Screen:** 10-bullet cheat sheet, 5 probable board questions, 5 tricky terms with definitions, and Start Quiz button
- **Quiz Screen:** 5 MCQs, 2 short-answer inputs, 1 long-answer input; per-question feedback on submission; XP update; wrong answers logged to Mistake Tracker
- **Board Exam Prediction Mode Screen:** High-probability topics with HOT badge, high-weightage diagrams list, NCERT-style answer format templates, chapters sorted by exam probability
- **Night Before Exam Mode Screen:** Ultra-short bullets (max 5 per chapter), high-probability topics only, diagrams to memorize, key definitions — fast-loading single screen
- **Daily Streak Tracker Screen:** Check-in form (chapter, time, weak areas), streak counter update, motivational message on submission
- **Mistake Tracker Screen:** List of all incorrect questions with chapter name, wrong answer, correct answer, explanation, and per-question Retry button
- **45-Minute Timer Mode Screen:** Countdown timer with chapter selector, pause/resume, completion prompt linking to daily check-in
- **Board Paper Simulation Mode Screen:** Timed mock exam pulling questions from all 4 kingdoms (4 long-answer + 4 short-answer + 4 MCQs), 3-hour countdown, post-submission chapter-wise score breakdown
- **Bottom Navigation Bar:** 6 tabs — Home, Kingdoms, Exam Modes, Daily Streak, Mistake Tracker, Timer; active tab highlighted in gold
- **Anime RPG Visual Theme:** Dark navy/charcoal background, electric gold for XP/ranks, red/orange for boss battles, green for success; bold dramatic typography; glowing button effects; energetic coach-style copy throughout all screens

**User-visible outcome:** Angel can open the app, view her personalized RPG dashboard, navigate all 12 biology chapters as game missions, take quizzes, track daily study streaks, review mistakes, run timed focus sprints, simulate board exams, and access rapid revision and night-before-exam modes — all wrapped in a dramatic anime training-arc visual theme.
