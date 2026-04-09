import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { useQuiz } from "../context/QuizContext.jsx";
import { getAllTopics, loadRecentScores } from "../utils/helpers.js";

function difficultyClass(level) {
  const l = (level || "").toLowerCase();
  if (l.includes("beginner") || l.includes("easy")) return "badge--easy";
  if (l.includes("mixed")) return "badge--mixed";
  if (l.includes("advanced") || l.includes("hard")) return "badge--hard";
  return "badge--mid";
}

export default function Home() {
  const { startQuiz } = useQuiz();
  const topics = useMemo(() => getAllTopics(), []);
  const recent = useMemo(() => loadRecentScores(), []);

  return (
    <div className="page page--home">
      <header className="page-header">
        <p className="eyebrow">Student practice</p>
        <h1>QuizLab</h1>
        <p className="lede">Pick a topic, race the clock, then flip cards to reinforce what you learned.</p>
      </header>

      <section className="topic-grid" aria-label="Topics">
        {topics.map((t) => (
          <article key={t.id} className="topic-card">
            <div className="topic-card__top">
              <h2>{t.name}</h2>
              <span className={`difficulty-badge ${difficultyClass(t.difficulty)}`}>{t.difficulty}</span>
            </div>
            <p className="topic-card__meta">{t.questionCount} questions</p>
            <div className="topic-card__actions">
              <Button variant="primary" className="btn-block" onClick={() => startQuiz(t.id)}>
                Start Quiz
              </Button>
              <Link to={`/flashcards/${t.id}`} className="topic-card__link">
                <Button variant="secondary" className="btn-block">
                  Study Flashcards
                </Button>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="recent-scores" aria-label="Recent scores">
        <h2>Recent scores</h2>
        {recent.length === 0 ? (
          <p className="empty-hint">Complete a quiz to see your history here. Scores are saved on this device only.</p>
        ) : (
          <ul className="recent-scores__list">
            {recent.map((row, i) => (
              <li key={`${row.timestamp}-${i}`} className="recent-scores__item">
                <div>
                  <strong>{row.topicName}</strong>
                  <span className="recent-scores__sub">
                    {new Date(row.timestamp).toLocaleString()}
                  </span>
                </div>
                <span className="recent-scores__score">
                  {row.correct} / {row.total} ({row.percentage}%)
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
