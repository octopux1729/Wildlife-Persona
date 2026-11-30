import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, Check, CheckCircle2, Mountain, Quote, RotateCcw, Share2, Smile, Users } from "lucide-react";
import type { AnimalScore, QuizResult } from "@/lib/scoring";
import { formatPct } from "@/lib/scoring";
import { shareResult } from "@/lib/share";
import { cn } from "@/utils/cn";
import { AnimalImage, Brand, Button, Eyebrow, withAlpha } from "./ui";
import { ProgressRing } from "./ProgressRing";
import { ScoreBreakdown } from "./ScoreBreakdown";

interface Props {
  result: QuizResult;
  onRetake: () => void;
}

export default function Result({ result, onRetake }: Props) {
  const { primary, secondary, scores, totalPoints } = result;
  const top = primary[0];
  const isTie = primary.length > 1;
  const accent = top.animal.accent;
  const [toast, setToast] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleShare = async () => {
    const outcome = await shareResult(result);
    if (outcome === "copied") setToast("Result copied — paste it to a friend!");
    else if (outcome === "failed") setToast("Sharing isn't available here — try a screenshot instead.");
  };

  const heroTitle = primary.map((p) => p.animal.name).join(" × ");
  const heroSubtitle = primary.map((p) => p.animal.title).join(" × ");
  const second = secondary[0];

  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Brand />
        <Button variant="ghost" onClick={onRetake} icon={<RotateCcw size={15} />}>
          Retake
        </Button>
      </header>

      {/* Hero */}
      <section
        className="border-b border-line"
        style={{
          backgroundImage: `radial-gradient(circle at 12% 18%, ${withAlpha(accent, 0.14)}, transparent 55%)`,
        }}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-4 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:pb-16 lg:pt-8">
          <div className="animate-fade-up mx-auto w-full max-w-sm lg:max-w-md">
            <div className={cn("relative", isTie && "flex gap-4")}>
              {primary.slice(0, 2).map((p, i) => (
                <div
                  key={p.animal.id}
                  className="journal-card relative flex-1 rounded-[28px] border-[6px] border-paper-2 bg-paper-2 shadow-lift"
                  style={{ "--tilt": `${isTie ? (i === 0 ? -2 : 2) : -1.5}deg` } as CSSProperties}
                >
                  <AnimalImage id={p.animal.id} priority alt={`${p.animal.name} illustration`} className="aspect-[4/5] rounded-[22px]" />
                  {i === 0 && (
                    <span className="absolute -left-3 top-5 -rotate-3 rounded-full bg-amber px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest shadow-card">
                      {isTie ? "Shared top match" : "Primary match"}
                    </span>
                  )}
                </div>
              ))}
            </div>
            {primary.length > 2 && (
              <p className="mt-4 text-center text-sm text-ink-3">+ {primary.length - 2} more animals tied at the top</p>
            )}
          </div>

          <div className="animate-fade-up [animation-delay:140ms]">
            <Eyebrow>Your animal personality</Eyebrow>
            <h1
              className={cn(
                "mt-4 font-display font-semibold leading-none tracking-tight",
                isTie ? "text-5xl sm:text-6xl lg:text-7xl" : "text-6xl sm:text-7xl lg:text-8xl",
              )}
            >
              {heroTitle}
            </h1>
            <p className="mt-3 font-display text-2xl font-medium italic sm:text-3xl" style={{ color: accent }}>
              {heroSubtitle}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {top.animal.keywords.map((k) => (
                <span key={k} className="rounded-full border border-line bg-paper-2 px-3 py-1 text-sm font-medium text-ink-2">
                  {k}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-5 rounded-2xl border border-line bg-paper-2 p-4 shadow-card sm:p-5">
              <ProgressRing value={top.percentage} color={accent} size={116} stroke={10}>
                {(d) => (
                  <>
                    <span className="tabular font-display text-3xl font-semibold leading-none">{Math.round(d)}%</span>
                    <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">match</span>
                  </>
                )}
              </ProgressRing>
              <div className="min-w-0 text-sm leading-relaxed text-ink-2">
                {isTie ? (
                  <p>
                    {primary
                      .map((p) => `${p.points} of ${p.max} possible ${p.animal.name} points`)
                      .join(" and ")}
                    {" — "}identical match percentages, so both personalities describe you.
                  </p>
                ) : (
                  <p>
                    You earned <strong className="text-ink">{top.points} of {top.max}</strong> possible {top.animal.name} points —
                    the highest match of all eight animals.
                  </p>
                )}
                {second && (
                  <p className="mt-2">
                    Close second:{" "}
                    <strong className="font-semibold" style={{ color: second.animal.accent }}>
                      {secondary.map((s) => s.animal.name).join(" & ")}
                    </strong>{" "}
                    at <span className="tabular">{formatPct(second.percentage)}%</span>
                  </p>
                )}
              </div>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-ink-2">
              {isTie
                ? primary.map((p) => p.animal.summary).join(" ")
                : top.animal.summary}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button size="lg" onClick={handleShare} icon={<Share2 size={18} />}>
                Share Result
              </Button>
              <Button size="lg" variant="secondary" onClick={onRetake} icon={<RotateCcw size={17} />}>
                Retake Quiz
              </Button>
              <a
                href="#scores"
                className="inline-flex h-13 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                All eight scores <ArrowDown size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary matches */}
      {secondary.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            {secondary.map((s) => (
              <div key={s.animal.id} className="flex items-center gap-4 rounded-2xl border border-line bg-paper-2 p-4 shadow-card sm:p-5">
                <div className="shrink-0 rounded-2xl border-2" style={{ borderColor: s.animal.accent }}>
                  <AnimalImage id={s.animal.id} alt="" className="h-20 w-20 rounded-[12px]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
                    {isTie ? "Also strong in you" : "Your second-closest match"}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold">
                    {s.animal.name}{" "}
                    <span className="font-medium italic" style={{ color: s.animal.accent }}>
                      {s.animal.title}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-ink-2">
                    {s.points} of {s.max} points · <span className="tabular font-semibold text-ink">{formatPct(s.percentage)}%</span> match
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Characteristics */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <Eyebrow>Your personality characteristics</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">What makes you tick</h2>

        <div className="mt-6 rounded-3xl border border-line bg-paper-2 p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold">Your animal blend</p>
            <p className="text-sm text-ink-3">
              {totalPoints} answers → {totalPoints} point{totalPoints === 1 ? "" : "s"} distributed
            </p>
          </div>
          <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full bg-paper-3">
            {scores
              .filter((s) => s.points > 0)
              .map((s, i) => (
                <div
                  key={s.animal.id}
                  title={`${s.animal.name}: ${s.points} points`}
                  className="h-full transition-[width] duration-1000 ease-out"
                  style={{
                    width: mounted ? `${(s.points / totalPoints) * 100}%` : "0%",
                    background: s.animal.accent,
                    transitionDelay: `${i * 60}ms`,
                  }}
                />
              ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {scores
              .filter((s) => s.points > 0)
              .map((s) => (
                <li key={s.animal.id} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.animal.accent }} />
                  <span className="text-ink-2">{s.animal.name}</span>
                  <span className="tabular font-semibold">{s.points}</span>
                </li>
              ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {primary.map((p) => (
            <TraitCard key={p.animal.id} score={p} label={isTie ? `${p.animal.name} traits` : "Your core traits"} />
          ))}
          {!isTie && second && (
            <TraitCard
              score={second}
              soft
              label={`With a touch of ${secondary.map((s) => s.animal.name).join(" & ")}`}
            />
          )}
        </div>
      </section>

      {/* Detailed profiles */}
      {primary.map((p) => (
        <AnimalProfile key={p.animal.id} score={p} />
      ))}

      <ScoreBreakdown result={result} />

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={handleShare} icon={<Share2 size={18} />}>
              Share Result
            </Button>
            <Button size="lg" variant="secondary" onClick={onRetake} icon={<RotateCcw size={17} />}>
              Retake Quiz
            </Button>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-3">
            These results are playful personality archetypes, not a scientific assessment. Every animal has its
            strengths — none is better than another. Nothing from this quiz is stored anywhere.
          </p>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          className="animate-toast fixed bottom-6 left-1/2 z-50 flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-cream shadow-lift"
        >
          <Check size={16} className="text-amber" /> {toast}
        </div>
      )}
    </div>
  );
}

function TraitCard({ score, label, soft = false }: { score: AnimalScore; label: string; soft?: boolean }) {
  const a = score.animal;
  return (
    <div
      className={cn("rounded-2xl border bg-paper-2 p-5 shadow-card sm:p-6", soft ? "border-dashed border-line" : "border-line")}
      style={!soft ? { borderColor: withAlpha(a.accent, 0.55) } : undefined}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-lg font-semibold">{label}</h3>
        <span className="tabular text-sm font-semibold" style={{ color: a.accent }}>
          {formatPct(score.percentage)}%
        </span>
      </div>
      <ul className="mt-4 space-y-2.5">
        {a.traits.map((t) => (
          <li key={t} className="flex items-start gap-3">
            <span
              className={cn(
                "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                soft ? "border border-ink-3 text-ink-3" : "text-paper-2",
              )}
              style={!soft ? { background: a.accent } : undefined}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            <span className={cn("leading-relaxed", soft ? "italic text-ink-2" : "text-ink")}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnimalProfile({ score }: { score: AnimalScore }) {
  const a = score.animal;
  return (
    <section id={`profile-${a.id}`} className="border-y border-line bg-paper-2/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div>
          <Eyebrow style={{ color: a.accent }}>About the {a.name} personality</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {a.name} <span className="font-medium italic" style={{ color: a.accent }}>{a.title}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">{a.description}</p>
          <blockquote className="mt-8 rounded-2xl border-l-4 bg-paper-2 p-5 shadow-card sm:p-6" style={{ borderColor: a.accent }}>
            <Quote size={18} style={{ color: a.accent }} />
            <p className="mt-2 font-display text-xl italic leading-snug sm:text-2xl">“{a.quote}”</p>
            <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">The {a.name}'s motto</footer>
          </blockquote>
        </div>

        <div className="space-y-5">
          <Panel title="Core strengths" icon={<CheckCircle2 size={18} />}>
            <ul className="space-y-2.5">
              {a.strengths.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-moss" />
                  <span className="leading-relaxed text-ink">{s}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Funny tendencies" icon={<Smile size={18} />} tone="amber">
            <ul className="space-y-2.5">
              {a.quirks.map((q) => (
                <li key={q} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber" />
                  <span className="leading-relaxed text-ink-2">{q}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <div className="grid gap-5 sm:grid-cols-2">
            <Panel title="In friendships & groups" icon={<Users size={18} />} tone="accent" accent={a.accent}>
              <p className="leading-relaxed text-ink-2">{a.friendships}</p>
            </Panel>
            <Panel title="When things get tough" icon={<Mountain size={18} />} tone="accent" accent={a.accent}>
              <p className="leading-relaxed text-ink-2">{a.challenges}</p>
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({
  title,
  icon,
  children,
  tone = "moss",
  accent,
  className,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  tone?: "moss" | "amber" | "accent";
  accent?: string;
  className?: string;
}) {
  const iconStyle =
    tone === "amber"
      ? { background: "#f6e6c7", color: "#9a5f12" }
      : tone === "accent" && accent
        ? { background: withAlpha(accent, 0.15), color: accent }
        : { background: "#e1e8d6", color: "#3f5d3c" };
  return (
    <div className={cn("rounded-2xl border border-line bg-paper-2 p-5 shadow-card sm:p-6", className)}>
      <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full" style={iconStyle}>
          {icon}
        </span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}
