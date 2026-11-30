import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles, X } from "lucide-react";
import { LETTERS, QUESTIONS } from "@/data/questions";
import { cn } from "@/utils/cn";
import { Brand, Button } from "./ui";

interface QuizProps {
  answers: (number | null)[];
  onChange: (answers: (number | null)[]) => void;
  onSubmit: () => void;
  onExit: () => void;
}

const KEY_TO_OPTION: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };

export default function Quiz({ answers, onChange, onSubmit, onExit }: QuizProps) {
  const total = QUESTIONS.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [maxVisited, setMaxVisited] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  const question = QUESTIONS[index];
  const selected = answers[index] ?? null;
  const answeredCount = answers.filter((a) => a !== null).length;
  const unanswered = total - answeredCount;
  const isLast = index === total - 1;
  const canSubmit = unanswered === 0;

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (clamped === index) return;
    setDirection(clamped > index ? 1 : -1);
    setIndex(clamped);
    setMaxVisited((m) => Math.max(m, clamped));
  };

  const select = (opt: number) => {
    if (answers[index] === opt) return;
    const copy = [...answers];
    copy[index] = opt;
    onChange(copy);
  };

  const advance = () => {
    if (isLast) {
      if (canSubmit) onSubmit();
    } else if (selected !== null) {
      go(index + 1);
    }
  };

  const handleExit = () => {
    if (answeredCount === 0) onExit();
    else setConfirmExit(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (confirmExit) {
        if (e.key === "Escape") setConfirmExit(false);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      const key = e.key.toLowerCase();
      if (key in KEY_TO_OPTION) {
        select(KEY_TO_OPTION[key]);
        return;
      }
      if (key === "arrowright") {
        e.preventDefault();
        advance();
        return;
      }
      if (key === "arrowleft") {
        e.preventDefault();
        go(index - 1);
        return;
      }
      if (key === "enter" && tag !== "BUTTON" && tag !== "A") {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="forest-bg min-h-dvh text-cream">
      <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 py-5 sm:px-6 sm:py-8">
        <div className="flex items-center justify-between gap-4">
          <Brand light />
          <button
            type="button"
            onClick={handleExit}
            className="cursor-pointer rounded-full px-3 py-1.5 text-sm text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream"
          >
            Exit
          </button>
        </div>

        {/* Progress */}
        <div className="mt-6 sm:mt-8">
          <div className="flex items-end justify-between gap-4">
            <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Question <span className="text-amber">{index + 1}</span> <span className="text-lg text-cream/55">of {total}</span>
            </p>
            <p className="tabular text-sm text-cream/70">{answeredCount} answered</p>
          </div>
          <div
            className="mt-3 flex gap-1.5"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={index + 1}
          >
            {QUESTIONS.map((q, i) => {
              const done = answers[i] !== null;
              const current = i === index;
              const reachable = i <= maxVisited;
              return (
                <button
                  key={q.id}
                  type="button"
                  disabled={!reachable}
                  onClick={() => go(i)}
                  aria-label={`Question ${i + 1}${done ? ", answered" : ""}`}
                  className={cn(
                    "flex-1 cursor-pointer rounded-full transition-all duration-300 disabled:cursor-default",
                    current ? "h-3 ring-2 ring-cream/40" : "h-2.5",
                    done ? "bg-amber" : current ? "bg-cream" : reachable ? "bg-cream/40 hover:bg-cream/60" : "bg-cream/20",
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* Question card */}
        <div className="mt-5 flex flex-1 flex-col">
          <div
            key={index}
            className={cn(
              "flex flex-1 flex-col rounded-3xl bg-paper-2 p-5 text-ink shadow-lift sm:p-8",
              direction === 1 ? "animate-q-in-right" : "animate-q-in-left",
            )}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-3">
              Pick the answer that feels most like you
            </p>
            <h1 className="mt-3 font-display text-[1.45rem] font-semibold leading-snug tracking-tight text-balance sm:text-2xl md:text-[1.8rem]">
              {question.prompt}
            </h1>
            <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={`Question ${index + 1}`}>
              {question.options.map((opt, i) => (
                <OptionCard
                  key={i}
                  letter={LETTERS[i]}
                  text={opt.text}
                  selected={selected === i}
                  onSelect={() => select(i)}
                />
              ))}
            </div>

            <div className="mt-auto pt-6 sm:pt-8">
              <div className="flex items-center justify-between gap-3 border-t border-line pt-5">
              <Button variant="ghost" onClick={() => go(index - 1)} disabled={index === 0} icon={<ArrowLeft size={16} />}>
                Back
              </Button>
              <div className="flex flex-col items-end gap-1.5">
                {isLast ? (
                  <Button size="lg" onClick={onSubmit} disabled={!canSubmit} iconRight={<Sparkles size={18} />}>
                    Submit Quiz
                  </Button>
                ) : (
                  <Button size="lg" onClick={advance} disabled={selected === null} iconRight={<ArrowRight size={18} />}>
                    Next
                  </Button>
                )}
                {isLast && !canSubmit && (
                  <span className="text-xs text-ink-3">
                    {unanswered} unanswered question{unanswered === 1 ? "" : "s"} to go
                  </span>
                )}
                {!isLast && selected === null && <span className="text-xs text-ink-3">Pick an answer to continue</span>}
              </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 hidden text-center text-xs text-cream/50 sm:block">
          Tip: press A–D to choose, Enter or → to continue, ← to go back.
        </p>
      </div>

      {confirmExit && (
        <div
          className="animate-fade-in fixed inset-0 z-50 grid place-items-center bg-forest/70 p-5 backdrop-blur-sm"
          onClick={() => setConfirmExit(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-title"
            className="animate-pop w-full max-w-sm rounded-3xl bg-paper-2 p-6 text-ink shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="exit-title" className="font-display text-2xl font-semibold tracking-tight">
                Leave the quiz?
              </h2>
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                aria-label="Close"
                className="cursor-pointer rounded-full p-1.5 text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-2 leading-relaxed text-ink-2">
              Your answers so far will be cleared and you'll return to the start page. Nothing is ever saved.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={onExit}>
                Leave quiz
              </Button>
              <Button onClick={() => setConfirmExit(false)}>Keep going</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OptionCard({
  letter,
  text,
  selected,
  onSelect,
}: {
  letter: string;
  text: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "group relative flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 text-left transition-all duration-200 sm:p-5",
        "hover:-translate-y-0.5 hover:shadow-card active:translate-y-0 active:scale-[0.99]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-paper-2",
        selected
          ? "border-moss bg-moss-soft shadow-[0_12px_28px_-16px_rgba(47,71,48,0.6)]"
          : "border-line bg-white/70 hover:border-moss/50",
      )}
    >
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-sm font-semibold transition-colors duration-200",
          selected ? "bg-moss text-paper-2" : "bg-paper-3 text-ink-2 group-hover:bg-moss-soft group-hover:text-moss",
        )}
      >
        {letter}
      </span>
      <span className="pt-1 text-[15px] leading-relaxed text-ink sm:text-base">{text}</span>
      <span
        className={cn(
          "absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-moss text-paper-2 transition-all duration-200",
          selected ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      >
        <Check size={14} strokeWidth={3} />
      </span>
    </button>
  );
}
