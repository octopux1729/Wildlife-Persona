import { useEffect, useState } from "react";
import { QUESTIONS } from "@/data/questions";
import { computeScores, type QuizResult } from "@/lib/scoring";
import ErrorBoundary from "@/components/ErrorBoundary";
import Landing from "@/components/Landing";
import Quiz from "@/components/Quiz";
import Calculating from "@/components/Calculating";
import Result from "@/components/Result";

type Phase = "landing" | "quiz" | "calculating" | "result";

/** All quiz state lives in memory only — nothing is persisted. */
const emptyAnswers = (): (number | null)[] => Array.from({ length: QUESTIONS.length }, () => null);

export default function App() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [answers, setAnswers] = useState<(number | null)[]>(emptyAnswers);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [quizKey, setQuizKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [phase]);

  useEffect(() => {
    if (phase !== "calculating") return;
    const t = window.setTimeout(() => setPhase("result"), 1500);
    return () => window.clearTimeout(t);
  }, [phase]);

  const startQuiz = () => {
    setAnswers(emptyAnswers());
    setResult(null);
    setQuizKey((k) => k + 1);
    setPhase("quiz");
  };

  const submit = () => {
    if (answers.some((a) => a === null)) return;
    setResult(computeScores(answers));
    setPhase("calculating");
  };

  return (
    <ErrorBoundary>
      {phase === "landing" && <Landing onStart={startQuiz} />}
      {phase === "quiz" && (
        <Quiz key={quizKey} answers={answers} onChange={setAnswers} onSubmit={submit} onExit={() => setPhase("landing")} />
      )}
      {phase === "calculating" && <Calculating />}
      {phase === "result" && result && <Result result={result} onRetake={startQuiz} />}
    </ErrorBoundary>
  );
}
