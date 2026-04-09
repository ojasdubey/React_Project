import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { ProgressBar } from "../components/ui/ProgressBar.jsx";
import { Timer } from "../components/ui/Timer.jsx";
import { useQuiz } from "../context/QuizContext.jsx";
import { getTopicData } from "../utils/helpers.js";

const QUESTION_SECONDS = 15;

export default function Quiz() {
  const { topic } = useParams();
  const { session, addAnswer, goToResults } = useQuiz();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selected, setSelected] = useState(null);
  const lockRef = useRef(false);

  const bundle = getTopicData(topic);

  useEffect(() => {
    lockRef.current = false;
    setFeedback(null);
    setSelected(null);
  }, [currentIndex]);

  const validSession = session && session.topicId === topic && bundle;

  const question = validSession ? session.questions[currentIndex] : null;
  const total = validSession ? session.questions.length : 0;

  const advance = useCallback(() => {
    if (currentIndex >= total - 1) {
      goToResults();
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, goToResults, total]);

  const finalize = useCallback(
    (entry) => {
      addAnswer(entry);
      window.setTimeout(advance, 1200);
    },
    [addAnswer, advance],
  );

  const handleSelect = useCallback(
    (option) => {
      if (!question || lockRef.current || feedback) return;
      lockRef.current = true;
      const isCorrect = option === question.answer;
      setSelected(option);
      setFeedback(isCorrect ? "correct" : "wrong");
      finalize({
        questionId: question.id,
        questionText: question.question,
        options: question.options,
        selectedAnswer: option,
        correctAnswer: question.answer,
        isCorrect,
        explanation: question.explanation,
        timedOut: false,
      });
    },
    [feedback, finalize, question],
  );

  const handleExpire = useCallback(() => {
    if (!question || lockRef.current || feedback) return;
    lockRef.current = true;
    setFeedback("timeout");
    finalize({
      questionId: question.id,
      questionText: question.question,
      options: question.options,
      selectedAnswer: null,
      correctAnswer: question.answer,
      isCorrect: false,
      explanation: question.explanation,
      timedOut: true,
    });
  }, [feedback, finalize, question]);

  if (!bundle) {
    return <Navigate to="/" replace />;
  }

  if (!session || session.topicId !== topic) {
    return <Navigate to="/" replace />;
  }

  if (!question) {
    return <Navigate to="/" replace />;
  }

  const showCorrect = feedback !== null;
  const paused = feedback !== null;

  return (
    <div className="page page--quiz">
      <div className="quiz-top">
        <ProgressBar
          current={currentIndex + 1}
          total={total}
          label={`Question ${currentIndex + 1} of ${total}`}
        />
        <Timer
          duration={QUESTION_SECONDS}
          resetKey={currentIndex}
          onExpire={handleExpire}
          paused={paused}
        />
      </div>

      <div className="quiz-card">
        <p className="quiz-topic-pill">{session.topicName}</p>
        <h2 className="quiz-question">{question.question}</h2>
        <ul className="quiz-options" role="list">
          {question.options.map((opt) => {
            let stateClass = "";
            if (showCorrect) {
              if (opt === question.answer) stateClass = "option--correct";
              else if (opt === selected && selected !== question.answer) stateClass = "option--wrong";
            } else if (opt === selected) {
              stateClass = "option--selected";
            }
            return (
              <li key={opt}>
                <Button
                  variant="ghost"
                  className={`quiz-option ${stateClass}`}
                  onClick={() => handleSelect(opt)}
                  disabled={showCorrect}
                >
                  {opt}
                </Button>
              </li>
            );
          })}
        </ul>

        {feedback === "correct" && <p className="feedback feedback--ok">Correct — nice work.</p>}
        {feedback === "wrong" && (
          <p className="feedback feedback--bad">Not quite — the answer is highlighted in green.</p>
        )}
        {feedback === "timeout" && (
          <p className="feedback feedback--bad">Time&apos;s up — counted as incorrect.</p>
        )}
      </div>
    </div>
  );
}
