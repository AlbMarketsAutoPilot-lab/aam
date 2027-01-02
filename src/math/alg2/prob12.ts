import type { Level, Question } from "../course";
import type { Rnd } from "../gk";
import { gcd, P } from "./shared";
import { distinct } from "../distinct";
export { pick, type Skill } from "./stats11";

export const num = (v: number) => v.toLocaleString("en-US").replace("-", "−");
export function frac(a: number, b = 1) {
  const g = gcd(Math.abs(a), b);
  return a === 0 ? "0" : num(a / g) + (b === g ? "" : "/" + num(b / g));
}
type Slip = [number, string, number?];
// Use the answer denominator unless the mistake changes the sample space.
export function task(r: Rnd, l: Level, extra: Partial<Question> = {}) {
  return (
    prompt: string,
    x: number,
    d: number,
    why: string,
    errors: Slip[],
    mode: "chance" | "count" | "score" = "chance",
  ) => {
    const seen = new Set([frac(x, d)]);
    const slips: [string, string][] = [];
    for (const [v, msg, base = d] of errors) {
      if (
        seen.has(frac(v, base)) ||
        !Number.isSafeInteger(v) ||
        (mode !== "score" && v < 0) ||
        (mode === "chance" && v > base)
      )
        continue;
      seen.add(frac(v, base));
      slips.push([frac(v, base), msg]);
    }
    const answer = frac(x, d);
    const q = P(r, l, prompt, answer, slips, why.trim() + " The result is " + answer + ".", extra);
    if (q && distinct([answer, ...q.wrong.map((w) => w.option)])) return q;
  };
}
export function choose(n: number, k: number) {
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - i + 1)) / i;
  return c;
}
