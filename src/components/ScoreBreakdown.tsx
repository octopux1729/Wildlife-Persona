import { useEffect, useState } from "react";
import type { QuizResult } from "@/lib/scoring";
import { formatPct } from "@/lib/scoring";
import { cn } from "@/utils/cn";
import { AnimalImage, Eyebrow } from "./ui";

export function ScoreBreakdown({ result }: { result: QuizResult }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  const primaryIds = new Set(result.primary.map((p) => p.animal.id));
  const secondaryIds = new Set(result.secondary.map((s) => s.animal.id));
  const totalPoints = result.scores.reduce((sum, s) => sum + s.points, 0);

  return (
    <section id="scores" className="mx-auto max-w-4xl scroll-mt-6 px-5 py-14 sm:px-8 lg:py-16">
      <div className="rounded-3xl border border-line bg-paper-2 p-5 shadow-card sm:p-8">
        <Eyebrow>Complete score breakdown</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">How every animal scored</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
          Each answer gives one point to one animal. Because animals appear in different numbers of questions, the
          match percentage compares your points with each animal's maximum possible points.
        </p>

        <div className="mt-6 hidden items-center gap-5 border-b border-line pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-3 sm:flex">
          <span className="w-64">Animal</span>
          <span className="flex-1">Points</span>
          <span className="w-16 text-right">Match</span>
        </div>

        <ol className="divide-y divide-line">
          {result.scores.map((s, i) => {
            const a = s.animal;
            const isPrimary = primaryIds.has(a.id);
            const isSecondary = secondaryIds.has(a.id);
            return (
              <li
                key={a.id}
                className={cn(
                  "flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:gap-5",
                  isPrimary && "-mx-3 rounded-2xl px-3 sm:-mx-4 sm:px-4",
                )}
                style={isPrimary ? { background: `rgba(201, 132, 45, 0.08)` } : undefined}
              >
                <div className="flex items-center gap-3 sm:w-64">
                  <span className="tabular w-5 text-sm font-semibold text-ink-3">{i + 1}</span>
                  <AnimalImage id={a.id} alt="" className="h-12 w-12 shrink-0 rounded-xl border border-line" />
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold leading-tight">
                      {a.name}
                      {isPrimary && (
                        <span className="rounded-full bg-amber px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                          Primary
                        </span>
                      )}
                      {isSecondary && (
                        <span className="rounded-full border border-ink-3 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-2">
                          Second
                        </span>
                      )}
                    </p>
                    <p className="truncate text-xs text-ink-3">
                      {a.title} · {a.dimension}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-4">
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-paper-3">
                    <div
                      className="h-full rounded-full transition-[width] duration-1000 ease-out"
                      style={{
                        width: mounted ? `${s.percentage}%` : "0%",
                        background: a.accent,
                        transitionDelay: `${i * 70}ms`,
                      }}
                    />
                  </div>
                  <span className="tabular w-14 text-right text-sm text-ink-2">
                    {s.points} / {s.max}
                  </span>
                  <span className="tabular w-16 text-right font-display text-lg font-semibold">{formatPct(s.percentage)}%</span>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm text-ink-3">
          <span>
            {result.totalPoints} answers counted → {totalPoints} point{totalPoints === 1 ? "" : "s"} across 8 animals
          </span>
          <span>Unrounded percentages decide the winner</span>
        </div>
      </div>
    </section>
  );
}


