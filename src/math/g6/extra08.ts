// Grade 6 Topic 8: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra08.ts works every answer out again.
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, dec as N, type Maker, pct, usd, xn } from "./build";
import { D, re, X } from "./shared";
import { add, and, big, type Cx, dots, dp, five, gl, type Gp, gt, hp, J, list, lo, mad, mean, med, mix, SQ, sml, srt, sum, unt } from "./t08";

const M = "−", AGAIN = "Calculate once more, step by step.";
const isI = (v: number) => Number.isInteger(clean(v)), I1 = { int: true, u: 1 } as const, H = { u: 0.5 } as const;
/** one decimal place at most */
const d1 = (...l: number[]) => l.every((v) => isI(v * 10));
const many = (n: number, c: Cx) => `${n} ${c.es}`;
/** the last number of a group */
const hi = (G: Gp, i: number) => lo(G, i) + G.w - 1;
/** "12 meters" */
const of = (n: number, c: Cx) => `${N(n)} ${c.o}`;

/** 8.1.1: how many of five questions are statistical? */
const sq: Maker = (rnd) => {
  const k = int(rnd, 1, 4), S = shuffled(rnd, SQ).slice(0, 5), y = shuffled(rnd, [0, 1, 2, 3, 4].map((i) => i < k)), qs = S.map((s, i) => (y[i] ? s[0] : s[int(rnd, 1, 3)])), L = "ABCDE", yes = [...L].filter((_, i) => y[i]), no = [...L].filter((_, i) => !y[i]);
  const few = yes[int(rnd, 0, k - 1)], more = no[int(rnd, 0, 4 - k)];
  return xn(rnd, `${qs.map((q, i) => `${L[i]}: ${q}`).join(" ")} How many of these five questions are statistical?`, k, [0, 1, 2, 3, 4, 5].filter((v) => v !== k).map((v): [number, string] => [v, v < k ? `The answers to question ${few} vary, so it is statistical, too.` : `Question ${more} has just one answer, so it is not statistical.`]),
    `The answers vary only in ${yes.length === 1 ? `question ${yes[0]}` : `the questions ${yes.slice(0, -1).join(", ")} and ${yes[k - 1]}`}. The other questions have just one answer.`, { int: true, u: 1, ok: (v) => v >= 0 && v <= 5 });
};
/** 8.1.2: compare what the dots hold, not the dots. */
const dpX: Maker = (rnd) => {
  const c = sml(rnd), { P, k, A, B } = re(() => { const P = dots(rnd, c, 5, int(rnd, 11, 16)), k = P.from + int(rnd, 1, 3), A = P.x.filter((v) => v >= k), B = P.x.filter((v) => v < k); return B.length > 1 && A.length > 2 && sum(A) - sum(B) > 5 && A.length !== B.length ? { P, k, A, B } : undefined; }), r = sum(A) - sum(B), G = A.filter((v) => v > k);
  const w = (l: number[]) => [...new Set(l)].map((v) => `${l.filter((x) => x === v).length} ${X} ${v}`).join(" + ");
  return xn(rnd, `Put together the ${c.o} of all ${c.es} with at least ${k} ${c.o}. Then put together the ${c.o} of all the other ${c.es}. How much greater is the first number?`, r, [
    [Math.abs(A.length - B.length), `That compares the ${c.es}, not the ${c.o}.`], [sum(A), `Subtract the ${c.o} of the other ${c.es}.`], [sum(B), `That is only what the other ${c.es} have.`], [sum(A) + sum(B), `Subtract, do not add.`], [sum(G) - sum(P.x.filter((v) => v <= k)), `At least ${k} takes ${k}, too.`], [sum([...new Set(A)]) - sum([...new Set(B)]), "Each dot counts, not only each number."], [r + k, AGAIN], [r - k, AGAIN],
  ], `At least ${k}: ${w(A)} = ${sum(A)}. The others: ${w(B)} = ${sum(B)}. ${sum(A)} ${M} ${sum(B)} = ${r}.`, { int: true, u: 2, pic: dp(P, c) });
};
/** 8.1.3: two columns from the count and the sum. */
const cd: Maker = (rnd) => {
  const c = sml(rnd), { a, x, n } = re(() => { const a = int(rnd, c.lo, Math.min(6, c.hi - 3)), x = [int(rnd, 1, 5), int(rnd, 1, 6), int(rnd, 2, 7), int(rnd, 2, 7)], n = sum(x); return x[2] !== x[3] && n >= 12 && n <= 20 ? { a, x, n } : undefined; }), T = sum(x.map((f, i) => f * (a + i))), R = n - x[0] - x[1], W = T - x[0] * a - x[1] * (a + 1), r = x[3];
  return xn(rnd, `${n} ${c.es} have ${T} ${c.o} in all. You draw a dot plot with the numbers from ${a} to ${a + 3}. ${x[0]} ${x[0] === 1 ? "dot stands" : "dots stand"} above ${a}, and ${x[1]} above ${a + 1}. How many dots stand above ${a + 3}?`, r, [
    [x[2], `That is the number of dots above ${a + 2}.`], [R, `Those are the dots above ${a + 2} and ${a + 3} together.`], [R / 2, "The two columns are not equally high."], [W, `That is the sum of the other numbers, not their count.`], [r + 1, `Then the sum of all numbers is not ${T}.`], [r - 1, `Then the sum of all numbers is not ${T}.`], [r + 2, `Then the sum of all numbers is not ${T}.`], [r - 2, `Then the sum of all numbers is not ${T}.`],
  ], `${n} ${M} ${x[0]} ${M} ${x[1]} = ${R} dots are left, and together they stand for ${T} ${M} ${x[0]} ${X} ${a} ${M} ${x[1]} ${X} ${a + 1} = ${W}. If all stood above ${a + 2}, that would be ${R} ${X} ${a + 2} = ${R * (a + 2)}. ${W} ${M} ${R * (a + 2)} = ${r}, so ${r} of them stand 1 higher.`, I1);
};
/** 8.2.1: the mean of two groups. */
const mm: Maker = (rnd) => {
  const c = mix(rnd), { a, b, x, y, r } = re(() => { const a = int(rnd, 3, 20), b = int(rnd, 3, 20), x = int(rnd, c.lo, 40), y = int(rnd, c.lo, 40), r = (a * x + b * y) / (a + b); return a !== b && Math.abs(x - y) >= 4 && isI(r * 2) && Math.abs(r - (x + y) / 2) >= 1 ? { a, b, x, y, r } : undefined; }), S = a * x + b * y;
  return xn(rnd, `${many(a, c)} have a mean of ${of(x, c)}. ${b} more ${c.es} have a mean of ${of(y, c)}. What is the mean of all ${a + b} ${c.es}, in ${c.o}?`, r, [
    [(x + y) / 2, "The two groups do not have the same size."], [(a * y + b * x) / (a + b), `The ${a} ${c.es} have the mean ${x}, not ${y}.`], [x + y, "A mean of all lies between the two means."], [(x + y) / (a + b), "Multiply each mean by the number in its group first."], [S / a, `Divide by all ${a + b} ${c.es}.`], [S / b, `Divide by all ${a + b} ${c.es}.`], [Math.abs(x - y), "That is the difference of the two means."], [r + 1, AGAIN], [r - 1, AGAIN],
  ], `First group: ${a} ${X} ${x} = ${N(a * x)}. Second group: ${b} ${X} ${y} = ${N(b * y)}. Together: ${N(S)}, and ${N(S)} ${D} ${a + b} = ${N(r)}.`, { u: isI(r) ? 1 : 0.5 });
};
/** 8.2.2: one number was written down wrong, with its digits changed. */
const ch: Maker = (rnd) => {
  const c = big(rnd), { n, m, p, w } = re(() => { const n = pick(rnd, [3, 4, 5, 6, 9, 10, 12, 15, 18]), m = int(rnd, 18, 45), a = int(rnd, 1, 6), b = int(rnd, 1, 6), p = 10 * a + b, w = 10 * b + a; return a !== b && d1((p - w) / n) && n * m - w > (n - 1) * 5 && m + (p - w) / n > 8 && m !== w && m !== p ? { n, m, p, w } : undefined; }), g = p - w, r = m + g / n, up = g > 0;
  return xn(rnd, `The mean of ${many(n, c)} is ${m} ${c.o}. Then somebody sees a mistake: one number is ${p}, not ${w}. What is the right mean?`, r, [
    [m - g / n, `The right number is ${up ? "greater" : "less"}, so the mean gets ${up ? "greater" : "smaller"}.`], [m + g, `All ${n} ${c.es} share the change, so divide it by ${n}.`], [(n * m + p) / (n + 1), `The count does not change: there are still ${n} ${c.es}.`], [(n * m + p) / n, `Take the wrong ${w} out first.`], [(n * m - w) / (n - 1), `The right number must go in, too.`], [m, "The sum changes, so the mean changes, too."], [p, "That is only one number."], [r + 1, AGAIN], [r - 1, AGAIN],
  ], `The right number is ${Math.abs(g)} ${up ? "greater" : "less"}: ${Math.max(p, w)} ${M} ${Math.min(p, w)} = ${Math.abs(g)}. ${n} numbers share it: ${Math.abs(g)} ${D} ${n} = ${N(Math.abs(g) / n)}. ${m} ${up ? "+" : M} ${N(Math.abs(g) / n)} = ${N(r)}.`, H);
};
/** 8.2.3: two equal new things change the mean. */
const mn: Maker = (rnd) => {
  const c = mix(rnd), { n, m, k, z } = re(() => { const n = int(rnd, 3, 10), m = int(rnd, c.lo + 3, 35), k = pick(rnd, [2, 3]), z = m + int(rnd, 1, 6) * (rnd() < 0.7 ? 1 : -1), r = ((n + k) * z - n * m) / k; return isI(r) && r >= c.lo && r <= 75 && r !== m ? { n, m, k, z } : undefined; }), A = n * m, B = (n + k) * z, r = (B - A) / k, w = k === 2 ? "Two" : "Three";
  return xn(rnd, `${many(n, c)} have a mean of ${of(m, c)}. ${w} new ${c.es} come, ${c.v === "have" ? `${k === 2 ? "both" : "all"} with the same number of ${c.o}` : `and they ${k === 2 ? "both" : "all"} ${c.v} the same`}. Now the mean is ${of(z, c)}. How many ${c.o} does each new ${c.e} ${c.v}?`, r, [
    [B - A, `That is what all ${k} new ${c.es} ${c.v} together.`], [z, "That is the new mean. The new numbers must change the mean of all."], [z + (z - m), `The old ${c.es} pull the mean back, so this is not enough.`], [(B - A) / k + (z > m ? -z + m : m - z), AGAIN], [((n + k) * z - (n + k) * m) / k, `Before, there were only ${n} ${c.es}.`], [(n + 1) * z - n * m, `${w} ${c.es} are new, not one.`], [r + 1, AGAIN], [r - 1, AGAIN], [r + 2, AGAIN],
  ], `Before: ${n} ${X} ${m} = ${A}. After: ${n + k} ${X} ${z} = ${B}. The new ${c.es} together: ${B} ${M} ${A} = ${B - A}. Each: ${B - A} ${D} ${k} = ${r}.`, I1);
};
/** ordered numbers without equal neighbors */
const lad = (rnd: Rnd, n: number, a: number, b: number) => re(() => { const s = srt(list(rnd, n, a, b)); return s.every((x, i) => !i || x - s[i - 1] >= 2) ? s : undefined; });
/** 8.3.1: two numbers are missing. */
const cq: Maker = (rnd) => {
  const s = lad(rnd, 8, 8, 70), i = pick(rnd, [1, 2]), j = pick(rnd, [5, 6]), [, q1, , q3] = five(s), x = s[i], y = s[j], a = s[3 - i], b = s[11 - j], r = y - x;
  return xn(rnd, `In order: ${s.map((v, k) => (k === i || k === j ? "?" : v)).join(", ")}. The first quartile is ${N(q1)}, and the third quartile is ${N(q3)}. How much greater is the second missing number than the first one?`, r, [
    [q3 - q1, "That is the difference of the quartiles, not of the two missing numbers."], [x, "That is the first missing number."], [y, "That is the second missing number."], [x + y, "Subtract the two missing numbers, do not add them."], [b - a, "Those are the neighbors of the missing numbers."], [q3 + (q3 - b) - q1, "The first missing number is not the quartile."], [q3 - x, "The second missing number is not the quartile."], [r + 2, AGAIN], [r - 2, AGAIN], [r + 1, AGAIN],
  ], `The first one: 2 ${X} ${N(q1)} ${M} ${a} = ${x}. The second one: 2 ${X} ${N(q3)} ${M} ${b} = ${y}. The difference: ${y} ${M} ${x} = ${r}.`, I1);
};
/** 8.3.2: from one part of a box plot to another. */
const bpX: Maker = (rnd) => {
  const c = mix(rnd), st = 2, from = 2 * int(rnd, 4, 15), p = re(() => { const s = lad(rnd, 5, 1, 12); return s; }).map((v) => from + v * st), i = pick(rnd, [1, 2, 3]), over = rnd() < 0.5, parts = over ? 4 - i : i, a = int(rnd, 6, 30) * parts, one = a / parts, rest = 4 - parts, all = rnd() < 0.3, r = all ? 4 * one : rest * one;
  const cmp = (o: boolean) => (c.v === "have" ? (o ? "have more than" : "have fewer than") : `${c.v} ${o ? "more" : "less"} than`);
  return xn(rnd, `About ${a} ${c.es} ${cmp(over)} ${of(p[i], c)}. About how many ${c.es} ${all ? "does the box plot show in all" : `${cmp(!over)} ${of(p[i], c)}`}?`, r, [
    [a, "The two sides do not have the same number of parts."], [all ? 2 * a : 4 * one, all ? `One side has ${parts === 1 ? "1 part" : `${parts} parts`} of 4.` : "That is the number of all."], [one, "That is only one of the four parts."], [3 * one, `Count the parts once more.`], [2 * one, `Count the parts once more.`], [4 * a, `${a} is ${parts} parts, not one.`], [a + one, "Count the parts once more."], [5 * one, "A box plot has four parts."], [r + 2, AGAIN], [r - 2, AGAIN],
  ] as [number, string][], `On this side there ${parts === 1 ? "is 1 part" : `are ${parts} parts`} of 4. One part has ${parts === 1 ? `${a}` : `${a} ${D} ${parts} = ${one}`} ${c.es}. ${all ? `All four: 4 ${X} ${one} = ${r}.` : rest === 1 ? `On the other side there is 1 part, so ${r}.` : `On the other side there are ${rest}: ${rest} ${X} ${one} = ${r}.`}`, { int: true, u: one, pic: { kind: "bplot", from, st, boxes: [p], t: c.t } });
};
/** 8.4.1: the greatest or the least mean. */
const ft: Maker = (rnd) => {
  const c = big(rnd), top = rnd() < 0.6, { G, S } = re(() => { const w = pick(rnd, [5, 10, 20]), G: Gp = { from: w * int(rnd, 0, w === 20 ? 1 : 2), w, xs: list(rnd, 3, 1, 8) } as Gp, n = sum(G.xs), S = sum(G.xs.map((f, i) => f * (top ? hi(G, i) : lo(G, i)))); return n >= 6 && n <= 20 && S / n > 3 && isI((S / n) * 2) ? { G, S } : undefined; }), n = sum(G.xs), r = S / n, v = [0, 1, 2].map((i) => (top ? hi(G, i) : lo(G, i)));
  return xn(rnd, `What is the ${top ? "greatest" : "least"} mean that the ${c.o} can have?`, r, [
    [sum(G.xs.map((f, i) => f * (top ? lo(G, i) : hi(G, i)))) / n, `That is the ${top ? "least" : "greatest"} mean.`], [sum(v) / 3, "The groups do not have the same number of values."], [top ? v[2] : v[0], "Not all numbers are in this group."], [n / 3, "That is the mean of the frequencies."], [r + (top ? 1 : -1), top ? `The group ${gl(G, 0)} ends with ${hi(G, 0)}, not with ${lo(G, 1)}.` : AGAIN], [S / 3, `Divide by all ${n} numbers.`], [r + 2, AGAIN], [r - 2, AGAIN], [(lo(G, 0) + hi(G, 2)) / 2, "That is only the middle of the table."],
  ], `Take the ${top ? "greatest" : "least"} number of every group: ${G.xs.map((f, i) => `${f} ${X} ${v[i]}`).join(" + ")} = ${N(S)}. There are ${n} numbers, and ${N(S)} ${D} ${n} = ${N(r)}.`, { u: isI(r) ? 1 : 0.5, pic: gt(G, c).pic });
};
/** 8.4.2: from two percents and one frequency to another frequency. */
const cf: Maker = (rnd) => {
  const c = big(rnd), { n, p, q } = re(() => { const n = pick(rnd, [20, 40, 50, 60, 80, 100]), p = 5 * int(rnd, 2, 12), q = 5 * int(rnd, 2, 14); return p !== q && p + q >= 50 && p + q <= 90 && [p, q].every((v) => isI((n * v) / 100)) && 100 - p - q !== p && 100 - p - q !== q ? { n, p, q } : undefined; }), t = 100 - p - q, k = (n * t) / 100, r = (n * q) / 100, w = pick(rnd, [10, 20]), g = (i: number) => `${w * i}–${w * i + w - 1}`;
  return xn(rnd, `A frequency table shows ${c.o} in three groups. ${p}% of the ${c.es} belong to the group ${g(0)}, ${q}% to ${g(1)}, and the other ${k} ${c.es} to ${g(2)}. How many ${c.es} belong to ${g(1)}?`, r, [
    [n, "That is the number of all."], [(n * p) / 100, `That is the number of the group ${g(0)}.`], [(k * q) / 100, `${k} is not the whole. It is only ${t}%.`], [q, "That is the percent, not the number."], [k, `That is the number of the group ${g(2)}.`], [(n * (p + q)) / 100, "Those are both groups together."], [q - t + k, "Percents and numbers do not go up by the same steps."], [r + 2, AGAIN], [r - 2, AGAIN],
  ], `The last group has 100% ${M} ${p}% ${M} ${q}% = ${t}%. So 1% is ${k} ${D} ${t} = ${N(k / t)}, and the whole is ${n}. ${q}% of ${n}: ${N(q / 100)} ${X} ${n} = ${r}.`, I1);
};
/** 8.4.3: the first bar is taken away. */
const ih: Maker = (rnd) => {
  const c = unt(rnd), B = int(rnd, 4, 5), { G, n, i, a } = re(() => { const w = 10, G = { from: 10 * int(rnd, 0, 2), w, xs: list(rnd, B, 1, 12) } as Gp, n = sum(G.xs), i = int(rnd, 2, B - 1), a = sum(G.xs.slice(i)), L = n - G.xs[0]; return L <= 50 && isI((100 * a) / L) && a < L && G.xs[0] > 1 ? { G, n, i, a } : undefined; }), f = G.xs[0], L = n - f, r = (100 * a) / L;
  return xn(rnd, `All ${c.es} that ${c.v} less than ${of(lo(G, 1), c)} are taken away. What percent of the other ${c.es} ${c.v} ${of(lo(G, i), c)} or more?`, r, [
    [Math.round((1000 * a) / n) / 10, `Now there are only ${L} ${c.es}, not ${n}.`], [100 - r, `Those are the ${c.es} under ${lo(G, i)}.`], [Math.round((1000 * (a - f)) / L) / 10, `The ${f} ${c.es} that are taken away all ${c.v} less than ${lo(G, 1)}.`], [(100 * G.xs[i]) / L, `Take all bars from ${lo(G, i)} on.`], [a, "That is a number, not a percent."], [(100 * sum(G.xs.slice(i - 1))) / L, `The bar ${gl(G, i - 1)} does not belong to it.`], [r + 5, AGAIN], [r - 5, AGAIN], [r + 10, AGAIN],
  ], `There were ${add(G.xs)} = ${n} ${c.es}. Without the first bar: ${n} ${M} ${f} = ${L}. ${a} of them fit: ${a} ${D} ${L} = ${N(r / 100)}, and that is ${N(r)}%.`, { f: pct, u: 1, ok: (v) => v > 0 && v < 100, pic: hp(G, 2, c) });
};
/** 8.4.4: bars measured in squares. */
const cg: Maker = (rnd) => {
  const c = big(rnd), { h, k } = re(() => { const h = list(rnd, 4, 2, 15), k = int(rnd, 2, 9); return new Set(h).size === 4 ? { h, k } : undefined; }), m = Math.max(...h), T = sum(h), r = T * k, o = h.filter((v) => v !== m);
  return xn(rnd, `You draw a histogram on grid paper. The highest bar is ${m} squares high and stands for ${m * k} ${c.es}. The other bars are ${and(o)} squares high. How many ${c.es} are there in all?`, r, [
    [T, "Those are squares. One square stands for more."], [sum(o) * k, "The highest bar belongs to it, too."], [m * k + sum(o), `The heights of the other bars are squares, not ${c.es}.`], [4 * m * k, "The bars are not equally high."], [T * (k + 1), `One square stands for ${m * k} ${D} ${m}.`], [T * (k - 1), `One square stands for ${m * k} ${D} ${m}.`], [T * m, `One square does not stand for ${m}.`], [r + k, "Add the squares once more."], [r - k, "Add the squares once more."],
  ], `One square stands for ${m * k} ${D} ${m} = ${k} ${c.es}. All bars together: ${add(h)} = ${T} squares. ${T} ${X} ${k} = ${N(r)}.`, { int: true, u: k });
};
/** 8.5.1: a missing number first, then the mean absolute deviation. */
const ma: Maker = (rnd) => {
  const c = mix(rnd), { l, m } = re(() => { const n = pick(rnd, [4, 5]), l = list(rnd, n, c.lo, Math.min(50, c.hi)), m = mean(l); return new Set(l).size === n && isI(m) && d1(mad(l)) && mad(l) >= 2 && l.every((v) => v !== m) ? { l, m } : undefined; }), n = l.length, x = l[n - 1], K = l.slice(0, -1), e = l.map((v) => Math.abs(v - m)), r = mad(l), known = sum(K.map((v) => Math.abs(v - m)));
  return xn(rnd, `${c.h}: ${J(K)}, ?. The mean is ${m}. What is the mean absolute deviation?`, r, [
    [known / (n - 1), "The missing number belongs to the data, too."], [known / n, "Add the distance of the missing number, too."], [x, "That is the missing number."], [sum(e), `Divide the sum of the distances by ${n}.`], [sum(e) / (n - 1), `There are ${n} numbers, so divide by ${n}.`], [0, "A distance is never negative, so the distances do not cancel out."], [m, "That is the mean."], [(Math.max(...l) - Math.min(...l)) / 2, "That is half of the range."], [r + 1, AGAIN], [r - 1, AGAIN], [r + 2, AGAIN],
  ], `The missing number: ${n} ${X} ${m} = ${n * m}, and ${n * m} ${M} ${sum(K)} = ${x}. The distances from ${m} are ${J(e)}. Their sum is ${sum(e)}, and ${sum(e)} ${D} ${n} = ${N(r)}.`, { ...H, ok: (v) => v >= 0 });
};
/** 8.5.2: from the interquartile range to a missing number. */
const iq: Maker = (rnd) => {
  const low = rnd() < 0.5, i = low ? pick(rnd, [1, 2]) : pick(rnd, [5, 6]), s = lad(rnd, 8, 8, 70), [, q1, , q3] = five(s), I = q3 - q1, r = s[i], nb = low ? s[3 - i] : s[11 - i], [a, b] = low ? [s[5], s[6]] : [s[1], s[2]], Q = low ? q1 : q3, O = low ? q3 : q1;
  return xn(rnd, `In order: ${s.map((v, k) => (k === i ? "?" : v)).join(", ")}. The interquartile range is ${N(I)}. Which number is missing?`, r, [
    [Q, `That is the ${low ? "first" : "third"} quartile. It lies halfway between ${nb} and the missing number.`], [low ? O - I - nb : O + I - nb, `Double the quartile before you subtract ${nb}.`], [I, "That is the interquartile range."], [low ? b - I : a + I, "The quartile lies halfway between two numbers."], [low ? a - I : b + I, "The quartile lies halfway between two numbers."], [(s[i - 1] + s[i + 1]) / 2, "The missing number need not lie in the middle of its neighbors."], [r + 1, AGAIN], [r - 1, AGAIN], [r + 2, AGAIN], [r - 2, AGAIN],
  ].filter(([v]) => (v as number) > s[i - 1] - 20) as [number, string][], `The ${low ? "third" : "first"} quartile: (${a} + ${b}) ${D} 2 = ${N(O)}. The ${low ? "first" : "third"} one: ${N(O)} ${low ? M : "+"} ${N(I)} = ${N(Q)}. The missing number: 2 ${X} ${N(Q)} ${M} ${nb} = ${r}.`, I1);
};
/** 8.5.3: all measures of five numbers. */
const ic: Maker = (rnd) => {
  const c = mix(rnd), s = re(() => { const s = lad(rnd, 5, c.lo, Math.min(60, c.hi)); return isI(mean(s) * 2) && mean(s) !== s[2] ? s : undefined; }), R = s[4] - s[0], m = mean(s), T = sum(s), r = s[1] + s[3];
  return xn(rnd, `${c.h}: five numbers. The least one is ${s[0]}, the range is ${R}, the median is ${s[2]}, and the mean is ${N(m)}. How much are the other two numbers together?`, r, [
    [T - s[0] - s[2] - R, `${R} is the range, not the greatest number.`], [T - s[0] - s[4], "The median is one of the five numbers, too."], [r / 2, "That is only the mean of the two numbers."], [T, "That is the sum of all five."], [T - s[0] - s[2], "The greatest number must go, too."], [5 * s[2] - s[0] - s[2] - s[4], "The sum comes from the mean, not from the median."], [2 * m, "The two numbers need not have the same mean as all five."], [r + 2, AGAIN], [r - 2, AGAIN], [r + 5, AGAIN],
  ], `The greatest: ${s[0]} + ${R} = ${s[4]}. All five: 5 ${X} ${N(m)} = ${T}. The other two: ${T} ${M} ${s[0]} ${M} ${s[2]} ${M} ${s[4]} = ${r}.`, I1);
};
/** 8.6.1: how far the mean is from the typical pay. */
const cs: Maker = (rnd) => {
  const l = re(() => { const a = lad(rnd, 4, 15, 29), z = int(rnd, 75, 140), l = [...a, z]; return isI(mean(l)) && a[3] - a[0] <= 11 && med(l) !== mean(l) ? l : undefined; }), o = shuffled(rnd, l), z = l[4], md = l[2], mw = mean(l), r = mw - md, w4 = mean(l.slice(0, 4));
  return xn(rnd, `Five people earn ${o.map(usd).slice(0, 4).join(", ")}, and ${usd(o[4])} an hour. Take the measure of center that fits the data best. How much greater is the mean?`, r, [
    [mw, "That is the mean itself."], [md, "That is the median. Compare the mean with it."], [z - mw, `That is how far ${usd(z)} is from the mean.`], [z - md, `That is how far ${usd(z)} is from the median.`], [mw - w4, "That compares the mean with and without the outlier."], [Math.abs(mw - o[2]), "Put the numbers in order to find the median."], [0, `The ${usd(z)} pulls the mean up, so mean and median are not equal.`], [r + 1, AGAIN], [r - 1, AGAIN], [mw - l[1], "The median is the middle number of all five."],
  ], `The ${usd(z)} lies far away, so the median fits best. In order: ${l.map(usd).join(", ")}, so the median is ${usd(md)}. The mean: ${sum(l)} ${D} 5 = ${mw}, so ${usd(mw)}. ${mw} ${M} ${md} = ${r}.`, { f: usd, int: true, u: 1, ok: (v) => v >= 0 });
};
/** 8.6.2: the limit for outliers. */
const ou: Maker = (rnd) => {
  const c = unt(rnd), up = rnd() < 0.65, s = re(() => { const s = lad(rnd, 7, up ? 10 : 30, 60), I = s[5] - s[1], k = 1.5 * I; return I >= 4 && I <= 18 && s[6] < s[5] + k && s[0] > s[1] - k && s[1] - k >= 4 ? s : undefined; }), [a, e, b] = [s[1], s[3], s[5]], I = b - a, k = 1.5 * I, r = up ? b + k : a - k;
  return xn(rnd, `${c.h}, in order: ${s.join(", ")}. A number is an outlier if it is farther from the box than 1.5 times the interquartile range. What is the ${up ? "greatest" : "least"} number of ${c.o} that is NOT an outlier?`, r, [
    [up ? e + k : e - k, "Start at the box, not at the median."], [up ? s[6] + k : s[0] - k, `Start at the ${up ? "third" : "first"} quartile, not at the ${up ? "greatest" : "least"} number.`], [up ? b + I : a - I, `Take 1.5 times the interquartile range: 1.5 ${X} ${I} = ${N(k)}.`], [k, "That is only the distance from the box."], [up ? a - k : b + k, `That is the limit on the ${up ? "left" : "right"}.`], [up ? b + 1.5 * (s[6] - s[0]) : a - 1.5 * (s[6] - s[0]), "Use the interquartile range, not the range."], [up ? s[6] : s[0], "A number a little farther away is not an outlier yet."], [r + 1, AGAIN], [r - 1, AGAIN], [r + 2, AGAIN],
  ], `The quartiles are ${a} and ${b}. ${b} ${M} ${a} = ${I}, and 1.5 ${X} ${I} = ${N(k)}. ${up ? `${b} + ${N(k)}` : `${a} ${M} ${N(k)}`} = ${N(r)}.`, H);
};
/** 8.7.1: half of a symmetric distribution. */
const dd: Maker = (rnd) => {
  const { m, x, n, p } = re(() => { const m = int(rnd, 12, 45), a = int(rnd, 1, 4), b = a + int(rnd, 1, 4), c = b + int(rnd, 1, 5), x = [a, b, c], n = 2 * (a + b) + c, p = (100 * (a + b)) / n; return isI(p) ? { m, x, n, p } : undefined; }), [a, b, c] = x, one = rnd() < 0.5 && isI((100 * (b + c)) / n), r = one ? (100 * (a + b + c)) / n : p;
  return xn(rnd, `A dot plot is symmetric. Its middle is at ${m}, and it goes from ${m - 2} to ${m + 2}. There ${a === 1 ? "is 1 dot" : `are ${a} dots`} above ${m - 2}, ${b} dots above ${m - 1}, and ${c} dots above ${m}. What percent of all the dots stand at ${one ? m : m + 1} or farther right?`, r, [
    [one ? p : (100 * (a + b + c)) / n, one ? `The dots above ${m} belong to it, too.` : `The dots above ${m} do not belong to it.`], [Math.round((1000 * (a + b)) / (a + b + c)) / 10, "The right side has dots, too. Count them as well."], [(100 * a) / n, `That is only the column above ${m + 2}.`], [(100 * b) / n, `That is only the column above ${m + 1}.`], [50, `The middle column above ${m} belongs to neither side.`], [(100 * (b + c)) / n, `There are dots above ${m + 2}, too.`], [one ? a + b + c : a + b, "That is a number of dots, not a percent."], [r + 5, AGAIN], [r - 5, AGAIN], [r + 10, AGAIN],
  ], `The right side looks like the left side: ${b} above ${m + 1} and ${a} above ${m + 2}. All dots: ${a} + ${b} + ${c} + ${b} + ${a} = ${n}. ${one ? `${c} + ` : ""}${b} + ${a} = ${one ? a + b + c : a + b} fit, and ${one ? a + b + c : a + b} ${D} ${n} = ${N(r / 100)}. That is ${N(r)}%.`, { f: pct, u: 1, ok: (v) => v > 0 && v < 100 });
};
export const EXTRA8 = { sq, dp: dpX, cd, mm, ch, mn, cq, bp: bpX, ft, cf, ih, cg, ma, iq, ic, cs, ou, dd };
