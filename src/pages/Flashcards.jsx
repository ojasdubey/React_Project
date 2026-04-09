import { useCallback, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { ProgressBar } from "../components/ui/ProgressBar.jsx";
import { getTopicData, shuffleArray } from "../utils/helpers.js";

export default function Flashcards() {
  const { topic } = useParams();
  const bundle = getTopicData(topic);

  const [order, setOrder] = useState(() => (bundle ? [...bundle.questions] : []));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = order[index];
  const total = order.length;

  const shuffle = useCallback(() => {
    if (!bundle) return;
    setOrder(shuffleArray(bundle.questions));
    setIndex(0);
    setFlipped(false);
  }, [bundle]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setFlipped(false);
    setIndex((i) => Math.min(total - 1, i + 1));
  }, [total]);

  const toggleFlip = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  const keyboardFlip = useCallback(
    (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleFlip();
      }
    },
    [toggleFlip],
  );

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  if (!card) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="page page--flashcards">
      <div className="flashcards-toolbar">
        <Link to="/" className="flashcards-back">
          ← Home
        </Link>
        <span className="flashcards-topic">{bundle.meta.name}</span>
      </div>

      <ProgressBar current={index + 1} total={total} label={`Card ${index + 1} of ${total}`} />

      <div className="flashcard-stage">
        <div
          className={`flashcard ${flipped ? "flashcard--flipped" : ""}`}
          onClick={toggleFlip}
          onKeyDown={keyboardFlip}
          role="button"
          tabIndex={0}
          aria-label={flipped ? "Show question side" : "Show answer side"}
        >
          <div className="flashcard__inner">
            <div className="flashcard__face flashcard__face--front">
              <p className="flashcard__hint">Question</p>
              <p className="flashcard__text">{card.question}</p>
            </div>
            <div className="flashcard__face flashcard__face--back">
              <p className="flashcard__hint">Answer</p>
              <p className="flashcard__text">{card.answer}</p>
              <p className="flashcard__expl">{card.explanation}</p>
            </div>
          </div>
        </div>
        <p className="flashcard-tap-hint">Click the card or press Space to flip</p>
      </div>

      <div className="flashcards-actions">
        <Button variant="secondary" onClick={goPrev} disabled={index === 0}>
          Previous
        </Button>
        <Button variant="outline" onClick={shuffle}>
          Shuffle
        </Button>
        <Button variant="secondary" onClick={goNext} disabled={index >= total - 1}>
          Next
        </Button>
      </div>
    </div>
  );
}
