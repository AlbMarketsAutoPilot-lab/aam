// Grade 5 Topic 13: working out an expression step by step, the right way or with one of the real mistakes, and making expressions
// (used by t13.ts and extra13.ts).
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import { type Cand, cm, D, form, type Gen, re, type TCand, tq, X } from "./shared";

export type Mode = "ok" | "l2r" | "skip" | "raw" | "add" | "mul1" | "plus1";
export const M = "−", ALL = `+${M}${X}${D}`, MD = X + D, AS = `+${M}`;
export const RANK: Record<Mode, string[]> = { ok: [MD, AS], skip: [MD, AS], l2r: [ALL], raw: [ALL], add: [AS, MD], mul1: [X, D, AS], plus1: [MD, "+", M] };
export const tk = (e: string): string[] => e.match(/\d[\d,]*|[+−×÷()[\]]/g)!;
export const nu = (t: string) => Number(t.replace(/,/g, ""));
export const isN = (t: string) => /\d/.test(t);
export const show = (l: string[]) => l.join(" ").replace(/([([]) /g, "$1").replace(/ ([)\]])/g, "$1");
export const strip = (e: string) => show(tk(e).filter((t) => !/[()[\]]/.test(t)));
export const calc = (a: number, o: string, b: number) => (o === "+" ? a + b : o === M ? a - b : o === X ? a * b : a / b);
/** One step: the innermost parentheses first, then the ranks of `mode`, from left to right. */
export const step = (l: string[], mode: Mode): { l: string[]; s: string; v: number } => {
  let c = l.findIndex((t) => t === ")" || t === "]"), o = -1;
  if (c < 0) c = l.length; else for (o = c - 1; l[o] !== "(" && l[o] !== "["; o--);
  let i = -1;
  for (const r of RANK[mode]) { i = l.findIndex((t, j) => j > o && j < c && t.length === 1 && r.includes(t)); if (i >= 0) break; }
  const v = calc(nu(l[i - 1]), l[i], nu(l[i + 1])), t = Number.isInteger(v) ? cm(v) : String(v), one = o >= 0 && c - o === 4;
  return { l: one ? [...l.slice(0, o), t, ...l.slice(c + 1)] : [...l.slice(0, i - 1), t, ...l.slice(i + 2)], s: `${l[i - 1]} ${l[i]} ${l[i + 1]} = ${t}`, v };
};
export type Run = { v: number; s: string[]; l: string[]; m: number[] };
/** All steps, or undefined when one is not a whole number above 0 (`strict`). */
export const run = (e: string, mode: Mode = "ok", strict = true): Run | undefined => {
  let l = tk(mode === "skip" || mode === "raw" ? strip(e) : e);
  const r: Run = { v: 0, s: [], l: [], m: [] };
  while (l.length > 1) { const x = step(l, mode); if (strict ? !Number.isInteger(x.v) || x.v <= 0 : !Number.isFinite(x.v)) return undefined; l = x.l; r.s.push(x.s); r.l.push(show(l)); r.m.push(x.v); r.v = x.v; }
  return r;
};
export const val = (e: string) => run(e)!.v;
/** the value as any number, for comparing options */
export const rv = (e: string) => run(e, "ok", false)?.v ?? NaN;
export const how = (e: string) => { const s = run(e)!.s; return s.length === 1 ? `${s[0]}.` : `First ${s.join(", then ")}.`; };
export const SAY: [Mode, string][] = [
  ["l2r", "That only goes from left to right. Multiply and divide before you add and subtract."],
  ["skip", "That skips the parentheses. Do what is inside them first."],
  ["raw", "That skips the parentheses and only goes from left to right."],
  ["mul1", `That multiplies before it divides. ${X} and ${D} go from left to right.`],
  ["plus1", `That adds before it subtracts. + and ${M} go from left to right.`],
  ["add", "That adds or subtracts before it multiplies or divides."],
];
export const slips = (e: string): Cand[] => SAY.flatMap(([m, t]): Cand[] => { const r = run(e, m); return r ? [[r.v, t]] : []; });
export const SW: Record<string, string> = { "+": M, [M]: "+", [X]: D, [D]: X };
export const DOES: Record<string, string> = { "+": "adding", [M]: "subtracting", [X]: "multiplying", [D]: "dividing" };
/** more mistakes: the wrong operation in one step (+ for −, + for ×, − for ÷), the last step missing, 10 too many or too few */
export const late = (e: string): Cand[] => {
  const r = run(e)!, out: Cand[] = [];
  for (let k = r.m.length - 1; k >= 0; k--) {
    const [a, o, b] = r.s[k].split(" = ")[0].split(" "), z = o === M || o === X ? "+" : M, v = calc(nu(a), z, nu(b)); if (v <= 0) continue;
    const before = k ? r.l[k - 1] : e, after = r.l[k], w = after === cm(r.m[k]) ? { v } : run(show(swapIn(tk(before), a, o, b, cm(v))));
    if (w) out.push([w.v, `That ${z === "+" ? "adds" : "subtracts"} ${z === "+" ? `${a} and ${b}` : `${b} from ${a}`} instead of ${DOES[o]}.`]);
  }
  return [...out, ...(r.m.length > 1 ? [[r.m[r.m.length - 2], "That leaves out the last step."] as Cand] : []), [r.v + 10, "That is 10 too much. Check the tens."], [r.v - 10, "That is 10 too little. Check the tens."]];
};
/** the tokens with the first "a o b" worked out as `v` */
export const swapIn = (l: string[], a: string, o: string, b: string, v: string) => {
  const i = l.findIndex((t, j) => t === a && l[j + 1] === o && l[j + 2] === b), par = /[([]/.test(l[i - 1] ?? "") && /[)\]]/.test(l[i + 3] ?? "");
  return par ? [...l.slice(0, i - 1), v, ...l.slice(i + 4)] : [...l.slice(0, i), v, ...l.slice(i + 3)];
};
export const real = (e: string, n: number) => new Set(slips(e).map(([v]) => v).filter((v) => v !== val(e))).size >= n;

export type Rg = Record<string, [number, number]>;
/** Letters into numbers: capitals 12 to 60, small letters 2 to 12, or the letter's own range. */
export const fill = (rnd: Rnd, tpl: string, R: Rg = {}) => tpl.replace(/[A-Za-z]/g, (c) => { const [a, b] = R[c] ?? (c < "a" ? [12, 60] : [2, 12]); return cm(int(rnd, a, b)); });
/** An expression with different numbers, whole steps, and a value from lo to hi. */
export const mk = (rnd: Rnd, tpls: string[], ok: (e: string) => boolean = () => true, lo = 5, hi = 200, R: Rg = {}) => {
  const t = pick(rnd, tpls);
  return re(() => {
    const e = fill(rnd, t, R), n = tk(e).filter(isN), r = new Set(n).size === n.length ? run(e) : undefined;
    return r && r.v >= lo && r.v <= hi && r.m.every((x) => x <= Math.max(hi, 400)) && ok(e) ? e : undefined;
  });
};
export const nums = (e: string) => tk(e).filter(isN);
export const ask = (rnd: Rnd, e: string) => form(rnd, `What is the value of ${e}?`, `Evaluate this expression: ${e}`, `Work out ${e}. What do you get?`);
export const alt = (...f: Gen[]): Gen => (rnd, level) => pick(rnd, f)(rnd, level);

/** every way to put one pair of parentheses into an expression without any */
export const places = (e: string): { e: string; g: string }[] => {
  const l = tk(e), out: { e: string; g: string }[] = [];
  for (let a = 0; a < l.length; a += 2) for (let b = a + 2; b < l.length; b += 2) if (b - a < l.length - 1) out.push({ e: show([...l.slice(0, a), "(", ...l.slice(a, b + 1), ")", ...l.slice(b + 1)]), g: show(l.slice(a, b + 1)) });
  return out;
};
/** Other expressions with the same numbers: no parentheses, other places, another sign. */
export const alts = (rnd: Rnd, e: string): TCand[] => {
  const l = tk(e), s = strip(e), first = s === e ? [] : [[s, `Without the parentheses, ${step(tk(s), "ok").s.split(" = ")[0]} is done first.`] as TCand];
  const pl = shuffled(rnd, places(s).map((p): TCand => [p.e, `That works out ${p.g} first.`]));
  const sw = shuffled(rnd, l.flatMap((t, i): TCand[] => (SW[t] ? [[show([...l.slice(0, i), SW[t], ...l.slice(i + 1)]), `One sign is wrong: it must be ${t}, not ${SW[t]}.`]] : [])));
  return [...first, ...pl.slice(0, 1), ...sw.slice(0, 1), ...shuffled(rnd, [...pl.slice(1), ...sw.slice(1)]), [show(l.map((t) => SW[t] ?? t)), "The signs are wrong."]];
};
/** "Which expression ...?": wrong options have another value than the right one and than each other. */
export const eq = (rnd: Rnd, level: Level, q: string, e: string, why: string, more: TCand[] = []): Question => {
  const seen = [rv(e)], all = alts(rnd, e), up = (l: TCand[], ok: boolean) => l.filter(([o]) => ok === rv(o) > 0); // values above 0 first
  const c = [...more, ...up(all, true), ...up(all, false)].filter(([o]) => { const x = rv(o); if (!Number.isFinite(x) || seen.some((s) => Math.abs(s - x) < 1e-9)) return false; seen.push(x); return true; });
  return tq(level, q, e, c, why);
};
