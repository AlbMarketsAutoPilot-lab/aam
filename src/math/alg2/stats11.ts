import type { Level, Question } from "../course";
import type { Rnd } from "../gk";
import { P } from "./shared";
import { distinct } from "../distinct";

export type Skill = (r: Rnd, l: Level, j: number) => Question | undefined;
export const pick = (r: Rnd, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
export const fmt = (x: number) =>
  Number(x.toFixed(4)).toLocaleString("en-US", { maximumFractionDigits: 4 }).replace("-", "−");
type Value = string | number;
type Slip = [Value, string];
const print = (v: Value) => (typeof v === "number" ? fmt(v) : v);
export function ask(r: Rnd, l: Level) {
  return (q: string, a: Value, why: string, ...errors: Slip[]) => {
    // Keep the misconception attached to each choice. Resample the givens
    // when two methods lead to the same displayed value.
    const answer = print(a);
    const options = errors.map(([v, t]): [string, string] => [print(v), t]);
    const result = P(r, l, q, answer, options, why);
    if (result && distinct([answer, ...result.wrong.map((w) => w.option)])) return result;
  };
}
