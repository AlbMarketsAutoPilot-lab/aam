// Grade 5 Topic 7: what its questions (t07.ts) and its extra ones (extra07.ts) share: fractions [numerator, denominator], sums and
// differences as lists of [number, +1 or -1], the worked way, the usual mistakes, and the numbers to choose from.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import type { FBar } from "../../render/art-frac";
import { side } from "./build";
import { form, re, type TCand, tq, vq, who } from "./shared";

export type R = [number, number];
export type T = [R, 1 | -1];
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
export const red = ([t, n]: R): R => { const g = gcd(t, n); return [t / g, n / g]; };
export const v = (r: R) => r[0] / r[1];
export const fr = (t: number, n: number) => `${t}/${n}`;
/** as it is: 19/12 → "1 7/12", 18/24 → "18/24", 24/12 → "2" */
export const mxn = (t: number, n: number) => { const w = Math.floor(t / n), r = t % n; return r ? (w ? `${w} ${r}/${n}` : `${r}/${n}`) : String(w); };
/** in simplest form */
export const S = (r: R) => { const [t, n] = red(r); return mxn(t, n); };
/** renamed with the denominator L */
export const U = (r: R, L: number) => mxn((r[0] * L) / r[1], L);
export const mk = (w: number, [t, n]: R): R => [w * n + t, n];
export const wp = (r: R) => Math.floor(r[0] / r[1]), fp = (r: R): R => [r[0] % r[1], r[1]];
export const lcd = (rs: R[]) => rs.reduce((l, r) => lcm(l, r[1]), 1);
export const sum = (ts: T[]): R => { const L = lcd(ts.map((t) => t[0])); return [ts.reduce((s, [r, g]) => s + (g * r[0] * L) / r[1], 0), L]; };
export const P = (...rs: R[]): T[] => rs.map((r): T => [r, 1]);
export const Mi = (a: R, ...rs: R[]): T[] => [[a, 1], ...rs.map((r): T => [r, -1])];
export const ex = (ts: T[], f: (r: R) => string = S) => ts.map(([r, g], i) => (i ? (g > 0 ? " + " : " − ") : "") + f(r)).join("");
/** 9/12 = 3/4, or only 7/8 */
export const eqS = (t: number, L: number) => (S([t, L]) === fr(t, L) ? fr(t, L) : `${fr(t, L)} = ${S([t, L])}`);
export const parts = (k: number, L: number, what: string) => `${k} of the ${L} parts ${k === 1 ? "is" : "are"} ${what}. `;
export const SF = (rnd: Rnd) => form(rnd, " Write the answer in simplest form.", " Give the answer in simplest form.");
export const FN: Record<number, string> = { 2: "halves", 3: "thirds", 4: "fourths", 5: "fifths", 6: "sixths", 8: "eighths", 9: "ninths", 10: "tenths", 12: "twelfths" };

/** the work: 6 1/4 − 3 5/6 = 6 3/12 − 3 10/12 = 5 15/12 − 3 10/12 = 2 5/12 */
export function how(ts: T[]): string {
  const L = lcd(ts.map((t) => t[0])), s = sum(ts), st = [ex(ts), ex(ts, (r) => U(r, L))];
  const W = ts.reduce((x, [r, g]) => x + g * wp(r), 0), F = ts.reduce((x, [r, g]) => x + (g * fp(r)[0] * L) / r[1], 0);
  if (ts.length === 2 && ts[1][1] < 0 && F < 0) { const a = ts[0][0]; st.push(`${wp(a) > 1 ? `${wp(a) - 1} ` : ""}${fr(L + (fp(a)[0] * L) / a[1], L)} − ${U(ts[1][0], L)}`); }
  if (ts.every(([, g]) => g > 0) && F > L) st.push(W ? `${W} ${fr(F, L)}` : fr(F, L));
  if (ts.length === 3 && ts.some(([, g]) => g < 0)) { const p = sum(ts.slice(0, 2)); st.push(`${mxn((p[0] * L) / p[1], L)} ${ts[2][1] > 0 ? "+" : "−"} ${U(ts[2][0], L)}`); }
  st.push(mxn(s[0], L), S(s));
  return `${st.filter((x, i) => x !== st[i - 1]).join(" = ")}.`;
}
/** the slips of a sum or difference, the usual ones first, then near numbers */
export function slips(rnd: Rnd, ts: T[]): TCand[] {
  const a = sum(ts), L = a[1], out: TCand[] = [], near: TCand[] = [], add = (l: TCand[], r: R, t: string) => { if (r[0] > 0 && r[1] > 0) l.push([S(r), t]); };
  const W = ts.reduce((x, [r, g]) => x + g * wp(r), 0), fs = ts.map(([r]) => fp(r)), F = ts.reduce((x, [, g], i) => x + (g * fs[i][0] * L) / fs[i][1], 0);
  const plus = ts.every(([, g]) => g > 0), two = ts.length === 2, unlike = new Set(fs.map((f) => f[1])).size > 1, tops = ts.reduce((x, [, g], i) => x + g * fs[i][0], 0);
  if (plus) add(out, mk(W, [fs.reduce((x, f) => x + f[0], 0), fs.reduce((x, f) => x + (f[0] ? f[1] : 0), 0)]), "That adds the numerators and the denominators.");
  if (two && !plus && fs[0][1] !== fs[1][1] && fs[0][0] !== fs[1][0] && fs[1][0] && fs[0][0]) add(out, mk(W, [Math.abs(fs[0][0] - fs[1][0]), Math.abs(fs[0][1] - fs[1][1])]), "That subtracts the numerators and the denominators.");
  if (unlike && tops > 0 && fs.every((f) => f[0])) add(out, mk(W, [tops, L]), "That changes the denominators but not the numerators.");
  if (two && !plus && F < 0) { add(out, mk(W, [-F, L]), "That takes the smaller fraction from the greater one."); add(out, [a[0] + L, L], "One whole was renamed, but it was not taken from the whole numbers."); }
  if (two && !plus && F > 0 && W > 0) add(out, [a[0] - L, L], "That takes one whole too many.");
  if (plus && F > L && W > 0) add(out, [a[0] - L, L], "The fractions make more than one whole, and that whole was left out.");
  if (plus && F < L && W > 0) add(out, [a[0] + L, L], "That is one whole too many.");
  if (two) add(out, sum([[ts[0][0], 1], [ts[1][0], ts[1][1] < 0 ? 1 : -1]]), plus ? "That subtracts instead of adding." : "That adds instead of subtracting.");
  if (!two) {
    ts.forEach(([r], i) => { if (i) add(out, sum(ts.filter((_, j) => j !== i)), `${S(r)} was left out.`); });
    if (!plus) add(out, sum(ts.map(([r, g], i): T => [r, i === ts.length - 1 ? (g > 0 ? -1 : 1) : g])), `${S(ts[ts.length - 1][0])} was ${ts[ts.length - 1][1] > 0 ? "subtracted, not added" : "added, not subtracted"}.`);
  }
  add(near, [a[0] + 1, L], `That is ${fr(1, L)} too much.`); add(near, [a[0] - 1, L], `That is ${fr(1, L)} too little.`);
  add(near, [a[0] + 2, L], `That is ${S([2, L])} too much.`); add(near, [a[0] + 3, L], `That is ${S([3, L])} too much.`);
  return [...shuffled(rnd, out), ...near];
}
/** a question answered by adding and subtracting; `pre`: words before the work */
export const calc = (rnd: Rnd, level: Level, q: string, ts: T[], pre = "", extra: Partial<Question> = {}, first: TCand[] = []) =>
  vq(level, q, S(sum(ts)), [...first, ...slips(rnd, ts)], pre + how(ts), extra);

// ---- numbers ----
export type Kind = "mult" | "share" | "cop";
export const ALL = (dens: number[], lo: number, hi: number) => {
  const o: Record<Kind, [number, number][]> = { mult: [], share: [], cop: [] };
  for (const m of dens) for (const n of dens) if (m < n && lcm(m, n) >= lo && lcm(m, n) <= hi) o[n % m === 0 ? "mult" : gcd(m, n) === 1 ? "cop" : "share"].push([m, n]);
  return o;
};
export const D5 = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 30];
/** calculations: least common denominators 14 to 60 */
export const BIG = ALL(D5, 14, 60);
/** mixed numbers and several steps: 10 to 40 */
export const MID = ALL([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 18, 20], 10, 40);
/** strips: 6 to 12 */
export const STR = ALL([2, 3, 4, 5, 6, 8, 9, 10, 12], 6, 12);
/** amounts in stories */
export const LIFE = ALL([2, 3, 4, 5, 6, 8, 10, 12], 4, 40);
export const top = (rnd: Rnd, n: number) => re(() => { const t = int(rnd, 1, n - 1); return gcd(t, n) === 1 ? t : undefined; });
export type W2 = [number, number];
/** two numbers with unlike denominators and what they make, never a whole number; F: the fractions' sum or difference */
export const two = (rnd: Rnd, pool: Record<Kind, [number, number][]>, kinds: Kind[], op: 1 | -1, w1: W2 = [0, 0], w2: W2 = [0, 0], ok: (F: number, L: number) => boolean = () => true): [R, R] => re(() => {
  const l = pool[pick(rnd, kinds.filter((k) => pool[k].length))], p = pick(rnd, l), [m, n] = rnd() < 0.5 ? p : [p[1], p[0]], L = lcm(m, n), a = top(rnd, m), b = top(rnd, n), F = (a * L) / m + (op * b * L) / n;
  if (F % L === 0 || !ok(F, L)) return undefined;
  const x = mk(int(rnd, w1[0], w1[1]), [a, m]), y = mk(int(rnd, w2[0], w2[1]), [b, n]); return op < 0 && v(x) - v(y) < (w1[1] > 1 ? 1 : 1e-9) ? undefined : [x, y];
});
export const lt = (F: number, L: number) => F > 0 && F < L, gt = (F: number, L: number) => F > L, neg = (F: number) => F < 0, pos = (F: number) => F > 0;
/** numbers for a line of + and −: distinct denominators, common one at most `hi`, every step and the answer above 0 */
export const line = (rnd: Rnd, sg: (1 | -1)[], hi: number, ws: W2[] = [], ok: (s: R, L: number) => boolean = () => true, dens = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]): R[] => re(() => {
  const ds = shuffled(rnd, dens).slice(0, sg.length), L = ds.reduce(lcm, 1); if (L > hi) return undefined;
  const rs = ds.map((d, i): R => mk(ws[i] ? int(rnd, ws[i][0], ws[i][1]) : 0, [top(rnd, d), d])), ts = rs.map((r, i): T => [r, sg[i]]);
  for (let i = 1; i <= ts.length; i++) if (sum(ts.slice(0, i))[0] <= 0) return undefined;
  const s = sum(ts); return s[0] % s[1] === 0 || !ok(s, L) ? undefined : rs;
});
export const like = (rnd: Rnd, dens: number[], op: 1 | -1, w1: W2, w2: W2, ok: (F: number, n: number) => boolean): [R, R] => re(() => {
  const n = pick(rnd, dens), a = top(rnd, n), b = top(rnd, n), F = a + op * b; if (F % n === 0 || !ok(F, n)) return undefined;
  const x = mk(int(rnd, w1[0], w1[1]), [a, n]), y = mk(int(rnd, w2[0], w2[1]), [b, n]); return op < 0 && v(x) - v(y) < 1 / 3 ? undefined : [x, y];
});
export const red1 = (F: number, n: number) => gcd(Math.abs(F), n) > 1;
export const pair = (rnd: Rnd): [string, string] => { const a = who(rnd); return [a, re(() => { const b = who(rnd); return b === a ? undefined : b; })]; };
export const bars = (...bs: FBar[]): { pic: CountPic } => ({ pic: { kind: "fbar", bars: bs } });
/** 0.75 hour is "3/4 hour", 1.75 "1 3/4 hours" */
export const am = (r: R, u: string) => `${S(r)} ${u}${v(r) > 1 ? "s" : ""}`;
export const hr = (r: R) => am(r, "hour");
/** renamed with the least common denominator: which one is it? */
export const lcdQ = (rnd: Rnd, level: Level, ts: T[]): Question => {
  const L = lcd(ts.map((t) => t[0])), A = ex(ts, (r) => U(r, L)), i = re(() => { const i = int(rnd, 0, ts.length - 1); return ts[i][0][1] < L ? i : undefined; }), G = ts.map(([r, g]): T => [r, g]);
  const raw = (r: R) => mxn(wp(r) * L + fp(r)[0], L), what = ts.every(([, g]) => g > 0) ? "sum" : "difference";
  return tq(level, form(rnd, `Which ${what} shows ${ex(ts)} with the least common denominator?`, `Rename the fractions in ${ex(ts)} with their least common denominator. Which ${what} do you get?`), A,
    [...shuffled(rnd, [[ex(ts, raw), "That changes the denominators but not the numerators."], [ts.map(([r, g], j) => (j ? (g > 0 ? " + " : " − ") : "") + (j === i ? raw(r) : U(r, L))).join(""), `The numerator of ${S(ts[i][0])} was not multiplied.`], [ex(G, (r) => U(r, 2 * L)), `${2 * L} is a common denominator, but not the least one.`]] as TCand[]),
      [ts.map(([r, g], j) => (j ? (g > 0 ? " + " : " − ") : "") + (j === i ? mxn((r[0] * L) / r[1] + 1, L) : U(r, L))).join(""), `The numerator of ${S(ts[i][0])} is one too great.`]],
    `The least common denominator is ${L}: ${ts.map(([r]) => `${S(r)} = ${U(r, L)}`).filter((x) => { const [p, q] = x.split(" = "); return p !== q; }).join(", ")}.`);
};
/** two children's answers and what is true of them */
export const errQ = (level: Level, q: string, list: [string, string][], right: string, why: string) => tq(level, q, right, list.filter(([o]) => o !== right).map(([o, r]): TCand => [o, `Then the answer would be ${r}.`]), why);
/** Like `calc`, for the extra and third questions: the answer is as often the smallest option as the greatest. `cands` are the
 * mistakes, [value, why]; where a side has too few, near numbers fill in. */
export const fq = (rnd: Rnd, level: Level, q: string, ans: R, cands: [R, string][], why: string, extra: Partial<Question> = {}, f: (r: R) => string = S): Question => {
  const a = red(ans), L = a[1], seen = [v(a)], lo: TCand[] = [], hi: TCand[] = [];
  const take = ([r, t]: [R, string], most = 9) => { const x = v(r), l = x < seen[0] ? lo : hi; if (!(r[1] > 0) || !(x > 1e-9) || l.length >= most || seen.some((y) => Math.abs(x - y) < 1e-9)) return; seen.push(x); l.push([f(r), t]); };
  for (const c of shuffled(rnd, cands)) take(c);
  const real = [lo.length, hi.length], u = L === 1 ? 2 : L < 5 ? 2 * L : L, step = (k: number): [R, string] => [[a[0] * (u / L) + k, u], `That is ${S([Math.abs(k), u])} too ${k > 0 ? "much" : "little"}: check your work.`];
  for (const k of [1, -1, 2, -2, 3, -3]) take(step(k), 3);
  if (v(a) > 2) for (const k of [1, -1]) take([[a[0] + k * L, L], `That is one whole too ${k > 0 ? "much" : "little"}.`], 3);
  for (const [n, w] of [[2, "half"], [3, "a third"], [4, "a fourth"]] as const) if (L < 50) take([[a[0], n * L], `That is only ${w} of the right answer: check your work.`], 3);
  const k = side(rnd, real[0], real[1], lo.length, hi.length);
  return vq(level, q, f(a), [...lo.slice(0, k), ...hi.slice(0, 3 - k)], why, extra);
};
