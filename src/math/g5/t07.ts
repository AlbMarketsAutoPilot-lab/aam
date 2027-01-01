// Math mode M9, Grade 5 Topic 7
// ==== Topic 7: Use Equivalent Fractions to Add and Subtract Fractions (Common Core 5.NF.A.1-2). Grade 4 Topic 17 finds the
// least common denominator of pairs to 18 and adds or subtracts two unlike fractions. Topic 7 goes on: denominators to 60,
// numbers renamed with the least common denominator as a step of its own, missing numbers in every place, + and − signs to
// find, what went wrong in a child's work, three and four fractions, parentheses, mixed numbers with a whole to rename,
// estimates with the benchmarks 0, 1/2 and 1 and with whole numbers, and stories with one, two and three steps. Every
// answer is in simplest form. 7.11.2, 7.12.2 and 7.12.3 have units: Metric (kilometers, meters, kilograms, liters) and US
// (miles, yards, pounds, gallons, cups), each with its own numbers. A number is [numerator, denominator].
import { type GkChapter, int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import type { FBar } from "../../render/art-frac";
import { form, type Gen, nq, Q6, re, type TCand, tq, vq, who } from "./shared";
import { builder } from "./build";
import { EXTRA7, THIRD7 } from "./extra07";
import { gt, pos, neg, fp, gcd, lcm, red, v, fr, mxn, S, U, mk, wp, lcd, sum, P, Mi, ex, eqS, parts, SF, FN, how, calc, ALL, BIG, MID, STR, LIFE, top, two, lt, line, like, red1, pair, bars, am, hr, lcdQ, errQ, type R, type T } from "./frac07";
import { INTRO7, INTRO7_US } from "./intro07";

let US = false;
// ======================= 7.1.1 estimate sums and differences with benchmarks =======================
const BM: R[] = [[0, 1], [1, 2], [1, 1], [3, 2], [2, 1], [5, 2], [3, 1]];
/** a fraction close to the benchmark h halves (h = 0, 1 or 2) */
const close = (rnd: Rnd, h: number, lo = 7, hi = 20): R => re(() => { const n = int(rnd, lo, hi), t = top(rnd, n), d = Math.abs(t / n - h / 2); return d > 0 && d <= 0.11 ? [t, n] : undefined; });
const bs = (h: number) => S([h, 2]);
const ab = (r: R, h: number) => `${S(r)} is close to ${bs(h)}`;
const est = (level: Level, q: string, h: number, why: string, cs: TCand[]) => tq(level, q, bs(h), [...cs, ...[1, -1, 2, -2, 3].filter((k) => h + k >= 0 && h + k < BM.length).map((k): TCand => [bs(h + k), `That is ${bs(Math.abs(k))} too ${k > 0 ? "much" : "little"}.`])], why);
const esAdd: Gen = (rnd, level) => {
  const [i, j] = pick(rnd, [[1, 1], [1, 2], [2, 1], [2, 2], [0, 1], [2, 0], [0, 2]]), a = close(rnd, i), b = close(rnd, j);
  return est(level, form(rnd, `Use the benchmarks 0, 1/2 and 1 to estimate ${ex(P(a, b))}. What is the estimate?`, `Round each fraction to 0, 1/2 or 1. About how much is ${ex(P(a, b))}?`), i + j, `${ab(a, i)} and ${ab(b, j)}: ${bs(i)} + ${bs(j)} = ${bs(i + j)}.`, []);
};
const esSub: Gen = (rnd, level) => {
  const [i, j] = pick(rnd, [[2, 1], [2, 0], [1, 0]]), a = close(rnd, i), b = close(rnd, j);
  return est(level, form(rnd, `Use the benchmarks 0, 1/2 and 1 to estimate ${ex(Mi(a, b))}. What is the estimate?`, `Round each fraction to 0, 1/2 or 1. About how much is ${ex(Mi(a, b))}?`), i - j, `${ab(a, i)} and ${ab(b, j)}: ${bs(i)} − ${bs(j)} = ${bs(i - j)}.`, j ? [[bs(i + j), "That adds the benchmarks instead of subtracting."]] : []);
};
const esWhich: Gen = (rnd, level) => {
  const hs = shuffled(rnd, [[1, 0], [1, 1], [2, 1], [2, 2]]), m = hs.map(([i, j]) => { const p: [R, R] = [close(rnd, i), close(rnd, j)]; return { t: ex(P(...(rnd() < 0.5 ? p : [p[1], p[0]] as [R, R]))), h: i + j }; });
  return tq(level, form(rnd, `Which sum is closest to ${bs(m[0].h)}?`, `Use benchmarks. Which sum is about ${bs(m[0].h)}?`), m[0].t, m.slice(1).map((x): TCand => [x.t, `That sum is about ${bs(x.h)}.`]), `Round each fraction to 0, 1/2 or 1: this sum is about ${bs(m[0].h)}.`);
};
const esShow: Gen = (rnd, level) => {
  const op = pick(rnd, [1, -1] as const), [i, j] = pick(rnd, op > 0 ? [[1, 2], [2, 1], [2, 0], [0, 2], [0, 1]] : [[2, 1], [2, 0]]), a = close(rnd, i), b = close(rnd, j), E = (x: number, y: number) => `${bs(x)} ${op > 0 ? "+" : "−"} ${bs(y)}`;
  const rest = shuffled(rnd, op > 0 ? [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [2, 2], [0, 2], [2, 0]] : [[2, 1], [2, 0], [1, 0], [1, 1], [2, 2]]).filter(([x, y]) => x !== i || y !== j);
  return tq(level, form(rnd, `Which is the best estimate of ${op > 0 ? ex(P(a, b)) : ex(Mi(a, b))}?`, `Each fraction is rounded to the closest benchmark. Which shows ${op > 0 ? ex(P(a, b)) : ex(Mi(a, b))}?`), E(i, j), rest.map(([x, y]): TCand => [E(x, y), x !== i ? `${S(a)} is not close to ${bs(x)}.` : `${S(b)} is not close to ${bs(y)}.`]), `${ab(a, i)} and ${ab(b, j)}.`);
};
const ALW = ["Both fractions are above 1/2", "Both fractions are below 1/2", "Both fractions are close to 0", "One of the fractions is above 1"];
const esWrong: Gen = (rnd, level) => {
  const more = rnd() < 0.5, [a, b] = re(() => { const a = [top(rnd, 9), 9] as R, n = pick(rnd, [5, 7, 8, 11, 12]), b: R = [top(rnd, n), n], x = v(a), y = v(b); return more ? (x > 0.52 && y > 0.52 && x < 0.9 && y < 0.9 ? [a, b] : undefined) : x < 0.48 && y < 0.48 && x > 0.28 && y > 0.28 ? [a, b] : undefined; });
  const bad: R = more ? [a[0] + b[0], a[1] + b[1]] : [b[1] + 1, b[1]], N = who(rnd);
  return tq(level, form(rnd, `${N} says that ${ex(P(a, b))} = ${mxn(bad[0], bad[1])}. How do you know, without adding, that this is wrong?`, `${N} writes ${ex(P(a, b))} = ${mxn(bad[0], bad[1])}. Which benchmark fact shows that this cannot be right?`), ALW[more ? 0 : 1],
    shuffled(rnd, ALW.filter((_, i) => i !== (more ? 0 : 1)).map((o): TCand => [o, o.startsWith("One") ? "Each numerator is smaller than its denominator." : "Compare the fractions with 1/2 again."])), `${S(a)} and ${S(b)} are both ${more ? "more" : "less"} than 1/2, so the sum is ${more ? "more" : "less"} than 1. But ${mxn(bad[0], bad[1])} is ${more ? "less" : "more"} than 1.`);
};
const esStory: Gen = (rnd, level) => {
  const hs = re(() => { const h = [int(rnd, 0, 2), int(rnd, 1, 2), int(rnd, 0, 2)], s = h[0] + h[1] + h[2]; return s >= 2 && s <= 5 ? h : undefined; }), f = hs.map((h) => close(rnd, h, 7, 15)), N = who(rnd), s = hs[0] + hs[1] + hs[2];
  return est(level, form(rnd, `${N} fills ${S(f[0])} of a page of an album on Monday, ${S(f[1])} of a page on Tuesday and ${S(f[2])} of a page on Friday. Round each fraction to 0, 1/2 or 1. About how many pages is that in all?`, `Three classes eat ${S(f[0])}, ${S(f[1])} and ${S(f[2])} of a tray of fruit. The trays have the same size. Round each fraction to 0, 1/2 or 1. About how many trays do they eat in all?`), s, `${f.map((r, i) => ab(r, hs[i])).join(", ")}: ${hs.map(bs).join(" + ")} = ${bs(s)}.`, hs[2] ? [[bs(hs[0] + hs[1]), `${S(f[2])} was left out.`]] : []);
};

// ======================= 7.2.1 equivalent fractions =======================
const FIT = (rnd: Rnd) => form(rnd, "Which number goes in the blank?", "Find the missing number.");
const base = (rnd: Rnd, lo: number, hi: number): R => { const n = int(rnd, lo, hi); return [re(() => { const t = top(rnd, n); return t > 1 ? t : undefined; }), n]; };
const eqTop: Gen = (rnd, level) => {
  const [t, n] = base(rnd, 7, 15), k = int(rnd, 5, 12);
  return nq(level, `${fr(t, n)} = ___/${n * k}. ${FIT(rnd)}`, t * k, [[t + n * k - n, "That adds the same number to the top and the bottom."], [t, "The denominator changed, so the numerator must change too."], [k, `${k} is the number to multiply by.`], [n * k - t * k, "That is the part that is missing from 1."]], `${n} × ${k} = ${n * k}, so ${t} × ${k} = ${t * k}.`, k);
};
const eqBot: Gen = (rnd, level) => {
  const [t, n] = base(rnd, 7, 15), k = int(rnd, 5, 12);
  return nq(level, `${fr(t, n)} = ${t * k}/___. ${FIT(rnd)}`, n * k, [[n + t * k - t, "That adds the same number to the top and the bottom."], [n, "The numerator changed, so the denominator must change too."], [t * k * 2, "That would make the fraction equal to 1/2."].filter(() => 2 * t !== n) as [number, string], [n * (k - 1), "That multiplies one time too few."]].filter((c) => c.length) as [number, string][], `${t} × ${k} = ${t * k}, so ${n} × ${k} = ${n * k}.`, k);
};
const eqSimp: Gen = (rnd, level) => {
  const [t, n] = base(rnd, 5, 12), k = pick(rnd, [6, 8, 9, 10, 12, 14, 15]), p = pick(rnd, [2, 3, 5].filter((x) => k % x === 0));
  return vq(level, form(rnd, `Write ${fr(t * k, n * k)} in simplest form.`, `What is the simplest form of ${fr(t * k, n * k)}?`), fr(t, n), shuffled(rnd, [[fr((t * k) / p, n), `The numerator was divided by ${p} and the denominator by ${k}.`], [fr(t, (n * k) / p), `The numerator was divided by ${k} and the denominator by ${p}.`], [fr(n - t, n), "That is the part that is missing from 1."], [fr(t + 1, n), "The numerator is one too great."]] as TCand[]).filter(([o]) => { const [x, y] = o.split("/").map(Number); return x < y; }).concat([[fr(t, n + 1), "The denominator is one too great."], [fr(t, n + 2), "The denominator is two too great."], [fr(t, n + 3), "The denominator is three too great."]]), `Divide both numbers by ${k}, their greatest common factor: ${fr(t, n)}.`);
};
const eqVia: Gen = (rnd, level) => {
  const [t, n] = base(rnd, 3, 9), [j, k] = re(() => { const j = int(rnd, 4, 9), k = int(rnd, 3, 12); return j !== k && k % j && j % k ? [j, k] : undefined; });
  return nq(level, `${fr(t * j, n * j)} = ___/${n * k}. ${FIT(rnd)}`, t * k, [[t * j + n * k - n * j, "That adds or subtracts the same number at the top and the bottom."], [t * j, "The denominator changed, so the numerator must change too."], [t, `${t} is the numerator of the simplest form, ${fr(t, n)}.`]], `In simplest form ${fr(t * j, n * j)} is ${fr(t, n)}, and ${fr(t, n)} = ${fr(t * k, n * k)}.`, t);
};
const eqOne: Gen = (rnd, level) => {
  const [t, n] = base(rnd, 5, 12), [g, k, a, b, c] = shuffled(rnd, [2, 3, 4, 5, 6, 7, 8]), G = fr(t * g, n * g), why = `In simplest form both ${G} and ${fr(t * k, n * k)} are ${fr(t, n)}.`;
  return tq(level, form(rnd, `Which of these fractions is equal to ${G}?`, `Which fraction belongs with ${G}?`), fr(t * k, n * k), shuffled(rnd, [[fr(t + a, n + a), "Adding the same number to the top and the bottom changes the fraction."], [fr(t * b, n * b + n), `The numerator is multiplied by ${b}, but the denominator by ${b + 1}.`], [fr(t * c + 1, n * c), `Its numerator is one too many: ${fr(t * c, n * c)} is equal to ${G}.`], [fr(t * a, n * c), `The numerator is multiplied by ${a}, but the denominator by ${c}.`]] as TCand[]), why);
};
const eqTwo: Gen = (rnd, level) => {
  const [t, n] = base(rnd, 4, 12), [j, k] = re(() => { const j = int(rnd, 3, 9), k = int(rnd, 3, 9); return j !== k ? [j, k] : undefined; }), O = (x: number, y: number) => `${x} and ${y}`;
  return tq(level, form(rnd, `${fr(t, n)} = ___/${n * j} = ${t * k}/___. Which numbers go in the blanks, in this order?`, `Find both missing numbers, in this order: ${fr(t, n)} = ___/${n * j} = ${t * k}/___.`), O(t * j, n * k),
    shuffled(rnd, [[O(t * k, n * j), "Each blank has its own multiplier."], [O(t + n * j - n, n + t * k - t), "That adds the same number to the top and the bottom."], [O(t * j, n * j), `The second denominator belongs to the numerator ${t * k}.`], [O(n * k, t * j), "The two numbers are in the wrong order."]] as TCand[]), `Multiply by ${j}: ${fr(t * j, n * j)}. Multiply by ${k}: ${fr(t * k, n * k)}.`);
};

// ======================= 7.2.2 least common denominator =======================
const LCP = (() => { const l: [number, number][] = []; for (let m = 6; m <= 25; m++) for (let n = m + 1; n <= 30; n++) { const L = lcm(m, n); if (gcd(m, n) > 1 && L > n && L >= 30 && L <= 90) l.push([m, n]); } return l; })();
const lcBig: Gen = (rnd, level) => {
  const [m, n] = pick(rnd, LCP), L = lcm(m, n), a = top(rnd, m), b = top(rnd, n);
  return nq(level, form(rnd, `Find the least common denominator (LCD) of ${fr(a, m)} and ${fr(b, n)}. What is it?`, `What is the smallest denominator that works for both ${fr(a, m)} and ${fr(b, n)}?`), L, [[m * n, `${m * n} is a common denominator, but not the least one.`], [n, `${n} is not a multiple of ${m}.`], [gcd(m, n), `${gcd(m, n)} is the greatest common factor of the denominators.`], [m + n, "That adds the denominators."], [2 * L, `${2 * L} is a common denominator, but not the least one.`]], `Count by ${n} until ${m} divides the number: ${Array.from({ length: L / n }, (_, i) => (i + 1) * n).join(", ")}.`, n);
};
const lcRen: Gen = (rnd, level) => {
  const [m, n] = pick(rnd, LCP.filter(([m, n]) => lcm(m, n) <= 60)), a = top(rnd, m), b = top(rnd, n), L = lcm(m, n), A = (a * L) / m, B = (b * L) / n, O = (x: string, y: string) => `${x} and ${y}`;
  return tq(level, form(rnd, `Write ${fr(a, m)} and ${fr(b, n)} with their least common denominator. What do you get?`, `Which pair shows ${fr(a, m)} and ${fr(b, n)} with their least common denominator?`), O(fr(A, L), fr(B, L)), shuffled(rnd, [[O(fr(a, L), fr(b, L)), "That changes the denominators but not the numerators."], [O(fr(A, L), fr(b, L)), `The numerator of ${fr(b, n)} was not multiplied.`], [O(fr(a, L), fr(B, L)), `The numerator of ${fr(a, m)} was not multiplied.`], [O(fr(2 * A, 2 * L), fr(2 * B, 2 * L)), `${2 * L} is a common denominator, but not the least one.`]] as TCand[]), `The LCD is ${L}: ${fr(a, m)} = ${fr(A, L)} and ${fr(b, n)} = ${fr(B, L)}.`);
};
const lcCan: Gen = (rnd, level) => {
  const [m, n] = pick(rnd, [...LCP, ...BIG.cop, ...BIG.share].filter(([m, n]) => lcm(m, n) <= 40 && m > 3)), L = lcm(m, n), k = pick(rnd, [2, 3]), A = k * L;
  const no = shuffled(rnd, [A + n, A - n, A + m, A - m, L + n, L + m, 2 * n, 2 * m].filter((x, i, l) => x > n && x % L && l.indexOf(x) === i)).slice(0, 2);
  return tq(level, form(rnd, `Which number is a common denominator of ${fr(top(rnd, m), m)} and ${fr(top(rnd, n), n)}, but not the least one?`, `The LCD of ${fr(top(rnd, m), m)} and ${fr(top(rnd, n), n)} is not the only common denominator. Which number is another one?`), String(A),
    shuffled(rnd, [[String(L), `${L} is the least common denominator.`], ...no.map((x): TCand => [String(x), `${x} is not a multiple of ${x % m ? m : n}.`])] as TCand[]), `${A} is a multiple of ${m} and of ${n}, and the least one is ${L}.`);
};
const TR3: [number, number, number][] = [[4, 6, 9], [6, 8, 9], [5, 6, 10], [6, 10, 15], [8, 10, 20], [3, 8, 12], [4, 9, 12], [5, 8, 10], [4, 7, 14], [6, 9, 12], [4, 10, 12], [6, 8, 12], [4, 5, 6], [3, 5, 9], [8, 12, 16], [9, 12, 18], [10, 12, 15], [2, 7, 8], [4, 15, 20], [6, 14, 21]];
const lcThree: Gen = (rnd, level) => {
  const [m, n, p] = pick(rnd, TR3), L = lcm(lcm(m, n), p), f = [m, n, p].map((d) => fr(top(rnd, d), d)), h = lcm(n, p);
  return nq(level, form(rnd, `Find the least common denominator (LCD) of ${f[0]}, ${f[1]} and ${f[2]}. What is it?`, `What is the smallest denominator that works for ${f[0]}, ${f[1]} and ${f[2]}?`), L, [[h !== L ? h : 2 * L, h !== L ? `${h} works for ${f[1]} and ${f[2]}, but not for ${f[0]}.` : `${2 * L} is a common denominator, but not the least one.`], [m + n + p, "That adds the denominators."], [n * p, L % (n * p) === 0 || (n * p) % L ? `${n * p} is ${n} × ${p}: ${(n * p) % m ? `${m} does not divide it` : "a smaller one works"}.` : `${n * p} is a common denominator, but not the least one.`], [3 * L, `${3 * L} is a common denominator, but not the least one.`]], `${L} is the first multiple of ${p} that ${m} and ${n} both divide.`, p);
};
const lcMiss: Gen = (rnd, level) => {
  const { m, L, yes, no } = re(() => {
    const m = pick(rnd, [8, 9, 10, 12, 15, 16, 18, 20]), L = pick(rnd, [2, 3, 4, 5].map((k) => k * m).filter((x) => x <= 60)), all = Array.from({ length: 28 }, (_, i) => i + 3).filter((n) => n !== m && n < L), yes = all.filter((n) => lcm(m, n) === L), no = shuffled(rnd, all.filter((n) => lcm(m, n) !== L));
    return yes.length ? { m, L, yes, no } : undefined;
  });
  const A = pick(rnd, yes);
  return tq(level, form(rnd, `Two fractions have the denominators ${m} and ___. Their least common denominator is ${L}. Which number can go in the blank?`, `The least common denominator of two fractions is ${L}. One denominator is ${m}. Which number can the other one be?`), String(A), no.slice(0, 3).map((n): TCand => [String(n), `The LCD of ${m} and ${n} is ${lcm(m, n)}.`]), `${L} is the least number that ${m} and ${A} both divide.`);
};
const LCS = ["Both are right", "Only the first one is wrong", "Only the second one is wrong", "Right, but it is not the LCD"];
const lcCheck: Gen = (rnd, level) => {
  const [m, n] = pick(rnd, [...BIG.cop, ...BIG.share].filter(([m, n]) => m > 3 && lcm(m, n) <= 48)), a = re(() => { const t = top(rnd, m); return t > 1 ? t : undefined; }), b = re(() => { const t = top(rnd, n); return t > 1 ? t : undefined; }), k = int(rnd, 0, 3), L = lcm(m, n) * (k === 3 ? 2 : 1), A = (a * L) / m, B = (b * L) / n, N = who(rnd);
  const x = k === 1 ? pick(rnd, [a, L / m]) : A, y = k === 2 ? pick(rnd, [b, L / n]) : B;
  return tq(level, `${N} wants to write ${fr(a, m)} and ${fr(b, n)} with their least common denominator. ${N} writes ${fr(x, L)} and ${fr(y, L)}. ${form(rnd, "Which is true?", "What is true about this work?")}`, LCS[k], shuffled(rnd, LCS.filter((_, i) => i !== k).map((o): TCand => [o, "Check each numerator, then the denominator."])), `The LCD is ${lcm(m, n)}: ${fr(a, m)} = ${U([a, m], lcm(m, n))} and ${fr(b, n)} = ${U([b, n], lcm(m, n))}.`);
};

// ======================= 7.3.1 add unlike fractions with strips =======================
const PLUS = (a: R, b: R) => ex(P(a, b));
const strip = (rnd: Rnd, op: 1 | -1, ok: (F: number, L: number) => boolean) => { const [a, b] = two(rnd, STR, ["mult", "share", "cop"], op, [0, 0], [0, 0], ok), L = lcm(a[1], b[1]); return { a, b, L, A: (a[0] * L) / a[1], B: (b[0] * L) / b[1] }; };
const maRead: Gen = (rnd, level) => {
  const { L, A, B } = strip(rnd, 1, (F, L) => F < L), E = (x: number, y: number) => PLUS([x, L], [y, L]);
  return tq(level, form(rnd, "Which addition does the strip show? The fractions are in simplest form.", "The blue part and the orange part are added. Which addition is it, in simplest form?"), E(A, B), [...shuffled(rnd, ([[A + 1, B, "Count the blue parts again."], [A, B + 1, "Count the orange parts again."], [A, L - A, "That uses all the parts that are not blue."], [A, A + B, "That counts the blue parts again with the orange ones."]] as [number, number, string][]).filter(([x, y]) => x < L && y < L && y > 0 && !(x === A && y === B)).map(([x, y, t]): TCand => [E(x, y), t])), [E(A, B > 1 ? B - 1 : B + 2), "Count the orange parts again."]],
    `The strip has ${L} equal parts: ${A} blue, ${eqS(A, L)}, and ${B} orange, ${eqS(B, L)}.`, bars({ n: L, k: A, k2: B }));
};
const maSum: Gen = (rnd, level) => {
  const { a, b, L, A, B } = strip(rnd, 1, (F, L) => F < L);
  return calc(rnd, level, form(rnd, `The strips show ${S(a)}, then ${S(b)}, then both together. How much is it together, in simplest form?`, `Use the strips to add ${S(a)} and ${S(b)}. What is the sum in simplest form?`), P(a, b), "", bars({ n: a[1], k: a[0] }, { n: b[1], k: 0, k2: b[0] }, { n: L, k: A, k2: B }));
};
const maMiss: Gen = (rnd, level) => {
  const { a, L, A, B } = strip(rnd, 1, (F, L) => F < L), s: R = [A + B, L];
  return calc(rnd, level, form(rnd, `The blue part is ${S(a)} of the strip. The blue and the orange parts together are ${S(s)}. What fraction of the strip is orange, in simplest form?`, `${S(a)} + ___ = ${S(s)}. The strip shows it: the missing fraction is orange. What is it, in simplest form?`), Mi(s, a), parts(B, L, "orange"), bars({ n: L, k: A, k2: B }));
};
const maThree: Gen = (rnd, level) => {
  const rs = line(rnd, [1, 1, 1], 12, [], (s) => v(s) < 1, [2, 3, 4, 6, 8, 12]), L = lcd(rs), [x, y, z] = rs.map((r) => (r[0] * L) / r[1]);
  return calc(rnd, level, form(rnd, `The strip shows ${ex(P(...rs))}. What is the sum in simplest form?`, `Three fractions are on one strip: ${ex(P(...rs))}. How much is shaded in all, in simplest form?`), P(...rs), "", bars({ n: L, k: x, k2: y, k3: z }));
};
const maFill: Gen = (rnd, level) => {
  const { a, b, L, A, B } = strip(rnd, 1, (F, L) => F < L), N = who(rnd), left: R = [L - A - B, L];
  return vq(level, form(rnd, `${N} colors ${S(a)} of a strip blue and ${S(b)} of it orange. What fraction of the strip is still white, in simplest form?`, `A strip has a blue part of ${S(a)} and an orange part of ${S(b)}. How much more must ${N} color to fill the strip? Write it in simplest form.`), S(left),
    [...shuffled(rnd, [[S([A + B, L]), "That is the colored part."], [S([L - A, L]), "The orange part is not white."], [S([L - B, L]), "The blue part is not white."]] as TCand[]), [S([L - A - B + 1, L]), "That is one part too many."], [S([L - A - B + 2, L]), "That is two parts too many."], [S([L - A - B + 3, L]), "That is three parts too many."], [S([L + 1, L]), "That is more than the whole strip."]], `The colored part is ${how(P(a, b)).replace(/\.$/, "")}, so ${fr(L - A - B, L)}${S(left) === fr(L - A - B, L) ? "" : ` = ${S(left)}`} is white.`, bars({ n: L, k: A, k2: B }));
};
const maPast: Gen = (rnd, level) => {
  const { a, b, L, A, B } = strip(rnd, 1, gt);
  return calc(rnd, level, form(rnd, `${S(a)} and ${S(b)} together fill more than one strip. What is their sum, as a mixed number in simplest form?`, `The strips show ${S(a)} in blue and ${S(b)} in orange. What is the sum, as a mixed number in simplest form?`), P(a, b), "", bars({ n: L, k: A, k2: L - A }, { n: L, k: 0, k2: A + B - L }));
};

// ======================= 7.3.2 add unlike fractions =======================
const ADD = (rnd: Rnd, ts: T[]) => form(rnd, `Add: ${ex(ts)}. What is the sum in simplest form?`, `Find the sum ${ex(ts)}.${SF(rnd)}`);
const afBig: Gen = (rnd, level) => { const t = P(...two(rnd, BIG, ["mult"], 1, [0, 0], [0, 0], lt)); return calc(rnd, level, ADD(rnd, t), t); };
const afLcd: Gen = (rnd, level) => lcdQ(rnd, level, P(...two(rnd, BIG, ["share", "cop"], 1, [0, 0], [0, 0], (_, L) => L <= 40)));
const afPast: Gen = (rnd, level) => { const t = P(...two(rnd, BIG, ["share", "cop"], 1, [0, 0], [0, 0], gt)); return calc(rnd, level, form(rnd, `Add: ${ex(t)}. What is the sum, as a mixed number in simplest form?`, `Find ${ex(t)}. The sum is more than 1: write it as a mixed number in simplest form.`), t); };
const AE = ["Worked it out right", "Added the denominators too", "Did not rename the numerators", "Subtracted the fractions"];
const afErr: Gen = (rnd, level) => {
  const { a, b, L, A, B, N, k, o } = re(() => {
    const [a, b] = two(rnd, BIG, ["share", "cop"], 1, [0, 0], [0, 0], (F, L) => F < L && L <= 40), L = lcm(a[1], b[1]), A = (a[0] * L) / a[1], B = (b[0] * L) / b[1], o: R[] = [[A + B, L], [a[0] + b[0], a[1] + b[1]], [a[0] + b[0], L], [Math.abs(A - B), L]];
    return new Set(o.map(S)).size === 4 && A !== B ? { a, b, L, A, B, o, N: who(rnd), k: int(rnd, 0, 3) } : undefined;
  });
  return errQ(level, `${N} works out ${PLUS(a, b)} and gets ${fr(...o[k])}. ${form(rnd, `What did ${N} do?`, `Which words tell what ${N} did?`)}`, shuffled(rnd, AE.map((x, i): [string, string] => [x, fr(...o[i])])), AE[k], `${PLUS(a, b)} = ${fr(A, L)} + ${fr(B, L)} = ${fr(A + B, L)}.`);
};
const afStory: Gen = (rnd, level) => {
  const t = two(rnd, LIFE, ["share", "cop"], 1, [0, 0], [0, 0], gt), [N, M] = pair(rnd), [a, b] = t.map(S);
  return calc(rnd, level, form(rnd, `${N} practices the piano for ${a} hour and then the violin for ${b} hour. How many hours does ${N} practice in all?`, `${N}'s bus ride takes ${a} hour and the walk to the museum takes ${b} hour. How many hours does the trip take in all?`, `${N} works on a science poster for ${a} hour. Then ${M} works on it for ${b} hour. How many hours of work is that in all?`) + SF(rnd), P(...t));
};
const afOver: Gen = (rnd, level) => {
  const more = rnd() < 0.5, one = (up: boolean) => { const t = P(...two(rnd, MID, ["share", "cop"], 1, [0, 0], [0, 0], (F, L) => (up ? F > L * 1.02 && F < L * 1.35 : F < L * 0.98 && F > L * 0.65))); return { t: ex(t), h: how(t) }; };
  const l = re(() => { const l = [one(more), one(!more), one(!more), one(!more)]; return new Set(l.map((x) => x.t)).size === 4 ? l : undefined; });
  return tq(level, form(rnd, `Which sum is ${more ? "greater" : "less"} than 1?`, `Add, then compare with 1. Which sum is ${more ? "more" : "less"} than 1?`), l[0].t, l.slice(1).map((x): TCand => [x.t, x.h]), l[0].h);
};

// ======================= 7.4.1 subtract unlike fractions with strips =======================
const MINUS = (a: R, b: R) => ex(Mi(a, b));
const smRead: Gen = (rnd, level) => {
  const { L, A, B } = strip(rnd, -1, pos), E = (x: number, y: number) => MINUS([x, L], [y, L]);
  return tq(level, form(rnd, "The crossed-out parts are taken away. Which subtraction does the strip show, in simplest form?", "Which subtraction does the strip show? The fractions are in simplest form."), E(A, B), [...shuffled(rnd, ([[A - B, B, "The crossed-out parts belong to the first fraction too."], [L, B, "The first fraction is the shaded part, not the whole strip."], [A, A - B, "That takes away the parts that are left."], [A, B + 1, "Count the crossed-out parts again."]] as [number, number, string][]).filter(([x, y]) => x > y && y !== B || x > y && x !== A).map(([x, y, t]): TCand => [E(x, y), t])), ...(A < L - 1 ? [[E(A + 1, B), "Count the shaded parts again."] as TCand] : []), ...(B > 1 ? [[E(A, B - 1), "Count the crossed-out parts again."] as TCand] : []), ...(A < L - 2 ? [[E(A + 2, B), "Count the shaded parts again."] as TCand] : []), [E(L, B + 1), "The first fraction is the shaded part, not the whole strip."]],
    `The strip has ${L} equal parts: ${A} shaded, ${eqS(A, L)}, and ${B} crossed out, ${eqS(B, L)}.`, bars({ n: L, k: A, x: B }));
};
const smMore: Gen = (rnd, level) => {
  const { a, b, L, A, B } = strip(rnd, -1, pos);
  return calc(rnd, level, form(rnd, `The first strip shows ${S(a)} and the second one ${S(b)}, both cut into ${FN[L]}. How much more is shaded on the first strip? Write it in simplest form.`, `Both strips are cut into ${FN[L]}: they show ${S(a)} and ${S(b)}. What is the difference in simplest form?`), Mi(a, b), "", bars({ n: L, k: A }, { n: L, k: B }));
};
const smTake: Gen = (rnd, level) => {
  const { a, b, L, A } = strip(rnd, -1, pos), N = who(rnd);
  return calc(rnd, level, form(rnd, `The strip is a chocolate bar cut into ${FN[L]}. The shaded part is left. ${N} eats ${S(b)} of the whole bar. What fraction of the bar is left then, in simplest form?`, `The shaded part of the strip is a painted wall. ${N} paints over ${S(b)} of the whole wall in white. What fraction of the wall keeps the old color, in simplest form?`), Mi(a, b), `The shaded part is ${fr(A, L)}. `, bars({ n: L, k: A }));
};
const smGone: Gen = (rnd, level) => {
  const { a, L, A, B } = strip(rnd, -1, pos), c: R = [A - B, L];
  return calc(rnd, level, form(rnd, `${S(a)} − ___ = ${S(c)}. The crossed-out parts show the missing fraction. What is it, in simplest form?`, `The shaded part was ${S(a)} of the strip. After some parts were crossed out, ${S(c)} is left. What fraction was crossed out, in simplest form?`), Mi(a, c), parts(B, L, "crossed out"), bars({ n: L, k: A, x: B }));
};
const smTwo: Gen = (rnd, level) => {
  const rs = line(rnd, [1, -1, -1], 12, [], undefined, [2, 3, 4, 6, 8, 12]), L = lcd(rs), A = (rs[0][0] * L) / rs[0][1];
  return calc(rnd, level, form(rnd, `The strip shows ${S(rs[0])} in ${FN[L]}. Take away ${S(rs[1])} and then ${S(rs[2])} of the strip. What is left, in simplest form?`, `${S(rs[0])} of the strip is shaded. ${S(rs[1])} of the strip and then ${S(rs[2])} of the strip are taken away. How much is left, in simplest form?`), Mi(...(rs as [R, R, R])), "", bars({ n: L, k: A }));
};
const smWhole: Gen = (rnd, level) => {
  const [a, b] = two(rnd, STR, ["mult", "share", "cop"], -1, [1, 1], [0, 0], neg), L = lcm(a[1], b[1]), A = (a[0] * L) / a[1], B = (b[0] * L) / b[1];
  return calc(rnd, level, form(rnd, `The strips show ${S(a)} in ${FN[L]}. Take away ${S(b)}. What is left, in simplest form?`, `Use the strips to subtract ${S(b)} from ${S(a)}. What is the difference in simplest form?`), Mi(a, b), "", bars({ n: L, k: L, x: B - (A - L) }, { n: L, k: A - L, x: A - L }));
};

// ======================= 7.4.2 subtract unlike fractions =======================
const SUB = (rnd: Rnd, ts: T[]) => form(rnd, `Subtract: ${ex(ts)}. What is the difference in simplest form?`, `Find the difference ${ex(ts)}.${SF(rnd)}`);
const sfBig: Gen = (rnd, level) => { const t = Mi(...two(rnd, BIG, ["mult"], -1, [0, 0], [0, 0], pos)); return calc(rnd, level, SUB(rnd, t), t); };
const sfLcd: Gen = (rnd, level) => lcdQ(rnd, level, Mi(...two(rnd, BIG, ["share", "cop"], -1, [0, 0], [0, 0], (F, L) => F > 0 && L <= 40)));
const sfMore: Gen = (rnd, level) => { const [a, b] = two(rnd, BIG, ["share", "cop"], -1, [0, 0], [0, 0], pos); return calc(rnd, level, form(rnd, `How much greater is ${S(a)} than ${S(b)}?`, `How much less is ${S(b)} than ${S(a)}?`) + SF(rnd), Mi(a, b)); };
const SE = ["Worked it out right", "Subtracted the denominators too", "Did not rename the numerators", "Added the fractions"];
const sfErr: Gen = (rnd, level) => {
  const { a, b, L, A, B, N, k, o } = re(() => {
    const [a, b] = two(rnd, BIG, ["share", "cop"], -1, [0, 0], [0, 0], (F, L) => F > 0 && L <= 40), L = lcm(a[1], b[1]), A = (a[0] * L) / a[1], B = (b[0] * L) / b[1], o: R[] = [[A - B, L], [a[0] - b[0], a[1] - b[1]], [a[0] - b[0], L], [A + B, L]];
    return a[0] > b[0] && a[1] - b[1] > 1 && new Set(o.map(S)).size === 4 ? { a, b, L, A, B, o, N: who(rnd), k: int(rnd, 0, 3) } : undefined;
  });
  return errQ(level, `${N} works out ${MINUS(a, b)} and gets ${fr(...o[k])}. ${form(rnd, `What did ${N} do?`, `Which words tell what ${N} did?`)}`, shuffled(rnd, SE.map((x, i): [string, string] => [x, fr(...o[i])])), SE[k], `${MINUS(a, b)} = ${fr(A, L)} − ${fr(B, L)} = ${fr(A - B, L)}.`);
};
const sfStory: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["share", "cop"], -1, [0, 0], [0, 0], pos), [N, M] = pair(rnd);
  return calc(rnd, level, form(rnd, `The water tank of a camper is ${S(a)} full in the morning and ${S(b)} full in the evening. What fraction of the tank was used?`, `${N} has read ${S(a)} of a book, and ${M} has read ${S(b)} of the same book. How much more of the book has ${N} read?`, `A phone battery is ${S(a)} full. After a video call it is ${S(b)} full. What fraction of the battery did the call use?`) + SF(rnd), Mi(a, b));
};
const sfWhich: Gen = (rnd, level) => {
  const one = () => { const t = Mi(...two(rnd, MID, ["share", "cop", "mult"], -1, [0, 0], [0, 0], pos)); return { t: ex(t), s: sum(t), h: how(t) }; };
  const l = re(() => { const l = [one(), one(), one(), one()]; return red(l[0].s)[1] <= 12 && new Set(l.map((x) => S(x.s))).size === 4 && l.every((x) => Math.abs(v(x.s) - v(l[0].s)) < 0.3) ? l : undefined; });
  return tq(level, form(rnd, `Which difference is equal to ${S(l[0].s)}?`, `Subtract. Which difference is ${S(l[0].s)} in simplest form?`), l[0].t, l.slice(1).map((x): TCand => [x.t, x.h]), l[0].h);
};

// ======================= 7.5.1 add and subtract fractions =======================
const BL = (rnd: Rnd) => form(rnd, "Which fraction goes in the blank, in simplest form?", "What is the missing fraction in simplest form?");
const asAdd: Gen = (rnd, level) => { const [c, a] = two(rnd, BIG, ["mult", "share"], -1, [0, 0], [0, 0], pos); return calc(rnd, level, `${S(a)} + ___ = ${S(c)}. ${BL(rnd)}`, Mi(c, a), "Subtract to find a missing addend: "); };
const asStart: Gen = (rnd, level) => { const [a, b] = two(rnd, BIG, ["mult", "share"], 1, [0, 0], [0, 0], lt); return calc(rnd, level, `___ − ${S(a)} = ${S(b)}. ${BL(rnd)}`, P(b, a), "Add back what was taken away: "); };
const asGone: Gen = (rnd, level) => { const [a, c] = two(rnd, BIG, ["cop", "share"], -1, [0, 0], [0, 0], pos); return calc(rnd, level, `${S(a)} − ___ = ${S(c)}. ${BL(rnd)}`, Mi(a, c), "The missing number is the difference: "); };
const REST = [["mural", "blue", "red", "yellow"], ["flag", "green", "white", "blue"], ["quilt", "red", "green", "white"]];
const asRest: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [0, 0], [0, 0], lt), [t, x, y, z] = pick(rnd, REST), s = sum(P(a, b)), one: R = [1, 1];
  return vq(level, form(rnd, `${S(a)} of a ${t} is ${x} and ${S(b)} of it is ${y}. The rest is ${z}. What fraction of the ${t} is ${z}?`, `A ${t} has three colors: ${S(a)} is ${x}, ${S(b)} is ${y} and the rest is ${z}. How much of the ${t} is ${z}?`) + SF(rnd), S(sum([[one, 1], [s, -1]])),
    shuffled(rnd, [[S(s), `That is the ${x} and the ${y} part together.`], [S(sum(Mi(one, a))), `The ${y} part must be taken away too.`], [S(sum(Mi(one, b))), `The ${x} part must be taken away too.`], [S([a[1] + b[1] - a[0] - b[0], a[1] + b[1]]), "The first two parts were added across, numerators and denominators."]] as TCand[]), `${how(P(a, b))} The rest is 1 − ${S(s)} = ${S(sum(Mi(one, s)))}.`);
};
const asTrue: Gen = (rnd, level) => {
  const mkE = (kind: number) => { const op = pick(rnd, [1, -1] as const), t = two(rnd, MID, ["cop", "share"], op, [0, 0], [0, 0], op > 0 ? lt : pos), ts: T[] = [[t[0], 1], [t[1], op]], s = sum(ts), L = s[1]; const w: R = kind === 0 ? s : kind === 1 ? [op > 0 ? t[0][0] + t[1][0] : Math.abs(t[0][0] - t[1][0]), op > 0 ? t[0][1] + t[1][1] : Math.abs(t[0][1] - t[1][1])] : kind === 2 ? [Math.abs(t[0][0] + op * t[1][0]), L] : [s[0] + pick(rnd, s[0] > 2 ? [1, -1, 2] : [1, 2]), L]; return { t: `${ex(ts)} = ${w[1] && w[0] > 0 ? S(w) : ""}`, ok: w[1] > 0 && w[0] > 0 && w[0] < w[1] && (kind === 0 || (Math.abs(v(w) - v(s)) > 1e-9 && t.every((x) => Math.abs(v(w) - v(x)) > 1e-9))), h: how(ts) }; };
  const l = re(() => { const l = [0, 1, 2, 3].map((k) => re(() => { const e = mkE(k); return e.ok ? e : undefined; })); return new Set(l.map((e) => e.t)).size === 4 ? l : undefined; });
  return tq(level, form(rnd, "Which equation is true? Work out each side.", "Only one of these equations is right. Which one?"), l[0].t, l.slice(1).map((x): TCand => [x.t, `It is wrong: ${x.h}`]), l[0].h);
};
const SG = ["+ and +", "+ and −", "− and +", "− and −"], SV: [1 | -1, 1 | -1][] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const signs = (rnd: Rnd, level: Level, f: () => R[]): Question => {
  const { rs, k } = re(() => { const rs = f(), k = int(rnd, 1, 2), vs = SV.map(([p, q]) => v(sum([[rs[0], 1], [rs[1], p], [rs[2], q]]))); return vs[k] > 0 && (k !== 2 || v(rs[0]) > v(rs[1])) && new Set(vs.map((x) => x.toFixed(6))).size === 4 ? { rs, k } : undefined; });
  const T = (i: number): T[] => [[rs[0], 1], [rs[1], SV[i][0]], [rs[2], SV[i][1]]], q = `${S(rs[0])} ☐ ${S(rs[1])} ☐ ${S(rs[2])} = ${S(sum(T(k)))}`;
  return tq(level, form(rnd, `${q}. Which signs go in the boxes, in this order?`, `Put + or − in each box: ${q}. Which signs make it true, in this order?`), SG[k], shuffled(rnd, [0, 1, 2, 3].filter((i) => i !== k)).map((i): TCand => [SG[i], v(sum(T(i))) > 0 ? `That gives ${S(sum(T(i)))}.` : "That takes away more than there is."]), how(T(k)));
};
const asSigns: Gen = (rnd, level) => signs(rnd, level, () => line(rnd, [1, pick(rnd, [1, -1] as const), 1], 36));

// ======================= 7.5.2 add three or more fractions =======================
const t3Low: Gen = (rnd, level) => { const t = P(...line(rnd, [1, 1, 1], 40, [], (s) => v(s) < 1)); return calc(rnd, level, ADD(rnd, t), t); };
const t3Lcd: Gen = (rnd, level) => lcdQ(rnd, level, P(...line(rnd, [1, 1, 1], 40)));
const t3Past: Gen = (rnd, level) => { const t = P(...line(rnd, [1, 1, 1], 60, [], (s) => v(s) > 1)); return calc(rnd, level, form(rnd, `Add: ${ex(t)}. What is the sum, as a mixed number in simplest form?`, `Find ${ex(t)}. Write the sum as a mixed number in simplest form.`), t); };
const t4Whole: Gen = (rnd, level) => {
  const n = pick(rnd, [5, 7, 8, 9, 10, 11, 12]), a = top(rnd, n), [b, d] = two(rnd, STR, ["mult", "share", "cop"], 1, [0, 0], [0, 0], lt), s = sum(P([1, 1], b, d)), x: R = [a, n], y: R = [n - a, n], L = lcm(b[1], d[1]);
  return vq(level, form(rnd, `Look for two fractions that make a whole. What is ${ex(P(x, b, y, d))} in simplest form?`, `Change the order to make it easy: ${ex(P(x, b, y, d))}. What is the sum in simplest form?`), S(s),
    [...shuffled(rnd, [[S(sum(P(b, d))), `${S(x)} and ${S(y)} make a whole, and it was left out.`], [S(sum(P([1, 1], b))), `${S(d)} was left out.`], [S(sum(P([1, 1], d))), `${S(b)} was left out.`], [S([L + b[0] + d[0], L]), "The numerators of the other two fractions were not renamed."]] as TCand[]), [S([s[0] + 1, s[1]]), `That is ${fr(1, s[1])} too much.`]], `${S(x)} + ${S(y)} = 1, and ${how(P(b, d)).replace(/\.$/, "")}: in all ${S(s)}.`);
};
const t3Miss: Gen = (rnd, level) => {
  const [a, b] = two(rnd, MID, ["cop", "share"], 1, [0, 0], [0, 0], lt), W = pick(rnd, [1, 1, 2]), s = sum(P(a, b)), w: R = [W, 1];
  return vq(level, `${ex(P(a, b))} + ___ = ${W}. ${form(rnd, "Which number goes in the blank, in simplest form?", "What is the missing number in simplest form?")}`, S(sum(Mi(w, s))),
    [...shuffled(rnd, [[S(s), "That is the sum of the first two fractions."], [S(sum(Mi(w, a))), `${S(b)} must be taken away too.`], [S(sum(Mi(w, b))), `${S(a)} must be taken away too.`], [S([W * (a[1] + b[1]) - a[0] - b[0], a[1] + b[1]]), "The first two fractions were added across, numerators and denominators."]] as TCand[])], `${how(P(a, b))} Then ${W} − ${S(s)} = ${S(sum(Mi(w, s)))}.`);
};
const t4All: Gen = (rnd, level) => { const t = P(...line(rnd, [1, 1, 1, 1], 60, [], (s) => v(s) > 1, [2, 3, 4, 5, 6, 8, 10, 12])); return calc(rnd, level, form(rnd, `Add all four: ${ex(t)}. What is the sum in simplest form?`, `Find the sum of four fractions: ${ex(t)}.${SF(rnd)}`), t); };

// ======================= 7.5.3 add or subtract three fractions =======================
const WO = (rnd: Rnd, ts: T[]) => form(rnd, `Work from left to right: ${ex(ts)}. What is it in simplest form?`, `Find the value of ${ex(ts)}.${SF(rnd)}`);
const a3: (sg: (1 | -1)[], hi: number) => Gen = (sg, hi) => (rnd, level) => { const t = line(rnd, sg, hi, [], (s) => v(s) < 1 || hi > 36).map((r, i): T => [r, sg[i]]); return calc(rnd, level, WO(rnd, t), t); };
const a3Par: Gen = (rnd, level) => {
  const [a, b, c] = line(rnd, [1, -1, -1], 40), t = Mi(a, b, c), q = `${S(a)} − (${ex(P(b, c))})`, s = sum(P(b, c));
  return calc(rnd, level, form(rnd, `Do the parentheses first: ${q}. What is it in simplest form?`, `Find the value of ${q}.${SF(rnd)}`), t, `${how(P(b, c))} Then ${S(a)} − ${S(s)} = ${S(sum(t))}. Or take both away: `, {}, [[S(sum([[a, 1], [b, -1], [c, 1]])), `${S(c)} is in the parentheses: it is taken away too.`]]);
};
const a3Start: Gen = (rnd, level) => {
  const rs = line(rnd, [1, 1, 1], 40), [d, b, c] = rs;
  return calc(rnd, level, `___ − ${S(b)} − ${S(c)} = ${S(d)}. ${form(rnd, "Which number goes in the blank, in simplest form?", "What is the missing number in simplest form?")}`, P(d, b, c), "Add back both numbers: ");
};
const a3Diff: Gen = (rnd, level) => {
  const [a, b, c] = line(rnd, [1, 1, -1], 40);
  return calc(rnd, level, form(rnd, `How much greater is the sum of ${S(a)} and ${S(b)} than ${S(c)}?`, `Add ${S(a)} and ${S(b)}. Then subtract ${S(c)} from the sum. What do you get?`) + SF(rnd), [[a, 1], [b, 1], [c, -1]]);
};

// ======================= 7.5.4 three or more fractions: word problems =======================
const LD = [2, 3, 4, 5, 6, 8, 10, 12];
const w3Hours: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 30, [], (s) => v(s) > 1, LD), N = who(rnd), [a, b, c] = t.map(S);
  return calc(rnd, level, form(rnd, `${N} reads for ${a} hour, draws for ${b} hour and plays chess for ${c} hour. How many hours is that in all?`, `${N}'s team warms up for ${a} hour, practices passes for ${b} hour and plays a match for ${c} hour. How many hours does the training last?`) + SF(rnd), P(...t));
};
const w3Part: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 30, [], (s) => v(s) < 1, LD), N = who(rnd), [a, b, c] = t.map(S);
  return calc(rnd, level, form(rnd, `${N} paints ${a} of a fence on Friday, ${b} of it on Saturday and ${c} of it on Sunday. What fraction of the fence is painted?`, `A class plants ${a} of its garden with beans, ${b} with carrots and ${c} with onions. What fraction of the garden is planted?`) + SF(rnd), P(...t));
};
const w3Left: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 30, [], (s) => v(s) < 1, LD), N = who(rnd), [a, b, c] = t.map(S), s = sum(P(...t)), one: R = [1, 1];
  return vq(level, form(rnd, `${N} spends ${a} of the pocket money on a book, ${b} on a snack and ${c} on a ticket. What fraction of the money is left?`, `In a school choir ${a} of the children are in Grade 3, ${b} in Grade 4 and ${c} in Grade 5. The others are in Grade 6. What fraction of the choir is in Grade 6?`) + SF(rnd), S(sum(Mi(one, s))),
    [...shuffled(rnd, [[S(s), "That is the sum of the three parts, not the rest."], [S(sum(Mi(one, t[0], t[1]))), `${c} was left out.`], [S(sum(Mi(one, t[1], t[2]))), `${a} was left out.`]] as TCand[]), [S([s[1] - s[0] + 1, s[1]]), `That is ${fr(1, s[1])} too much.`], [S([s[1] - s[0] + 2, s[1]]), `That is ${S([2, s[1]])} too much.`], [S([s[1] - s[0] + 3, s[1]]), `That is ${S([3, s[1]])} too much.`]], `${how(P(...t))} The rest is 1 − ${S(s)} = ${S(sum(Mi(one, s)))}.`);
};
const w3Same: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 40, [], (s) => v(s) > 1, LD), [a, b, c] = t.map(S);
  return calc(rnd, level, form(rnd, `After a party there is ${a} of a cheese pizza, ${b} of a tomato pizza and ${c} of a mushroom pizza left. The pizzas have the same size. How many pizzas are left in all?`, `Three jars of the same size are ${a}, ${b} and ${c} full of paint. How many full jars of paint is that in all?`) + SF(rnd), P(...t));
};
const w4Days: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1, 1], 60, [], (s) => v(s) > 1, LD), N = who(rnd), [a, b, c, d] = t.map(S);
  return calc(rnd, level, form(rnd, `${N} practices the guitar for ${a} hour on Monday, ${b} hour on Tuesday, ${c} hour on Thursday and ${d} hour on Friday. How many hours does ${N} practice that week?`, `A bus trip has four parts: ${a} hour, ${b} hour, ${c} hour and ${d} hour. How many hours does ${N} ride in all?`) + SF(rnd), P(...t));
};
const w3Goal: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 30, [], undefined, LD), N = who(rnd), [a, b, c] = t.map(S), s = sum(P(...t)), G = Math.ceil(v(s)) + int(rnd, 0, 1), g: R = [G, 1];
  return vq(level, form(rnd, `${N} wants to help in the library for ${G} hour${G > 1 ? "s" : ""} this week. So far it was ${a} hour, ${b} hour and ${c} hour. How many more hours does ${N} need?`, `A craft needs ${G} sheet${G > 1 ? "s" : ""} of gold paper. ${N} has pieces of ${a} sheet, ${b} sheet and ${c} sheet. How much more paper does ${N} need, in sheets?`) + SF(rnd), S(sum(Mi(g, s))),
    [...shuffled(rnd, [[S(s), "That is what there is already."], [S(sum(Mi(g, t[0], t[1]))), `${c} was left out.`], [S(sum(Mi(g, t[1], t[2]))), `${a} was left out.`]] as TCand[]), [S([(G + 1) * s[1] - s[0], s[1]]), "That is one whole too many."], [S([G * s[1] - s[0] + 1, s[1]]), `That is ${fr(1, s[1])} too much.`]], `${how(P(...t))} Then ${G} − ${S(s)} = ${S(sum(Mi(g, s)))}.`);
};

// ======================= 7.6.1 estimate sums and differences of mixed numbers =======================
/** a mixed number close to a whole number of halves */
const cm2 = (rnd: Rnd, h: number): R => { const n = close(rnd, h % 2 ? 1 : pick(rnd, [0, 2]), 7, 16), up = h % 2 === 0 && v(n) > 0.5; return mk(Math.floor(h / 2) - (up ? 1 : 0), n); };
const near = (r: R, h: number) => `${S(r)} is close to ${bs(h)}`;
const eWhole = (op: 1 | -1): Gen => (rnd, level) => {
  const [i, j] = re(() => { const i = int(rnd, 4, 15), j = int(rnd, 2, 12); return op > 0 || i - j > 1 ? [i, j] : undefined; }), a = cm2(rnd, 2 * i), b = cm2(rnd, 2 * j), A = i + op * j, ts: T[] = [[a, 1], [b, op]], f = wp(a) + op * wp(b);
  return nq(level, form(rnd, `Round each number to the nearest whole number to estimate ${ex(ts)}. What is the estimate?`, `About how much is ${ex(ts)}? Round both numbers to the nearest whole number first.`), A, [[f, "That uses the whole numbers and does not look at the fractions."], [i - op * j, op > 0 ? "That subtracts instead of adding." : "That adds instead of subtracting."]], `${near(a, 2 * i)} and ${near(b, 2 * j)}: ${i} ${op > 0 ? "+" : "−"} ${j} = ${A}.`);
};
const eHalf: Gen = (rnd, level) => {
  const op = pick(rnd, [1, -1] as const), [i, j] = re(() => { const i = int(rnd, 5, 17), j = int(rnd, 3, 12); return (i + j) % 2 && i - j > 1 ? [i, j] : undefined; }), a = cm2(rnd, i), b = cm2(rnd, j), A = i + op * j, ts: T[] = [[a, 1], [b, op]];
  const o = shuffled(rnd, [1, -1, 2, -2, 3]).filter((k) => A + k > 0).slice(0, 3);
  return tq(level, form(rnd, `Round each number to the nearest half or whole number. About how much is ${ex(ts)}?`, `Estimate ${ex(ts)}: round each number to the nearest half or whole number first. What is the estimate?`), bs(A), o.map((k): TCand => [bs(A + k), `That is ${bs(Math.abs(k))} too ${k > 0 ? "much" : "little"}.`]), `${near(a, i)} and ${near(b, j)}: ${bs(i)} ${op > 0 ? "+" : "−"} ${bs(j)} = ${bs(A)}.`);
};
const eBetween: Gen = (rnd, level) => {
  const [a, b] = two(rnd, MID, ["cop", "share"], 1, [2, 12], [2, 12]), s = sum(P(a, b)), W = Math.floor(v(s)), O = (x: number) => `${x} and ${x + 1}`, past = W > wp(a) + wp(b);
  return tq(level, form(rnd, `The sum ${PLUS(a, b)} is between two whole numbers. Which ones?`, `Without adding exactly: ${PLUS(a, b)} is between which two whole numbers?`), O(W), shuffled(rnd, [[O(W - 1), past ? "The two fractions together make more than 1." : "The whole numbers alone make more."], [O(W + 1), past ? "The two fractions together make less than 2." : "The two fractions together make less than 1."], [O(W + 2), "That is too much: add the whole numbers first."]] as TCand[]), `The whole numbers make ${wp(a) + wp(b)}, and the fractions together make ${past ? "more" : "less"} than 1.`);
};
const eCould: Gen = (rnd, level) => {
  const op = pick(rnd, [1, -1] as const), [a, b] = two(rnd, MID, ["cop", "share"], op, op > 0 ? [3, 12] : [8, 16], op > 0 ? [3, 12] : [2, 5]), ts: T[] = [[a, 1], [b, op]], s = sum(ts), L = s[1], alt = (d: number): string => { const n = pick(rnd, [5, 7, 8, 9, 11, 12]); return S(mk(Math.floor(v(s)) + d, [top(rnd, n), n])); };
  return tq(level, form(rnd, `Estimate first. Only one of these can be the exact answer to ${ex(ts)}. Which one?`, `One of these is ${ex(ts)}. Use an estimate to find it. Which one is it?`), S(s), shuffled(rnd, [-4, -3, 3, 4, 5].filter((d) => Math.floor(v(s)) + d > 0)).slice(0, 3).map((d): TCand => [alt(d), `That is too ${d > 0 ? "much" : "little"} for an answer close to ${Math.round(v(a)) + op * Math.round(v(b))}.`]), `The estimate is ${Math.round(v(a))} ${op > 0 ? "+" : "−"} ${Math.round(v(b))} = ${Math.round(v(a)) + op * Math.round(v(b))}. Exactly: ${how(ts)}${L ? "" : ""}`);
};
const eStory: Gen = (rnd, level) => {
  const w = [int(rnd, 3, 8), int(rnd, 2, 7), int(rnd, 2, 6)], m = w.map((x) => cm2(rnd, 2 * x)), N = who(rnd), A = w[0] + w[1] + w[2], [a, b, c] = m.map(S);
  return nq(level, form(rnd, `A bakery uses ${a} bags of flour on Friday, ${b} bags on Saturday and ${c} bags on Sunday. Round each number to the nearest whole number. About how many bags is that in all?`, `${N} works in the garden for ${a} hours in April, ${b} hours in May and ${c} hours in June. Round each number to the nearest whole number. About how many hours is that in all?`), A, [[w[0] + w[1], `${c} was left out.`], [m.reduce((x, r) => x + wp(r), 0), "That uses the whole numbers and does not look at the fractions."]], `${m.map((r, i) => near(r, 2 * w[i])).join(", ")}: ${w.join(" + ")} = ${A}.`);
};

// ======================= 7.7.1 add mixed numbers with like denominators, with strips =======================
/** strips for a whole number of strips and k more parts */
const full = (r: R, second = false): FBar[] => { const [t, n] = r; return Array.from({ length: Math.ceil(t / n) }, (_, i) => { const k = Math.min(n, t - i * n); return second ? { n, k: 0, k2: k } : { n, k }; }); };
const PD = [4, 5, 6, 8, 9, 10], LK = [8, 9, 10, 12, 14, 15, 16, 18, 20];
const mlBars: Gen = (rnd, level) => {
  const [a, b] = like(rnd, PD, 1, [1, 2], [1, 1], (F, n) => F < n && red1(F, n));
  return calc(rnd, level, form(rnd, "The blue strips show one number and the orange strips another. What is the sum in simplest form?", `The strips show ${PLUS(a, b)}. What is the sum in simplest form?`), P(a, b), "Add the whole strips, then the parts: ", bars(...full(a), ...full(b, true)));
};
const mlEasy: Gen = (rnd, level) => { const t = P(...like(rnd, LK, 1, [3, 12], [2, 9], (F, n) => F < n && red1(F, n))); return calc(rnd, level, ADD(rnd, t), t); };
const mlRead: Gen = (rnd, level) => {
  const [a, b] = like(rnd, PD, 1, [1, 1], [1, 1], gt), n = a[1], E = (x: number, y: number) => `${mxn(x, n)} + ${mxn(y, n)}`, [x, y] = [a[0], b[0]];
  const c: [number, number, string][] = [[x - n, y - n, "The full strips were left out."], [2 * n - x + n, y, "The parts of the blue strip that are not colored were counted."], [x, 2 * n - y + n, "The parts of the orange strip that are not colored were counted."], [x - n, y, "One full blue strip was left out."], [x, y - n, "One full orange strip was left out."]];
  return tq(level, form(rnd, "Which addition do the blue and orange strips show?", "Blue strips and orange strips are added. Which addition is it?"), E(x, y), shuffled(rnd, c.filter(([p, q]) => p !== x || q !== y)).map(([p, q, t]): TCand => [E(p, q), t]), `Blue: 1 full strip and ${fr(x - n, n)}. Orange: 1 full strip and ${fr(y - n, n)}.`, bars(...full(a), ...full(b, true)));
};
const mlRen: Gen = (rnd, level) => { const t = P(...like(rnd, LK, 1, [5, 19], [4, 15], (F, n) => F > n && red1(F, n))); return calc(rnd, level, ADD(rnd, t), t); };
const mlThree: Gen = (rnd, level) => {
  const n = pick(rnd, [9, 10, 12, 14, 15, 18, 20]), rs = re(() => { const l = [0, 1, 2].map((): R => mk(int(rnd, 2, 9), [top(rnd, n), n])), F = l.reduce((x, r) => x + (r[0] % n), 0); return F > n && F % n && red1(F, n) ? l : undefined; }), t = P(...rs);
  return calc(rnd, level, ADD(rnd, t), t);
};
const mlStory: Gen = (rnd, level) => {
  const [a, b] = like(rnd, [4, 6, 8, 10, 12], 1, [2, 6], [2, 5], (F, n) => F > n), N = who(rnd), n = a[1], c: R = mk(int(rnd, 1, 2), [top(rnd, n), n]), t = P(a, b, c);
  if (sum(t)[0] % n === 0) return mlStory(rnd, level);
  return calc(rnd, level, form(rnd, `A theater group practices for ${hr(a)} on Friday, ${hr(b)} on Saturday and ${hr(c)} on Sunday. How many hours does it practice in all?`, `${N} fills ${S(a)} pages of a sketchbook in May, ${S(b)} pages in June and ${S(c)} pages in July. How many pages are filled in all?`) + SF(rnd), t);
};

// ======================= 7.8.1 add mixed numbers with unlike denominators =======================
const xaEasy: Gen = (rnd, level) => { const t = P(...two(rnd, BIG, ["mult", "share"], 1, [4, 15], [3, 12], (F, L) => F < L && L <= 40)); return calc(rnd, level, ADD(rnd, t), t); };
const xaLcd: Gen = (rnd, level) => lcdQ(rnd, level, P(...two(rnd, MID, ["cop", "share"], 1, [2, 9], [2, 9])));
const xaPast: Gen = (rnd, level) => { const t = P(...two(rnd, BIG, ["share", "cop"], 1, [4, 15], [3, 12], (F, L) => F > L && L <= 40)); return calc(rnd, level, ADD(rnd, t), t); };
const xaFix: Gen = (rnd, level) => {
  const [a, b] = two(rnd, MID, ["share", "cop"], 1, [2, 9], [2, 9], gt), L = lcm(a[1], b[1]), W = wp(a) + wp(b), s = sum(P(a, b)), F = s[0] - W * L, N = who(rnd);
  return vq(level, form(rnd, `${N} adds ${PLUS(a, b)} and gets ${W} ${fr(F, L)}. How should ${N} write this sum in simplest form?`, `${PLUS(a, b)} = ${W} ${fr(F, L)}. The fraction is greater than 1. What is the sum in simplest form?`), S(s),
    [...shuffled(rnd, [[S(mk(W, [F - L, L])), "The fraction makes one more whole, and it was left out."], [S(mk(W + 2, [F - L, L])), "That is one whole too many."], [S([(W + 1) * L + 2 * L - F, L]), `${fr(F, L)} is ${fr(L, L)} and ${fr(F - L, L)}.`]] as TCand[]), [S([s[0] + 1, L]), `That is ${fr(1, L)} too much.`], [S([s[0] + 2, L]), `That is ${S([2, L])} too much.`]], `${fr(F, L)} = 1 ${fr(F - L, L)}, so ${W} ${fr(F, L)} = ${mxn(s[0], L)}${mxn(s[0], L) === S(s) ? "" : ` = ${S(s)}`}.`);
};
const xaBack: Gen = (rnd, level) => { const [a, b] = two(rnd, MID, ["share", "cop"], 1, [3, 14], [3, 12], gt); return calc(rnd, level, form(rnd, `A number minus ${S(a)} is ${S(b)}. What is the number in simplest form?`, `${S(b)} is left after ${S(a)} is taken away. What was the number at the start, in simplest form?`), P(b, a), "Add back what was taken away: "); };
const xaStory: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 30, [[1, 4], [1, 4], [0, 2]], undefined, LD), N = who(rnd), [a, b, c] = t;
  return calc(rnd, level, form(rnd, `${N} hikes to a lake in ${hr(a)}, rests there for ${hr(b)} and hikes back in ${hr(c)}. How many hours is ${N} away?`, `A tailor sews a coat in ${hr(a)}, a dress in ${hr(b)} and a scarf in ${hr(c)}. How many hours of work is that?`) + SF(rnd), P(...t));
};

// ======================= 7.9.1 subtract mixed numbers with like denominators, with strips =======================
/** strips for a, with the last b parts crossed out */
const crossed = (a: R, b: number): FBar[] => { const l = full(a); let x = b; for (let i = l.length - 1; i >= 0 && x > 0; i--) { const c = Math.min(x, l[i].k); l[i] = { ...l[i], x: c }; x -= c; } return l; };
const lsBars: Gen = (rnd, level) => {
  const [a, b] = re(() => { const [a, b] = like(rnd, PD, -1, [2, 2], [0, 1], (F, n) => red1(F, n)); return v(a) - v(b) > 0.5 ? [a, b] : undefined; });
  return calc(rnd, level, form(rnd, `The strips show ${MINUS(a, b)}. What is left, in simplest form?`, `The strips show ${S(a)}, and ${S(b)} is crossed out. What is the difference in simplest form?`), Mi(a, b), "", bars(...crossed(a, b[0])));
};
const lsEasy: Gen = (rnd, level) => { const t = Mi(...like(rnd, LK, -1, [8, 20], [2, 7], (F, n) => F > 0 && red1(F, n))); return calc(rnd, level, SUB(rnd, t), t); };
const lsRead: Gen = (rnd, level) => {
  const [a, b] = like(rnd, PD, -1, [2, 2], [0, 1], neg), n = a[1], E = (x: number, y: number) => `${mxn(x, n)} − ${mxn(y, n)}`, [x, y] = [a[0], b[0]], c: [number, number, string][] = [[x - y, y, "The crossed-out parts belong to the first number too."], [x, x - y, "That takes away what is left."], [3 * n, y, "The parts that are not colored were counted too."], [x, y + 1, "Count the crossed-out parts again."], [x - n, y, "One full strip was left out."]];
  return tq(level, form(rnd, "Which subtraction do the strips show?", "The crossed-out parts are taken away. Which subtraction is it?"), E(x, y), [...shuffled(rnd, c.filter(([p, q]) => p > q && (p !== x || q !== y) && p % n && q % n)).map(([p, q, t]): TCand => [E(p, q), t]), ...[2, 3, 4].filter((d) => (y + d) % n && y + d < x).map((d): TCand => [E(x, y + d), "Count the crossed-out parts again."]), ...[1, 2].filter((d) => y > d && (y - d) % n).map((d): TCand => [E(x, y - d), "Count the crossed-out parts again."])], `The strips show ${mxn(x, n)}, and ${y} parts, ${mxn(y, n)}, are crossed out.`, bars(...crossed(a, y)));
};
const lsRen: Gen = (rnd, level) => { const t = Mi(...like(rnd, LK, -1, [9, 24], [2, 7], (F, n) => F < 0 && red1(F, n))); return calc(rnd, level, SUB(rnd, t), t); };
const lsWhole: Gen = (rnd, level) => {
  const [a, b] = like(rnd, LK, 1, [1, 5], [1, 5], () => true), W = Math.ceil(v(sum(P(a, b)))) + int(rnd, 1, 6), t = Mi([W, 1], a, b);
  return calc(rnd, level, form(rnd, `Work from left to right: ${ex(t)}. What is it in simplest form?`, `Take ${S(a)} and then ${S(b)} away from ${W}. What is left, in simplest form?`), t);
};
const lsStory: Gen = (rnd, level) => {
  const [a, b] = like(rnd, [4, 6, 8, 10, 12], -1, [6, 12], [2, 4], (F) => F < 0), n = a[1], c: R = mk(1, [top(rnd, n), n]), N = who(rnd), t = Mi(a, b, c);
  if (sum(t)[0] % n === 0 || sum(t)[0] < 1) return lsStory(rnd, level);
  return calc(rnd, level, form(rnd, `A baker has ${S(a)} trays of rolls. ${S(b)} trays are sold in the morning and ${S(c)} trays at noon. How many trays are left?`, `${N} has ${S(a)} hours for a school project. ${N} uses ${S(b)} hours for reading and ${S(c)} hours for drawing. How many hours are left?`) + SF(rnd), t);
};

// ======================= 7.10.1 subtract mixed numbers with unlike denominators =======================
const xsEasy: Gen = (rnd, level) => { const t = Mi(...two(rnd, BIG, ["mult", "share"], -1, [8, 20], [2, 7], (F, L) => F > 0 && L <= 40)); return calc(rnd, level, SUB(rnd, t), t); };
const xsStep: Gen = (rnd, level) => {
  const [a, b] = two(rnd, MID, ["mult", "share"], -1, [4, 12], [1, 3], neg), L = lcm(a[1], b[1]), W = wp(a), A = (fp(a)[0] * L) / a[1], O = (w: number, t: number) => `${w} ${fr(t, L)}`;
  return tq(level, form(rnd, `To find ${MINUS(a, b)}, rename ${S(a)} with one whole as ${fr(L, L)}. What do you get?`, `${MINUS(a, b)}: which number is ${S(a)}, ready for subtracting ${S(b)}?`), O(W - 1, L + A), shuffled(rnd, [[O(W, L + A), `One whole was used, so ${W - 1} wholes are left.`], [O(W - 1, A), `One whole is ${fr(L, L)}: add it to ${fr(A, L)}.`], [O(W - 1, 10 + A), `One whole is ${fr(L, L)}, not ${fr(10, L)}.`], [O(W - 1, L - A), `Add ${fr(L, L)} to ${fr(A, L)}; do not subtract.`]].filter(([o]) => o !== O(W - 1, L + A)) as TCand[]).concat([[O(W - 1, L + A + 1), `${fr(L, L)} and ${fr(A, L)} are ${fr(L + A, L)}.`]]), `${S(a)} = ${O(W, A)}, and one whole is ${fr(L, L)}: ${O(W - 1, L + A)}.`);
};
const xsRen: Gen = (rnd, level) => { const t = Mi(...two(rnd, BIG, ["share", "cop"], -1, [8, 20], [2, 7], (F, L) => F < 0 && L <= 40)); return calc(rnd, level, SUB(rnd, t), t); };
const xsGone: Gen = (rnd, level) => { const [a, c] = two(rnd, MID, ["share", "cop"], -1, [7, 15], [2, 6], neg); return calc(rnd, level, form(rnd, `${S(a)} minus a number is ${S(c)}. What is the number in simplest form?`, `Which number must be taken away from ${S(a)} to leave ${S(c)}? Write it in simplest form.`), Mi(a, c), "The missing number is the difference: "); };
const XE = ["Worked it out right", "Turned the two fractions around", "Kept the whole that was renamed", "Added the numbers"];
const xsErr: Gen = (rnd, level) => {
  const [a, b] = re(() => { const [a, b] = two(rnd, MID, ["share", "cop"], -1, [6, 14], [2, 4], neg), s = sum(Mi(a, b)), L = s[1]; return (s[0] % L) * 2 !== L ? [a, b] : undefined; }), s = sum(Mi(a, b)), L = s[1], o: R[] = [s, mk(Math.floor(s[0] / L) + 1, [L - (s[0] % L), L]), [s[0] + L, L], sum(P(a, b))], k = int(rnd, 0, 3), N = who(rnd);
  return errQ(level, `${N} works out ${MINUS(a, b)} and gets ${S(o[k])}. ${form(rnd, `What did ${N} do?`, `Which words tell what ${N} did?`)}`, shuffled(rnd, XE.map((x, i): [string, string] => [x, S(o[i])])), XE[k], how(Mi(a, b)));
};
const xsStory: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["share", "cop"], -1, [4, 9], [1, 3], neg), [N, M] = pair(rnd);
  return calc(rnd, level, form(rnd, `${N}'s flight takes ${hr(a)} and ${M}'s flight takes ${hr(b)}. How many hours longer is ${N}'s flight?`, `A museum tour takes ${hr(b)}. The class has ${hr(a)} at the museum. How many hours are left for the rest?`, `${N} has ${S(a)} packs of clay and uses ${S(b)} packs for a model. How many packs are left?`) + SF(rnd), Mi(a, b));
};

// ======================= 7.11.1 add and subtract mixed numbers =======================
const yAdd: Gen = (rnd, level) => { const t = P(...two(rnd, BIG, ["share", "cop"], 1, [11, 29], [8, 19], (F, L) => F > L && L <= 48)); return calc(rnd, level, ADD(rnd, t), t); };
const ySub: Gen = (rnd, level) => { const t = Mi(...two(rnd, BIG, ["share", "cop"], -1, [16, 32], [7, 14], (F, L) => F < 0 && L <= 48)); return calc(rnd, level, SUB(rnd, t), t); };
const yThree: Gen = (rnd, level) => { const sg = pick(rnd, [[1, 1, -1], [1, -1, 1]] as (1 | -1)[][]), t = line(rnd, sg, 40, [[5, 12], [2, 4], [1, 3]]).map((r, i): T => [r, sg[i]]); return calc(rnd, level, WO(rnd, t), t); };
const yMore: Gen = (rnd, level) => { const [a, b] = two(rnd, MID, ["share", "cop"], -1, [9, 18], [3, 8], neg); return calc(rnd, level, form(rnd, `How much greater is ${S(a)} than ${S(b)}?`, `What must be added to ${S(b)} to get ${S(a)}?`) + SF(rnd), Mi(a, b)); };
const yPar: Gen = (rnd, level) => {
  const [a, b, c] = line(rnd, [1, -1, -1], 40, [[9, 16], [1, 4], [1, 4]]), t = Mi(a, b, c), q = `${S(a)} − (${ex(P(b, c))})`, s = sum(P(b, c));
  return calc(rnd, level, form(rnd, `Do the parentheses first: ${q}. What is it in simplest form?`, `Find the value of ${q}.${SF(rnd)}`), t, `${how(P(b, c))} Then take it away: ${S(a)} − ${S(s)} = ${S(sum(t))}. Or take away one after the other: `, {}, [[S(sum([[a, 1], [b, -1], [c, 1]])), `${S(c)} is in the parentheses: it is taken away too.`]]);
};
const ySigns: Gen = (rnd, level) => signs(rnd, level, () => line(rnd, [1, -1, -1], 24, [[7, 12], [1, 3], [1, 3]]));

// ======================= 7.11.2 add and subtract mixed numbers: word problems (Metric and US) =======================
const DS = () => (US ? "mile" : "kilometer"), LN = () => (US ? "yard" : "meter"), MS = () => (US ? "pound" : "kilogram"), VL = () => (US ? "gallon" : "liter");
const wTrip: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share", "mult"], 1, [2, 9], [1, 6]), N = who(rnd), u = DS();
  return calc(rnd, level, form(rnd, `${N} rides ${am(a, u)} to the beach and then ${am(b, u)} along the coast. How many ${u}s is that in all?`, `A trail goes ${am(a, u)} through a forest and ${am(b, u)} over open land. How many ${u}s long is the trail?`) + SF(rnd), P(a, b));
};
const wCut: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share", "mult"], -1, [6, 15], [1, 5]), N = who(rnd), u = LN();
  return calc(rnd, level, form(rnd, `${N} has a rope of ${am(a, u)} and cuts off ${am(b, u)}. How many ${u}s of rope are left?`, `A roll of cloth is ${am(a, u)} long. A tailor uses ${am(b, u)}. How many ${u}s are left?`) + SF(rnd), Mi(a, b));
};
const wHeavy: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], -1, US ? [20, 45] : [12, 28], US ? [8, 18] : [4, 10], neg), [N, M] = pair(rnd), u = MS();
  return calc(rnd, level, form(rnd, `${N}'s dog weighs ${am(a, u)} and ${M}'s dog weighs ${am(b, u)}. How many ${u}s heavier is ${N}'s dog?`, `A suitcase weighs ${am(a, u)} and a backpack weighs ${am(b, u)}. How many ${u}s lighter is the backpack?`) + SF(rnd), Mi(a, b));
};
const wStart: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [2, 9], [1, 6], gt), N = who(rnd), u = VL();
  return calc(rnd, level, form(rnd, `${N} uses ${am(a, u)} of paint for a wall. Now ${am(b, u)} of paint is left. How many ${u}s were there at the start?`, `A farmer gives the goats ${am(a, u)} of water. Then ${am(b, u)} of water is left in the tank. How many ${u}s were in the tank at first?`) + SF(rnd), P(a, b), "Add back what was used: ");
};
const wGoal: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [2, 6], [2, 6]), G = Math.ceil(v(sum(P(a, b)))) + int(rnd, 1, 6), N = who(rnd), u = DS();
  return calc(rnd, level, form(rnd, `${N} wants to run ${G} ${u}s this week. ${N} runs ${am(a, u)} on Monday and ${am(b, u)} on Wednesday. How many ${u}s are left to run?`, `A river trip is ${G} ${u}s long. The boats go ${am(a, u)} before lunch and ${am(b, u)} after lunch. How many ${u}s are left?`) + SF(rnd), Mi([G, 1], a, b));
};
const wJoin: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, -1], 30, [[2, 7], [2, 7], [1, 2]], undefined, LD), [a, b, c] = t, N = who(rnd), u = LN();
  return calc(rnd, level, form(rnd, `${N} sews two ribbons together. They are ${am(a, u)} and ${am(b, u)} long. Then ${N} cuts off ${am(c, u)}. How many ${u}s long is the ribbon now?`, `A path of ${am(a, u)} gets a new part of ${am(b, u)}. Later a storm washes away ${am(c, u)}. How many ${u}s of path are left?`) + SF(rnd), [[a, 1], [b, 1], [c, -1]]);
};

// ======================= 7.11.3 complete addition and subtraction sentences with mixed numbers =======================
const BM2 = (rnd: Rnd) => form(rnd, "Which number goes in the blank, in simplest form?", "Complete the sentence. What is the missing number, in simplest form?");
const cAdd: Gen = (rnd, level) => { const [c, a] = two(rnd, MID, ["mult", "share", "cop"], -1, [7, 16], [2, 6], pos); return calc(rnd, level, `${rnd() < 0.5 ? `${S(a)} + ___` : `___ + ${S(a)}`} = ${S(c)}. ${BM2(rnd)}`, Mi(c, a), "Subtract to find a missing addend: "); };
const cStart: Gen = (rnd, level) => { const [a, c] = two(rnd, MID, ["mult", "share", "cop"], 1, [2, 9], [2, 9], (F, L) => F < L); return calc(rnd, level, `___ − ${S(a)} = ${S(c)}. ${BM2(rnd)}`, P(c, a), "Add back what was taken away: "); };
const cAdd2: Gen = (rnd, level) => { const [c, a] = two(rnd, MID, ["share", "cop"], -1, [9, 18], [2, 8], neg); return calc(rnd, level, `${rnd() < 0.5 ? `${S(a)} + ___` : `___ + ${S(a)}`} = ${S(c)}. ${BM2(rnd)}`, Mi(c, a), "Subtract to find a missing addend: "); };
const cGone: Gen = (rnd, level) => { const [a, c] = two(rnd, MID, ["share", "cop"], -1, [9, 18], [2, 8], neg); return calc(rnd, level, `${S(a)} − ___ = ${S(c)}. ${BM2(rnd)}`, Mi(a, c), "The missing number is the difference: "); };
const cBothA: Gen = (rnd, level) => { const [c, d, a] = line(rnd, [1, 1, -1], 36, [[4, 9], [3, 7], [1, 3]]); return calc(rnd, level, `${S(a)} + ___ = ${PLUS(c, d)}. ${BM2(rnd)}`, [[c, 1], [d, 1], [a, -1]], "Both sides are equal: "); };
const cBothS: Gen = (rnd, level) => { const [b, c, a] = line(rnd, [1, -1, 1], 36, [[6, 12], [1, 4], [1, 5]]); return calc(rnd, level, `___ − ${S(a)} = ${MINUS(b, c)}. ${BM2(rnd)}`, [[b, 1], [c, -1], [a, 1]], "Both sides are equal, so add back what was taken away: "); };

// ======================= 7.12.1 fractions and mixed numbers: word problems (model with math) =======================
const EQF = (what: string) => ` Which equation can you use to find ${what}, n?`;
const eqOpts = (rnd: Rnd, level: Level, q: string, right: string, others: [string, string][], why: string) => tq(level, q, right, shuffled(rnd, others), why);
const mStart: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [1, 4], [0, 2]), N = who(rnd), x = S(a), y = S(b), k = int(rnd, 0, 1), q = k ? `${N} has some packs of clay. ${N} uses ${x} packs and has ${am(b, "pack")} left.${EQF("how many packs there were")}` : `A baker sells ${x} trays of cookies. Then ${am(b, "tray")} of cookies ${v(b) > 1 ? "are" : "is"} left.${EQF("how many trays there were")}`;
  return eqOpts(rnd, level, q, `n − ${x} = ${y}`, [[`n + ${x} = ${y}`, "What is sold or used is taken away, not added."], [`${x} − n = ${y}`, "The number at the start is n, so n stands first."], [`n − ${y} = ${sum(P(a, b)) && S(sum(P(a, b)))}`, "That mixes up the start and what is left."]], `At the start there are n. Take away ${x}, and ${y} is left.`);
};
const mAdd: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [1, 4], [0, 0], gt), N = who(rnd);
  return calc(rnd, level, form(rnd, `${N} watches a film of ${hr(a)} and then a cartoon of ${hr(b)}. How many hours is that in all?`, `A choir sings for ${hr(a)}. After a break it sings for ${hr(b)} more. How many hours does it sing in all?`) + SF(rnd), P(a, b));
};
const mMore: Gen = (rnd, level) => {
  const [c, a] = two(rnd, LIFE, ["cop", "share"], -1, [4, 9], [1, 3], neg), [N, M] = pair(rnd), x = S(a), z = S(c);
  return eqOpts(rnd, level, form(rnd, `${N} picks ${x} baskets of apples. ${M} picks ${z} baskets. ${M} picks n more baskets than ${N}. Which equation fits the story?`, `${N} works for ${hr(a)} and ${M} works for ${hr(c)}. ${M} works n hours longer than ${N}. Which equation fits the story?`), `${x} + n = ${z}`, [[`${z} + n = ${x}`, `${M} has more, so n is added to ${x}.`], [`${x} + ${z} = n`, "That finds the total, not the difference."], [`n − ${x} = ${z}`, `Then n would be the total of ${x} and ${z}.`]], `${x} and n more make ${z}.`);
};
const mLess: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], -1, [2, 5], [0, 0], neg), [N, M] = pair(rnd);
  return calc(rnd, level, form(rnd, `${N} plays outside for ${hr(a)}. ${M} plays ${hr(b)} less than ${N}. How many hours does ${M} play?`, `The blue team builds a tent in ${hr(a)}. The red team needs ${hr(b)} less. How many hours does the red team need?`) + SF(rnd), Mi(a, b));
};
const mEq2: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [1, 3], [0, 1]), G = Math.ceil(v(sum(P(a, b)))) + int(rnd, 1, 4), N = who(rnd), x = S(a), y = S(b);
  return eqOpts(rnd, level, form(rnd, `${N} has ${G} hours for homework this week. ${N} needs ${hr(a)} for math and ${hr(b)} for science. n hours are left. Which equation fits the story?`, `A shop has ${G} boxes of tiles. It uses ${x} boxes for a kitchen and ${am(b, "box").replace("boxs", "boxes")} for a hall. n boxes are left. Which equation fits the story?`), `${G} − (${x} + ${y}) = n`, [[`${G} − ${x} + ${y} = n`, `${y} is used too: it must be taken away.`], [`${G} + ${x} + ${y} = n`, "What is used is taken away, not added."], [`${G} − n = ${x} − ${y}`, `Both parts are used, so ${x} and ${y} are added.`]], `Add the two parts that are used, then take the sum away from ${G}.`);
};
const mTwo: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [1, 3], [0, 0]), N = who(rnd), M = re(() => { const m = who(rnd); return m === N ? undefined : m; }), t = P(a, a, b);
  return vq(level, form(rnd, `${N} practices for ${hr(a)}. ${M} practices ${hr(b)} longer than ${N}. How many hours do they practice together?`, `The first part of a play lasts ${hr(a)}. The second part lasts ${hr(b)} longer. How many hours does the whole play last?`) + SF(rnd), S(sum(t)), [...shuffled(rnd, [[S(sum(P(a, b))), "That is the longer time only."], [S(sum(P(a, a))), `${S(b)} hour more was left out.`], [S(sum(P(a, a, b, b))), `${S(b)} was added two times.`]] as TCand[])].concat([[S(sum(P(sum(t), [1, 1]))), "That is one whole too many."]]), `The longer time: ${how(P(a, b))} Together: ${S(a)} + ${S(sum(P(a, b)))} = ${S(sum(t))}.`);
};

// ======================= 7.12.2 recipes (Metric and US) =======================
const RCP = ALL([2, 3, 4, 8], 4, 24), RCM = ALL([2, 4, 5, 8, 10], 4, 40), rc = () => (US ? RCP : RCM), RD = () => (US ? [2, 3, 4, 6, 8] : [2, 4, 5, 8, 10]);
const DRY = ["flour", "sugar", "oats", "rice"], WET = ["milk", "juice", "water", "broth"], dry = () => (US ? "cup" : "kilogram"), wet = () => (US ? "cup" : "liter");
/** dishes and the two dry things that go into them, the larger amount first */
const DISH: [string, string, string][] = [["pancakes", "flour", "oats"], ["bread", "flour", "seeds"], ["muffins", "flour", "nuts"], ["granola", "oats", "nuts"]];
const SOUP = ["milk", "water", "broth"], PUNCH = ["orange juice", "apple juice", "water", "tea"];
const rAll: Gen = (rnd, level) => {
  const [a, b] = two(rnd, rc(), ["cop", "share", "mult"], 1, [1, 4], [0, 2]), [dish, x, y] = pick(rnd, DISH), N = who(rnd), u = dry();
  return calc(rnd, level, form(rnd, `${N} mixes ${am(a, u)} of ${x} and ${am(b, u)} of ${y}. How many ${u}s is the mix?`, `A recipe for ${dish} needs ${am(a, u)} of ${x} and ${am(b, u)} of ${y}. How many ${u}s is that together?`) + SF(rnd), P(a, b));
};
const rNeed: Gen = (rnd, level) => {
  const [a, b] = two(rnd, rc(), ["cop", "share", "mult"], -1, [3, 6], [1, 2]), x = pick(rnd, WET), s = pick(rnd, SOUP), N = who(rnd), u = wet();
  return calc(rnd, level, form(rnd, `A soup needs ${am(a, u)} of ${s}. ${N} has poured in ${am(b, u)}. How many more ${u}s must ${N} pour in?`, `${N} needs ${am(a, u)} of ${x} for a drink and finds only ${am(b, u)}. How many ${u}s are missing?`) + SF(rnd), Mi(a, b));
};
const rThree: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], US ? 24 : 40, [[1, 3], [0, 2], [0, 1]], undefined, RD()), [x, y, z] = shuffled(rnd, WET), [f, g, h] = shuffled(rnd, PUNCH), N = who(rnd), u = wet(), [a, b, c] = t.map((r) => am(r, u));
  return calc(rnd, level, form(rnd, `A fruit punch has ${a} of ${f}, ${b} of ${g} and ${c} of ${h}. How many ${u}s of punch is that?`, `${N} pours ${a} of ${x}, ${b} of ${y} and ${c} of ${z} into three jugs. How many ${u}s is that in all?`) + SF(rnd), P(...t));
};
const rLeft: Gen = (rnd, level) => {
  const [a, b] = two(rnd, rc(), ["cop", "share"], 1, [1, 3], [1, 2]), G = Math.ceil(v(sum(P(a, b)))) + int(rnd, 1, 4), x = pick(rnd, DRY), N = who(rnd), u = dry(), t = Mi([G, 1], a, b);
  return calc(rnd, level, form(rnd, `${N} has ${G} ${u}s of flour. The bread needs ${am(a, u)} and the muffins need ${am(b, u)}. How many ${u}s of flour are left?`, `A bag holds ${G} ${u}s of ${x}. ${N} takes ${am(a, u)} for one recipe and ${am(b, u)} for another. How many ${u}s stay in the bag?`) + SF(rnd), t);
};
const rBowl: Gen = (rnd, level) => {
  const rs = line(rnd, [1, -1, -1], US ? 24 : 40, [[5, 9], [1, 3], [0, 2]], undefined, RD()), [g, a, b] = rs, [x, y] = shuffled(rnd, SOUP), N = who(rnd), u = wet();
  return calc(rnd, level, form(rnd, `A pot holds ${am(g, u)}. ${N} pours in ${am(a, u)} of ${x} and ${am(b, u)} of ${y}. How many more ${u}s fit in the pot?`, `${N} wants to make ${am(g, u)} of soup. ${am(a, u)} of ${x} and ${am(b, u)} of ${y} are in the pot. How many ${u}s are still missing?`) + SF(rnd), Mi(g, a, b));
};
const rTwo: Gen = (rnd, level) => {
  const rs = line(rnd, [1, 1, -1], US ? 24 : 40, [[2, 4], [1, 3], [1, 2]], undefined, RD()), [a, b, c] = rs, [d1, d2] = shuffled(rnd, DISH.slice(0, 3)), [, x, y] = d1, u = dry();
  return calc(rnd, level, form(rnd, `A recipe for ${d1[0]} uses ${am(a, u)} of ${x} and ${am(b, u)} of ${y}. A recipe for ${d2[0]} uses only ${am(c, u)} of ${x}. How many more ${u}s does the first recipe use in all?`, `For ${d1[0]} you mix ${am(a, u)} of ${x} and ${am(b, u)} of ${y}. Then ${am(c, u)} of the mix goes into a jar. How many ${u}s of the mix are left?`) + SF(rnd), [[a, 1], [b, 1], [c, -1]]);
};

// ======================= 7.12.3 multi-step word problems (Metric and US) =======================
const sThree: Gen = (rnd, level) => {
  const t = line(rnd, [1, 1, 1], 30, [[2, 6], [1, 5], [0, 3]], undefined, LD), N = who(rnd), u = DS(), [a, b, c] = t.map((r) => am(r, u));
  return calc(rnd, level, form(rnd, `${N} walks ${a} on Friday, ${b} on Saturday and ${c} on Sunday. How many ${u}s is that in all?`, `A race has three parts: ${a} of running, ${b} of cycling and ${c} on skates. How many ${u}s long is the race?`) + SF(rnd), P(...t));
};
const sCuts: Gen = (rnd, level) => {
  const t = line(rnd, [1, -1, -1], 30, [[6, 12], [1, 3], [1, 2]], undefined, LD), N = who(rnd), u = LN(), [a, b, c] = t.map((r) => am(r, u));
  return calc(rnd, level, form(rnd, `A board is ${a} long. ${N} saws off ${b} for a shelf and ${c} for a step. How many ${u}s of the board are left?`, `${N} has ${a} of string. ${N} uses ${b} for a kite and ${c} for a parcel. How many ${u}s of string are left?`) + SF(rnd), Mi(...(t as [R, R, R])));
};
const sSide: Gen = (rnd, level) => {
  const t = re(() => { const [p, a, b] = line(rnd, [1, -1, -1], 30, [[14, 24], [4, 7], [4, 7]], undefined, LD), c = v(p) - v(a) - v(b), x = v(a), y = v(b); return c > 2 && c < x + y - 0.5 && x < c + y && y < c + x ? [p, a, b] : undefined; }), u = LN();
  return calc(rnd, level, form(rnd, `A garden is a triangle. The fence around it is ${am(t[0], u)} long. Two sides are ${am(t[1], u)} and ${am(t[2], u)} long. How many ${u}s long is the third side?`, `The perimeter of a triangle is ${am(t[0], u)}. Two of its sides measure ${am(t[1], u)} and ${am(t[2], u)}. How many ${u}s does the third side measure?`) + SF(rnd), Mi(...(t as [R, R, R])));
};
const sFlow: Gen = (rnd, level) => {
  const [a, b, c] = line(rnd, [1, -1, 1], 30, [[7, 15], [2, 5], [1, 4]], undefined, LD), N = who(rnd), u = VL();
  return calc(rnd, level, form(rnd, `A tank has ${am(a, u)} of water. ${N} takes out ${am(b, u)} for the plants and then pours in ${am(c, u)}. How many ${u}s are in the tank now?`, `A fair has ${am(a, u)} of lemonade. The guests drink ${am(b, u)}, and ${N} makes ${am(c, u)} more. How many ${u}s are there now?`) + SF(rnd), [[a, 1], [b, -1], [c, 1]]);
};
const sBoth: Gen = (rnd, level) => {
  const [a, b] = two(rnd, LIFE, ["cop", "share"], 1, [3, 9], [1, 2]), [N, M] = pair(rnd), u = pick(rnd, [0, 1]), W = u ? MS() : DS(), t = P(a, a, b);
  if (sum(t)[0] % sum(t)[1] === 0) return sBoth(rnd, level);
  return vq(level, (u ? `${N} picks ${am(a, W)} of cherries. ${M} picks ${am(b, W)} more than ${N}. How many ${W}s do they pick together?` : `${N} bikes ${am(a, W)}. ${M} bikes ${am(b, W)} farther than ${N}. How many ${W}s do they bike together?`) + SF(rnd), S(sum(t)), [...shuffled(rnd, [[S(sum(P(a, b))), `That is ${M}'s number only.`], [S(sum(P(a, a))), `${M} has ${S(b)} more, and it was left out.`], [S(sum([[a, 1], [a, 1], [b, -1]])), `${M} has more than ${N}, not less.`]] as TCand[]), [S(sum(P(sum(t), [1, 1]))), "That is one whole too many."], [S(sum(P(sum(t), [2, 1]))), "That is two wholes too many."]], `${M}: ${how(P(a, b))} Together: ${S(a)} + ${S(sum(P(a, b)))} = ${S(sum(t))}.`);
};
const sBack: Gen = (rnd, level) => {
  const [c, a, b] = line(rnd, [1, 1, -1], 30, [[4, 9], [2, 5], [1, 2]], undefined, LD), N = who(rnd), u = pick(rnd, [0, 1]), W = u ? VL() : MS();
  return calc(rnd, level, (u ? `${N} takes ${am(a, W)} of water out of a barrel. Then rain adds ${am(b, W)}. Now there is ${am(c, W)} in the barrel. How many ${W}s were in it at the start?` : `A shop sells ${am(a, W)} of nuts and then gets ${am(b, W)} more. Now it has ${am(c, W)} of nuts. How many ${W}s did it have at the start?`) + SF(rnd), [[c, 1], [a, 1], [b, -1]], "Go back from the end: add what was taken out and take away what was added. ");
};

const T7 = {
  es: Q6(esAdd, esSub, esWhich, esShow, esWrong, esStory),
  eq: Q6(eqTop, eqBot, eqSimp, eqVia, eqOne, eqTwo), lc: Q6(lcBig, lcRen, lcCan, lcThree, lcMiss, lcCheck),
  ma: Q6(maRead, maSum, maMiss, maThree, maFill, maPast), af: Q6(afBig, afLcd, afPast, afErr, afStory, afOver),
  sm: Q6(smRead, smMore, smTake, smGone, smTwo, smWhole), sf: Q6(sfBig, sfLcd, sfMore, sfErr, sfStory, sfWhich),
  as: Q6(asAdd, asStart, asGone, asRest, asTrue, asSigns), t3: Q6(t3Low, t3Lcd, t3Past, t4Whole, t3Miss, t4All),
  a3: Q6(a3([1, 1, -1], 36), a3([1, -1, -1], 36), a3([1, -1, 1], 60), a3Par, a3Start, a3Diff), w3: Q6(w3Hours, w3Part, w3Left, w3Same, w4Days, w3Goal),
  em: Q6(eWhole(1), eWhole(-1), eHalf, eBetween, eCould, eStory),
  ml: Q6(mlBars, mlEasy, mlRead, mlRen, mlThree, mlStory), xa: Q6(xaEasy, xaLcd, xaPast, xaFix, xaBack, xaStory),
  ls: Q6(lsBars, lsEasy, lsRead, lsRen, lsWhole, lsStory), xs: Q6(xsEasy, xsStep, xsRen, xsGone, xsErr, xsStory),
  y: Q6(yAdd, ySub, yThree, yMore, yPar, ySigns), w: Q6(wTrip, wCut, wHeavy, wStart, wGoal, wJoin), c: Q6(cAdd, cStart, cAdd2, cGone, cBothA, cBothS),
  m: Q6(mStart, mAdd, mMore, mLess, mEq2, mTwo), r: Q6(rAll, rNeed, rThree, rLeft, rBowl, rTwo), s: Q6(sThree, sCuts, sSide, sFlow, sBoth, sBack),
};
// the introductions are in intro07.ts, the extra hard and the levels' own third questions in extra07.ts
let J = 0; // small strides: many questions here try numbers until they fit
const { CH, CU } = builder({ T: T7, intro: INTRO7, introUS: INTRO7_US, extra: EXTRA7, third: THIRD7, stride: () => ++J, setUS: (on) => { US = on; } });
export const CHAPTERS: GkChapter[] = [
  CH("7.1.1", "es"),
  CH("7.2.1", "eq"), CH("7.2.2", "lc"),
  CH("7.3.1", "ma"), CH("7.3.2", "af"),
  CH("7.4.1", "sm"), CH("7.4.2", "sf"),
  CH("7.5.1", "as"), CH("7.5.2", "t3"), CH("7.5.3", "a3"), CH("7.5.4", "w3"),
  CH("7.6.1", "em"), CH("7.7.1", "ml"), CH("7.8.1", "xa"), CH("7.9.1", "ls"), CH("7.10.1", "xs"),
  CH("7.11.1", "y"), CU("7.11.2", "w"), CH("7.11.3", "c"),
  CH("7.12.1", "m"), CU("7.12.2", "r"), CU("7.12.3", "s"),
];
