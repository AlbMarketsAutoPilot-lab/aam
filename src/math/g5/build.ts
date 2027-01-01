// Grade 5, from Topic 6 on: how a chapter is put together (its maker, its long introduction, its extra hard and its levels' own
// third questions, its US version), and the questions whose right answer is as often the smallest as the greatest option.
import { type GkChapter, int, type Rnd, shuffled as sh } from "../gk";
import type { IntroPart, Level, Question } from "../course";
import type { Thirds } from "../gk/shared";
import { own, ownOne } from "../intro";
import type { CountPic } from "../../render/art-count";
import { by, C, cm, mute, type TCand, tq, vq } from "./shared";

export type Maker = (rnd: Rnd) => Question;
/** Which units the extra and third makers use now: Metric, or US while a US version is made. */
export const sys = { us: false };
type Parts<K extends string> = { T: Record<K, GkChapter["quiz"]>; intro: Record<K, IntroPart[]>; extra: Record<K, Maker>; third?: Partial<Record<K, Thirds>>; introUS?: Partial<Record<K, IntroPart[]>>; stride: () => number; setUS?: (on: boolean) => void; C?: typeof C; after?: (q: Question) => Question };
/** "6 in." at the end of a sentence has one period only */
const dot = (t: string) => t.replace(/in\.\.(?=\s|$)/g, "in.");
const dotQ = <R>(r: R): R => (Array.isArray(r) ? r.map(dotQ) : { ...r, question: dot((r as Question).question), right: dot((r as Question).right), wrong: (r as Question).wrong.map((w) => ({ ...w, text: dot(w.text) })) }) as R;
/** `CH` makes a chapter, `CU` one with a US version. Extra and third makers read the seed with strides of their own (t03.ts says why). */
export const builder = <K extends string>(p: Parts<K>) => {
  const own6 = p.C ?? C; // the grades above write their own ids
  const us = <R>(f: (rnd: Rnd) => R) => (rnd: Rnd): R => { p.setUS?.(true); sys.us = true; try { return dotQ(f(rnd)); } finally { p.setUS?.(false); sys.us = false; } };
  const end = p.after ?? ((q: Question) => q), all = (quiz: GkChapter["quiz"]): GkChapter["quiz"] => (rnd) => quiz(rnd).map(end); // `after`: a last change to every question
  const one = (i: IntroPart[], n: number, f: Maker): Maker => { const g = ownOne(i, (rnd) => mute(f(() => { for (let k = 1; k < n; k++) rnd(); return rnd(); }))); return (rnd) => end(g(rnd)); };
  /** `o` = 17 for the US version: another place in the seed, so its numbers are its own */
  const more = (i: IntroPart[], k: K, j: number, o = 0) => { const t = p.third?.[k]; return { extra: one(i, 24 + o + (j % 3), p.extra[k]), ...(t ? { third: Object.fromEntries(Object.entries(t).map(([l, f], n) => [l, one(i, 27 + o + 3 * n + (j % 3), f)])) as Thirds } : {}) }; };
  const make = (id: string, k: K, j: number): GkChapter => { const i = p.intro[k]; return { ...own6(id, i, all(own(i, by(j, p.T[k])))), ...more(i, k, j) }; };
  const CH = (id: string, k: K): GkChapter => make(id, k, p.stride());
  const CU = (id: string, k: K): GkChapter => {
    const j = p.stride(), c = make(id, k, j), i = p.introUS?.[k]; if (!i) throw new Error(`no US introduction: ${id}`);
    const m = more(i, k, j, 17);
    return { ...c, us: { intro: i, quiz: us(own6(id, i, all(own(i, by(j + 3, p.T[k])))).quiz), extra: us(m.extra), ...(m.third ? { third: Object.fromEntries(Object.entries(m.third).map(([l, f]) => [l, us(f)])) as Thirds } : {}) } };
  };
  return { CH, CU };
};

/** How many of the three wrong options are smaller than the answer: real mistakes (`rl`, `rh` of them) come before near misses, by the weights `w`. */
export const side = (rnd: Rnd, rl: number, rh: number, lo: number, hi: number, w = [1, 0.8, 0.55, 0.4]): number => {
  const ks = [0, 1, 2, 3].filter((k) => k <= lo && 3 - k <= hi), ws = ks.map((k) => w[Math.max(0, k - rl) + Math.max(0, 3 - k - rh)]), t = ws.reduce((x, y) => x + y, 0); let r = rnd() * t;
  for (let i = 0; i < ks.length; i++) { r -= ws[i]; if (r < 0) return ks[i]; }
  return ks[ks.length - 1];
};
/** Options by their value: the answer is equally often the smallest, second, third or greatest, when there are mistakes enough on
 * both sides; `near(k)` (k = 1, −1, 2, −2 …) gives a plain near miss where a side has too few. */
export const bq = (rnd: Rnd, level: Level, question: string, ans: number, show: (v: number) => string, cands: [number, string][], why: string, near: (k: number) => [number, string] | undefined, pic?: CountPic, below = false, w?: number[]): Question => {
  const same = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)), had: number[] = [ans], words = new Set([show(ans)]);
  const take = ([v, t]: [number, string]) => { if (!(below || v > 1e-9) || had.some((x) => same(x, v)) || words.has(show(v))) return false; had.push(v); words.add(show(v)); (v < ans ? lo : hi).push([show(v), t]); return true; };
  const lo: TCand[] = [], hi: TCand[] = [];
  for (const c of sh(rnd, cands)) take(c);
  const real = [lo.length, hi.length];
  for (let k = 1; k < 6 && (lo.length < 3 || hi.length < 3); k++) for (const j of [k, -k]) { const c = near(j); if (c && (j > 0 ? hi : lo).length < 3) take(c); }
  const k = side(rnd, real[0], real[1], lo.length, hi.length, w);
  return (below ? tq : vq)(level, question, show(ans), [...lo.slice(0, k), ...hi.slice(0, 3 - k)], why, pic ? { pic } : {});
};
/** the same for whole numbers, near misses in steps of `u` */
export const wn = (rnd: Rnd, level: Level, question: string, ans: number, cands: [number, string][], why: string, o: { f?: (v: number) => string; u?: number; pic?: CountPic } = {}): Question => {
  const f = o.f ?? cm, u = o.u ?? (ans >= 1000 ? 100 : ans >= 60 ? 10 : 1);
  return bq(rnd, level, question, ans, f, cands.filter(([v]) => Number.isInteger(v)), why, (k) => [ans + k * u, `That is ${f(Math.abs(k) * u)} too ${k > 0 ? "much" : "little"}: check your work.`], o.pic);
};
/** three of these mistakes, in any order; the answer and the mistakes are texts */
export const tt = (rnd: Rnd, level: Level, question: string, answer: string, cands: TCand[], why: string, extra: Partial<Question> = {}) => tq(level, question, answer, sh(rnd, cands), why, extra);
export const both = (rnd: Rnd, n: number, lo: number, hi: number): number[] => { for (;;) { const l = Array.from({ length: n }, () => int(rnd, lo, hi)); if (new Set(l).size === n) return l; } };
