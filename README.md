# QuizLab — Quiz & Flashcards (React + Vite)

Frontend-only study app: timed multiple-choice quizzes, score history on your device, and flip flashcards. No backend, no database — topics live in `src/data/*.js` and scores in `localStorage`.

## Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build   # production build
npm run preview # preview production build
```

## Features

- **Home (`/`)** — Topic cards (JavaScript, React, General Knowledge) with difficulty, question count, **Start Quiz** (shuffles via context) and **Study Flashcards**; recent scores from `localStorage`.
- **Quiz (`/quiz/:topic`)** — One MCQ at a time, 15s per question (`useTimer`), progress bar, auto-advance after pick or timeout, green/red feedback, no going back.
- **Results (`/results`)** — Score, animated badge (80%+ / 50–79% / &lt;50%), full review list, persist score with timestamp, **Retry Quiz**, **Try Flashcards**, **Back to Home**.
- **Flashcards (`/flashcards/:topic`)** — 3D flip card, prev/next, shuffle, “Card X of Y”.

## Tech notes

- **React** (Vite), **React Router**, **Context** (`QuizContext`) for quiz session, **custom hook** `useTimer`, **JavaScript only** (`.js` / `.jsx`).
- Styling: dark theme, **Outfit** (Google Fonts), responsive layout.

## Project structure

```
src/
├── components/ui/   # Button, ProgressBar, Timer, ScoreBadge
├── pages/           # Home, Quiz, Results, Flashcards
├── data/            # javascript.js, react.js, general.js
├── context/         # QuizContext.jsx
├── hooks/           # useTimer.js
├── utils/helpers.js
├── App.jsx
└── main.jsx
```
