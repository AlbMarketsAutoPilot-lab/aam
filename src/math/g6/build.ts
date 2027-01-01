// Grade 6: how a chapter is put together (as in Grade 5: src/math/g5/build.ts), and the questions of the extra makers. Their numbers
// are plain numbers; `show` writes them: whole, decimal, money or fraction, also below 0.
import { int, type Rnd } from "../gk";
import type { IntroPart, Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { bq, builder as b5, sys, tt } from "../g5/build";
import { lesson } from "../intro";
import { NB } from "../g5/plane14";
import { C, setUS } from "./shared";

export { both, type Maker, sys, tt } from "../g5/build";
export const builder = <K extends string>(p: Omit<Parameters<typeof b5<K>>[0], "C" | "setUS">) => b5<K>({ ...p, C, setUS });

/** A text for both unit systems: "{12|15} {meters|yards}" is the Metric and the US text. */
export const side2 = (t: string, us: boolean) => t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m: string, u: string) => (us ? u : m));
export const duo = (t: string, pics: Record<string, CountPic> = {}): [IntroPart[], IntroPart[]] => [lesson(side2(t, false), only(pics, "M: ", "US: ")), lesson(side2(t, true), only(pics, "US: ", "M: "))];
/** a picture with a heading "M: …" or "US: …" is only for this version */
const only = (pics: Record<string, CountPic>, own: string, other: string) => Object.fromEntries(Object.entries(pics).filter(([k]) => !k.startsWith(other)).map(([k, p]) => [k.startsWith(own) ? k.slice(own.length) : k, p]));
/** the same inside a question, by the version made now */
export const su = (t: string) => side2(t, sys.us);

// ---- numbers as texts ----
export const clean = (v: number) => Number(v.toPrecision(12));
const neg = (v: number, t: string) => (v < 0 ? `−${t}` : t);
const commas = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
/** 1234.5 → "1,234.5", −3 → "−3" */
export const dec = (v: number) => { const [w, d] = String(clean(Math.abs(v))).split("."); return neg(clean(v), commas(Number(w)) + (d ? `.${d}` : "")); };
export const usd = (v: number) => { const c = Math.round(Math.abs(v) * 100), r = c % 100; return neg(v, `$${commas(Math.floor(c / 100))}${r ? `.${String(r).padStart(2, "0")}` : ""}`); };
/** the fraction [numerator, denominator] of a value */
export const ratio = (v: number): [number, number] => { for (let d = 1; d <= 2000; d++) { const t = v * d; if (Math.abs(t - Math.round(t)) < 1e-7 * Math.max(1, d / 50)) return [Math.round(t), d]; } return [NaN, 1]; };
/** in simplest form, as a mixed number: 1.5 → "1 1/2" */
export const fra = (v: number) => { const [t, n] = ratio(Math.abs(v)), w = Math.floor(t / n), r = t % n; return neg(v, r ? `${w ? `${commas(w)} ` : ""}${r}/${n}` : commas(w)); };
/** as one fraction: 1.5 → "3/2" */
export const imp = (v: number) => { const [t, n] = ratio(Math.abs(v)); return neg(v, n === 1 ? commas(t) : `${commas(t)}/${commas(n)}`); };
/** degrees, percent or a unit after the number */
export const wit = (f: (v: number) => string, after: string) => (v: number) => f(v) + after;
export const pct = wit(dec, "%");
export const un = (t: string) => NB + t;

/** can a child have found this number? no long decimals, no half cents, no strange fractions */
const nice = (v: number, f: (v: number) => string, like: string) => {
  if (!Number.isFinite(v)) return false;
  const t = f(v), places = (x: string) => /\.(\d+)/.exec(x)?.[1].length ?? 0, bottom = (x: string) => Number((/\/([\d,]+)/.exec(x)?.[1] ?? "1").replace(/,/g, "")); if (/NaN|undefined/.test(t)) return false;
  return t.includes("$") ? Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 : t.includes("/") ? bottom(t) <= Math.max(60, bottom(like)) : places(t) <= Math.max(2, places(like) + 2);
};
export type Cn = [number, string];
/** a correction never starts with a small letter: "k is added." → "Here k is added." */
export const cap = (t: string) => (/^[a-z]/.test(t) ? `Here ${t}` : t);
/** A question whose answer is a number: the right one is equally often the smallest, second, third or greatest option. `u`: the
 * step of a near miss; `below`: numbers below 0 are possible; `int`: a count, whole numbers only; `ok`: only such mistakes. */
export const qn = (rnd: Rnd, level: Level, question: string, ans: number, cands: Cn[], why: string, o: { f?: (v: number) => string; u?: number; pic?: CountPic; below?: boolean; int?: boolean; ok?: (v: number) => boolean } = {}): Question => {
  const f = o.f ?? dec, a = clean(ans), t = f(a), whole = Number.isInteger(a) && !t.includes("$");
  const u = o.u ?? (t.includes("$") ? (Number.isInteger(a) ? 1 : 0.1) : t.includes("/") ? 1 / ratio(a)[1] : whole ? (Math.abs(a) >= 1000 ? 100 : Math.abs(a) >= 200 ? 10 : 1) : 10 ** -(/\.(\d+)/.exec(t)?.[1].length ?? 0));
  const fits = (v: number) => nice(v, f, t) && (!o.int || Number.isInteger(clean(v))) && (o.ok?.(v) ?? true);
  return bq(rnd, level, question, a, f, cands.map(([v, x]): Cn => [clean(v), cap(x)]).filter(([v]) => fits(v)), why, (k) => { const v = clean(a + k * u); return (o.below || v > 0) && (o.ok?.(v) ?? true) ? [v, `That is ${f(clean(Math.abs(k) * u))} too ${k > 0 ? "much" : "little"}: check your work.`] : undefined; }, o.pic, o.below, [1, 0.6, 0.25, 0.1]);
};
/** the extra hard question with a number */
export const xn = (rnd: Rnd, question: string, ans: number, cands: Cn[], why: string, o: Parameters<typeof qn>[6] = {}) => qn(rnd, "extra", question, ans, cands, why, o);
/** the extra hard question with a text */
export const xt = (rnd: Rnd, question: string, answer: string, cands: [string, string][], why: string, extra: Partial<Question> = {}) => tt(rnd, "extra", question, answer, cands.map(([o, x]): [string, string] => [o, cap(x)]), why, extra);

// ---- numbers for the extra makers ----
/** a decimal from lo to hi with exactly p places */
export const rd = (rnd: Rnd, lo: number, hi: number, p: number): number => { for (;;) { const n = int(rnd, Math.ceil(lo * 10 ** p), Math.floor(hi * 10 ** p)); if (!p || n % 10) return clean(n / 10 ** p); } };
const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
/** a fraction less than 1 in simplest form, with one of these denominators */
export const rf = (rnd: Rnd, dens: number[]): number => { const n = dens[int(rnd, 0, dens.length - 1)]; for (;;) { const t = int(rnd, 1, n - 1); if (g(t, n) === 1) return t / n; } };
/** a mixed number */
export const rm = (rnd: Rnd, lo: number, hi: number, dens: number[]): number => int(rnd, lo, hi) + rf(rnd, dens);
/** the introductions of a Topic from their texts; one with "{metric|us}" in it also gets a US version */
export const intros = <K extends string>(t: Record<K, string>, pics: Partial<Record<K, Record<string, CountPic>>> = {}) => {
  const intro = {} as Record<K, IntroPart[]>, introUS: Partial<Record<K, IntroPart[]>> = {};
  for (const k of Object.keys(t) as K[]) { const [m, u] = duo(t[k], pics[k]); intro[k] = m; if (/\{[^{}|]*\|[^{}|]*\}/.test(t[k])) introUS[k] = u; }
  return { intro, introUS };
};
