// The long introductions (docs/STEP6.md) are written as one text per chapter: "# " begins a part, and "#example ", "#watch ",
// "#check " or "#sum " a framed one. Every other line is a paragraph; "1. " and "- " make lists. A number or word in **bold** is a
// worked result: `own` keeps it, and every calculation of the introduction, out of the chapter's questions.
import type { CountPic } from "../render/art-count";
import type { IntroPart, Question } from "./course";

/** The parts of an introduction; `pics`: a picture by the part's heading. */
export function lesson(text: string, pics: Record<string, CountPic> = {}): IntroPart[] {
  const parts: IntroPart[] = [];
  for (const line of text.trim().split("\n").map((l) => l.trim().replace(/\bin\.(\*\*)?\.(?!\.)/g, "in.$1"))) {
    const h = /^#(example|watch|check|sum)? (.+)$/.exec(line);
    if (h) parts.push({ heading: h[2], text: "", ...(h[1] ? { kind: h[1] as IntroPart["kind"] } : {}), ...(pics[h[2]] ? { pic: pics[h[2]] } : {}) });
    else if (line) { const p = parts[parts.length - 1]; p.text += (p.text ? "\n" : "") + line; }
  }
  const lost = Object.keys(pics).find((k) => !parts.some((p) => p.heading === k));
  if (lost) throw new Error(`no part for the picture: ${lost}`);
  return parts;
}

/** without commas in numbers and without no-break spaces, so that an answer is found in the text */
const bare = (t: string) => t.replace(/\u00a0/g, " ").replace(/(\d),(?=\d{3})/g, "$1");
const NUM = String.raw`[\d⁰¹²³⁴⁵⁶⁷⁸⁹]+(?:\.\d+)?(?:\/\d+)?`;
/** The calculations written in a text, each one whole: "600 + 8 + 0.05". */
export const sumsOf = (text: string): string[] => [...bare(text).matchAll(new RegExp(String.raw`(?<![\d.\/])${NUM}(?: [+−×÷] ${NUM})+`, "g"))].map((m) => m[0]);
/** Whether a question is one that the introduction works out: its answer is in bold there, or its calculation is written there. */
export function answered(parts: IntroPart[]): (q: Question) => boolean {
  const text = parts.map((p) => p.text).join("\n"), sums = new Set(sumsOf(text)), bold = new Set([...bare(text).matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]));
  return (q) => { return bold.has(bare(q.answer)) || [...sumsOf(q.question), ...sumsOf(q.answer)].some((e) => sums.has(e)); };
}
/** The chapter's questions without those its introduction works out: the maker draws again. */
export const own = (parts: IntroPart[], quiz: (rnd: () => number) => Question[]) => {
  const known = answered(parts);
  return (rnd: () => number): Question[] => { for (;;) { const qs = quiz(rnd); if (!qs.some(known)) return qs; } };
};
/** The same for one question (extra hard, or a level's third). */
export const ownOne = (parts: IntroPart[], make: (rnd: () => number) => Question) => {
  const known = answered(parts);
  return (rnd: () => number): Question => { for (;;) { const q = make(rnd); if (!known(q)) return q; } };
};
