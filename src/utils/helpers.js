import { questions as javascriptQuestions, topicMeta as javascriptMeta } from "../data/javascript.js";
import { questions as reactQuestions, topicMeta as reactMeta } from "../data/react.js";
import { questions as generalQuestions, topicMeta as generalMeta } from "../data/general.js";

const TOPICS = {
  javascript: { meta: javascriptMeta, questions: javascriptQuestions },
  react: { meta: reactMeta, questions: reactQuestions },
  general: { meta: generalMeta, questions: generalQuestions },
};

export function getTopicData(topicId) {
  return TOPICS[topicId] ?? null;
}

export function getAllTopics() {
  return Object.entries(TOPICS).map(([id, bundle]) => ({
    id,
    ...bundle.meta,
    questionCount: bundle.questions.length,
  }));
}

export function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function calculateScore(answers) {
  const correct = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const percentage = total ? Math.round((correct / total) * 100) : 0;
  return { correct, total, percentage };
}

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export const SCORES_STORAGE_KEY = "quizlab-recent-scores";

export function loadRecentScores() {
  try {
    const raw = localStorage.getItem(SCORES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveScoreEntry(entry) {
  const prev = loadRecentScores();
  const next = [entry, ...prev].slice(0, 12);
  localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(next));
}
