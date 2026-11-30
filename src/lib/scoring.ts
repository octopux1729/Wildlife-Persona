import { ANIMALS, type Animal, type AnimalId } from "@/data/animals";
import { QUESTIONS } from "@/data/questions";

/** Maximum possible points per animal = how many quiz options map to that animal. */
export const MAX_POINTS: Record<AnimalId, number> = ANIMALS.reduce(
  (acc, a) => {
    acc[a.id] = 0;
    return acc;
  },
  {} as Record<AnimalId, number>,
);

for (const q of QUESTIONS) {
  for (const opt of q.options) {
    MAX_POINTS[opt.animal] += 1;
  }
}

export interface AnimalScore {
  animal: Animal;
  points: number;
  max: number;
  percentage: number;
}

export interface QuizResult {
  /** All eight scores, sorted from highest to lowest match. */
  scores: AnimalScore[];
  /** Every animal tied for the highest percentage. */
  primary: AnimalScore[];
  /** Every animal tied for the second-highest percentage (may be empty). */
  secondary: AnimalScore[];
  /** Number of answers counted (one point per answer). */
  totalPoints: number;
}

/** Compare two scores exactly (no rounding) using cross-multiplication. */
function compareScores(a: AnimalScore, b: AnimalScore): number {
  const left = a.points * b.max;
  const right = b.points * a.max;
  if (left !== right) return left > right ? -1 : 1;
  if (a.points !== b.points) return a.points > b.points ? -1 : 1;
  return a.animal.order - b.animal.order;
}

function isSameRatio(a: AnimalScore, b: AnimalScore): boolean {
  return a.points * b.max === b.points * a.max;
}

export function computeScores(answers: (number | null)[]): QuizResult {
  const points = {} as Record<AnimalId, number>;
  for (const animal of ANIMALS) points[animal.id] = 0;

  let totalPoints = 0;
  answers.forEach((answer, i) => {
    if (answer === null || i >= QUESTIONS.length) return;
    const option = QUESTIONS[i].options[answer];
    if (!option) return;
    points[option.animal] += 1;
    totalPoints += 1;
  });

  const scores: AnimalScore[] = ANIMALS.map((animal) => {
    const max = MAX_POINTS[animal.id];
    const p = points[animal.id];
    return { animal, points: p, max, percentage: max > 0 ? (p / max) * 100 : 0 };
  });

  const sorted = [...scores].sort(compareScores);
  const top = sorted[0];
  const primary = top ? sorted.filter((s) => isSameRatio(s, top)) : [];
  const rest = sorted.filter((s) => top && !isSameRatio(s, top));
  const second = rest[0];
  const secondary = second ? rest.filter((s) => isSameRatio(s, second)) : [];

  return { scores: sorted, primary, secondary, totalPoints };
}

/** Round to two decimals and trim trailing zeros (75.00 → 75, 71.43 → 71.43). */
export function formatPct(percentage: number): string {
  return Number(percentage.toFixed(2)).toString();
}
