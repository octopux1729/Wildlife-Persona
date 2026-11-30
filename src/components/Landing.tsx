import type { CSSProperties } from "react";
import { ArrowRight, Calculator, Clock, ListChecks, PencilLine, PawPrint, Share2, ShieldCheck, Sparkles } from "lucide-react";
import { ANIMALS, ANIMALS_BY_ID, type AnimalId } from "@/data/animals";
import { cn } from "@/utils/cn";
import { AnimalImage, Brand, Button, Eyebrow } from "./ui";

const MOSAIC: AnimalId[] = ["fox", "owl", "wolf", "dolphin", "bear", "eagle", "otter", "deer"];
const TILTS = [-3, 2.5, -1.5, 3, 2, -2.5, 1.5, -2];

interface Props {
  onStart: () => void;
}

export default function Landing({ onStart }: Props) {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Brand />
        <div className="hidden items-center gap-5 text-sm text-ink-2 sm:flex">
          <span className="flex items-center gap-1.5">
            <ListChecks size={16} className="text-moss" /> 15 questions
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={16} className="text-moss" /> About 4 minutes
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-4 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-10">
        <div className="animate-fade-up">
          <Eyebrow>
            <Sparkles size={14} /> A fun personality quiz
          </Eyebrow>
          <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4.4rem]">
            Which Animal Matches <em className="font-medium italic text-moss">Your Personality?</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Discover the animal that reflects the way you think, behave and interact with the world.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-ink-2">
            Answer 15 quick questions about how you'd handle everyday situations — a stalled group project, a free
            afternoon, a festival full of choices. We'll match you with one of eight animal personalities and show
            exactly how you scored on every one of them.
          </p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button size="lg" onClick={onStart} iconRight={<ArrowRight size={18} />}>
              Start the Quiz
            </Button>
            <a
              href="#animals"
              className="inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-full px-5 font-semibold text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              Meet the eight animals
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            <Stat value="15" label="questions" />
            <Stat value="4 min" label="on average" />
            <Stat value="8" label="animal personalities" />
          </dl>
        </div>
        <Mosaic />
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-paper-2/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Three steps to your inner animal
            </h2>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            <Step
              n={1}
              icon={<PencilLine size={20} />}
              title="Answer 15 questions"
              text="Pick the option that feels most like you. There are no right answers — only honest ones."
            />
            <Step
              n={2}
              icon={<Calculator size={20} />}
              title="We tally your matches"
              text="Every answer quietly points towards one of eight animals. Your points are compared with each animal's maximum."
            />
            <Step
              n={3}
              icon={<Share2 size={20} />}
              title="Discover & share"
              text="Get your animal, its personality profile, the full score breakdown and your runner-up — then challenge your friends."
            />
          </ol>
        </div>
      </section>

      {/* The eight animals */}
      <section id="animals" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>The eight personalities</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Which one sounds like you?
            </h2>
            <p className="mt-3 leading-relaxed text-ink-2">
              You'll share traits with several of them. The quiz works out which one leads.
            </p>
          </div>
          <Button onClick={onStart} iconRight={<ArrowRight size={16} />} className="shrink-0">
            Find my animal
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          {ANIMALS.map((a, i) => (
            <article
              key={a.id}
              className="journal-card rounded-2xl border border-line bg-paper-2 p-3 shadow-card"
              style={{ "--tilt": `${TILTS[i % TILTS.length] * 0.4}deg` } as CSSProperties}
            >
              <AnimalImage id={a.id} alt={`${a.name} — ${a.title}`} className="aspect-[4/5] rounded-xl" />
              <div className="px-1 pb-1 pt-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{a.name}</h3>
                  <span className="text-xs text-ink-3">{a.dimension}</span>
                </div>
                <p className="font-display text-sm italic" style={{ color: a.accent }}>
                  {a.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-3">{a.keywords.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:pb-20">
        <div className="grid gap-6 rounded-3xl border border-line bg-paper-2 p-6 shadow-card sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-moss-soft text-moss">
            <ShieldCheck size={26} />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">No sign-up. Nothing saved.</h3>
            <p className="mt-1 leading-relaxed text-ink-2">
              Your answers live only in this tab's memory — refresh the page and they're gone. We never ask for
              personal details and never send your answers anywhere.
            </p>
          </div>
          <Button size="lg" onClick={onStart} iconRight={<ArrowRight size={18} />} className="md:self-center">
            Start the Quiz
          </Button>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="flex items-center gap-2">
            <PawPrint size={14} /> Wild Compass · Animal personality quiz
          </p>
          <p>Playful personality archetypes — not a scientific assessment.</p>
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="tabular font-display text-3xl font-semibold text-ink">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-ink-3">{label}</p>
    </div>
  );
}

function Step({ n, icon, title, text }: { n: number; icon: React.ReactNode; title: string; text: string }) {
  return (
    <li className="rounded-2xl border border-line bg-paper-2 p-6 shadow-card">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-moss text-paper-2">{icon}</span>
        <span className="font-display text-sm text-ink-3">Step {n}</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 leading-relaxed text-ink-2">{text}</p>
    </li>
  );
}

function Mosaic() {
  return (
    <div className="animate-fade-up relative mx-auto w-full max-w-xl [animation-delay:120ms] lg:max-w-none">
      <div aria-hidden className="pointer-events-none absolute inset-x-6 -inset-y-4 -rotate-2 rounded-[40px] bg-moss-soft/70" />
      <div className="relative grid grid-cols-4 gap-3 sm:gap-4">
        {MOSAIC.map((id, i) => {
          const a = ANIMALS_BY_ID[id];
          return (
            <div key={id} className={cn(i % 2 === 1 && "translate-y-5 sm:translate-y-8")}>
              <a
                href="#animals"
                aria-label={`${a.name} — ${a.title}`}
                className="journal-card block rounded-2xl border-[5px] border-paper-2 bg-paper-2 shadow-card"
                style={{ "--tilt": `${TILTS[i]}deg` } as CSSProperties}
              >
                <AnimalImage id={id} alt="" className="aspect-square rounded-[10px]" />
              </a>
              <p className="mt-2.5 hidden text-center font-display text-sm font-semibold text-ink-2 sm:block">{a.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
