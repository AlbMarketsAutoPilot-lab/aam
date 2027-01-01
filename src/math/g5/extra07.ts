// Grade 5 Topic 7: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra07.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Thirds } from "../gk/shared";
import { bq, type Maker, sys, tt, wn } from "./build";
import { bars, ex, fr, fq, gcd, how, lcd, lcm, like, type Kind, lt, mk, MID, mxn, P, type R, red, S, STR, sum, type T, top, two, U, v, type W2 } from "./frac07";
import { form, re, type TCand, who } from "./shared";

const L = "extra" as const;
const t = (...x: [R, number][]): T[] => x.flatMap(([r, k]) => Array.from({ length: Math.abs(k) }, (): T => [r, k > 0 ? 1 : -1]));
const one: R = [1, 1];
/** `n` fractions or mixed numbers (whole numbers from `ws`) with different denominators, LCD at most `hi`; what `f` makes of them is above 0 and no whole number */
const draw = (rnd: Rnd, n: number, hi: number, ws: W2[], f: (r: R[]) => T[][], ok: (r: R[], a: R) => boolean = () => true, dens = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]): R[] => re(() => {
  const ds: number[] = []; while (ds.length < n) { const d = pick(rnd, dens); if (!ds.includes(d)) ds.push(d); }
  const Lc = ds.reduce(lcm, 1); if (Lc > hi || Lc < 6) return undefined;
  const rs = ds.map((d, i): R => mk(ws[i] ? int(rnd, ws[i][0], ws[i][1]) : 0, [top(rnd, d), d])), all = f(rs).map(sum), a = all[all.length - 1];
  return all.every((x) => v(x) > 1e-9) && a[0] % a[1] && red(a)[1] <= 60 && ok(rs, a) ? rs : undefined;
});
const un = (r: R) => red(r)[1];

// ======================= the extra hard questions =======================
/** a fraction close to this benchmark (0, 1, 2 … halves) */
const near = (rnd: Rnd, h: number): R => { const n = int(rnd, 6, 12) * 2 + 1, w = Math.floor(h / 2); return h % 2 ? mk(w, [(n + pick(rnd, [-1, 1])) / 2, n]) : rnd() < 0.5 && w ? mk(w - 1, [n - 1, n]) : mk(w, [1, n]); };
const half = (h: number) => S([h, 2]);
/** 7.1.1: an addend is missing, and only the estimate of the sum is known. */
const es: Maker = (rnd) => {
  const [a, b] = pick(rnd, [[1, 2], [2, 1], [1, 1], [2, 2], [0, 1], [1, 0], [2, 0]]), x = int(rnd, 0, 3), A = near(rnd, a), B = near(rnd, b), s = a + b + x, show = (h: number) => { const r = near(rnd, h); return mxn(r[0], r[1]); }, o = [0, 1, 2, 3, 4].filter((h) => h !== x);
  return tt(rnd, L, form(rnd, `${S(A)} + ${S(B)} + ___ is about ${half(s)}. Which number can go in the blank?`, `The sum of three numbers is about ${half(s)}. Two of them are ${S(A)} and ${S(B)}. Which one can be the third?`), show(x), o.map((h): TCand => [show(h), `That is about ${h ? half(h) : "0"}. Then the sum is about ${half(a + b + h)}.`]),
    `${S(A)} is about ${a ? half(a) : "0"} and ${S(B)} is about ${b ? half(b) : "0"}. To get ${half(s)}, the third number must be about ${x ? half(x) : "0"}.`);
};
/** 7.2.1: an equivalent fraction, known by the sum of its two numbers. */
const eqv: Maker = (rnd) => {
  const n = int(rnd, 3, 12), a = top(rnd, n), k = int(rnd, 3, 12), s = (a + n) * k;
  return wn(rnd, L, form(rnd, `A fraction is equal to ${fr(a, n)}. Its numerator and its denominator add up to ${s}. What is its numerator?`, `${who(rnd)} writes a fraction that is equal to ${fr(a, n)}. The numerator and the denominator are ${s} together. What is the numerator?`), a * k, [
    [n * k, "That is the denominator of the fraction."], [k, `That is the number both parts of ${fr(a, n)} are multiplied by.`], [s - n, `The denominator does not stay ${n}. Both numbers grow.`], [(n - a) * k, "That is the difference between the denominator and the numerator."], [a * k + a, `That multiplies ${a} by ${k + 1}, not by ${k}.`], [a * k - a, `That multiplies ${a} by ${k - 1}, not by ${k}.`],
  ], `${a} + ${n} = ${a + n}, and ${s} is ${k} times ${a + n}. So the fraction is ${fr(a * k, n * k)}, and its numerator is ${a * k}.`, { u: 1 });
};
/** 7.2.2: rename both, then work with the new numerators. */
const lc: Maker = (rnd) => {
  const { a, b, m, n, l, x, y } = re(() => { const m = int(rnd, 4, 20), n = int(rnd, 4, 20), l = lcm(m, n); if (m === n || l > 80 || l === m * n && rnd() < 0.5) return undefined; const a = top(rnd, m), b = top(rnd, n), x = (a * l) / m, y = (b * l) / n; return x !== y ? { a, b, m, n, l, x, y } : undefined; }), plus = rnd() < 0.4, R1 = plus ? x + y : Math.abs(x - y);
  return wn(rnd, L, form(rnd, `Rename ${fr(a, m)} and ${fr(b, n)} with their least common denominator. ${plus ? "What is the sum of the two new numerators?" : "How much greater is one new numerator than the other?"}`, `${fr(a, m)} and ${fr(b, n)} get their least common denominator. ${plus ? "What do the two new numerators make together?" : "What is the difference between the two new numerators?"}`), R1, [
    [plus ? Math.abs(x - y) : x + y, plus ? "That is the difference between the new numerators." : "That is the sum of the new numerators."], [plus ? a + b : Math.abs(a - b), "Those are the old numerators. They must be renamed, too."], [l, "That is the least common denominator, not the answer."], ...(m * n !== l ? [[(plus ? a * n + b * m : Math.abs(a * n - b * m)), `${m * n} is a common denominator, but not the least one.`] as [number, string]] : []), [Math.max(x, y), "That is only the greater new numerator."], [Math.min(x, y), "That is only the smaller new numerator."],
  ], `The least common denominator is ${l}: ${fr(a, m)} = ${fr(x, l)} and ${fr(b, n)} = ${fr(y, l)}. ${plus ? `${x} + ${y}` : `${Math.max(x, y)} − ${Math.min(x, y)}`} = ${R1}.`, { u: 1 });
};
/** 7.3.1: two colors are there, a goal is given in other parts. */
const ma: Maker = (rnd) => {
  const { n, k, j, g } = re(() => { const n = pick(rnd, [8, 9, 10, 12, 15, 16]), k = int(rnd, 1, n - 3), j = int(rnd, 1, n - 3), g = int(rnd, k + j + 1, n - 1); return k + j < n - 1 && gcd(g, n) > 1 && k !== j ? { n, k, j, g } : undefined; }), r: R = [g - k - j, n], G = S([g, n]);
  return fq(rnd, L, `A strip is cut into ${n} equal parts. ${k} ${k > 1 ? "are" : "is"} blue and ${j} ${j > 1 ? "are" : "is"} orange. ${form(rnd, `What fraction of the strip must still be colored so that ${G} of it is colored?`, `In the end, ${G} of the strip must be colored. What fraction of the strip is still missing?`)}`, r, [
    [[n - k - j, n], "That would color the whole strip."], [[k + j, n], "That is the part that is colored now."], [[g - k, n], "The orange parts are colored, too."], [[g - j, n], "The blue parts are colored, too."], [[n - g, n], "That part stays white at the end."],
  ], `${G} is ${g} of the ${n} parts. ${k} + ${j} = ${k + j} parts are colored now, so ${g} − ${k + j} = ${r[0]} ${r[0] > 1 ? "parts are" : "part is"} missing: ${S(r) === fr(r[0], n) ? "" : `${fr(r[0], n)} = `}${S(r)}.`, bars({ n, k, k2: j }));
};
/** 7.3.2: compare first, then add two of the three. */
const af: Maker = (rnd) => {
  const rs = draw(rnd, 3, 40, [], (r) => { const s = [...r].sort((a, b) => v(a) - v(b)); return [P(s[2], s[0])]; }, (r) => { const s = r.map(v).sort((a, b) => a - b); return s[1] - s[0] > 0.04 && s[2] - s[1] > 0.04; }), s = [...rs].sort((a, b) => v(a) - v(b)), l = lcd(rs), [x, y, z] = rs.map((r) => S(r));
  return fq(rnd, L, form(rnd, `Add the greatest and the least of these fractions: ${x}, ${y}, ${z}. What is the sum?`, `Look at ${x}, ${y} and ${z}. What is the sum of the greatest one and the least one?`), sum(P(s[2], s[0])), [
    [sum(P(s[2], s[1])), `${S(s[0])} is the least of the three, not ${S(s[1])}.`], [sum(P(s[1], s[0])), `${S(s[2])} is the greatest of the three, not ${S(s[1])}.`], [sum(P(...rs)), "That adds all three fractions."], [sum(t([s[2], 1], [s[0], -1])), "That subtracts the two fractions instead of adding them."], [[s[2][0] + s[0][0], s[2][1] + s[0][1]], "That adds the numerators and the denominators."],
  ], `With the denominator ${l}: ${rs.map((r) => `${S(r)} = ${U(r, l)}`).filter((e) => { const [p, q] = e.split(" = "); return p !== q; }).join(", ")}. The greatest is ${S(s[2])}, the least is ${S(s[0])}. ${how(P(s[2], s[0]))}`);
};
/** 7.4.1: only half of the difference may move. */
const sm: Maker = (rnd) => {
  const { n, a, b } = re(() => { const n = pick(rnd, [8, 9, 10, 12, 15, 16]), b = int(rnd, 1, n - 3), a = int(rnd, b + 2, n); return (a - b) % 2 === 0 ? { n, a, b } : undefined; }), m = (a - b) / 2;
  return fq(rnd, L, `Two strips have ${n} equal parts each. On the first strip ${a} parts are shaded, on the second ${b}. ${form(rnd, "What fraction of a strip must move from the first strip to the second, so that both show the same amount?", "Some shaded parts go from the first strip to the second. Then both strips show the same. What fraction of a strip was that?")}`, [m, n], [
    [[a - b, n], "That is the whole difference. If all of it moves, the second strip has more."], [[(a + b) / 2, n], "That is how much both strips show at the end."], [[a, n], "That is everything on the first strip."], [[b, n], "That is how much the second strip shows now."], [[m, 2 * n], `The strips have ${n} parts each. The two strips together do not change that.`],
  ], `The first strip has ${a} − ${b} = ${a - b} more parts. Half of them move: ${m} ${m > 1 ? "parts" : "part"}. Then both have ${a - m} parts. ${m} of ${n} ${S([m, n]) === fr(m, n) ? `is ${fr(m, n)}` : `is ${fr(m, n)} = ${S([m, n])}`}.`, bars({ n, k: a }, { n, k: b }));
};
/** 7.4.2: the second part is only told as "less than the first". */
const sf: Maker = (rnd) => {
  const [a, b, c] = draw(rnd, 3, 40, [], (r) => [t([r[1], 1], [r[2], -1]), t([r[0], 1], [r[1], -2], [r[2], 1])]), e = sum(t([b, 1], [c, -1])), [x, y, z] = [a, b, c].map((r) => S(r));
  return fq(rnd, L, form(rnd, `A water tank is ${x} full. In the morning ${y} of the tank is used. In the evening it is ${z} of the tank less than in the morning. How full is the tank then?`, `A jar is ${x} full of beads. ${who(rnd)} takes out ${y} of a jar, and then ${z} of a jar less than the first time. How full is the jar now?`), sum(t([a, 1], [b, -2], [c, 1])), [
    [sum(t([a, 1], [b, -1])), "That is how full it is after the first time."], [sum(t([a, 1], [b, -1], [c, -1])), `${z} is not the second part. The second part is ${z} less than ${y}.`], [sum(t([a, 1], [b, -2], [c, -1])), `The second time it is less than ${y}, not more.`], [sum(t([b, 2], [c, -1])), "That is how much was taken out in all."], [e, "That is only what was taken out the second time."], [sum(t([a, 1], [b, -2])), `The second time it is less than ${y}, not the same.`],
  ], `The second time: ${how(t([b, 1], [c, -1]))} Together: ${how(t([b, 1], [e, 1]))} Left: ${how(t([a, 1], [sum(t([b, 1], [e, 1])), -1]))}`);
};
/** 7.5.1: two steps to undo. */
const as: Maker = (rnd) => {
  const pl = rnd() < 0.6, s = pl ? 1 : -1, [x, a, b] = draw(rnd, 3, 40, [], (r) => [t([r[0], 1], [r[1], s]), t([r[0], 1], [r[1], s], [r[2], -s])]), e = sum(t([x, 1], [a, s], [b, -s])), m = sum(t([e, 1], [b, s])), [A, B, E1] = [a, b, e].map((r) => S(r));
  return fq(rnd, L, form(rnd, `${who(rnd)} thinks of a fraction. First ${pl ? `${A} is added` : `${A} is subtracted`}, then ${pl ? `${B} is subtracted` : `${B} is added`}. The result is ${E1}. What was the fraction?`, `Start with a secret fraction. ${pl ? `Add ${A}, then subtract ${B}` : `Subtract ${A}, then add ${B}`}. You get ${E1}. What is the secret fraction?`), x, [
    [sum(t([e, 1], [a, s], [b, -s])), "That does the steps once more. Go backward with the opposite steps."], [m, "That undoes only the last step."], [sum(t([e, 1], [a, -s])), "That undoes only the first step."], [sum(P(e, a, b)), "One of the two steps must be undone with subtraction."], [sum(t([e, 1], [a, -1], [b, -1])), "One of the two steps must be undone with addition."],
  ], `Go backward: ${how(t([e, 1], [b, s]))} Then ${how(t([m, 1], [a, -s]))}`);
};
/** 7.5.2: the same sum in two rows. */
const t3: Maker = (rnd) => {
  const r = re(() => { const l = pick(rnd, [12, 18, 20, 24, 30, 36]), ds = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36].filter((d) => l % d === 0), q = Array.from({ length: 5 }, (): R => { const d = pick(rnd, ds); return [top(rnd, d), d]; }); const x = sum(t([q[0], 1], [q[1], 1], [q[2], 1], [q[3], -1], [q[4], -1])); return new Set(q.map((z) => S(z))).size === 5 && x[0] > 0 && x[0] % x[1] && v(x) < 1 && v(sum(P(...q.slice(0, 3)))) < 2.5 && !q.some((z) => S(z) === S(x)) ? { q, x } : undefined; }), [a, b, c, d, e] = r.q, s1 = sum(P(a, b, c)), s2 = sum(P(d, e));
  return fq(rnd, L, `Row 1: ${ex(P(a, b, c))}. Row 2: ${ex(P(d, e))} + ___. ${form(rnd, "Both rows have the same sum. What number is missing?", "The sums of the two rows are equal. Which number is in the blank?")}`, r.x, [
    [s1, "That is the sum of row 1. Some of it is already in row 2."], [s2, "That is the sum of the two numbers in row 2."], [sum(t([s1, 1], [d, -1])), `${S(e)} is in row 2, too.`], [sum(t([s1, 1], [e, -1])), `${S(d)} is in row 2, too.`], [sum(t([s2, 1], [a, -1], [b, -1])), `${S(c)} is in row 1, too.`], [sum(P(s1, d, e)), "That adds all the numbers of both rows."],
  ], `Row 1: ${how(P(a, b, c))} Row 2 has ${how(P(d, e))} So ${how(t([s1, 1], [s2, -1]))}`);
};
/** 7.5.3: undo the wrong sign, then do the right one. */
const a3: Maker = (rnd) => {
  const pl = rnd() < 0.5, s = pl ? 1 : -1, [x, f] = draw(rnd, 2, 40, [], (r) => [t([r[0], 1], [r[1], 1]), t([r[0], 1], [r[1], -1])]), w = sum(t([x, 1], [f, -s])), r = sum(t([x, 1], [f, s])), F = S(f), N = who(rnd);
  return fq(rnd, L, form(rnd, `${N} should ${pl ? "add" : "subtract"} ${F}, but ${pl ? "subtracts" : "adds"} it by mistake and gets ${S(w)}. What is the right answer?`, `${N} ${pl ? "subtracts" : "adds"} ${F} and gets ${S(w)}. But the sign was a ${pl ? "+" : "−"}! What is the right answer?`), r, [
    [x, `That is the number from the start. Now ${pl ? "add" : "subtract"} ${F}.`], [sum(t([w, 1], [f, -s])), "That makes the same mistake a second time."], [sum(t([w, 1], [f, 3 * s])), `That goes one ${F} too far.`], [f, `That is only the number that was ${pl ? "subtracted" : "added"}.`], [w, "That is the wrong result itself."],
  ], `The number from the start: ${how(t([w, 1], [f, s]))} Now do it right: ${how(t([x, 1], [f, s]))}`);
};
/** 7.5.4: the third day is told by the first two. */
const w3: Maker = (rnd) => {
  const [a, b] = draw(rnd, 2, 40, [], (r) => [t([one, 1], [r[0], -2], [r[1], -2])]), N = who(rnd), s = sum(P(a, b)), [x, y] = [S(a), S(b)], d = sum(P(s, s));
  return fq(rnd, L, form(rnd, `${N} reads ${x} of a book on Monday and ${y} of it on Tuesday. On Wednesday ${N} reads as much as on both days together. What fraction of the book is left?`, `A path is being cleaned. On the first day ${x} of it is done, on the second day ${y}. On the third day it is as much as on the first two days together. What fraction of the path is still to do?`), sum(t([one, 1], [d, -1])), [
    [sum(t([one, 1], [s, -1])), "The third day is missing."], [d, "That is what is done after three days."], [s, "That is only what was done on one part of the days."], [sum(t([one, 1], [a, -2], [b, -1])), "On the third day it is as much as both days together, not only the first."], [sum(t([one, 1], [a, -1], [b, -2])), "On the third day it is as much as both days together, not only the second."],
  ], `The first two days: ${how(P(a, b))} The third day is the same again: ${how(P(s, s))} Left: ${how(t([one, 1], [d, -1]))}`);
};
/** close to a whole number w */
const cl = (rnd: Rnd, w: number): R => { const n = int(rnd, 12, 20); return rnd() < 0.5 && w > 1 ? mk(w - 1, [n - 1, n]) : mk(w, [1, n]); };
/** 7.6.1: three numbers to round and take away from a rounded one. */
const em: Maker = (rnd) => {
  const [a, b, c] = Array.from({ length: 3 }, () => int(rnd, 1, 5)), s = a + b + c, x = int(rnd, 4, 12), q = [s + x, a, b, c].map((w) => cl(rnd, w)), [G, A, B, C1] = q.map((r) => S(r)), N = who(rnd), dn = q.reduce((k, r, i) => k + (i ? -1 : 1) * Math.floor(v(r)), 0);
  return wn(rnd, L, form(rnd, `It takes ${G} hours to paint a house. The first three rooms take ${A}, ${B} and ${C1} hours. About how many hours are left after that?`, `${N} has ${G} meters of string and cuts off ${A}, ${B} and ${C1} meters. About how many meters are left?`), x, [
    [dn, "That cuts off the fractions. Round each number to the closest whole number."], [s, "That is about how much the three parts are together."], [x + c, `The third part, ${C1}, was forgotten.`], [x + a, `The first part, ${A}, was forgotten.`], [x + b, `The second part, ${B}, was forgotten.`], [s + x, "That is the number at the start, rounded."],
  ].filter(([y]) => y !== x) as [number, string][], `Round each number: ${s + x}, ${a}, ${b} and ${c}. ${a} + ${b} + ${c} = ${s}, and ${s + x} − ${s} = ${x}.`, { u: 2 });
};
/** 7.7.1: a pattern that grows by the same mixed number. */
const ml: Maker = (rnd) => {
  const { n, a, d } = re(() => { const n = pick(rnd, [5, 6, 7, 8, 9, 10, 12]), a: R = mk(int(rnd, 1, 6), [int(rnd, 1, n - 1), n]), d: R = mk(int(rnd, 1, 3), [int(rnd, 1, n - 1), n]); return (a[0] + 3 * d[0]) % n && (a[0] + d[0]) % n && (a[0] + 2 * d[0]) % n && Math.floor((a[0] + 3 * d[0]) / n) > Math.floor((a[0] + 2 * d[0]) / n) + Math.floor(d[0] / n) ? { n, a, d } : undefined; }), k = (i: number): R => [a[0] + i * d[0], n], m = (r: R) => mxn(r[0], r[1]);
  return fq(rnd, L, form(rnd, `These numbers grow by the same amount each time: ${m(k(0))}, ${m(k(1))}, ${m(k(2))}. What is the next number?`, `${m(k(0))}, ${m(k(1))}, ${m(k(2))}, ___. The same number is added each time. Which number comes next?`), k(3), [
    [d, "That is the amount that is added each time."], [[k(3)[0] - n, n], "The fractions make more than one whole, and that whole was left out."], [k(4), "That is one step too far."], [[2 * k(2)[0] - a[0], n], "That adds two steps at once."], [[k(2)[0] + n * Math.floor(d[0] / n), n], "Only the whole numbers were added, not the fractions."], [[k(2)[0] + n, n], "That adds only one whole."],
  ], `From ${m(k(0))} to ${m(k(1))} it is ${m(d)}. So ${m(k(2))} + ${m(d)} = ${m(k(3))}${m(k(3)) === S(k(3)) ? "" : ` = ${S(k(3))}`}.`);
};
/** 7.8.1: the sides of a rectangle, all four. */
const xa: Maker = (rnd) => {
  const [a, b] = draw(rnd, 2, 40, [[2, 9], [1, 6]], (r) => [P(...r), P(...r, ...r)], (r) => v(r[0]) > v(r[1])), s = sum(P(a, b)), [x, y] = [S(a), S(b)];
  return fq(rnd, L, form(rnd, `A rectangle is ${x} units long and ${y} units wide. What is its perimeter in units?`, `One side of a rectangle is ${x} units long, the next side is ${y} units long. How many units is it all around?`), sum(P(s, s)), [
    [s, "That is only one long and one short side. A rectangle has two of each."], [sum(P(a, a, b)), "One short side is missing."], [sum(P(a, b, b)), "One long side is missing."], [[2 * s[0] - s[1], s[1]], "The fractions made a whole, and that whole was left out."], [sum(P(a, a, a, a)), "That is the perimeter of a square. Here two sides are shorter."],
  ], `One long and one short side: ${how(P(a, b))} Two of each: ${how(P(s, s))}`);
};
/** 7.9.1: the other number first, then compare. */
const ls: Maker = (rnd) => {
  const [s, a] = re(() => { const [s, a] = like(rnd, [5, 6, 7, 8, 9, 10, 12], -1, [5, 12], [1, 5], (F) => F < 0), r = sum(t([s, 1], [a, -2])); return v(r) > 0.3 && r[0] % r[1] ? [s, a] as [R, R] : undefined; }), b = sum(t([s, 1], [a, -1])), N = who(rnd);
  return fq(rnd, L, form(rnd, `Two numbers make ${S(s)} together. One of them is ${S(a)}. How much greater is the other one?`, `${N} fills two bowls with ${S(s)} cups of berries in all. There are ${S(a)} cups in the small bowl. How many more cups are in the big bowl?`), sum(t([s, 1], [a, -2])), [
    [b, "That is the other number. Now compare the two."], [s, "That is both together."], [sum(P(s, a)), `${S(s)} is already both together.`], [[(s[0] - 2 * a[0]) + s[1], s[1]], "One whole was opened, but it was not taken from the whole numbers."], [a, "That is the smaller number itself."],
  ], `The other one is ${how(t([s, 1], [a, -1]))} The difference: ${how(t([b, 1], [a, -1]))}`);
};
/** 7.10.1: a secret number from an addition, then a subtraction. */
const xs: Maker = (rnd) => {
  const [x, a, b] = draw(rnd, 3, 40, [[5, 12], [1, 4], [1, 4]], (r) => [t([r[0], 1], [r[2], -1])]), s = sum(P(x, a)), N = who(rnd);
  return fq(rnd, L, form(rnd, `${N} thinks of a number. When ${N} adds ${S(a)}, the sum is ${S(s)}. What is the result when ${N} subtracts ${S(b)} from the number?`, `A number plus ${S(a)} is ${S(s)}. What is the same number minus ${S(b)}?`), sum(t([x, 1], [b, -1])), [
    [x, `That is the secret number. Now subtract ${S(b)}.`], [sum(t([s, 1], [b, -1])), `${S(s)} is not the secret number. ${S(a)} was added to it.`], [sum(t([s, 1], [a, 1], [b, -1])), `${S(a)} was added, so subtract it to go back.`], [sum(P(x, b)), `That adds ${S(b)} at the end instead of subtracting it.`], [sum(t([x, 1], [b, -1], [one, 1])), "One whole was opened, but it was not taken from the whole numbers."],
  ], `The number: ${how(t([s, 1], [a, -1]))} Then ${how(t([x, 1], [b, -1]))}`);
};
/** 7.11.1: the same distance on both sides of a number. */
const y: Maker = (rnd) => {
  const [m, d] = draw(rnd, 2, 40, [[5, 12], [1, 4]], (r) => [t([r[0], 1], [r[1], -1])]), up = rnd() < 0.6, k = up ? 1 : -1, x = sum(t([m, 1], [d, k])), r = sum(t([m, 1], [d, -k]));
  return fq(rnd, L, form(rnd, `On a number line, ${S(x)} is as far ${up ? "above" : "below"} ${S(m)} as a secret number is ${up ? "below" : "above"} it. What is the secret number?`, `${S(m)} is exactly in the middle between two numbers. One of them is ${S(x)}. What is the other one?`), r, [
    [d, `That is the distance. Now go ${up ? "down" : "up"} from ${S(m)}.`], [sum(t([x, 1], [d, k])), `That goes on in the same direction. Go to the other side of ${S(m)}.`], [sum(P(x, m)), "That adds the two numbers. Find the distance between them first."], [sum(t([r, 1], [d, -k])), `That goes ${S(d)} too far.`], [sum(t([r, 1], [one, 1])), "That is one whole too much."],
  ], `The distance: ${how(up ? t([x, 1], [m, -1]) : t([m, 1], [x, -1]))} Then ${how(t([m, 1], [d, -k]))}`);
};
/** 7.11.2: the part after lunch is only told as "less". Metric and US. */
const w: Maker = (rnd) => {
  const u = sys.us ? "miles" : "kilometers", [T0, a, b] = draw(rnd, 3, 40, sys.us ? [[11, 17], [4, 6], [1, 2]] : [[16, 26], [6, 9], [1, 3]], (r) => [t([r[1], 1], [r[2], -1]), t([r[0], 1], [r[1], -2], [r[2], 1])]), e = sum(t([a, 1], [b, -1])), s = sum(P(a, e));
  return fq(rnd, L, `${form(rnd, `A bike trail is ${S(T0)} ${u} long. A group rides ${S(a)} ${u} before lunch. After lunch it rides ${S(b)} ${u} less than before lunch.`, `Two towns are ${S(T0)} ${u} apart. A bus drives ${S(a)} ${u} and stops. Then it drives on, ${S(b)} ${u} less than the first time.`)} How many ${u} are left?`, sum(t([T0, 1], [s, -1])), [
    [sum(t([T0, 1], [a, -1])), "That leaves out the second part."], [sum(t([T0, 1], [a, -1], [b, -1])), `${S(b)} is not the second part. It is ${S(b)} less than the first one.`], [sum(t([T0, 1], [a, -2], [b, -1])), "The second part is shorter than the first, not longer."], [s, "That is how far it was so far."], [sum(t([T0, 1], [a, -2])), "The two parts are not equally long."],
  ], `The second part: ${how(t([a, 1], [b, -1]))} Both parts: ${how(P(a, e))} Left: ${how(t([T0, 1], [s, -1]))}`);
};
/** 7.11.3: two letters, one of them in both sentences. */
const c: Maker = (rnd) => {
  const pl = rnd() < 0.5, [A, a, B] = draw(rnd, 3, 40, [[5, 11], [1, 4], [1, 4]], (r) => [t([r[0], 1], [r[1], -1]), t([r[0], 1], [r[2], -1]), t([r[2], 1])]), s = sum(t([A, 1], [a, pl ? 1 : -1])), d = sum(t([A, 1], [B, -1]));
  return fq(rnd, L, `A ${pl ? "+" : "−"} ${S(a)} = ${S(s)}, and A − B = ${S(d)}. ${form(rnd, "What number is B?", "Which number does B stand for?")}`, B, [
    [A, "That is A. Now use the second sentence."], [sum(P(A, d)), `B was taken away from A, so subtract ${S(d)} from A.`], [sum(t([s, 1], [d, -1])), `${S(s)} is not A. Find A with the first sentence.`], [sum(t([s, 1], [a, pl ? 1 : -1], [d, -1])), pl ? `A is less than ${S(s)}: subtract ${S(a)}.` : `A is more than ${S(s)}: add ${S(a)}.`], [d, "That is the difference of A and B, not B."],
  ], `A = ${how(t([s, 1], [a, pl ? -1 : 1]))} Then B = ${how(t([A, 1], [d, -1]))}`);
};
/** 7.12.1: the second film is told by the first. */
const m: Maker = (rnd) => {
  const [a, b, br] = draw(rnd, 3, 24, [[1, 2], [0, 0], [0, 0]], (r) => [t([r[0], 2], [r[1], -1], [r[2], 1])], (r) => v(r[2]) < 0.6 && v(r[1]) < 0.9, [2, 3, 4, 6, 10, 12]), less = rnd() < 0.6, k = less ? -1 : 1, B = sum(t([a, 1], [b, k])), N = who(rnd);
  return fq(rnd, L, `${form(rnd, `The first film lasts ${S(a)} hours. The second one is ${S(b)} hour ${less ? "shorter" : "longer"}. Between them there is a break of ${S(br)} hour. How many hours does it all take?`, `${N} builds a model for ${S(a)} hours, rests for ${S(br)} hour and then paints it. The painting takes ${S(b)} hour ${less ? "less" : "more"} than the building. How many hours is that in all?`)}`, sum(P(a, B, br)), [
    [sum(P(a, B)), "The time between the two was left out."], [sum(P(a, b, br)), `${S(b)} hour is only the difference, not the second time.`], [sum(t([a, 2], [b, -k], [br, 1])), `The second time is ${less ? "shorter" : "longer"} than the first.`], [sum(P(B, br)), "The first time is missing."], [sum(P(a, a, br)), "The two times are not equal."],
  ], `The second time: ${how(t([a, 1], [b, k]))} In all: ${how(P(a, B, br))}`);
};
/** 7.12.2: two times everything, then what still fits. */
const r: Maker = (rnd) => {
  const u = sys.us ? "cups" : "liters", [a, b] = draw(rnd, 2, 30, sys.us ? [[2, 4], [1, 3]] : [[1, 2], [0, 1]], (r) => [P(...r), P(...r, ...r)], (r) => v(r[0]) > v(r[1]), sys.us ? [2, 3, 4, 6, 8] : [2, 4, 5, 10, 20]), s = sum(P(a, b)), d = sum(P(s, s)), G: R = [Math.ceil(v(d)) + int(rnd, 1, 3), 1], [j, f] = pick(rnd, [["apple juice", "water"], ["orange juice", "sparkling water"], ["cherry juice", "cold tea"]]);
  return fq(rnd, L, form(rnd, `For one drink you mix ${S(a)} ${u} of ${j} and ${S(b)} ${u} of ${f}. ${who(rnd)} makes it two times in a bowl that holds ${G[0]} ${u}. How many more ${u} fit into the bowl?`, `A recipe takes ${S(a)} ${u} of ${j} and ${S(b)} ${u} of ${f}. For a party, two recipes go into a pot that holds ${G[0]} ${u}. How many ${u} are still free in the pot?`).replace(/(?<=\b(?:mix|takes|and) \d+\/\d+ )(cup|liter)s/g, "$1"), sum(t([G, 1], [d, -1])), [
    [sum(t([G, 1], [s, -1])), "That is only one time the recipe. It is made two times."], [d, "That is how much is in it now."], [sum(t([G, 1], [a, -2])), `The ${f} was left out.`], [sum(t([G, 1], [a, -2], [b, -1])), `The ${f} goes in two times, too.`], [sum(t([G, 1], [a, -1], [b, -2])), `The ${j} goes in two times, too.`], [s, "That is one time the recipe."],
  ], `One time: ${how(P(a, b))} Two times: ${how(P(s, s))} Free: ${how(t([G, 1], [d, -1]))}`);
};
/** 7.12.3: three parts, the second told by the first. */
const s: Maker = (rnd) => {
  const u = sys.us ? "pounds" : "kilograms", less = rnd() < 0.4, k = less ? -1 : 1, [T0, a, b] = draw(rnd, 3, 40, sys.us ? [[20, 32], [6, 9], [1, 3]] : [[12, 18], [3, 5], [1, 2]], (r) => [t([r[0], 1], [r[1], -2], [r[2], -k])]), B = sum(t([a, 1], [b, k])), ab = sum(P(a, B));
  return fq(rnd, L, `${form(rnd, `Three bags weigh ${S(T0)} ${u} together. The first one weighs ${S(a)} ${u}. The second one weighs ${S(b)} ${u} ${less ? "less" : "more"} than the first.`, `Three dogs weigh ${S(T0)} ${u} in all. Rex weighs ${S(a)} ${u}. Bella weighs ${S(b)} ${u} ${less ? "less" : "more"} than Rex.`)} How many ${u} does the third one weigh?`, sum(t([T0, 1], [ab, -1])), [
    [ab, "That is the weight of the first two together."], [B, "That is the weight of the second one."], [sum(t([T0, 1], [a, -1], [b, -1])), `${S(b)} ${u} is only the difference between the first two.`], [sum(t([T0, 1], [a, -2], [b, k])), `The second one is ${less ? "lighter" : "heavier"} than the first.`], [sum(t([T0, 1], [B, -1])), "The first one was not taken away."], [sum(t([T0, 1], [a, -1])), "The second one was not taken away."],
  ], `The second one: ${how(t([a, 1], [b, k]))} The first two: ${how(P(a, B))} The third one: ${how(t([T0, 1], [ab, -1]))}`);
};
export const EXTRA7 = { es, eq: eqv, lc, ma, af, sm, sf, as, t3, a3, w3, em, ml, xa, ls, xs, y, w, c, m, r, s };

// ======================= the levels' own third questions =======================
const E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const;
const ALLK: Kind[] = ["mult", "share", "cop"];
/** which sum has this value: the others have slips in them */
const which = (rnd: Rnd, level: "medium", q: (s: string) => string, a: R, b: R) => {
  const g = sum(P(a, b)), set = new Set([v(g)]), c: TCand[] = [], f = (x: R, z: R) => { const w = sum(P(x, z)); if (x[0] < 1 || z[0] < 1 || x[0] >= x[1] || z[0] >= z[1] || gcd(x[0], x[1]) > 1 || gcd(z[0], z[1]) > 1 || set.has(v(w))) return; set.add(v(w)); c.push([ex(P(x, z)), `That makes ${S(w)}.`]); };
  f([b[0], a[1]], [a[0], b[1]]); for (const d of [1, -1, 2, -2, 3]) { f([a[0] + d, a[1]], b); f(a, [b[0] + d, b[1]]); f([a[0] + d, a[1]], [b[0] - d, b[1]]); }
  return c.length < 3 ? undefined : tt(rnd, level, q(S(g)), ex(P(a, b)), c.slice(0, 6), how(P(a, b)));
};
const afM: Maker = (rnd) => re(() => { const [a, b] = two(rnd, MID, ALLK, 1, [0, 0], [0, 0], lt); return Math.max(a[1], b[1]) > 4 && Math.min(a[1], b[1]) > 2 ? which(rnd, M1, (x) => form(rnd, `Which sum is equal to ${x}?`, `Find the two fractions that make ${x} together.`), a, b) : undefined; });
const smE: Maker = (rnd) => {
  const { n, k, x } = re(() => { const n = pick(rnd, [6, 8, 9, 10, 12]), k = int(rnd, 3, n - 1), x = int(rnd, 1, k - 1); return gcd(k - x, n) > 1 ? { n, k, x } : undefined; });
  return fq(rnd, E1, form(rnd, "What fraction of the strip is shaded and not crossed out?", "Some shaded parts are crossed out. What fraction of the strip is left?"), [k - x, n], [[[k, n], "That counts the crossed-out parts, too."], [[x, n], "That is the part that is crossed out."], [[n - k, n], "That is the white part of the strip."], [[k - x, k], "Count all the parts of the strip, the white ones, too."], [[n - x, n], "The white parts were never shaded."]], `${k} of the ${n} parts are shaded, and ${x} of them ${x > 1 ? "are" : "is"} crossed out. ${k} − ${x} = ${k - x}, so ${fr(k - x, n)} = ${S([k - x, n])} is left.`, bars({ n, k, x }));
};
const smH: Maker = (rnd) => {
  const [a, b] = re(() => { const p = two(rnd, STR, ALLK, -1, [0, 0], [0, 0], lt); return v(p[0]) > v(p[1]) ? p : undefined; }), l = lcd([a, b]), A = (a[0] * l) / a[1], B = (b[0] * l) / b[1];
  return fq(rnd, H1, form(rnd, `${S(a)} of the first strip is shaded, and ${S(b)} of the second. How much must you cross out on the first strip so that both show the same?`, `The first strip shows ${S(a)}, the second one ${S(b)}. What fraction must be crossed out on the first strip to make them equal?`), sum(t([a, 1], [b, -1])), [[sum(P(a, b)), "That adds the two amounts."], [b, "That is what must stay, not what you cross out."], [[a[0], l], "The numerator must be renamed, too."], [[Math.abs(a[0] - b[0]), l], "The numerators must be renamed, too."]], `In parts of the same size: ${A} of ${l} and ${B} of ${l}. Cross out ${A} − ${B} = ${A - B}: ${how(t([a, 1], [b, -1]))}`, bars({ n: a[1], k: a[0] }, { n: b[1], k: b[0] }));
};
const sub2 = (rnd: Rnd): [R, R, R] => { const [a, b] = re(() => { const p = two(rnd, MID, ALLK, -1, [0, 0], [0, 0], lt); return v(p[0]) > v(p[1]) ? p : undefined; }); return [a, b, sum(t([a, 1], [b, -1]))]; };
const sfE: Maker = (rnd) => {
  const [a, b, c] = re(() => { const p = sub2(rnd); return S(p[1]) !== S(p[2]) ? p : undefined; }), [x, y, z] = [a, b, c].map((r) => S(r));
  return tt(rnd, E1, form(rnd, `Which addition checks ${x} − ${y} = ${z}?`, `${who(rnd)} writes ${x} − ${y} = ${z}. Which addition shows that it is right?`), `${z} + ${y} = ${x}`, [[`${x} + ${y} = ${z}`, `${x} is the greatest number. It cannot be a part of ${z}.`], [`${x} + ${z} = ${y}`, `${x} is greater than ${y}, so this sum is not true.`], [`${y} + ${x} = ${z}`, `${z} is less than ${x}, so this sum is not true.`], [`${z} + ${x} = ${y}`, `${y} is less than ${x}. It cannot be the sum.`]], `Add what is left and what was taken away. Then the first number must come back: ${z} + ${y} = ${x}.`);
};
const sfM: Maker = (rnd) => {
  const n = re(() => { const n = int(rnd, 5, 20); return n % 10 ? n : undefined; }), a = re(() => { const a = top(rnd, n); return Math.abs(a / n - 0.5) > 0.06 ? a : undefined; }), h: R = [1, 2], A: R = [a, n], up = a / n > 0.5, ts = up ? t([A, 1], [h, -1]) : t([h, 1], [A, -1]);
  return fq(rnd, M1, form(rnd, `How far is ${fr(a, n)} from 1/2 on the number line?`, `What is the difference between ${fr(a, n)} and 1/2?`), sum(ts), [[sum(P(A, h)), "That adds the two numbers. The distance is their difference."], [[n - a, n], `That is the distance from ${fr(a, n)} to 1.`], [[Math.abs(a - 1), lcm(n, 2)], "The numerators must be renamed, too."], [[Math.abs(a - 1), n - 2], "That subtracts the numerators and the denominators."]], `${fr(a, n)} is ${up ? "greater" : "less"} than 1/2. ${how(ts)}`);
};
const asE: Maker = (rnd) => {
  const [a, b] = re(() => { const p = two(rnd, MID, ALLK, 1, [0, 0], [0, 0], lt); return S(p[0]) !== S(p[1]) ? p : undefined; }), g = sum(P(a, b)), k = rnd() < 0.5, [A, B, G] = [a, b, g].map((r) => S(r));
  return fq(rnd, E1, form(rnd, `${A} + ${B} = ${G}. What is ${G} − ${k ? A : B}?`, `You know that ${A} + ${B} = ${G}. Use it to find ${G} − ${k ? A : B}.`), k ? b : a, [[k ? a : b, "That is the number you take away. The other part is left."], [sum(P(g, k ? a : b)), "That adds. You take a part away from the whole."], [g, "That is the whole. A part of it is taken away."], [sum(P(g, k ? b : a)), "That is more than the whole, but a part is taken away."]], `${G} is the whole, and ${A} and ${B} are its parts. Take away ${k ? A : B}, and ${k ? B : A} is left.`);
};
const asM: Maker = (rnd) => {
  const [a, f, b] = draw(rnd, 3, 36, [], (r) => [P(r[0], r[1]), P(r[2], r[1])], (r, x) => v(sum(P(r[0], r[1]))) < 1 && v(x) < 1.5), A = sum(P(a, f)), B = sum(P(b, f));
  return fq(rnd, M1, form(rnd, `A machine adds the same fraction to every number. It turns ${S(a)} into ${S(A)}. What does it make of ${S(b)}?`, `The same fraction is added to two numbers. The first changes from ${S(a)} to ${S(A)}. What does ${S(b)} change to?`), B, [[f, `That is the fraction that is added. Add it to ${S(b)}.`], [sum(P(b, A)), `The machine does not add ${S(A)}. That is its first result.`], [sum(P(b, a)), `The machine does not add ${S(a)}. That is the first number.`], [A, "That is the result of the first number."], [sum(t([b, 1], [f, -1])), "The machine adds, it does not subtract."]], `The machine adds ${how(t([A, 1], [a, -1]))} Then ${how(P(b, f))}`);
};
const a3H: Maker = (rnd) => {
  const [a, b, c] = draw(rnd, 3, 40, [], (r) => [t([r[1], 1], [r[2], -1]), t([r[0], 1], [r[1], -1], [r[2], 1])]), d = sum(t([b, 1], [c, -1]));
  return fq(rnd, H1, form(rnd, `What is ${S(a)} − (${S(b)} − ${S(c)})?`, `Work it out: ${S(a)} − (${S(b)} − ${S(c)}) = ?`), sum(t([a, 1], [b, -1], [c, 1])), [[sum(t([a, 1], [b, -1], [c, -1])), `Only the difference in the parentheses is taken away, not ${S(b)} and ${S(c)}.`], [d, "That is only the value of the parentheses."], [sum(P(a, d)), "The value of the parentheses must be taken away, not added."], [sum(t([a, 1], [b, -1])), `${S(c)} was left out.`], [sum(P(a, b, c)), "That adds all the numbers. Look at the signs."]], `In the parentheses: ${how(t([b, 1], [c, -1]))} Then ${how(t([a, 1], [d, -1]))}`);
};
const emM: Maker = (rnd) => {
  const up = rnd() < 0.5, mn = (w0: number): R => { const n = int(rnd, 8, 16); return up ? mk(w0 - 1, [n - 1, n]) : mk(w0, [1, n]); }, a = int(rnd, 2, 9), b = int(rnd, 2, 9), [A, B] = [mn(a), mn(b)], s = a + b, o = (m: boolean, u: boolean) => `${m ? "More" : "Less"} than ${s}, because both numbers were rounded ${u ? "up" : "down"}`;
  return tt(rnd, M1, form(rnd, `${who(rnd)} estimates ${S(A)} + ${S(B)} with ${a} + ${b} = ${s}. What is true of the exact sum?`, `The estimate for ${S(A)} + ${S(B)} is ${a} + ${b} = ${s}. How does the exact sum compare with it?`), o(!up, up), [[o(up, up), up ? "If both numbers were made greater, the estimate is too great." : "If both numbers were made smaller, the estimate is too small."], [o(!up, !up), `Look at ${S(A)}: ${a} is ${up ? "greater" : "less"} than that.`], [o(up, !up), `Look at ${S(A)}: ${a} is ${up ? "greater" : "less"} than that.`]], `${a} is ${up ? "greater" : "less"} than ${S(A)}, and ${b} is ${up ? "greater" : "less"} than ${S(B)}. So the estimate is too ${up ? "great" : "small"}, and the exact sum is ${up ? "less" : "more"} than ${s}.`);
};
const mlH: Maker = (rnd) => {
  const mk1 = (d: number): [string, string] => { const [n, a] = re(() => { const n = pick(rnd, [5, 7, 8, 9, 10, 11, 12]), a = int(rnd, 2, n - 2), b = n + d - a; return gcd(a, n) === 1 && gcd(b, n) === 1 && b > 0 && b < n ? [n, a] : undefined; }), x = mk(int(rnd, 1, 6), [a, n]), y = mk(int(rnd, 1, 6), [n + d - a, n]); return [ex(P(x, y)), S(sum(P(x, y)))]; };
  const [q, g] = mk1(0), c = re(() => { const l = [mk1(pick(rnd, [-1, 1])), mk1(pick(rnd, [-2, 2])), mk1(pick(rnd, [-1, 1, 2]))]; return new Set([q, ...l.map((x) => x[0])]).size === 4 ? l : undefined; });
  return tt(rnd, H1, form(rnd, "Which sum is a whole number?", "In which sum do the fractions make exactly one whole?"), q, c.map(([x, r]): TCand => [x, `That is ${r}, so a fraction is left.`]), `${q} = ${g}. The two fractions make exactly one whole.`);
};
const xaM: Maker = (rnd) => {
  const W0 = int(rnd, 5, 11), one1 = (big: boolean): [string, string] => { const [x, y] = re(() => { const a = int(rnd, 1, W0 - 2), p = two(rnd, MID, ALLK, 1, [a, a], [W0 - 1 - a, W0 - 1 - a]); const g = v(sum(P(...p))); return big ? (g > W0 + 0.04 && g < W0 + 0.6 ? p : undefined) : g < W0 - 0.04 && g > W0 - 0.6 ? p : undefined; }); return [ex(P(x, y)), S(sum(P(x, y)))]; };
  const more = rnd() < 0.5, [q, g] = one1(more), c = re(() => { const l = [0, 1, 2].map(() => one1(!more)); return new Set(l.map((x) => x[0])).size === 3 ? l : undefined; });
  return tt(rnd, M1, `Which sum is ${more ? "more" : "less"} than ${W0}?`, q, c.map(([x, r]): TCand => [x, `That is ${r}, and this is ${more ? "less" : "more"} than ${W0}.`]), `The fractions make ${more ? "more" : "less"} than one whole: ${q} = ${g}.`);
};
const lsE: Maker = (rnd) => {
  const n = pick(rnd, [5, 6, 7, 8, 9, 10, 11, 12]), a = top(rnd, n), w0 = int(rnd, 2, 12);
  return wn(rnd, E1, form(rnd, `Open one whole. What numerator is missing? ${w0} ${a}/${n} = ${w0 - 1} ___/${n}`, `${w0} ${a}/${n} = ${w0 - 1} ___/${n}. Which numerator goes in the blank?`), n + a, [[10 + a, `One whole is ${n}/${n} here, not 10 parts.`], [a, `One whole was opened, so there are ${n} parts more.`], [n, `The ${a} ${a > 1 ? "parts" : "part"} that ${a > 1 ? "were" : "was"} there before ${a > 1 ? "count" : "counts"}, too.`], [n - a, `The ${n} parts come to the ${a}. Add them.`], [n * 2 + a, "That opens two wholes, but only one is missing."]], `One whole is ${n}/${n}. With the ${a}/${n} that ${a > 1 ? "were" : "was"} there it is ${n} + ${a} = ${n + a} parts.`);
};
const yE: Maker = (rnd) => {
  const r1 = rnd() < 0.5, k = r1 ? 1 : -1, [a, b, c] = draw(rnd, 3, 24, [[5, 12], [1, 3], [1, 3]], (r) => [t([r[0], 1], [r[1], k]), t([r[0], 1], [r[1], k], [r[2], -k])], () => true, [2, 3, 4, 6, 8, 12]), f = (x: boolean) => (x ? "right" : "left");
  const e = sum(t([a, 1], [b, k]));
  return fq(rnd, E1, form(rnd, `On a number line, start at ${S(a)}. Go ${S(b)} to the ${f(r1)} and then ${S(c)} to the ${f(!r1)}. Where are you now?`, `A snail on a number line starts at ${S(a)}. It goes ${S(b)} to the ${f(r1)} and ${S(c)} back to the ${f(!r1)}. Where does it stop?`), sum(t([e, 1], [c, -k])), [[e, "That is only the first move."], [sum(t([a, 1], [b, -k], [c, k])), "Right means more, left means less. The two directions were mixed up."], [sum(t([e, 1], [c, k])), "The second move goes in the other direction."], [sum(t([a, 1], [c, -k])), "The first move was left out."]], `${how(t([a, 1], [b, k]))} Then ${how(t([e, 1], [c, -k]))}`);
};
const wM: Maker = (rnd) => {
  const u = sys.us ? "pounds" : "kilograms", [a, b] = draw(rnd, 2, 30, sys.us ? [[3, 9], [2, 7]] : [[2, 6], [1, 4]], (r) => [P(...r)], () => true, [2, 3, 4, 5, 8, 10]), g = sum(P(a, b));
  return fq(rnd, M1, form(rnd, `Two parcels weigh ${S(g)} ${u} together. One of them weighs ${S(a)} ${u}. How many ${u} does the other one weigh?`, `A cat and a rabbit weigh ${S(g)} ${u} together. The cat weighs ${S(a)} ${u}. How many ${u} does the rabbit weigh?`), b, [[sum(P(g, a)), `${S(g)} ${u} is already both together. Subtract.`], [sum(P(b, one)), "One whole was opened, but it was not taken from the whole numbers."], [a, "That is the one you know."], [sum(t([b, 1], [one, -1])), "That is one whole too little."]], `Take the part you know away from the whole: ${how(t([g, 1], [a, -1]))}`);
};
const cE: Maker = (rnd) => {
  const [a, b] = draw(rnd, 2, 40, [[4, 9], [1, 3]], (r) => [t([r[0], 1], [r[1], -1])]), g = sum(P(a, b)), k = int(rnd, 0, 3), [A, B, G] = [a, b, g].map((r) => S(r));
  const [q, big, sm1, add] = ([[`___ − ${B} = ${A}`, A, B, true], [`${B} + ___ = ${G}`, G, B, false], [`${G} − ___ = ${B}`, G, B, false], [`___ + ${A} = ${G}`, G, A, false]] as [string, string, string, boolean][])[k], S1 = `Subtract ${sm1} from ${big}`, A1 = `Add ${big} and ${sm1}`;
  return tt(rnd, E1, form(rnd, `${q}. What must you do to find the missing number?`, `Which step finds the missing number? ${q}`), add ? A1 : S1, [[add ? S1 : A1, add ? `${sm1} was taken away from the missing number. Put it back.` : "The whole is there already. A part is missing."], [`Subtract ${big} from ${sm1}`, `${big} is greater than ${sm1}, so this does not work.`], [`Add ${sm1} two times to ${big}`, `One step is enough. ${sm1} stands there only once.`], [`Write ${add ? A : sm1} again`, "The missing number is not the same as a number you see."]], add ? `The number at the start is missing. Put back what was taken away: ${big} + ${sm1}.` : `${big} is the whole, and ${sm1} is a part of it. The other part is ${big} − ${sm1}.`);
};
const cM: Maker = (rnd) => {
  const [x, a, b] = draw(rnd, 3, 40, [[2, 7], [1, 4], [1, 4]], (r) => [P(r[0], r[1]), P(r[0], r[2])]), g = sum(P(x, a)), h = sum(P(x, b));
  return fq(rnd, M1, form(rnd, `n + ${S(a)} = ${S(g)}. What is n + ${S(b)}?`, `${who(rnd)} knows that n + ${S(a)} = ${S(g)}. What is n + ${S(b)}, with the same n?`), h, [[x, `That is n. Now add ${S(b)}.`], [sum(P(g, b)), `${S(g)} is not n. ${S(a)} is already in it.`], [sum(P(g, a, b)), `To find n, subtract ${S(a)} from ${S(g)}.`], [sum(P(x, a, b)), `The ${S(a)} must go away before ${S(b)} comes.`], [sum(t([x, 1], [b, -1])), `That subtracts ${S(b)} instead of adding it.`]], `n = ${how(t([g, 1], [a, -1]))} Then ${how(P(x, b))}`);
};
const cH: Maker = (rnd) => {
  const { a, g, d, o } = re(() => { const [d, a] = draw(rnd, 2, 24, [[2, 6], [1, 6]], (r) => [P(...r)], () => true, [2, 3, 4, 5, 6, 8, 12]), more = rnd() < 0.5, g = sum(P(d, a)), D1 = red(d), n = D1[1], k = more ? 1 : -1, l = [k, -1 * k, -2 * k, -3 * k].map((j): R => [D1[0] + j, n]); return l.every((x) => x[0] > 0 && x[0] % n) ? { a, g, d, o: { more, l } } : undefined; });
  return bq(rnd, H1, form(rnd, `Which number makes this true? ${S(a)} + ___ is ${o.more ? "greater" : "less"} than ${S(g)}.`, `The sum ${S(a)} + ___ must be ${o.more ? "greater" : "less"} than ${S(g)}. Which number fits?`), v(o.l[0]), (x) => S([Math.round(x * un(d)), un(d)]), o.l.slice(1).map((r): [number, string] => [v(r), `Then the sum is ${S(sum(P(a, r)))}, and that is ${o.more ? "less" : "greater"} than ${S(g)}.`]), `${how(t([g, 1], [a, -1]))} So the number must be ${o.more ? "greater" : "less"} than ${S(d)}, and ${S(o.l[0])} is.`, () => undefined);
};
export const THIRD7: Partial<Record<keyof typeof EXTRA7, Thirds>> = { af: { medium: afM }, sm: { easy: smE, hard: smH }, sf: { easy: sfE, medium: sfM }, as: { easy: asE, medium: asM }, a3: { hard: a3H }, em: { medium: emM }, ml: { hard: mlH }, xa: { medium: xaM }, ls: { easy: lsE }, y: { easy: yE }, w: { medium: wM }, c: { easy: cE, medium: cM, hard: cH } };
