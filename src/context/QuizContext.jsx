import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTopicData, shuffleArray } from "../utils/helpers.js";

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);

  const startQuiz = useCallback(
    (topicId) => {
      const bundle = getTopicData(topicId);
      if (!bundle) return;
      setSession({
        topicId,
        topicName: bundle.meta.name,
        questions: shuffleArray(bundle.questions),
        answers: [],
      });
      navigate(`/quiz/${topicId}`);
    },
    [navigate],
  );

  const addAnswer = useCallback((entry) => {
    setSession((prev) => {
      if (!prev) return prev;
      return { ...prev, answers: [...prev.answers, entry] };
    });
  }, []);

  const clearSession = useCallback(() => {
    setSession(null);
  }, []);

  const goToResults = useCallback(() => {
    navigate("/results");
  }, [navigate]);

  const value = useMemo(
    () => ({
      session,
      startQuiz,
      addAnswer,
      clearSession,
      goToResults,
    }),
    [session, startQuiz, addAnswer, clearSession, goToResults],
  );

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) {
    throw new Error("useQuiz must be used within QuizProvider");
  }
  return ctx;
}
