// Grade 5 Topic 3: what the chapters (t03.ts) and their extra questions (extra03.ts) share: numbers, the slips of the standard
// algorithm, the area model and the stories. A story fits its numbers: no row of 9,000 trees, no jacket for $7,000.
import { int, pick, type Rnd } from "../gk";
import type { Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { type Cand, cm, re, X } from "./shared";

export const dg = (n: number) => String(n).length;
/** n rounded to its greatest place: 487 → 500, 6,215 → 6,000 */
export const lead = (n: number) => { const p = 10 ** (dg(n) - 1); return Math.round(n / p) * p; };
/** a d-digit number whose last digit is not 0 */
export const nz = (rnd: Rnd, d: number) => re(() => { const n = int(rnd, 10 ** (d - 1), 10 ** d - 1); return n % 10 ? n : undefined; });
/** a d-digit number with no 0 and no 1 among its digits (every place regroups or multiplies) */
export const full = (rnd: Rnd, d: number, lo = 2) => re(() => { const n = int(rnd, 10 ** (d - 1), 10 ** d - 1); return String(n).split("").every((c) => Number(c) >= lo) ? n : undefined; });
/** the zeros at the end of n */
export const zc = (n: number) => { let k = 0; while (n > 0 && n % 10 === 0) { n /= 10; k++; } return k; };
/** a basic fact a × b (2 to 9, a ≠ b); z0: its product ends in 0 */
export const fact = (rnd: Rnd, z0?: boolean): [number, number] => re(() => { const a = int(rnd, 2, 9), b = int(rnd, 2, 9); return a !== b && (z0 === undefined || ((a * b) % 10 === 0) === z0) ? [a, b] : undefined; });
export const $ = (n: number) => `$${cm(n)}`;
export const money = (q: Question): Question => ({ ...q, answer: `$${q.answer}`, right: `$${q.right}`, wrong: q.wrong.map((w) => ({ ...w, option: `$${w.option}` })) });
export const mx = (a: number, b: number) => `${cm(a)} ${X} ${cm(b)}`;
export const T = (n: number) => n - (n % 10), O = (n: number) => n % 10;
export const digitsOf = (n: number) => String(n).split("").reverse().map(Number);
/** one-digit multiplier, the regrouped digits not added */
export const noCarry = (a: number, m: number) => { const d = digitsOf(a); return d.reduce((t, x, i) => t + (i === d.length - 1 ? x * m : (x * m) % 10) * 10 ** i, 0); };
/** one-digit multiplier, the regrouped digit added before multiplying */
export const carryFirst = (a: number, m: number) => { let c = 0, t = 0; digitsOf(a).forEach((x, i) => { const v = (x + c) * m; t += (v % 10) * 10 ** i; c = Math.floor(v / 10); }); return t + c * 10 ** dg(a); };
/** a × b with b of two digits: the two rows of the standard algorithm */
export const rows = (a: number, b: number) => [a * O(b), a * T(b)];
export const how2 = (a: number, b: number) => { const [r1, r2] = rows(a, b); return `${mx(a, O(b))} = ${cm(r1)} and ${mx(a, T(b))} = ${cm(r2)}; ${cm(r1)} + ${cm(r2)} = ${cm(a * b)}.`; };
/** the slips of the standard algorithm with a two-digit multiplier */
export const slips2 = (a: number, b: number): Cand[] => {
  const [r1, r2] = rows(a, b), t = T(b) / 10;
  return [
    [r1 + a * t, `The tens row needs its zero: ${mx(a, T(b))} = ${cm(r2)}, not ${cm(a * t)}.`],
    [noCarry(a, O(b)) + noCarry(a, t) * 10, "That forgets to add the regrouped digits."],
    [r2, `That is only the tens row: add the ones row, ${cm(r1)}, too.`],
    [a * b * 10, "That has one zero too many."],
    [r1, `That is only the ones row: add the tens row, ${cm(r2)}, too.`],
  ];
};
export const four = (a: number, b: number) => [T(a) * T(b), T(a) * O(b), O(a) * T(b), O(a) * O(b)];
/** an area model of a × b: b split on top, a split at the side (Grade 4's split model) */
export const am = (a: number, b: number, o: Partial<CountPic & { kind: "amodel" }> = {}): CountPic => ({ kind: "amodel", top: [T(b), O(b)], side: a, left: [T(a), O(a)], show: four(a, b), wide: true, ...o });

/** d digits, a 0 inside (not first, not last) */
export const inner = (rnd: Rnd, d: number) => re(() => { const n = nz(rnd, d), s = String(n); return s.slice(1, -1).includes("0") && !/00/.test(s) ? n : undefined; });
export const dropZ = (n: number) => Number(String(n).replace(/0/g, ""));

// ---- stories ----
/** a story: [the set-up, what is asked after "How many"/"How much"], for a number in each group (or a price) from lo to hi */
type St = { lo: number; hi: number; of: (g: number, n: number) => [string, string] };
const GROUPS: St[] = [
  { lo: 100, hi: 1500, of: (g, n) => [`A stadium has ${cm(g)} sections. Each section has ${cm(n)} seats.`, "seats are there in all"] },
  { lo: 100, hi: 9999, of: (g, n) => [`A factory fills ${cm(g)} boxes. Each box holds ${cm(n)} screws.`, "screws are there in all"] },
  { lo: 100, hi: 450, of: (g, n) => [`An orchard has ${cm(g)} rows of trees. Each row has ${cm(n)} trees.`, "trees are there in all"] },
  { lo: 100, hi: 9999, of: (g, n) => [`A printer prints ${cm(n)} pages each hour. It prints for ${cm(g)} hours.`, "pages does it print in all"] },
  { lo: 100, hi: 600, of: (g, n) => [`A school orders ${cm(g)} boxes of pencils. Each box has ${cm(n)} pencils.`, "pencils are there in all"] },
  { lo: 500, hi: 9999, of: (g, n) => [`A factory makes ${cm(n)} bottles each hour. It works for ${cm(g)} hours.`, "bottles does it make in all"] },
  { lo: 700, hi: 9999, of: (g, n) => [`A museum has ${cm(n)} visitors each week. It is open for ${cm(g)} weeks.`, "visitors does it have in all"] },
];
const COSTS: St[] = [
  { lo: 250, hi: 1500, of: (g, p) => [`A school buys ${cm(g)} laptops at ${$(p)} each.`, "do the laptops cost in all"] },
  { lo: 100, hi: 180, of: (g, p) => [`A ski club orders ${cm(g)} jackets for ${$(p)} each.`, "does the order cost in all"] },
  { lo: 150, hi: 999, of: (g, p) => [`A town buys ${cm(g)} benches. Each bench costs ${$(p)}.`, "do the benches cost in all"] },
  { lo: 150, hi: 999, of: (g, p) => [`A city buys ${cm(g)} bikes at ${$(p)} each.`, "do the bikes cost in all"] },
  { lo: 2000, hi: 9999, of: (g, p) => [`A driving school buys ${cm(g)} used cars at ${$(p)} each.`, "do the cars cost in all"] },
  { lo: 2000, hi: 9999, of: (g, p) => [`A music school buys ${cm(g)} pianos. Each piano costs ${$(p)}.`, "do the pianos cost in all"] },
  { lo: 1000, hi: 9999, of: (g, p) => [`A city buys ${cm(g)} big slides for its playgrounds at ${$(p)} each.`, "do the slides cost in all"] },
];
const fit = (rnd: Rnd, l: St[], n: number) => pick(rnd, l.filter((s) => s.lo <= n && n <= s.hi)).of;
/** a story of equal groups: the fewer things are the groups, the more are in each group */
export const groups = (rnd: Rnd, g: number, n: number) => fit(rnd, GROUPS, Math.max(g, n))(Math.min(g, n), Math.max(g, n));
/** a story of g things at a price p */
export const costs = (rnd: Rnd, g: number, p: number) => fit(rnd, COSTS, p)(g, p);
export const askMany = (s: [string, string], about = false) => `${s[0]} ${about ? "About how" : "How"} many ${s[1]}?`;
export const askMuch = (s: [string, string], about = false) => `${s[0]} ${about ? "About how" : "How"} much ${s[1]}?`;
