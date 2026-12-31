// Grade 5 Topic 4: what its questions (t04.ts) and its extra ones (extra04.ts) share: exact decimals, money, the options and the
// mistakes. Decimals are [n, p]: the whole number n with p places after the point (3.45 is [345, 2]).
import { int, pick, type Rnd } from "../gk";
import type { Level, Question } from "../course";
import { cm, re, type TCand, tq, vq, who, X } from "./shared";

type Dn = [number, number];
type DC = [Dn, string] | TCand;
/** the shortest form: [3450, 3] → [345, 2]; places below 0 become zeros: [12, -2] → [1200, 0] */
const nm = ([n, p]: Dn): Dn => { if (p < 0) return [n * 10 ** -p, 0]; while (p > 0 && n % 10 === 0) { n /= 10; p--; } return [n, p]; };
/** a decimal as written: [345, 2] → "3.45", [12345, 1] → "1,234.5", [7, 3] → "0.007" */
const F = (d: Dn) => { const [n, p] = nm(d); if (!p) return cm(n); const s = String(n).padStart(p + 1, "0"); return `${cm(Number(s.slice(0, -p)))}.${s.slice(-p)}`; };
const pl = (d: Dn) => nm(d)[1];
const W = (n: number): Dn => [n, 0];
const mul = (a: Dn, b: Dn): Dn => nm([a[0] * b[0], a[1] + b[1]]);
const add = (a: Dn, b: Dn): Dn => { const p = Math.max(a[1], b[1]); return nm([a[0] * 10 ** (p - a[1]) + b[0] * 10 ** (p - b[1]), p]); };
const sub = (a: Dn, b: Dn): Dn => add(a, [-b[0], b[1]]);
/** times 10^k (k < 0: divided) */
const sh = (d: Dn, k: number): Dn => nm([d[0], d[1] - k]);
const fl = (d: Dn) => Math.floor(d[0] / 10 ** d[1]);
const fr = (d: Dn): Dn => sub(d, W(fl(d)));
const R1 = (d: Dn) => Math.round(d[0] / 10 ** d[1]);
const R10 = (n: number) => Math.round(n / 10) * 10;
/** a decimal from lo to hi with exactly p places */
const dd = (rnd: Rnd, lo: number, hi: number, p: number): Dn => re(() => { const n = int(rnd, Math.round(lo * 10 ** p), Math.round(hi * 10 ** p)); return n % 10 ? ([n, p] as Dn) : undefined; });
/** a price from lo to hi dollars, a multiple of 5 cents, not whole dollars */
const md = (rnd: Rnd, lo: number, hi: number): Dn => re(() => { const n = int(rnd, Math.round(lo * 20), Math.floor(hi * 20)) * 5; return n % 100 ? nm([n, 2]) : undefined; });
const T = (k: number): Dn => nm([k, 1]);
const mx = (a: Dn, b: Dn) => `${F(a)} ${X} ${F(b)}`;
const cents = (d: Dn) => pl(d) <= 2;
const M = (d: Dn) => { const [n, p] = nm(d); if (!p) return `$${cm(n)}`; const c = n * 10 ** (2 - p); return `$${cm(Math.floor(c / 100))}.${String(c % 100).padStart(2, "0")}`; };
const mm = (a: Dn, b: Dn) => `${F(a)} ${X} ${M(b)}`;
const two = (rnd: Rnd): [string, string] => re(() => { const a = who(rnd), b = who(rnd); return a !== b ? [a, b] : undefined; });
/** things with the prices (in dollars) that make sense for one of them */
type Thing = [one: string, many: string, lo: number, hi: number];
const THING: Thing[] = [["pencil", "pencils", 0.15, 0.95], ["sticker", "stickers", 0.15, 0.95], ["eraser", "erasers", 0.25, 1.45], ["postcard", "postcards", 0.45, 2.25], ["key chain", "key chains", 1.55, 6], ["notebook", "notebooks", 0.95, 6]];
const GOODS: Thing[] = [["book", "books", 4, 25], ["puzzle", "puzzles", 5, 25], ["T-shirt", "T-shirts", 8, 30], ["plant", "plants", 3, 20], ["board game", "board games", 12, 50], ["movie ticket", "movie tickets", 6, 16], ["backpack", "backpacks", 18, 50], ["lamp", "lamps", 15, 50]];
const fits = (l: Thing[]) => (rnd: Rnd, price: Dn): Thing => pick(rnd, l.filter(([, , lo, hi]) => { const v = price[0] / 10 ** price[1]; return v >= lo && v <= hi; }));
/** a small thing for a price from $0.15 to $6, and one for a price from $3 to $50 */
const thing = fits(THING), goods = fits(GOODS);

const digitsOf = (n: number) => String(n).split("").reverse().map(Number);
/** one-digit multiplier, the regrouped digits not added */
const noCarry = (a: number, m: number) => { const d = digitsOf(a); return d.reduce((t, x, i) => t + (i === d.length - 1 ? x * m : (x * m) % 10) * 10 ** i, 0); };
/** one-digit multiplier, the regrouped digit added before multiplying */
const carryFirst = (a: number, m: number) => { let c = 0, t = 0; digitsOf(a).forEach((x, i) => { const v = (x + c) * m; t += (v % 10) * 10 ** i; c = Math.floor(v / 10); }); return t + c * 10 ** String(a).length; };

// ---- answers ----
const opt = (c: DC, f: (d: Dn) => string): TCand => (typeof c[0] === "string" ? (c as TCand) : [f(c[0] as Dn), c[1]]);
const val = (s: string) => Number(s.replace(/[$,]/g, ""));
/** the right value and its mistakes on both sides, as `numQ` does for whole numbers (rule 11): the side counts come from
 * the question's text, the likeliest mistakes first on each side */
function bal(question: string, ans: string, cands: TCand[]): TCand[] {
  const a = val(ans), seen = new Set<number>([a]), ok: TCand[] = [];
  for (const [o, t] of cands) { const v = val(o); if (!(v > 0) || /(^|[^\d])-\d/.test(o) || seen.has(v)) continue; seen.add(v); ok.push([o, t]); }
  let h = 2166136261; for (const c of `${question}|${ans}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
  const below = ok.filter(([o]) => val(o) < a), above = ok.filter(([o]) => !(val(o) < a)), want = h % 4;
  const k = Math.min(3, below.length, Math.max(3 - above.length, want));
  return [...below.slice(0, k), ...above.slice(0, 3 - k), ...below.slice(k), ...above.slice(3 - k)];
}
const nearD = (d: Dn): DC[] => { const p = pl(d); return [1, -1, 2, -2].map((k): DC => [add(d, [k, p]), `That is ${F([Math.abs(k), p])} too ${k > 0 ? "much" : "little"}.`]); };
const nearM = (d: Dn): DC[] => [[1, 0], [-1, 0], [10, 2], [-10, 2], [2, 0]].map(([k, p]): DC => [add(d, [k, p]), `That is ${M([Math.abs(k), p])} too ${k > 0 ? "much" : "little"}.`]);
/** a decimal answer */
const dq = (level: Level, question: string, ans: Dn, cands: DC[], why: string, extra: Partial<Question> = {}, near = true) =>
  vq(level, question, F(ans), bal(question, F(ans), [...cands, ...(near ? nearD(ans) : [])].filter((c) => typeof c[0] === "string" || (c[0] as Dn)[0] > 0).map((c) => opt(c, F))), why, extra);
/** a money answer: every option in dollars and cents */
const mq = (level: Level, question: string, ans: Dn, cands: DC[], why: string, extra: Partial<Question> = {}) =>
  vq(level, question, M(ans), bal(question, M(ans), [...cands, ...nearM(ans)].filter((c) => (c[0] as Dn)[0] > 0 && cents(c[0] as Dn)).map((c) => opt(c, M))), why, extra);
/** a whole-number answer in dollars */
const money = (q: Question): Question => ({ ...q, answer: `$${q.answer}`, right: `$${q.right}`, wrong: q.wrong.map((w) => ({ ...w, option: `$${w.option}` })) });

// ---- the reasons ----
const s = (k: number) => (k === 1 ? "" : "s");
/** how a product is found: whole numbers first, then the decimal places counted */
const how = (a: Dn, b: Dn) => { const A = nm(a), B = nm(b), k = A[1] + B[1]; const n = A[0] * B[0], raw = String(n).padStart(k + 1, "0"), z = n % 10 ? "" : `${cm(Number(raw.slice(0, -k)))}.${raw.slice(-k)}, the same as `; return k ? `${cm(A[0])} ${X} ${cm(B[0])} = ${cm(n)}, and the factors have ${k} decimal place${s(k)} in all: ${mx(a, b)} = ${z}${F(mul(a, b))}.` : `${mx(a, b)} = ${F(mul(a, b))}.`; };
const howM = (a: Dn, b: Dn) => `${how(a, b)} In dollars, that is ${M(mul(a, b))}.`;
const sP = (P: Dn): DC[] => [[sh(P, 1), "The decimal point is one place too far to the right."], [sh(P, -1), "The decimal point is one place too far to the left."]];
const sAdd = (a: Dn, b: Dn): DC => [add(a, b), "That adds the factors instead of multiplying them."];
const sNC = (a: Dn, m: number): DC => [nm([noCarry(nm(a)[0], m), nm(a)[1]]), "That forgets to add the regrouped digits."];
const sCF = (a: Dn, m: number): DC => [nm([carryFirst(nm(a)[0], m), nm(a)[1]]), "That adds a regrouped digit before multiplying."];
/** a two-digit whole number times a decimal: the rows of the algorithm */
const s2 = (a: Dn, b: number): DC[] => { const [n, p] = nm(a), o = b % 10, t = (b - o) / 10; return [[nm([n * o + n * t, p]), "The tens row needs its zero."], [nm([n * o, p]), `That is only the ones row, ${F(a)} ${X} ${o}.`], [nm([n * t * 10, p]), `That is only the tens row, ${F(a)} ${X} ${t * 10}.`]]; };
const s3 = (a: Dn, b: number): DC[] => { const [n, p] = nm(a), o = b % 10, t = Math.floor(b / 10) % 10, h = Math.floor(b / 100); return [[nm([n * (o + t + h * 100), p]), "The tens row needs its zero."], [nm([n * (o + t * 10 + h * 10), p]), "The hundreds row needs two zeros."], [nm([n * (b - o), p]), "That leaves out the ones row."]]; };
/** the cross parts left out: wholes times wholes plus the parts after the point times each other */
const sX = (a: Dn, b: Dn): DC => [add(W(fl(a) * fl(b)), mul(fr(a), fr(b))), "That multiplies the wholes and the decimal parts only: the cross parts are missing."];
/** a category question: the options are fixed sentences, k the right one; `gives[i]` what mistake i would show */
const cat = (level: Level, question: string, opts: string[], k: number, gives: string[], why: string, no = "It is not right.") =>
  tq(level, question, opts[k], opts.map((o, i): TCand => [o, i === 0 ? no : `That mistake would give ${gives[i]}.`]).filter((_, i) => i !== k), why);

export { type Dn, type DC, nm, F, pl, W, mul, add, sub, sh, fl, fr, R1, R10, dd, md, T, mx, cents, M, mm, two, THING, GOODS, fits, thing, digitsOf, noCarry, carryFirst, opt, val, bal, nearD, nearM, dq, mq, money, s, how, howM, sP, sAdd, sNC, sCF, s2, s3, sX, cat, goods };
