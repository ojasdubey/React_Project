import { useEffect, useMemo, useRef } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { ScoreBadge } from "../components/ui/ScoreBadge.jsx";
import { useQuiz } from "../context/QuizContext.jsx";
import { calculateScore, saveScoreEntry } from "../utils/helpers.js";

function badgeForPercentage(pct) {
  if (pct >= 80) return { tier: "excellent", label: "🏆 Excellent" };
  if (pct >= 50) return { tier: "good", label: "👍 Good Job" };
  return { tier: "practice", label: "📚 Keep Practicing" };
}

export default function Results() {
  const { session, clearSession, startQuiz } = useQuiz();
  const navigate = useNavigate();
  const savedRef = useRef(false);

  const score = useMemo(() => {
    if (!session?.answers?.length) return null;
    return calculateScore(session.answers);
  }, [session]);

  useEffect(() => {
    if (!session || !score || savedRef.current) return;
    savedRef.current = true;
    saveScoreEntry({
      topicId: session.topicId,
      topicName: session.topicName,
      correct: score.correct,
      total: score.total,
      percentage: score.percentage,
      timestamp: Date.now(),
    });
  }, [session, score]);

  if (!session || !score) {
    return <Navigate to="/" replace />;
  }

  const badge = badgeForPercentage(score.percentage);

  return (
    <div className="page page--results">
      <header className="results-header">
        <p className="eyebrow">{session.topicName}</p>
        <h1>Quiz results</h1>
        <p className="results-scoreline">
          You scored <strong>{score.correct}</strong> / <strong>{score.total}</strong>
        </p>
        <ScoreBadge percentage={score.percentage} tier={badge.tier} label={badge.label} />
      </header>

      <section className="review" aria-label="Answer review">
        <h2>Review</h2>
        <ul className="review-list">
          {session.answers.map((a, idx) => (
            <li key={`${a.questionId}-${idx}`} className={`review-item ${a.isCorrect ? "review-item--pass" : "review-item--fail"}`}>
              <div className="review-item__status" aria-hidden>
                {a.isCorrect ? "✓" : "✕"}
              </div>
              <div className="review-item__body">
                <p className="review-item__q">{a.questionText}</p>
                <p className="review-item__row">
                  <span className="review-item__k">Your answer:</span>{" "}
                  <span className={a.timedOut ? "review-item--muted" : ""}>
                    {a.timedOut ? "— (time ran out)" : a.selectedAnswer ?? "—"}
                  </span>
                </p>
                <p className="review-item__row">
                  <span className="review-item__k">Correct answer:</span> {a.correctAnswer}
                </p>
                <p className="review-item__expl">{a.explanation}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="results-actions">
        <Button variant="primary" onClick={() => startQuiz(session.topicId)}>
          Retry Quiz
        </Button>
        <Button variant="secondary" onClick={() => navigate(`/flashcards/${session.topicId}`)}>
          Try Flashcards
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            clearSession();
            navigate("/");
          }}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
