// Grade 5 Topic 8: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra08.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import type { Question } from "../course";
import { both, type Maker, sys, tt, wn } from "./build";
import { fq } from "./frac07";
import { add, den, ex, F, fr, gcd, grid, how, K, line, M, mul, N, nd, type R, type RC, S, sub, top, v, whole } from "./frac08";
import { form, re, type TCand, who, X } from "./shared";

const L = "extra" as const;
type C = [number, string];
const st = (...rs: R[]) => ex(rs);
const fine = (r: R, lim = 60) => r[0] > 0 && !whole(r) && den(r) <= lim;
const f2 = (rnd: Rnd, level: Question["level"], q: string, a: R, c: RC[], why: string, extra: Partial<Question> = {}) => fq(rnd, level, q, a, c, why, extra, S);
const eqs = (a: string, b: string) => (a === b ? a : `${a} = ${b}`);
const un = (r: R, u: string) => `${S(r)} ${u}${v(r) > 1 ? "s" : ""}`;

// ======================= the extra hard questions =======================
/** 8.1.1: shorter hops to the same place. */
const um: Maker = (rnd) => {
  const k = int(rnd, 3, 12), n = int(rnd, 2, 6), m = int(rnd, 2, 4), N2 = n * m, [A, B] = pick(rnd, [["A rabbit", "A mouse"], ["A frog", "A beetle"], ["A bird", "A cricket"]]);
  return wn(rnd, L, form(rnd, `${A} makes ${k} hops of 1/${n} from 0. ${B} starts at 0, too, and makes hops of 1/${N2}. How many hops does it need to get to the same number?`, `${k} hops of 1/${n} and some hops of 1/${N2} start at 0 and end at the same number. How many hops of 1/${N2} are there?`), k * m, [
    [k, `The hops of 1/${N2} are shorter, so more of them are needed.`], [k * N2, `That is the number of hops of 1/${N2} to ${k}, not to ${S([k, n])}.`], [k + m, `Each hop of 1/${n} is as long as ${m} hops of 1/${N2}. Multiply.`], [k + N2 - n, "That adds the difference between the denominators."], [N2, `That many hops of 1/${N2} end at 1.`], [k * n, `Each hop of 1/${n} is as long as ${m} hops of 1/${N2}, not ${n}.`],
  ], `1/${n} = ${m}/${N2}, so each hop of 1/${n} is as long as ${m} hops of 1/${N2}. ${k} ${X} ${m} = ${k * m}.`, { u: 1 });
};
/** 8.1.2: groups without gaps on strips. */
const cmx: Maker = (rnd) => {
  const { k, a, n } = re(() => { const n = int(rnd, 5, 12), a = int(rnd, 2, n - 1), k = int(rnd, 4, 9); return (k * a) % n && k * a > 2 * n && Math.ceil((k * a) / n) < k - 1 ? { k, a, n } : undefined; }), p = k * a, r = Math.ceil(p / n);
  return wn(rnd, L, form(rnd, `You color ${k} groups of ${fr(a, n)}, one right after the other, without a gap. Each strip has ${n} equal parts. How many strips do you need?`, `A model of ${k} ${X} ${fr(a, n)} is drawn on strips with ${n} equal parts each. The groups follow each other without a gap. How many strips does it take?`), r, [
    [k, "That is one strip for each group. Without a gap, parts of two groups can be on one strip."], [r - 1, `${r - 1} strips have only ${(r - 1) * n} parts.`], [p, "That is the number of colored parts, not of strips."], [r + 1, "The last strip would stay white."], [r * n - p, "That is the number of white parts on the last strip."], [a, "That is the number of parts in one group."],
  ], `${k} ${X} ${a} = ${p} parts are colored. ${r - 1} strips have ${(r - 1) * n} parts, and ${r} strips have ${r * n}. So you need ${r} strips.`, { u: 1 });
};
/** 8.1.3: groups and then something more. */
const qm: Maker = (rnd) => {
  const { k, f, W, A, p } = re(() => { const k = int(rnd, 2, 6), f = F(rnd, [3, 4, 5, 6, 8, 9, 10], 2), p = mul(K(k), f), W = Math.ceil(v(p)) + int(rnd, 0, 2), A = sub(K(W), p); return whole(p) ? undefined : { k, f, W, A, p }; }), [a, n] = f;
  return f2(rnd, L, `${k} ${X} ${S(f)} + ___ = ${W}. ${form(rnd, "Which number goes in the blank?", "What number is missing?")}`, A, [
    [p, "That is the product. Now find what is missing."], [sub(K(W), f), `${S(f)} comes ${k} times.`], [add(K(W), p), "The product is a part of the sum. Subtract it."], [sub(K(W), [a, n * k]), `That multiplies the denominator by ${k}.`], [add(A, K(1)), "That is one whole too much."],
  ], `${how([K(k), f])} ${W} − ${S(p)} = ${S(A)}.`);
};
/** 8.1.4: the multiples between two numbers, without the ends. */
const mu: Maker = (rnd) => {
  const { n, a, b } = re(() => { const n = int(rnd, 4, 12), a = int(rnd, 1, 3) * n, b = a + int(rnd, 4, 2 * n); return gcd(b, n) > 1 && b % n ? { n, a, b } : undefined; }), r = b - a - 1;
  return wn(rnd, L, form(rnd, `How many multiples of 1/${n} are greater than ${a / n} and less than ${S([b, n])}?`, `Count by 1/${n}. How many of the numbers are between ${a / n} and ${S([b, n])}?`), r, [
    [r + 1, `That counts ${S([b, n])} too, but it must be less.`], [r + 2, "That counts the two ends, too."], [b - 1, `That counts from 0. Start after ${a / n}.`], [b, `That is the number of the multiple ${S([b, n])} itself.`], [r - 1, "That leaves out one number."], [n, "That is the number of parts in one whole."],
  ], `${a / n} is ${a}/${n}, and ${S([b, n])} is ${b}/${n}. Between them are ${a + 1}/${n} to ${b - 1}/${n}: ${b} − ${a} − 1 = ${r} numbers.`, { u: 1 });
};
/** 8.1.5: the first multiple after a whole number. */
const mf: Maker = (rnd) => {
  const { a, n, W, k } = re(() => { const n = int(rnd, 4, 12), a = top(rnd, n, 2), W = int(rnd, 2, 6), k = Math.floor((W * n) / a) + 1; return (W * n) % a && (k * a) % n ? { a, n, W, k } : undefined; });
  return f2(rnd, L, form(rnd, `What is the least multiple of ${a}/${n} that is greater than ${W}?`, `Count by ${a}/${n} from 0. Which is the first number after ${W}?`), [k * a, n], [
    [[(k - 1) * a, n], `That multiple is less than ${W}.`], [[(k + 1) * a, n], "That is one step too far."], [[W * n + a, n], `That starts to count at ${W}, not at 0.`], [[W * n + 1, n], `That is a multiple of 1/${n}, but not of ${a}/${n}.`], [[W * a, n], `That is the ${nd(W)} multiple.`],
  ], `${W} is ${W * n}/${n}. Count by ${a}: ${(k - 1) * a} is too little, and ${k * a} is the first number after ${W * n}. ${eqs(`${k * a}/${n}`, S([k * a, n]))}.`);
};
/** 8.2.1: a part of the rest. */
const ar: Maker = (rnd) => {
  const { r, c, a, m, t, h } = re(() => { const r = int(rnd, 4, 10), c = int(rnd, 3, 10), a = int(rnd, 1, r - 2), m = pick(rnd, [2, 3, 4, 5]), t = r * c, h = t - a * c; return gcd(a, r) === 1 && h % m === 0 && t % m === 0 ? { r, c, a, m, t, h } : undefined; }), W = h - h / m;
  return wn(rnd, L, form(rnd, `An array has ${t} counters. ${a}/${r} of them are blue. 1/${m} of the other counters are red, and the rest are white. How many counters are white?`, `${a}/${r} of ${t} counters are blue. Then 1/${m} of the counters that are left are colored red. How many counters have no color?`), W, [
    [h, "The red counters must be taken away, too."], [h / m, "That is the number of red counters."], [a * c, "That is the number of blue counters."], [t - a * c - t / m, `1/${m} is a part of the other counters, not of all ${t}.`], [t - h / m, "The blue counters must be taken away, too."], [t - W, "Those are the blue and the red counters together."],
  ], `Blue: ${a}/${r} of ${t} is ${a * c}. The others: ${t} − ${a * c} = ${h}. Red: 1/${m} of ${h} is ${h / m}. White: ${h} − ${h / m} = ${W}.`, { u: c > 3 && W > 40 ? 5 : 1 });
};
/** 8.2.2: the number itself is hidden. */
const fo: Maker = (rnd) => {
  const { f, g, q } = re(() => { const f = F(rnd, N, 2), g = F(rnd, N), q = int(rnd, 3, 24) * f[1]; return q % g[1] === 0 && q >= 24 && q <= 400 && f[1] !== g[1] ? { f, g, q } : undefined; }), [a, n] = f, [b, m] = g, p = (a * q) / n, A = (b * q) / m;
  return wn(rnd, L, form(rnd, `${S(f)} of a number is ${p}. What is ${S(g)} of the same number?`, `${p} is ${S(f)} of a secret number. What is ${S(g)} of the secret number?`), A, [
    [q, `That is the number itself. Now take ${S(g)} of it.`], [(p * b) / m, `That takes ${S(g)} of ${p}, not of the number.`], [q / m, `That is only 1/${m} of the number.`], [p / a, `That is 1/${n} of the number.`], [q - A, `That is the other part: ${S([m - b, m])} of the number.`], [(p / a) * b, `That takes ${b} of the ${n} parts. Cut the number into ${m} parts.`],
  ], `1/${n} is ${p} ÷ ${a} = ${p / a}, so the number is ${n} ${X} ${p / a} = ${q}. ${q} ÷ ${m} = ${q / m}, and ${b} ${X} ${q / m} = ${A}.`);
};
/** 8.2.3: two points on the way to the same number. */
const nl: Maker = (rnd) => {
  const { f, g, k, A } = re(() => { const f = F(rnd, [3, 4, 5, 6, 8]), g = F(rnd, [2, 3, 4, 5, 6, 8]), k = int(rnd, 2, 9), A = mul(K(k), sub(f, g)); return f[1] !== g[1] && fine(A, 40) ? { f, g, k, A } : undefined; }), x = mul(f, K(k)), y = mul(g, K(k)), P = who(rnd);
  return f2(rnd, L, form(rnd, `${P} marks two points on the way from 0 to ${k}. Point A is ${S(f)} of the way, and point B is ${S(g)} of the way. How far apart are they?`, `On a number line from 0 to ${k}, a red dot is at ${S(f)} of the way, and a blue dot is at ${S(g)} of the way. What is the distance between them?`), A, [
    [sub(f, g), `That is the part of the way. The way is ${k} long.`], [x, "That is only the number at the first point."], [y, "That is only the number at the second point."], [add(x, y), "That adds the two numbers. The distance is their difference."], [sub(K(k), x), `That is how far it is from the first point to ${k}.`],
  ], `The points are at ${S(f)} ${X} ${k} = ${S(x)} and ${S(g)} ${X} ${k} = ${S(y)}. ${S(x)} − ${S(y)} = ${S(A)}.`);
};
/** 8.3.1: two products, one of them with a blank. */
const m1: Maker = (rnd) => {
  const { j, f, k, g, A } = re(() => { const j = int(rnd, 3, 12), k = int(rnd, 2, 9), f = F(rnd), g = F(rnd), A = sub(mul(K(j), f), mul(K(k), g)); return f[1] !== g[1] && fine(A, 40) && !whole(mul(K(k), g)) ? { j, f, k, g, A } : undefined; }), x = mul(K(j), f), y = mul(K(k), g);
  return f2(rnd, L, form(rnd, `What number is missing? ${st(K(j), f)} = ___ + ${st(K(k), g)}`, `${st(K(j), f)} = ___ + ${st(K(k), g)}. Which number makes both sides equal?`), A, [
    [x, "That is the value of the left side. Something is already on the right side."], [y, "That is the part you know on the right side."], [add(x, y), "That adds the two products. Subtract the part you know."], [sub(x, g), `${S(g)} comes ${k} times.`], [add(A, K(1)), "That is one whole too much."],
  ], `The left side is ${S(x)}. On the right side is ${st(K(k), g)} = ${S(y)}. ${S(x)} − ${S(y)} = ${S(A)}.`);
};
/** 8.3.2: the second part is a part of what is left. */
const m2: Maker = (rnd) => {
  const { f, g, T, r1, A } = re(() => { const f = F(rnd), g = F(rnd), T = int(rnd, 20, 240), r1 = T - (f[0] * T) / f[1], A = r1 - (g[0] * r1) / g[1]; return T % f[1] === 0 && r1 % g[1] === 0 && T % g[1] === 0 && A > 5 && S(f) !== S(g) ? { f, g, T, r1, A } : undefined; }), a = T - r1, b = r1 - A, N1 = who(rnd);
  return wn(rnd, L, form(rnd, `${N1} has ${T} stickers and gives away ${S(f)} of them. Then ${N1} gives away ${S(g)} of the stickers that are left. How many stickers does ${N1} still have?`, `A shop has ${T} balloons. In the morning it sells ${S(f)} of them, and in the afternoon ${S(g)} of the rest. How many balloons are left?`), A, [
    [r1, "That is what is left after the first time."], [b, "That is the second part, not what is left."], [T - a - (g[0] * T) / g[1], `${S(g)} is a part of the ${r1} that are left, not of ${T}.`], [a + b, "That is both parts together, not what is left."], [T - b, "The first part must be taken away, too."], [a, "That is only the first part."],
  ], `${S(f)} of ${T} is ${a}, and ${T} − ${a} = ${r1}. ${S(g)} of ${r1} is ${b}, and ${r1} − ${b} = ${A}.`);
};
/** 8.3.3: two groups and a goal. Metric and US. */
const mw: Maker = (rnd) => {
  const ds = sys.us ? [2, 3, 4, 6, 8] : [2, 4, 5, 10], u = sys.us ? "mile" : "kilometer", vo = sys.us ? "quart" : "liter";
  const { j, f, k, g, W, A } = re(() => { const j = int(rnd, 3, 6), k = int(rnd, 2, 5), f = F(rnd, ds), g = F(rnd, ds), s = add(mul(K(j), f), mul(K(k), g)), W = Math.ceil(v(s)) + int(rnd, 0, 2), A = sub(K(W), s); return j !== k && f[1] !== g[1] && fine(A, 40) ? { j, f, k, g, W, A } : undefined; }), x = mul(K(j), f), y = mul(K(k), g), s = add(x, y), P = who(rnd);
  return f2(rnd, L, form(rnd, `${P} wants to run ${W} ${u}s in one week. So far ${P} has run ${S(f)} ${u} on each of ${j} days and ${S(g)} ${u} on each of ${k} days. How many ${u}s are missing?`, `A bucket holds ${W} ${vo}s. ${P} pours in ${j} jars with ${S(f)} ${vo} of water each and ${k} jars with ${S(g)} ${vo} each. How many ${vo}s are missing until the bucket is full?`), A, [
    [s, "That is how much there is so far."], [sub(K(W), x), "The second group was left out."], [sub(K(W), y), "The first group was left out."], [sub(K(W), add(f, g)), `${S(f)} comes ${j} times and ${S(g)} comes ${k} times.`], [mul(K(j + k), add(f, g)), "Each fraction has its own number of times."],
  ], `${j} ${X} ${S(f)} = ${S(x)} and ${k} ${X} ${S(g)} = ${S(y)}. Together: ${S(s)}. ${W} − ${S(s)} = ${S(A)}.`);
};
/** 8.4.1: two products of unit fractions that are equal. */
const ug: Maker = (rnd) => {
  const { a, b, c, d } = re(() => { const a = int(rnd, 2, 12), b = int(rnd, 2, 12), c = int(rnd, 2, 12), d = (a * b) / c; return Number.isInteger(d) && d > 1 && d < 40 && ![a, b].includes(c) ? { a, b, c, d } : undefined; }), q: R[] = [[1, a], [1, b]];
  return f2(rnd, L, form(rnd, `Which fraction is missing? ${st(...q)} = 1/${c} ${X} ___`, `Both products are equal: ${st(...q)} = 1/${c} ${X} ___. What fraction goes in the blank?`), [1, d], [
    [[1, a * b], "That is the product of the left side."], ...([[[1, a * b * c], `That multiplies all three. But the right side must be equal to ${S([1, a * b])}.`], [[1, a], `Then the right side is ${S([1, c * a])}, not ${S([1, a * b])}.`], [[1, b], `Then the right side is ${S([1, c * b])}, not ${S([1, a * b])}.`]] as RC[]), ...(a + b > c + 1 ? [[[1, a + b - c], "That adds and subtracts the denominators. They must be multiplied."] as RC] : []), [[1, d + 1], `Then the right side is ${S([1, c * (d + 1)])}.`], [[1, d - 1 || 3], `Then the right side is ${S([1, c * (d - 1 || 3)])}.`],
  ], `The left side is 1/${a * b}. ${c} ${X} ${d} = ${a * b}, so 1/${c} ${X} 1/${d} = 1/${a * b}, too.`);
};
/** 8.4.2: the part of the square without any color. */
const fg: Maker = (rnd) => {
  const { f, g } = re(() => { const f = F(rnd, [3, 4, 5, 6, 7, 8]), g = F(rnd, [3, 4, 5, 6, 7, 8]); return f[1] !== g[1] ? { f, g } : undefined; }), [a, n] = f, [b, m] = g, A: R = [(n - a) * (m - b), n * m];
  return f2(rnd, L, `A square is cut into ${n} equal columns and ${m} equal rows. ${form(rnd, `${a} ${a > 1 ? "columns are" : "column is"} colored blue, and then ${b} ${b > 1 ? "rows are" : "row is"} colored yellow. Where blue and yellow meet, it is green. What part of the square is still white?`, `You color ${a} ${a > 1 ? "columns" : "column"} and ${b} ${b > 1 ? "rows" : "row"}. What part of the square has no color?`)}`, A, [
    [mul(f, g), "That is the part where the columns and the rows cross."], [[n * m - A[0], n * m], "That is the part with a color."], [sub(sub(K(1), f), g), "That takes the part where they cross away two times."], [[n - a, n], "The rows are colored, too."], [[m - b, m], "The columns are colored, too."], [add(f, g), "That adds the two fractions."],
  ], `${n} − ${a} = ${n - a} ${n - a > 1 ? "columns" : "column"} and ${m} − ${b} = ${m - b} ${m - b > 1 ? "rows" : "row"} have no color. ${n - a} ${X} ${m - b} = ${A[0]} of the ${n * m} parts are white: ${eqs(fr(A[0], A[1]), S(A))}.`);
};
/** 8.5.1: how much less is a part of a fraction? */
const ff: Maker = (rnd) => {
  const { f, g, A } = re(() => { const f = F(rnd), g = F(rnd), A = sub(g, mul(f, g)); return S(f) !== S(g) && fine(A, 60) ? { f, g, A } : undefined; }), p = mul(f, g);
  return f2(rnd, L, form(rnd, `How much less is ${S(f)} of ${S(g)} than ${S(g)}?`, `Multiply ${S(g)} by ${S(f)}. How much smaller than ${S(g)} is the product?`), A, [
    [p, `That is the product. Now compare it with ${S(g)}.`], [sub(f, p), `Compare the product with ${S(g)}, not with ${S(f)}.`], [add(g, p), "That adds. The question asks for the difference."], [sub(K(1), p), "That compares the product with 1."], [sub(g, f), "That subtracts the two fractions without multiplying."],
  ], `${how([f, g])} ${S(g)} − ${S(p)} = ${S(A)}.`);
};
/** 8.5.2: what is in the bottle, and what is left of it. Metric and US. */
const fw: Maker = (rnd) => {
  const ds = sys.us ? [2, 3, 4, 6, 8] : [2, 4, 5, 10], u = sys.us ? "quart" : "liter", { c, f, d, A } = re(() => { const c = F(rnd, ds), f = F(rnd, ds), d = F(rnd, [3, 4, 5, 6, 8]), A = mul(c, f, sub(K(1), d)); return fine(A, 80) ? { c, f, d, A } : undefined; }), P = who(rnd), x = mul(c, f), r = sub(K(1), d);
  return f2(rnd, L, form(rnd, `A bottle holds ${S(c)} ${u}. It is ${S(f)} full of juice. ${P} drinks ${S(d)} of the juice. What part of a ${u} of juice is left?`, `A can for ${S(c)} ${u} of paint is ${S(f)} full. ${P} uses ${S(d)} of this paint. What part of a ${u} of paint is left?`), A, [
    [x, "That is how much there was at the start."], [mul(x, d), "That is how much was used, not what is left."], [mul(c, r), `The ${S(f)} was left out: it was not full at the start.`], [r, `That is a part of what was inside, not of a ${u}.`], [mul(f, r), `The ${S(c)} ${u} was left out.`], [sub(f, d), `${S(d)} is a part of what was inside. Multiply.`],
  ], `At the start: ${how([f, c])} ${S(r)} of it is left: ${how([r, x])}`);
};
const nice: R[] = N.flatMap((n) => Array.from({ length: n - 1 }, (_, i): R => [i + 1, n])).filter(([t, n]) => gcd(t, n) === 1);
/** 8.5.3: a secret fraction, then another product. */
const b1: Maker = (rnd) => {
  const { f, y, g, A } = re(() => { const [f, y, g] = [pick(rnd, nice), pick(rnd, nice), pick(rnd, nice)], A = mul(y, g); return S(f) !== S(g) && f[1] * y[1] <= 72 && fine(A, 72) && gcd(f[0] * y[0], f[1] * y[1]) === 1 ? { f, y, g, A } : undefined; }), p = mul(f, y);
  return f2(rnd, L, form(rnd, `${S(f)} times a secret fraction is ${S(p)}. What is ${S(g)} times the same secret fraction?`, `You multiply ${S(f)} by a secret fraction and get ${S(p)}. What do you get when you multiply ${S(g)} by the same secret fraction?`), A, [
    [y, `That is the secret fraction. Now multiply it by ${S(g)}.`], [mul(p, g), `${S(p)} still has ${S(f)} in it. Find the secret fraction first.`], [add(y, g), "That adds instead of multiplying."], [mul(p, f), `Do not multiply by ${S(f)} again.`], [p, "That is the product you know already."],
  ], `${S(f)} ${X} ${S(y)} = ${S(p)}, so the secret fraction is ${S(y)}. ${how([g, y])}`);
};
/** 8.5.4: first work out the other side. */
const b2: Maker = (rnd) => {
  const { a, y, b, c, p } = re(() => { const [a, y, b] = [pick(rnd, nice), pick(rnd, nice), pick(rnd, nice)], p = mul(a, y), c = sub(p, b); return c[0] > 0 && den(c) <= 24 && den(p) <= 48 && b[1] <= 12 && S(a) !== S(b) ? { a, y, b, c, p } : undefined; });
  return f2(rnd, L, form(rnd, `${S(a)} ${X} ___ = ${S(b)} + ${S(c)}. Which fraction goes in the blank?`, `Which fraction makes both sides equal? ${S(a)} ${X} ___ = ${S(b)} + ${S(c)}`), y, [
    [p, "That is the value of the right side, not the blank."], [sub(p, a), `That subtracts ${S(a)}, but it is a multiplication.`], [mul(p, a), `That multiplies the right side by ${S(a)}.`], [b, `Then the left side is ${S(mul(a, b))}, not ${S(p)}.`], [a, `Then the left side is ${S(mul(a, a))}, not ${S(p)}.`],
  ], `The right side is ${S(b)} + ${S(c)} = ${S(p)}. ${how([a, y])}`);
};
/** 8.6.1: tiles that are gone. */
const ua: Maker = (rnd) => {
  const { a, n, b, m, k } = re(() => { const n = int(rnd, 3, 9), m = int(rnd, 3, 9), a = top(rnd, n, 2), b = top(rnd, m, 2), k = int(rnd, 2, 6); return n !== m && k < a * b - 1 ? { a, n, b, m, k } : undefined; }), t = a * b - k, A: R = [t, n * m];
  return f2(rnd, L, `A rectangle is ${fr(a, n)} unit wide and ${fr(b, m)} unit tall. It is covered with tiles of 1/${n} unit by 1/${m} unit. ${form(rnd, `Then ${k} tiles are taken away. How many square units are still covered?`, `${k} of the tiles are red, and the others are blue. What is the area of the blue tiles in square units?`)}`, A, [
    [[a * b, n * m], `That is the area of all the tiles.`], [[k, n * m], `That is the area of ${k} tiles only.`], [[t, a * b], `That is a part of the rectangle, not of a square unit.`], [[t, n + m], "The denominators must be multiplied, not added."], [[a * b + k, n * m], "That adds the tiles instead of taking them away."],
  ], `${a} ${X} ${b} = ${a * b} tiles cover it, and ${a * b} − ${k} = ${t}. Each tile is 1/${n * m} square unit, so it is ${eqs(fr(t, n * m), S(A))} square unit.`);
};
/** 8.6.2: a strip comes off along the long side. Metric and US. */
const ma: Maker = (rnd) => {
  const ds = sys.us ? [2, 3, 4, 6, 8] : [2, 4, 5, 10], u = sys.us ? "yard" : "meter", { a, b, e, A } = re(() => { const a = F(rnd, ds), b = F(rnd, ds), e = F(rnd, ds), d = sub(b, e), A = mul(a, d); return v(a) > v(b) && v(d) > 0.05 && fine(A, 64) && b[1] !== e[1] ? { a, b, e, A } : undefined; }), d = sub(b, e);
  return f2(rnd, L, form(rnd, `A piece of cloth is ${S(a)} ${u} long and ${S(b)} ${u} wide. A strip that is ${S(e)} ${u} wide is cut off along the whole long side. How many square ${u}s of cloth are left?`, `A sheet of paper is ${S(a)} ${u} long and ${S(b)} ${u} wide. Along the whole long side a strip of it is colored red, ${S(e)} ${u} wide. What is the area of the part that is not red, in square ${u}s?`), A, [
    [mul(a, b), "That is the area of the whole piece."], [mul(a, e), "That is the area of the strip."], [sub(mul(a, b), e), `${S(e)} is the width of the strip, not its area.`], [d, "That is the new width, not the area."], [sub(mul(a, b), mul(e, e)), "The strip is not a square. It is as long as the whole side."],
  ], `The new width is ${S(b)} − ${S(e)} = ${S(d)} ${u}. ${how([a, d])}`);
};
/** 8.6.3: a square and a rectangle with the same area. */
const rc: Maker = (rnd) => {
  const { s, l, w } = re(() => { const s = pick(rnd, nice), l = pick(rnd, nice), w: R = [s[0] * s[0] * l[1], s[1] * s[1] * l[0]]; return s[1] <= 9 && v(l) > v(s) && den(w) <= 30 && S(w) !== S(s) ? { s, l, w } : undefined; }), A = mul(s, s);
  return f2(rnd, L, form(rnd, `A square has sides of ${S(s)} unit. A rectangle has the same area and is ${S(l)} unit long. How wide is the rectangle, in units?`, `A rectangle and a square have the same area. The sides of the square are ${S(s)} unit long, and the rectangle is ${S(l)} unit long. What is the width of the rectangle in units?`), w, [
    [A, "That is the area. Now find the missing side."], [mul(l, A), `That multiplies the area by ${S(l)}. ${S(l)} times the width is the area.`], [sub(add(s, s), l), "That makes the sides fit, not the area."], [sub(l, s), "That is the difference between the two lengths."], [mul(s, l), "That multiplies the two lengths you know."],
  ], `The area is ${S(s)} ${X} ${S(s)} = ${S(A)}. ${S(l)} ${X} ___ = ${S(A)}: the width is ${S(w)}.`);
};
const nr = (rnd: Rnd, w: number): R => { const n = int(rnd, 8, 12); return rnd() < 0.5 ? [w * n + 1, n] : [w * n - 1, n]; };
/** 8.7.1: two estimates and their difference. */
const ep: Maker = (rnd) => {
  const { a, b, c, d } = re(() => { const [a, b, c, d] = [0, 0, 0, 0].map(() => int(rnd, 3, 12)); return a * b - c * d >= 8 && a * b - c * d <= 60 && new Set([a, b, c, d]).size === 4 ? { a, b, c, d } : undefined; }), [A, B, C1, D] = [a, b, c, d].map((w) => S(nr(rnd, w))), r = a * b - c * d;
  return wn(rnd, L, form(rnd, `About how much greater is ${A} ${X} ${B} than ${C1} ${X} ${D}? Round to the nearest whole numbers.`, `One floor is ${A} units by ${B} units, another one is ${C1} units by ${D} units. About how many square units greater is the first floor?`), r, ([
    [a * b, "That is only the first product."], [c * d, "That is only the second product."], [a * b + c * d, "That adds the two products. The question asks how much greater."], [a + b - c - d, "That adds the two numbers instead of multiplying them."], [Math.abs(a - c) * Math.abs(b - d), "Find both products first, then subtract."],
  ] as C[]).filter(([x]) => Math.abs(x - r) > 3), `About ${a} ${X} ${b} = ${a * b} and ${c} ${X} ${d} = ${c * d}. ${a * b} − ${c * d} = ${r}.`, { u: 10 });
};
/** 8.7.2: what the three other parts make. */
const am: Maker = (rnd) => {
  const { x, y, A } = re(() => { const x = M(rnd, 2, 6, [2, 3, 4, 5, 6]), y = M(rnd, 2, 6, [2, 3, 4, 5, 6]), A = sub(mul(x, y), K(Math.floor(v(x)) * Math.floor(v(y)))); return Math.floor(v(x)) !== Math.floor(v(y)) && fine(A, 30) ? { x, y, A } : undefined; }), [a, b] = [Math.floor(v(x)), Math.floor(v(y))], f = sub(x, K(a)), g = sub(y, K(b)), ps = [mul(K(a), g), mul(f, K(b)), mul(f, g)];
  return f2(rnd, L, form(rnd, `How much greater is ${st(x, y)} than ${a} ${X} ${b}?`, `The product ${st(x, y)} is greater than ${a} ${X} ${b}. How much greater is it?`), A, [
    [ps[2], "That is only the smallest part. Two other parts have a fraction, too."], [add(ps[0], ps[1]), "The smallest part, fraction times fraction, is missing."], [add(f, g), "That adds the two fractions. Each of them is multiplied."], [mul(x, y), `That is the whole product. ${a} ${X} ${b} = ${a * b} must be taken away.`], [add(ps[0], ps[2]), `The part ${S(f)} ${X} ${b} is missing.`], [add(ps[1], ps[2]), `The part ${a} ${X} ${S(g)} is missing.`],
  ], `${a} ${X} ${b} is one of the four parts. The other three are ${ps.map((p) => S(p)).join(", ")}, and together they make ${S(A)}.`);
};
/** 8.7.3: + instead of ×. */
const mm: Maker = (rnd) => {
  const { x, k, A } = re(() => { const x = M(rnd, 1, 6), k = int(rnd, 3, 9), A = mul(K(k), x); return fine(A, 12) ? { x, k, A } : undefined; }), w = add(x, K(k)), P = who(rnd);
  return f2(rnd, L, form(rnd, `${P} should multiply a number by ${k}, but adds ${k} by mistake and gets ${S(w)}. What is the right answer?`, `${P} writes ${k} + instead of ${k} ${X} and gets ${S(w)}. What is the right answer?`), A, [
    [x, `That is the number itself. Now multiply it by ${k}.`], [mul(K(k), w), `${S(w)} is not the number. ${k} was added to it.`], [add(K(k * Math.floor(v(x))), sub(x, K(Math.floor(v(x))))), `The fraction must be multiplied by ${k}, too.`], [K(k * Math.floor(v(x))), "That leaves out the fraction."], [add(w, K(k)), `That adds ${k} once more.`],
  ], `The number is ${S(w)} − ${k} = ${S(x)}. ${how([K(k), x])}`);
};
/** 8.7.4: the white part of four unit squares. */
const im: Maker = (rnd) => {
  const { f, g, A } = re(() => { const o = (): R => { const n = int(rnd, 2, 7), t = int(rnd, n + 1, 2 * n - 1); return [t, n]; }, f = o(), g = o(), A = sub(K(4), mul(f, g)); return gcd(...f) === 1 && gcd(...g) === 1 && f[1] !== g[1] && fine(A, 42) ? { f, g, A } : undefined; }), p = mul(f, g);
  return f2(rnd, L, form(rnd, `A blue rectangle is ${fr(...f)} units wide and ${fr(...g)} units tall. It lies on four unit squares, 2 across and 2 down. How many square units are not covered?`, `Four unit squares make a big square with sides of 2 units. Inside it is a rectangle, ${fr(...f)} units by ${fr(...g)} units. What is the area around the rectangle, in square units?`), A, [
    [p, "That is the area of the rectangle."], [sub(K(2), p), "There are four unit squares, not two."], [mul(sub(K(2), f), sub(K(2), g)), "That is only the corner. There are white parts next to the rectangle and below it, too."], [sub(K(4), add(f, g)), "Multiply the two sides to get the area."], [add(K(4), p), "That adds. Take the rectangle away from the four squares."],
  ], `The rectangle: ${fr(...f)} ${X} ${fr(...g)} = ${S(p)}. The four squares: 4. 4 − ${S(p)} = ${S(A)}.`);
};
/** 8.7.5: up to the next full box. */
const x1: Maker = (rnd) => {
  const { k, x, p, A } = re(() => { const k = int(rnd, 3, 9), x = M(rnd, 1, 4, [3, 4, 5, 6, 7, 8, 9, 10]), p = mul(K(k), x), A = sub(K(Math.ceil(v(p))), p); return whole(p) ? undefined : { k, x, p, A }; }), W = Math.ceil(v(p)), f = sub(x, K(Math.floor(v(x))));
  return f2(rnd, L, form(rnd, `Each of ${k} rows shows ${S(x)} boxes in blue. You push all the blue together and fill one box after the other. How much is missing so that the last box is full, too?`, `${k} bowls have ${S(x)} cakes each. All the cake is put together, and every box holds 1 cake. How much is missing so that the last box is full, too?`), A, [
    [sub(p, K(W - 1)), "That is how much is in the last box."], [p, "That is everything together."], [sub(K(1), f), "That is missing in one row only. Put everything together first."], [mul(K(k), sub(K(1), f)), "That fills the last box of every row, but here all of them are put together."], [add(A, K(1)), "That is one whole too much."],
  ], `${how([K(k), x])} The next whole number is ${W}, and ${W} − ${S(p)} = ${S(A)}.`);
};
/** 8.7.6: forward, and then back with other hops. */
const x2: Maker = (rnd) => {
  const { k, x, j, y, A } = re(() => { const k = int(rnd, 3, 8), j = int(rnd, 2, 5), x = M(rnd, 1, 3, [2, 3, 4, 5, 6, 8]), y = M(rnd, 1, 2, [2, 3, 4, 5, 6, 8]), A = sub(mul(K(k), x), mul(K(j), y)); return x[1] !== y[1] && v(A) > 0.5 && fine(A, 30) ? { k, x, j, y, A } : undefined; }), p = mul(K(k), x), q = mul(K(j), y);
  return f2(rnd, L, form(rnd, `A frog starts at 0 on a number line. It makes ${k} hops of ${S(x)} to the right and then ${j} hops of ${S(y)} back to the left. Where does it stop?`, `Start at 0. Go ${k} hops of ${S(x)} to the right, then ${j} hops of ${S(y)} to the left. Which number do you reach?`), A, [
    [p, "That is only the way to the right."], [add(p, q), "The second way goes back. Subtract it."], [sub(p, y), `There are ${j} hops back, not one.`], [q, "That is how far it goes back."], [add(A, K(1)), "That is one whole too much."],
  ], `To the right: ${k} ${X} ${S(x)} = ${S(p)}. To the left: ${j} ${X} ${S(y)} = ${S(q)}. ${S(p)} − ${S(q)} = ${S(A)}.`);
};
const over = (rnd: Rnd): string => { const r = rnd(); if (r < 0.5) { const n = int(rnd, 3, 12); return fr(n + 1 + int(rnd, 0, 2), n); } const n = int(rnd, 3, 9); return S([n * int(rnd, 1, 3) + top(rnd, n), n]); };
const less = (rnd: Rnd): string => { const n = int(rnd, 3, 12); return fr(rnd() < 0.6 ? n - 1 : top(rnd, n), n); };
const isOver = (s: string) => { const m = s.split(/[ /]/).map(Number); return m.length === 3 || m[0] > m[1]; };
/** 8.8.1: how many of these products are greater? */
const sj: Maker = (rnd) => {
  const c = int(rnd, 23, 98), r = pick(rnd, [2, 3, 3, 4, 4]), e = int(rnd, 1, r < 4 ? 2 : 1), n = 6, l = re(() => { const o = [...Array.from({ length: r }, () => over(rnd)), ...Array.from({ length: e }, () => { const k = int(rnd, 3, 12); return `${k}/${k}`; }), ...Array.from({ length: n - r - e }, () => less(rnd))]; return new Set(o).size === n && o.every((x) => !/[^/ ]+ [^/]+\/1$/.test(x)) ? sh(rnd, o) : undefined; }), big = l.filter((x) => isOver(x) && !/^(\d+)\/\1$/.test(x));
  return wn(rnd, L, `Do not multiply. ${form(rnd, `How many of these products are greater than ${c}?`, `Some of these products are greater than ${c}. How many?`)} ${l.map((x) => `${x} ${X} ${c}`).join(", ")}`, big.length, [
    [big.length + e, `A factor like ${l.find((x) => /^(\d+)\/\1$/.test(x))} is 1. Then the product is equal to ${c}, not greater.`], [n - big.length, `Those are the products that are not greater than ${c}.`], [n, "Only factors greater than 1 make the product greater."], [0, "Some factors are greater than 1."], [e, `Those are the products that are equal to ${c}.`],
  ], `Only factors greater than 1 make the product greater than ${c}: ${big.join(", ")}.`, { u: 1 });
};
/** 8.8.2: between one time and two times as much. */
const sf: Maker = (rnd) => {
  const m = M(rnd, 2, 9), up = rnd() < 0.7, lo = int(rnd, 1, up ? 1 : 2), hi = lo + 1, W = ["", "", "two times ", "three times "], g = (a: number): string => { const n = int(rnd, 3, 9); return S([a * n + top(rnd, n), n]); }, A = g(lo), n = int(rnd, 3, 9);
  const c: TCand[] = [[g(hi), `The factor is greater than ${hi}, so the product is greater than ${W[hi]}${S(m)}.`], ...(lo === 1 ? [[fr(n, n), `The factor is 1, so the product is equal to ${S(m)}.`] as TCand] : [[g(1), `The factor is less than 2, so the product is less than two times ${S(m)}.`] as TCand]), [fr(top(rnd, n), n), `The factor is less than 1, so the product is less than ${S(m)}.`]];
  return tt(rnd, L, form(rnd, `Do not multiply. Which product is greater than ${W[lo]}${S(m)}, but less than ${W[hi]}${S(m)}?`, `Look only at the factors. Which product is between ${lo === 1 ? S(m) : `two times ${S(m)}`} and ${W[hi]}${S(m)}?`), `${A} ${X} ${S(m)}`, c.map(([x, t]): TCand => [`${x} ${X} ${S(m)}`, t]), `The factor must be greater than ${lo} and less than ${hi}, and ${A} is.`);
};
/** 8.9.1: two speeds. Metric and US. */
const xw: Maker = (rnd) => {
  const u = sys.us ? "mile" : "kilometer", ds = [2, 3, 4, 5], { t, a, s, b, A } = re(() => { const t = M(rnd, 1, 2, [2, 4]), s = int(rnd, 2, 3), a = sys.us ? M(rnd, 2, 3, ds) : M(rnd, 3, 5, ds), b = sys.us ? M(rnd, 1, 3, ds) : M(rnd, 2, 4, ds), A = add(mul(t, a), mul(K(s), b)); return v(a) > v(b) && a[1] !== b[1] && fine(A, 40) ? { t, a, s, b, A } : undefined; }), p = mul(t, a), q = mul(K(s), b), P = who(rnd);
  return f2(rnd, L, form(rnd, `${P} hikes ${S(t)} hours and walks ${S(a)} ${u}s each hour. After a break, ${P} walks ${s} more hours, but only ${S(b)} ${u}s each hour. How many ${u}s is that in all?`, `A boat goes ${S(a)} ${u}s each hour for ${S(t)} hours. Then the wind changes, and it goes ${S(b)} ${u}s each hour for ${s} hours. How many ${u}s does it go in all?`), A, [
    [p, "That is only the first part."], [q, "That is only the second part."], [mul(add(t, K(s)), a), "The second part is slower. Work out each part alone."], [add(p, b), `The second part lasts ${s} hours, not one.`], [add(a, b), "Multiply each speed by its hours."],
  ], `First part: ${how([t, a])} Second part: ${how([K(s), b])} Together: ${S(p)} + ${S(q)} = ${S(A)}.`);
};
/** 8.9.2: two amounts of the same recipe, then their difference. Metric and US. */
const reX: Maker = (rnd) => {
  const u = sys.us ? "cup" : "kilogram", ds = sys.us ? [2, 3, 4] : [2, 4, 5, 10], { a, b, k, A } = re(() => { const a = sys.us ? M(rnd, 2, 4, ds) : M(rnd, 1, 2, ds), b = rnd() < 0.5 ? F(rnd, ds) : M(rnd, 1, 1, ds), k = M(rnd, 1, 3, [2, 3, 4]), A = mul(k, sub(a, b)); return v(a) - v(b) > 0.4 && a[1] !== b[1] && fine(A, 40) ? { a, b, k, A } : undefined; }), [x, y, z] = pick(rnd, [["flour", "sugar", "cake"], ["rice", "beans", "stew"], ["oats", "nuts", "granola"]]), P = who(rnd), d = sub(a, b);
  return f2(rnd, L, form(rnd, `A recipe for ${z} has ${un(a, u)} of ${x} and ${un(b, u)} of ${y}. ${P} makes ${S(k)} times the recipe. How many ${u}s more ${x} than ${y} does ${P} use?`, `For ${z} you need ${un(a, u)} of ${x} and ${un(b, u)} of ${y}. A cook makes ${S(k)} times as much. How much greater is the amount of ${x} than the amount of ${y}, in ${u}s?`), A, [
    [d, `That is the difference for one recipe. It is made ${S(k)} times.`], [mul(k, a), `That is only the ${x}.`], [mul(k, b), `That is only the ${y}.`], [mul(k, add(a, b)), "That adds the two amounts. The question asks for the difference."], [sub(mul(k, a), b), `The ${y} must be multiplied by ${S(k)}, too.`],
  ], `${S(a)} − ${S(b)} = ${S(d)} for one recipe. ${how([k, d])}`);
};
export const EXTRA8 = { um, cm: cmx, qm, mu, mf, ar, fo, nl, m1, m2, mw, ug, fg, ff, fw, b1, b2, ua, ma, rc, ep, am, mm, im, x1, x2, sj, sf, xw, re: reX };

// ======================= the levels' own third questions =======================
const E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const;
const qmE: Maker = (rnd) => {
  const { k, a, n } = re(() => { const n = int(rnd, 5, 12), a = top(rnd, n, 2), k = int(rnd, 3, 6); return k !== a && k !== n ? { k, a, n } : undefined; }), s = Array(k).fill(fr(a, n)).join(" + ");
  return wn(rnd, E1, form(rnd, `${s} = ___ ${X} ${fr(a, n)}. What number goes in the blank?`, `Write the addition as a multiplication: ${s} = ___ ${X} ${fr(a, n)}. Which number is missing?`), k, [[a, "That is the numerator. Count how many times the fraction is there."], [n, "That is the denominator. Count how many times the fraction is there."], [k - 1, "That counts the + signs, not the fractions."], [k + 1, "That counts one fraction too many."], [k * a, "That is the number of parts, not of groups."]], `${fr(a, n)} is there ${k} times, so it is ${k} ${X} ${fr(a, n)}.`, { u: 1 });
};
const mfM: Maker = (rnd) => {
  const { a, n, k } = re(() => { const n = int(rnd, 5, 12), a = top(rnd, n, 2), k = int(rnd, 3, 9); return (k * a) % n && a > 2 ? { a, n, k } : undefined; }), c = re(() => { const lo = int(rnd, 0, 3), l = [...sh(rnd, [-1, -2, -3, -4, -5]).slice(0, lo), ...sh(rnd, [1, 2, 3, 4, 5]).slice(0, 3 - lo)].filter((d) => (k * a + d) % a && (k * a + d) % n && k * a + d > 1).slice(0, 3); return l.length === 3 ? l : undefined; });
  return tt(rnd, M1, form(rnd, `Which of these numbers is a multiple of ${a}/${n}?`, `You count by ${a}/${n}. Which of these numbers do you say?`), S([k * a, n]), c.map((d): TCand => [S([k * a + d, n]), `That is ${k * a + d} parts of 1/${n}, and ${k * a + d} is not a multiple of ${a}.`]), `${eqs(S([k * a, n]), `${k * a}/${n}`)}, and that is ${k} ${X} ${a}/${n}.`);
};
const nlE: Maker = (rnd) => {
  const { a, n, k } = re(() => { const n = int(rnd, 4, 9), k = int(rnd, 2, 5), a = top(rnd, n); return gcd(k, n) === 1 && n * k <= 36 ? { a, n, k } : undefined; });
  return f2(rnd, E1, `${n} hops like ${a > 1 ? "these" : "this one"} go all the way from 0 to ${k}. ${form(rnd, "What fraction of the way is done?", `What fraction of the way to ${k} do you see?`)}`, [a, n], [[[n - a, n], "That is the part of the way that is left."], [[a * k, n], `That is the number where the last hop ends, not the part of the way.`], [[a, n + 1], `There are ${n} hops to ${k}, not ${n + 1}.`], [[1, n], "That is only one hop."], [[a, n * k], "That counts the small parts, not the hops."]], `${a} of ${n} equal hops ${a > 1 ? "are" : "is"} done: ${a}/${n} of the way.`, line(n, k, { from: 0, hops: a, step: k }));
};
const nlH: Maker = (rnd) => {
  const { f, g, k, A } = re(() => { const f = F(rnd, [3, 4, 5, 6]), g = F(rnd, [2, 3, 4]), k = int(rnd, 2, 9), A = mul(K(k), add(f, mul(g, sub(K(1), f)))); return fine(A, 24) ? { f, g, k, A } : undefined; }), x = mul(f, K(k)), r = sub(K(k), x);
  return f2(rnd, H1, form(rnd, `A snail starts at 0 and wants to go to ${k}. It goes ${S(f)} of the way and then ${S(g)} of the rest. At which number is it now?`, `Start at 0. Go ${S(f)} of the way to ${k}, and then ${S(g)} of the way that is left. Which number do you reach?`), A, [[x, "That is where the first part ends."], [mul(g, r), "That is only the length of the second part."], [mul(add(f, g), K(k)), `${S(g)} is a part of the rest, not of the whole way.`], [sub(K(k), A), `That is how far it is to ${k}.`], [r, "That is the rest after the first part."]], `${S(f)} ${X} ${k} = ${S(x)}. The rest is ${S(r)}, and ${S(g)} of it is ${S(mul(g, r))}. ${S(x)} + ${S(mul(g, r))} = ${S(A)}.`);
};
const m1E: Maker = (rnd) => {
  const g = (w: boolean): R[] => re(() => { const f = F(rnd, [3, 4, 5, 6, 8, 9, 10, 12], 2), k = int(rnd, 4, 30); return whole(mul(K(k), f)) === w && (w || gcd(k, f[1]) > 1 || rnd() < 0.3) ? [f, K(k)] : undefined; }), A = g(true), c = re(() => { const l = [g(false), g(false), g(false)]; return new Set(l.map((x) => st(...x))).size === 3 ? l : undefined; });
  return tt(rnd, E1, form(rnd, "Which product is a whole number?", "Only one of these products is a whole number. Which one?"), st(...A), c.map((x): TCand => [st(...x), `That is ${S(mul(...x))}.`]), `${how(A)}`);
};
const m1H: Maker = (rnd) => {
  const { f, k, d, A } = re(() => { const f = F(rnd, [5, 6, 7, 8, 9, 10, 12], 2), k = f[1] * int(rnd, 1, 3), d = int(rnd, 1, 4), A = mul(K(k + d), f); return fine(A, 12) ? { f, k, d, A } : undefined; }), p = mul(K(k), f), e = mul(K(d), f);
  return f2(rnd, H1, form(rnd, `${st(K(k), f)} = ${S(p)}. What is ${st(K(k + d), f)}?`, `You know that ${st(K(k), f)} = ${S(p)}. Use it to find ${st(K(k + d), f)}.`), A, [[add(p, K(d)), `There are ${d} more groups of ${S(f)}, not ${d} more wholes.`], ...(d > 1 ? [[add(p, f), `There are ${d} more groups, not one.`] as RC] : []), [sub(p, e), `There are more groups, so the product is greater than ${S(p)}.`], [e, "Those are only the new groups."], [add(A, f), "That is one group too many."]], `${d} more ${d > 1 ? "groups make" : "group makes"} ${eqs(`${d} ${X} ${S(f)}`, S(e))}. ${S(p)} + ${S(e)} = ${S(A)}.`);
};
const m2M: Maker = (rnd) => {
  const { f, k } = re(() => { const f = F(rnd, N, 2), k = int(rnd, 12, 60); return !whole(mul(K(k), f)) ? { f, k } : undefined; }), p = mul(f, K(k)), r = Math.ceil(v(p));
  return wn(rnd, M1, form(rnd, `What is the least whole number that is greater than ${st(f, K(k))}?`, `Which whole number comes right after ${st(f, K(k))} on the number line?`), r, [[r - 1, `The product is ${S(p)}, so ${r - 1} is less than it.`], [r + 1, `${r} is greater than the product, too, and it is less than ${r + 1}.`], [k, `The fraction is less than 1, so the product is less than ${k}.`], [f[0] * k, `Do not forget to divide by ${f[1]}.`], [Math.floor(k / f[1]), `That is only about 1/${f[1]} of ${k}.`]], `${how([f, K(k)])} The next whole number is ${r}.`, { u: 1 });
};
const ffE: Maker = (rnd) => {
  const { a, n, b, m } = re(() => { const [n, m] = both(rnd, 2, 3, 10), a = top(rnd, n), b = top(rnd, m); return a !== b && b < n && a < m ? { a, n, b, m } : undefined; }), x: R = [a, n], y: R = [b, m], p = v(mul(x, y)), q = (r: R, s: R) => `${fr(...r)} ${X} ${fr(...s)}`;
  const c = ([[[a, b], [n, m]], [[n, a], [m, b]], [[a, n], [m, b]], [[a + 1, n], [b, m]], [[a, n + 1], [b, m]], [[a, n], [b + 1, m]]] as [R, R][]).filter(([r, s]) => r[1] > 1 && s[1] > 1 && Math.abs(v(mul(r, s)) - p) > 1e-9).map(([r, s]): TCand => [q(r, s), `That product is ${S(mul(r, s))}, not ${S(mul(x, y))}.`]);
  return tt(rnd, E1, form(rnd, `Which one has the same product as ${q(x, y)}?`, `Do not multiply everything. Which product is equal to ${q(x, y)}?`), q([b, n], [a, m]), c, `The numerators changed places. ${a} ${X} ${b} and ${b} ${X} ${a} are the same, and the denominators are still ${n} and ${m}.`);
};
const sqF = (rnd: Rnd): [R, R] => re(() => { const f: R = (() => { const n = int(rnd, 3, 7); return [int(rnd, 1, n - 1), n]; })(), g: R = (() => { const n = int(rnd, 2, 6); return [int(rnd, 1, n - 1), n]; })(); return gcd(...f) === 1 && gcd(...g) === 1 && f[1] !== g[1] ? [f, g] : undefined; });
const uaE: Maker = (rnd) => {
  const [f, g] = sqF(rnd), p = mul(f, g), A = sub(K(1), p), t = f[1] * g[1], b = f[0] * g[0];
  return f2(rnd, E1, form(rnd, "The big square is 1 square unit. What part of it is not blue?", "The big square is 1 square unit. How many square units are white?"), A, [[p, "That is the blue part."], [mul(sub(K(1), f), sub(K(1), g)), "That counts only one corner of the white part."], [[1, t], "That is only one small rectangle."], [[b, t - b], "That compares the blue parts with the white ones."]], `${t} − ${b} = ${t - b} of the ${t} small rectangles are white: ${eqs(fr(t - b, t), S(A))}.`, grid(f, g));
};
const uaH: Maker = (rnd) => {
  const { n, m, t } = re(() => { const [n, m] = both(rnd, 2, 2, 8), t = int(rnd, 5, 40); return t % (n * m) && gcd(t, n * m) > 1 && t < 3 * n * m ? { n, m, t } : undefined; });
  return f2(rnd, H1, form(rnd, `Each tile is 1/${n} unit wide and 1/${m} unit tall. ${t} of these tiles cover a wall picture. What is its area in square units?`, `${t} tiles of 1/${n} unit by 1/${m} unit lie side by side without a gap. How many square units do they cover?`), [t, n * m], [[[t, n + m], "The denominators must be multiplied, not added."], [[1, n * m], "That is the area of one tile."], [[t, n], `That multiplies only by 1/${n}. Each tile is 1/${m} unit tall, too.`], [[t, m], `That multiplies only by 1/${m}. Each tile is 1/${n} unit wide, too.`]], `One tile is 1/${n} ${X} 1/${m} = 1/${n * m} square unit. ${t} tiles are ${eqs(fr(t, n * m), S([t, n * m]))}.`);
};
const maE: Maker = (rnd) => {
  const ds = sys.us ? [3, 4, 6, 8, 12] : [4, 5, 8, 10], u = sys.us ? "yard" : "meter", [a, b] = re(() => { const a = F(rnd, ds, 2), b = F(rnd, ds); return v(a) > v(b) ? [a, b] : undefined; }), [x, y] = [S(a), S(b)], th = pick(rnd, ["mirror", "window", "picture", "sign"]);
  return tt(rnd, E1, form(rnd, `A ${th} is ${x} ${u} tall and ${y} ${u} wide. Which calculation gives its area in square ${u}s?`, `You want to know the area of a ${th}. It is ${x} ${u} tall and ${y} ${u} wide. Which calculation do you need?`), `${x} ${X} ${y}`, [[`${x} + ${y}`, "That is one height and one width together, a length."], [`${x} + ${y} + ${x} + ${y}`, "That is the way around it, the perimeter."], [`${x} − ${y}`, "That tells how much longer one side is."], [`${x} ${X} ${x}`, `That is the area of a square with sides of ${x} ${u}.`]], "The area of a rectangle is its height times its width.");
};
const rcE: Maker = (rnd) => {
  const { f, g, h, A } = re(() => { const f = F(rnd), g = F(rnd), h: R = [1, int(rnd, 2, 4)], A = mul(f, g, h); return fine(A, 72) ? { f, g, h, A } : undefined; });
  return f2(rnd, E1, form(rnd, `A rectangle is ${S(f)} unit long and ${S(g)} unit wide. ${S(h)} of it is painted. What is the area of the painted part in square units?`, `A line cuts a rectangle of ${S(f)} unit by ${S(g)} unit, so that one part is ${S(h)} of it. What is the area of this part in square units?`), A, [[mul(f, g), "That is the area of the whole rectangle."], [mul(f, h), `The width ${S(g)} was left out.`], [mul(g, h), `The length ${S(f)} was left out.`], [sub(mul(f, g), A), "That is the area of the rest."]], how([f, g, h]));
};
const rcH: Maker = (rnd) => {
  const s = re(() => { const n = int(rnd, 3, 12); return [top(rnd, n, 2), n] as R; }), A = mul(s, s);
  return f2(rnd, H1, form(rnd, `A square has an area of ${S(A)} square unit. How long is one side, in units?`, `The area of a square is ${S(A)} square unit. What is the length of each side in units?`), s, [[A, "That is the area, not the side."], [mul(A, [1, 2]), "That is half of the area. Look for a number times itself."], [mul(A, [1, 4]), "That shares the area by 4, as if it were the way around."], [mul(s, K(4)), "That is the way around the square."], [mul(A, A), "That multiplies the area by itself."]], `${s[0]} ${X} ${s[0]} = ${A[0]} and ${s[1]} ${X} ${s[1]} = ${A[1]}, so ${S(s)} ${X} ${S(s)} = ${S(A)}.`);
};
const amM: Maker = (rnd) => {
  const { x, y } = re(() => { const x = M(rnd, 2, 9, [2, 3, 4, 5]), y = M(rnd, 2, 9, [2, 3, 4, 5]); return x[1] !== y[1] && Math.floor(v(x)) !== Math.floor(v(y)) ? { x, y } : undefined; }), [a, b] = [Math.floor(v(x)), Math.floor(v(y))], f = sub(x, K(a)), g = sub(y, K(b)), P4 = [K(a * b), mul(K(a), g), mul(f, K(b)), mul(f, g)], q = (l: R[]) => l.map((r) => S(r)).join(", ");
  const c = re(() => { const l = [[P4[0], P4[1], P4[2], add(f, g)], [K(a + b), P4[1], P4[2], P4[3]], [P4[0], g, f, P4[3]], [P4[0], mul(K(b), g), mul(K(a), f), P4[3]]].map(q); return new Set([q(P4), ...l]).size === 5 ? l : []; });
  const T = ["The smallest part is fraction times fraction, not their sum.", "The greatest part is whole times whole, not their sum.", "Each fraction must be multiplied by the other whole number.", "Each fraction goes with the whole number of the other factor, not with its own."];
  return c.length ? tt(rnd, M1, form(rnd, `Which four parts does an area model of ${st(x, y)} have?`, `You draw an area model for ${st(x, y)}. Which four parts do you get?`), q(P4), c.map((o, i): TCand => [o, T[i]]), `${a} ${X} ${b} = ${a * b}, ${a} ${X} ${S(g)} = ${S(P4[1])}, ${S(f)} ${X} ${b} = ${S(P4[2])} and ${S(f)} ${X} ${S(g)} = ${S(P4[3])}.`) : amM(rnd);
};
const mmE: Maker = (rnd) => {
  const { x, n, A } = re(() => { const x = M(rnd, 2, 9), n = int(rnd, 2, 5), A = mul([1, n], x); return fine(A, 40) ? { x, n, A } : undefined; }), W = ["", "", "one half", "one third", "one fourth", "one fifth"][n], w = Math.floor(v(x));
  return f2(rnd, E1, form(rnd, `What is ${W} of ${S(x)}?`, `${who(rnd)} takes ${W} of ${S(x)}. What number is that?`), A, [[mul(K(n), x), `That is ${n} times the number, not ${W} of it.`], [sub(x, [1, n]), `That subtracts 1/${n}. "Of" means multiply.`], [add([w, n], sub(x, K(w))), `The fraction must be multiplied by 1/${n}, too.`], [add(K(w), mul([1, n], sub(x, K(w)))), `The whole number ${w} must be multiplied by 1/${n}, too.`], [sub(x, A), "That is the rest."]], how([[1, n], x]));
};
const x1E: Maker = (rnd) => {
  const { k, w, a, n } = re(() => { const n = int(rnd, 3, 6), a = top(rnd, n), w = int(rnd, 1, 2), k = int(rnd, 2, 4); return { k, w, a, n }; }), t = w * n + a;
  return wn(rnd, E1, form(rnd, `Each big box is 1 whole and has ${n} parts. How many parts are blue in all the rows together?`, `Every big box is cut into ${n} equal parts. Count all the blue parts of the ${k} rows. How many are there?`), k * t, [[t, "That is only one row."], [k * (w + 1) * n, "That counts the white parts, too."], [k * a, "That leaves out the full boxes."], [k * w * n, "That counts only the full boxes."], [k * w + a, `A full box has ${n} parts, not one.`]], `One row has ${w} ${X} ${n} + ${a} = ${t} blue parts. ${k} rows have ${k} ${X} ${t} = ${k * t}.`, { u: 1, pic: grid([t, n], [k, 1]).pic });
};
const sfH: Maker = (rnd) => {
  const m = M(rnd, 2, 9), g = (a: number, n: number, t: number) => S([a * n + t, n]), { A, c } = re(() => { const n = int(rnd, 3, 9), q = int(rnd, 3, 9), a = int(rnd, 1, 2), A = g(a, n, top(rnd, n)), c = [fr(q + 1, q), fr(q - 1, q), `${n}/${n}`, a === 2 ? g(1, q, q - 1) : fr(q - 1, q + 1)], V = (s: string) => { const x = s.split(/[ /]/).map(Number); return x.length === 3 ? x[0] + x[1] / x[2] : x[0] / x[1]; }; return new Set(c).size === 4 && c.every((x) => V(x) < V(A) - 0.1) ? { A, c } : undefined; });
  return tt(rnd, H1, form(rnd, "Do not multiply. Which product is the greatest?", "Look only at the factors in front. Which of these products is the greatest?"), `${A} ${X} ${S(m)}`, c.map((x): TCand => [`${x} ${X} ${S(m)}`, `${x} is less than ${A}, and the other factor is the same.`]), `The second factor is always ${S(m)}. So the greatest first factor makes the greatest product, and that is ${A}.`);
};
const reH: Maker = (rnd) => {
  const u = sys.us ? "cup" : "kilogram", ds = sys.us ? [2, 3, 4] : [2, 4, 5, 10], { k, x, G, A } = re(() => { const k = int(rnd, 3, 8), x = M(rnd, 1, sys.us ? 3 : 2, ds), p = mul(K(k), x), G = M(rnd, 2, 14, ds), A = sub(p, G); return G[1] !== x[1] && v(A) > 0.2 && v(A) < 6 && v(G) > v(x) && fine(A, 20) ? { k, x, G, A } : undefined; }), p = mul(K(k), x), [z, one, f] = pick(rnd, [["pans of bread", "pan", "flour"], ["pots of soup", "pot", "beans"], ["trays of cookies", "tray", "flour"]]);
  return f2(rnd, H1, form(rnd, `One ${one} takes ${S(x)} ${u}s of ${f}. A cook wants to make ${k} ${z}, but has only ${S(G)} ${u}s of ${f}. How many ${u}s are missing?`, `There are ${S(G)} ${u}s of ${f} in the kitchen. For ${k} ${z} a cook needs ${S(x)} ${u}s each. How many ${u}s of ${f} must the cook still buy?`), A, [[p, `That is what is needed in all. Some of it is there already.`], [sub(G, x), `That takes only one ${one} away from what is there.`], [add(p, G), "That adds what is there. Subtract it from what is needed."], [sub(add(K(k * Math.floor(v(x))), sub(x, K(Math.floor(v(x))))), G), `The fraction must be multiplied by ${k}, too.`], [add(A, K(1)), `That is one ${u} too much.`]], `Needed: ${how([K(k), x])} ${S(p)} − ${S(G)} = ${S(A)}.`);
};
export const THIRD8: Partial<Record<keyof typeof EXTRA8, Thirds>> = { qm: { easy: qmE }, mf: { medium: mfM }, nl: { easy: nlE, hard: nlH }, m1: { easy: m1E, hard: m1H }, m2: { medium: m2M }, ff: { easy: ffE }, ua: { easy: uaE, hard: uaH }, ma: { easy: maE }, rc: { easy: rcE, hard: rcH }, am: { medium: amM }, mm: { easy: mmE }, x1: { easy: x1E }, sf: { hard: sfH }, re: { hard: reH } };
