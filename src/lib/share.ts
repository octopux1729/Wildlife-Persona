import { formatPct, type QuizResult } from "./scoring";

export type ShareOutcome = "shared" | "copied" | "cancelled" | "failed";

const QUIZ_TITLE = "Which Animal Matches Your Personality?";

function describe(s: QuizResult["primary"][number]): string {
  return `${s.animal.emoji} ${s.animal.name} — ${s.animal.title}`;
}

/** Readable summary: winning animal(s), title, match percentage and runner-up. No individual answers. */
export function buildShareText(result: QuizResult, includeUrl: boolean): string {
  const pct = formatPct(result.primary[0]?.percentage ?? 0);
  const names = result.primary.map(describe).join(" + ");
  const lines = [
    `My animal personality: ${names}`,
    `${pct}% match · "${QUIZ_TITLE}"`,
  ];
  if (result.secondary.length > 0) {
    const second = result.secondary
      .map((s) => `${s.animal.name} (${formatPct(s.percentage)}%)`)
      .join(", ");
    lines.push(`Close second: ${second}`);
  }
  lines.push("What animal matches your personality?");
  if (includeUrl && typeof window !== "undefined") {
    lines.push(window.location.href);
  }
  return lines.join("\n");
}

export async function shareResult(result: QuizResult): Promise<ShareOutcome> {
  const text = buildShareText(result, false);

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title: QUIZ_TITLE, text, url: window.location.href });
      return "shared";
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return "cancelled";
      // other failures (e.g. not permitted) fall through to the clipboard
    }
  }

  const fullText = buildShareText(result, true);
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(fullText);
      return "copied";
    }
  } catch {
    // fall through to the legacy path
  }

  try {
    const area = document.createElement("textarea");
    area.value = fullText;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok ? "copied" : "failed";
  } catch {
    return "failed";
  }
}
