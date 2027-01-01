// Grade 5 Topic 4: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra04.ts works every answer out again.
import { int, pick, type Rnd, shuffled as shuf } from "../gk";
import type { Level, Question } from "../course";
import type { Thirds } from "../gk/shared";
import { add, cents, dd, type DC, type Dn, F, fl, fr, goods, how, M, md, mm, mul, mx, nm, pl, R1, s, sAdd, sCF, sh, sNC, sP, sub, sX, T, thing, W } from "./dec04";
import { cm, form, P as E, re, type TCand, tq, vq, who, X } from "./shared";

const L = "extra" as const;
type Maker = (rnd: Rnd) => Question;
const v = (d: Dn) => d[0] / 10 ** d[1];
/** whole dollars: "$24" */
const D$ = (d: Dn) => `$${cm(nm(d)[0])}`;
const whole = (d: Dn) => pl(d) === 0;
/** Decimals, money or counts as options. The answer is equally often the smallest, second, third or greatest: k slips are taken from
 * below it, the others from above; a plain "too much" or "too little" fills in where a side has too few. */
export const xq = (rnd: Rnd, level: Level, question: string, ans: Dn, cands: DC[], why: string, f: (d: Dn) => string = F): Question => {
  const good = f === M ? cents : f === F ? () => true : whole, a = v(ans), seen = new Set([f(ans)]);
  const ok = shuf(rnd, cands.map(([d, t]): [Dn, string] => [nm(d as Dn), t]).filter(([d]) => d[0] > 0 && good(d) && !seen.has(f(d)) && !!seen.add(f(d))));
  const lo = ok.filter(([d]) => v(d) < a), hi = ok.filter(([d]) => v(d) > a), e = Math.floor(Math.log10(a) + 1e-9) - 1;
  const u: Dn[] = f === M ? (a >= 30 ? [W(1), W(2), W(10)] : a >= 4 ? [W(1), [5, 1], W(2)] : [[1, 1], [2, 1], [5, 1]]) : f !== F ? (a > 30 ? [W(1), W(2), W(10)] : [W(1), W(2), W(3)]) : [1, 2, 5].map((k) => nm([k, -e]));
  for (const d of [...shuf(rnd, u.slice(0, 2)), u[2]]) {
    const less = sub(ans, d), more = add(ans, d);
    if (less[0] > 0 && !seen.has(f(less))) lo.push([less, `That is ${f(d)} too little: check your work.`]);
    if (!seen.has(f(more))) hi.push([more, `That is ${f(d)} too much: check your work.`]);
  }
  const k = int(rnd, Math.max(0, 3 - hi.length), Math.min(3, lo.length));
  return vq(level, question, f(ans), [...lo.slice(0, k), ...hi.slice(0, 3 - k)].map(([d, t]): TCand => [f(d), t]), why);
};
/** which power of ten, from 10 on: the options are neighbors, k of them smaller than the answer */
export const tenQ = (level: Level, question: string, d: number, k0: number, say: (e: number) => string, why: string): Question => {
  const lo = d - k0;
  return tq(level, question, cm(10 ** d), [0, 1, 2, 3].map((k) => lo + k).filter((e) => e !== d).map((e): TCand => [cm(10 ** e), say(e)]), why);
};
const blank = (rnd: Rnd, eq: string) => form(rnd, `What number makes this true? ${eq}`, `Find the missing number: ${eq}`);
/** the multiple of u next above x, or a later one */
const above = (rnd: Rnd, x: number, u: number, more = 0) => (Math.floor(x / u) + 1 + int(rnd, 0, more)) * u;
const places = (k: number) => `${k} place${s(k)}`;
const two0 = (rnd: Rnd, lo: number, hi: number) => re(() => { const b = int(rnd, lo, hi); return b % 10 ? b : undefined; });

// ======================= the extra hard questions =======================
/** 4.1.1: the power is found first, then the next one is used. */
const pe: Maker = (rnd) => {
  const N = who(rnd), a = dd(rnd, 1.01, 9.99, 2), b = dd(rnd, 0.011, 0.999, 3), k = int(rnd, 1, 3), A = sh(a, k), R = sh(b, k + 1);
  return xq(rnd, L, `${N} multiplies ${F(a)} by a power of ten and gets ${F(A)}. Then ${N} multiplies ${F(b)} by the power of ten whose exponent is 1 greater. What does ${N} get now?`, R, [
    [sh(b, k), `That uses ${E(k)} again. The exponent is 1 greater now.`], [sh(b, k + 2), "That moves the point one place too many."], [sh(b, k - 1), "The exponent is 1 greater now, not 1 less."], [mul(b, W(10 * (k + 1))), `${E(k + 1)} is not 10 ${X} ${k + 1}.`],
  ], `From ${F(a)} to ${F(A)} the point moves ${places(k)}, so the first power is ${E(k)}. The next one is ${E(k + 1)}: ${F(b)} ${X} ${E(k + 1)} = ${F(R)}.`);
};
/** 4.1.2: two products, then the difference. */
const pt: Maker = (rnd) => {
  const p = md(rnd, 0.15, 5.95), [o, ms] = thing(rnd, p), [i, j] = pick(rnd, [[3, 2], [3, 1], [2, 1]]), A = sh(p, i), B = sh(p, j), R = sub(A, B), x = cm(10 ** i), y = cm(10 ** j);
  return xq(rnd, L, form(rnd, `One ${o} costs ${M(p)}. How much more do ${x} ${ms} cost than ${y} ${ms}?`, `One school buys ${x} ${ms}, and another school buys ${y}. Each ${o} costs ${M(p)}. How much more does the first school pay?`), R, [
    [A, `That is the price of all ${x} ${ms}. Subtract the price of ${y}.`], [B, `That is the price of ${y} ${ms}.`], [add(A, B), "That adds the two prices. How much more is a difference."], [sub(A, p), `That takes away the price of only one ${o}.`], [sh(R, -1), "The point must move one place more."], [sh(R, 1), "The point moved one place too many."],
  ], `${M(p)} ${X} ${x} = ${M(A)} and ${M(p)} ${X} ${y} = ${M(B)}. Then ${M(A)} − ${M(B)} = ${M(R)}.`, M);
};
/** 4.1.3: the same factor for two numbers, the second one backward. */
const pm: Maker = (rnd) => {
  const N = who(rnd), a = dd(rnd, 0.11, 9.99, 2), k = int(rnd, 2, 3), A = sh(a, k), x = dd(rnd, 0.011, 0.999, pick(rnd, [2, 3])), Y = sh(x, k);
  return xq(rnd, L, form(rnd, `A machine multiplies every number by the same power of ten. ${N} puts in ${F(a)}, and ${F(A)} comes out. What number must ${N} put in so that ${F(Y)} comes out?`, `${N}'s computer game multiplies every number by the same power of ten. It turns ${F(a)} into ${F(A)}. Which number does it turn into ${F(Y)}?`), x, [
    [sh(Y, k), `That multiplies ${F(Y)} again. ${F(Y)} is what comes out.`], [sh(x, 1), "The point must move one place more to the left."], [sh(x, -1), "The point moved one place too many to the left."], [sh(x, 2), "The point must move two places more to the left."], [sh(x, -2), "The point moved two places too many to the left."],
  ], `From ${F(a)} to ${F(A)} the point moves ${places(k)} to the right, so the number is multiplied by ${cm(10 ** k)}. Going back from ${F(Y)}, the point moves ${places(k)} to the left: ${F(x)}.`);
};
/** a price that is not halfway between two dollars */
const price = (rnd: Rnd, lo: number, hi: number) => re(() => { const a = md(rnd, lo, hi); return (a[0] * 10 ** (2 - a[1])) % 100 !== 50 ? a : undefined; });
/** 4.2.1: two estimates, their sum, then what is left. */
const es: Maker = (rnd) => {
  const N = who(rnd), [a, b, g, h] = re(() => { const a = price(rnd, 4.05, 24.95), b = price(rnd, 4.05, 24.95), g = goods(rnd, a), h = goods(rnd, b); return g[0] !== h[0] && R1(a) !== R1(b) ? ([a, b, g, h] as const) : undefined; }), m = int(rnd, 2, 5), n = int(rnd, 2, 5), x = m * R1(a), y = n * R1(b), B = above(rnd, x + y, 50, 1), r = B - x - y, o = (d: Dn) => (R1(d) === fl(d) ? 1 : -1);
  return xq(rnd, L, `${N} has $${B} and buys ${m} ${g[1]} at ${M(a)} each and ${n} ${h[1]} at ${M(b)} each. Round each price to the nearest dollar. About how much money does ${N} have left?`, W(r), [
    [W(x + y), "That is about what everything costs, not what is left."], [W(B - x), `That leaves out the ${h[1]}.`], [W(B - y), `That leaves out the ${g[1]}.`], [W(r - m * o(a)), `${M(a)} rounds to $${R1(a)}.`], [W(r - n * o(b)), `${M(b)} rounds to $${R1(b)}.`], [W(B - R1(a) - R1(b)), "That pays for only one of each."],
  ], `${M(a)} rounds to $${R1(a)}, and ${m} ${X} $${R1(a)} = $${x}. ${M(b)} rounds to $${R1(b)}, and ${n} ${X} $${R1(b)} = $${y}. That is $${x + y} in all, and $${B} − $${x + y} = $${r}.`, D$);
};
/** 4.3.1: the blocks are counted after all trades. */
const bk: Maker = (rnd) => {
  const N = who(rnd), dig = (n: number) => String(n).split("").reduce((t, c) => t + Number(c), 0);
  const [m, t, h] = re(() => { const m = int(rnd, 3, 7), t = int(rnd, 2, 8), h = int(rnd, 2, 9), n = m * (10 * t + h); return m * h >= 10 && n >= 100 && n % 10 && dig(n) >= 4 ? [m, t, h] : undefined; }), n = m * (10 * t + h), [c, f] = [Math.floor(n / 100), Math.floor(n / 10) % 10], q = n % 10, r = dig(n);
  return xq(rnd, L, `A flat is one whole, a rod is one tenth and a small cube is one hundredth. ${N} puts ${m} groups of ${t} rods and ${h} small cubes together. Then ${N} trades as often as possible: 10 small cubes for 1 rod, and 10 rods for 1 flat. How many blocks does ${N} have in the end?`, W(r), [
    [W(m * (t + h)), "That is the number of blocks before the trades."], [W(m * t + Math.floor((m * h) / 10) + q), "That trades the small cubes only. Trade the rods, too."], [W(Math.floor((m * t) / 10) + ((m * t) % 10) + m * h), "That trades the rods only. Trade the small cubes first."], [W(t + h), "That is one group only."], [W(f + q), "That leaves out the flats."], [W(r + 10), "There are 10 rods or 10 small cubes left that can still be traded."],
  ], `${m} ${X} ${F([10 * t + h, 2])} = ${F([n, 2])}. That is ${c} flat${s(c)}, ${f} rod${s(f)} and ${q} small cube${s(q)}: ${c} + ${f} + ${q} = ${r} blocks.`, (d) => cm(d[0]));
};
/** 4.3.2: the four parts are found and compared. */
const ar: Maker = (rnd) => {
  const N = who(rnd), t = int(rnd, 1, 4), o = int(rnd, 2, 9), w = int(rnd, 2, 9), g = int(rnd, 2, 9), b = 10 * t + o, a: Dn = [10 * w + g, 1], p = [W(10 * t * w), T(10 * t * g), W(o * w), T(o * g)], r = sub(p[0], p[3]);
  return xq(rnd, L, `${N} draws an area model for ${mx(W(b), a)} and splits both numbers by place value. How much greater is the greatest of the four parts than the smallest part?`, r, [
    [p[0], "That is the greatest part. Subtract the smallest part."], [sub(p[0], p[1]), `${F(p[1])} is not the smallest part.`], [sub(p[0], p[2]), `${F(p[2])} is not the smallest part.`], [sub(p[0], W(o * g)), `${o} ${X} ${F(T(g))} is ${F(p[3])}, not ${o * g}.`], [add(p[0], p[3]), "That adds the two parts. How much greater is a difference."], [mul(W(b), a), "That is the whole product, all four parts together."],
  ], `The parts are ${10 * t} ${X} ${w} = ${F(p[0])}, ${10 * t} ${X} ${F(T(g))} = ${F(p[1])}, ${o} ${X} ${w} = ${F(p[2])} and ${o} ${X} ${F(T(g))} = ${F(p[3])}. The greatest minus the smallest: ${F(p[0])} − ${F(p[3])} = ${F(r)}.`);
};
/** 4.4.1: the wrong factor is a few groups too many. */
const m1: Maker = (rnd) => {
  const N = who(rnd), a = dd(rnd, 1.11, 9.99, 2), m = int(rnd, 2, 6), d = int(rnd, 2, 9 - m > 5 ? 5 : 9 - m), n = m + d, r = mul(W(d), a);
  return xq(rnd, L, `${N} should multiply ${F(a)} by ${m} but multiplies it by ${n} by mistake. How much too great is ${N}'s product?`, r, [
    [mul(W(n), a), `That is ${N}'s product. How much of it is too much?`], [mul(W(m), a), "That is the right product, not the difference."], [mul(W(m + n), a), "That adds the two products. Subtract them."], [mul(W(d + 1), a), `From ${m} to ${n} it is ${d} more, not ${d + 1}.`], [mul(W(d - 1), a), `From ${m} to ${n} it is ${d} more, not ${d - 1}.`], sNC(a, d), ...sP(r),
  ], `${n} groups are ${n} − ${m} = ${d} groups too many, and ${d} ${X} ${F(a)} = ${F(r)}. You can also subtract the products: ${F(mul(W(n), a))} − ${F(mul(W(m), a))} = ${F(r)}.`);
};
/** 4.4.2: what the forgotten zero costs. */
const mmX: Maker = (rnd) => {
  const N = who(rnd), b = two0(rnd, 21, 69), a = dd(rnd, 1.11, 9.99, 2), o = b % 10, t = (b - o) / 10, R1_ = mul(W(o), a), bad = mul(W(t), a), R2 = mul(W(10 * t), a), P = add(R1_, R2), Q = add(R1_, bad), r = sub(P, Q);
  return xq(rnd, L, `${N} multiplies ${mx(W(b), a)} with the standard algorithm but forgets the zero in the tens row. How much too small is ${N}'s product?`, r, [
    [P, "That is the right product, not the difference."], [Q, `That is ${N}'s product, not how much is missing.`], [R2, `That is the whole tens row. ${N} has a part of it: ${F(bad)}.`], [bad, `That is ${N}'s tens row without the zero.`], [R1_, "That is the ones row. It is right."], ...sP(r),
  ], `The tens row should be ${mx(W(10 * t), a)} = ${F(R2)}. Without the zero it is ${F(bad)}. The ones row is right, so ${F(R2)} − ${F(bad)} = ${F(r)} is missing.`);
};
/** 4.4.3, in Metric or US units: full boxes with the weight of the box, or a week with two kinds of days. */
const ww = (u: { d: string; m: string }): Maker => (rnd) => {
  if (rnd() < 0.5) {
    const k = int(rnd, 6, 12), a = dd(rnd, 0.6, 2.4, 1), e = dd(rnd, 0.3, 1.4, 1), n = int(rnd, 3, 8), A = mul(W(k), a), F1 = add(A, e), r = mul(W(n), F1);
    return xq(rnd, L, `A box holds ${k} bags of rice. Each bag weighs ${F(a)} ${u.m}, and the empty box weighs ${F(e)} ${u.m}. How many ${u.m} do ${n} full boxes weigh?`, r, [
      [mul(W(n), A), "That leaves out the weight of the empty boxes."], [add(mul(W(n), A), e), `That adds only one empty box. There are ${n} boxes.`], [F1, "That is one full box only."], [mul(W(n), add(a, e)), "That puts only one bag into each box."], [mul(W(n * k), add(a, e)), "That adds an empty box for every bag."],
    ], `The bags in one box: ${k} ${X} ${F(a)} = ${F(A)}. One full box: ${F(A)} + ${F(e)} = ${F(F1)}. All the boxes: ${n} ${X} ${F(F1)} = ${F(r)}.`);
  }
  const N = who(rnd), a = dd(rnd, 1.2, 4.8, 1), b = dd(rnd, 0.3, 2.6, 1), c = add(a, b), A = mul(W(5), a), B = mul(W(2), c), r = add(A, B);
  return xq(rnd, L, `${N} runs ${F(a)} ${u.d} on each of the 5 school days. On Saturday and on Sunday, ${N} runs ${F(b)} ${u.d} more than on a school day. How many ${u.d} does ${N} run in the whole week?`, r, [
    [add(A, mul(W(2), b)), `That runs only ${F(b)} on Saturday and on Sunday. It is ${F(b)} more than ${F(a)}.`], [add(A, c), "That leaves out one day of the weekend."], [mul(W(7), a), `That forgets the ${F(b)} more on Saturday and on Sunday.`], [add(mul(W(7), a), b), `That adds the ${F(b)} only once. The weekend has 2 days.`], [mul(W(7), c), `That adds ${F(b)} on all 7 days.`], [A, "That is the 5 school days only."],
  ], `The school days: 5 ${X} ${F(a)} = ${F(A)}. A day of the weekend: ${F(a)} + ${F(b)} = ${F(c)}, and 2 ${X} ${F(c)} = ${F(B)}. In all: ${F(A)} + ${F(B)} = ${F(r)}.`);
};
/** 4.4.4: the total is a product with the same factor. */
const dp: Maker = (rnd) => {
  const m = int(rnd, 3, 9), w = int(rnd, 6, 12), a = dd(rnd, 1.2, w - 1.2, 1), x = sub(W(w), a), A = mul(W(m), a);
  return xq(rnd, L, blank(rnd, `${m} ${X} ${F(a)} + ${m} ${X} ___ = ${m * w}`), x, [
    [mul(W(m), x), `That is what ${m} ${X} ___ must be. Which number is in the blank?`], [W(w), `${w} is both numbers together: ${m} ${X} ${w} = ${m * w}.`], [add(x, W(1)), `${F(a)} + ${F(add(x, W(1)))} is ${w + 1}, not ${w}.`], [sub(x, W(1)), `${F(a)} + ${F(sub(x, W(1)))} is ${w - 1}, not ${w}.`], [sub(W(m * w), a), `That only subtracts ${F(a)} from ${m * w}.`], [A, `That is ${m} ${X} ${F(a)}.`],
  ], `${m * w} is ${m} ${X} ${w}, so the two numbers must make ${w} together: ${w} − ${F(a)} = ${F(x)}.`);
};
/** 4.5.1: the squares without any color. */
const gr: Maker = (rnd) => {
  const N = who(rnd), a = int(rnd, 2, 8), b = re(() => { const b = int(rnd, 2, 8); return b !== a ? b : undefined; }), r: Dn = nm([(10 - a) * (10 - b), 2]);
  return xq(rnd, L, `A large square is one whole. It has 10 columns and 10 rows. ${N} colors ${a} columns blue and then ${b} rows yellow, and green appears where they overlap. How much of the square has no color at all? Write it as a decimal.`, r, [
    [[a * b, 2], "That is the green part."], [[100 - a * b, 2], "That is everything that is not green. Blue and yellow are colors, too."], [T(10 - a), "That is the part that is not blue. Some of it is yellow."], [T(10 - b), "That is the part that is not yellow. Some of it is blue."], [[(10 - a) * b, 2], "That is the part that is only yellow."], [[a * (10 - b), 2], "That is the part that is only blue."], ...sP(r),
  ], `${10 - a} columns have no blue, and ${10 - b} rows have no yellow. They overlap in ${10 - a} ${X} ${10 - b} = ${(10 - a) * (10 - b)} small squares: ${F(T(10 - a))} ${X} ${F(T(10 - b))} = ${F(r)}.`);
};
/** 4.6.1: the product from the second square and the rows. */
const gd: Maker = (rnd) => {
  const N = who(rnd), c = int(rnd, 1, 9), b = re(() => { const b = int(rnd, 2, 9); return b !== c ? b : undefined; }), p: Dn = nm([c * b, 2]), r: Dn = nm([(10 + c) * b, 2]);
  return xq(rnd, L, `${N} shows a product on two squares. Each square is one whole. The first square is all blue, and the second one has some blue columns. On both squares, ${b} of the 10 rows are yellow. The green part of the second square is ${F(p)}. What is the whole product?`, r, [
    [add(W(1), p), "That counts all of the first square. Only its yellow rows are green."], [p, "That leaves out the green part of the first square."], [add([b, 2], p), `${b} rows of a whole square are ${F(T(b))}, not ${F([b, 2])}.`], [T(b), "That is the green part of the first square only."], [add(T(10 + c), T(b)), "That adds the two factors."], [mul(T(b), p), `That multiplies ${F(T(b))} and ${F(p)}. Add the two green parts.`], ...sP(r),
  ], `The first square is all blue, so its ${b} yellow rows are all green: ${F(T(b))}. The whole product is ${F(T(b))} + ${F(p)} = ${F(r)}. It is ${mx(T(10 + c), T(b))}.`);
};
/** 4.6.2: the two parts that are missing. */
const av: Maker = (rnd) => {
  const N = who(rnd), [w, f, u, g] = [int(rnd, 2, 9), int(rnd, 1, 9), int(rnd, 1, 9), int(rnd, 1, 9)], A: Dn = [10 * w + f, 1], B: Dn = [10 * u + g, 1], x = T(w * g), y = T(f * u), r = add(x, y), Q = sX(A, B)[0] as Dn;
  return xq(rnd, L, `To find ${mx(A, B)}, ${N} multiplies the wholes and multiplies the tenths, and adds only these two parts: ${w} ${X} ${u} and ${F(T(f))} ${X} ${F(T(g))}. How much is missing?`, r, [
    [Q, `That is ${N}'s sum, not what is missing.`], [mul(A, B), "That is the right product, not what is missing."], [x, `That is ${w} ${X} ${F(T(g))}. One more part is missing.`], [y, `That is ${F(T(f))} ${X} ${u}. One more part is missing.`], [W(w * g + f * u), "Wholes times tenths are tenths, not wholes."], ...sP(r),
  ], `The area model has four parts. ${w} ${X} ${F(T(g))} = ${F(x)} and ${F(T(f))} ${X} ${u} = ${F(y)} are missing: ${F(x)} + ${F(y)} = ${F(r)}.`);
};
/** 4.6.3: the second factor from the sum. */
const ddX: Maker = (rnd) => {
  const S = dd(rnd, 5.1, 14.9, 1), a = re(() => { const a = dd(rnd, 1.2, 9.8, 1); return v(a) < v(S) - 1.5 && (S[0] - a[0]) % 10 ? a : undefined; }), b = sub(S, a), r = mul(a, b);
  return xq(rnd, L, form(rnd, `Two numbers add up to ${F(S)}. One of them is ${F(a)}. What is the product of the two numbers?`, `The sum of two numbers is ${F(S)}, and one number is ${F(a)}. What is their product?`), r, [
    [mul(a, S), `${F(S)} is the sum of the two numbers, not the second number.`], [b, "That is the second number. Now multiply."], [mul(a, add(b, W(1))), `${F(a)} + ${F(add(b, W(1)))} is not ${F(S)}.`], [mul(a, sub(b, W(1))), `${F(a)} + ${F(sub(b, W(1)))} is not ${F(S)}.`], sX(a, b), ...sP(r),
  ], `The second number is ${F(S)} − ${F(a)} = ${F(b)}. ${how(a, b)}`);
};
/** 4.7.1: a partner that makes 1, 10 or 100. */
const DUO: [Dn, Dn, number][] = [[[5, 1], W(2), 0], [[25, 2], W(4), 0], [[2, 1], W(5), 0], [[4, 1], [25, 1], 0], [[25, 1], [4, 1], 0], [[25, 1], W(4), 1], [[125, 2], W(8), 1], [[125, 1], W(8), 2], [[8, 1], [125, 2], 0], [[125, 2], [8, 1], 0], [[5, 1], W(20), 1], [[25, 2], W(40), 1]];
const dt: Maker = (rnd) => {
  const [p, q, k] = pick(rnd, DUO), c = dd(rnd, 1.11, 9.99, 2), C = sh(c, k), y = W(10 ** k);
  return xq(rnd, L, blank(rnd, `${form(rnd, mx(p, c), mx(c, p))} ${X} ___ = ${F(C)}`), q, [
    ...sP(q), [mul(q, W(2)), `${F(p)} ${X} ${F(mul(q, W(2)))} is ${F(mul(p, mul(q, W(2))))}, not ${F(y)}.`], [mul(q, T(5)), `${F(p)} ${X} ${F(mul(q, T(5)))} is ${F(mul(p, mul(q, T(5))))}, not ${F(y)}.`], [p, `${F(p)} ${X} ${F(p)} is ${F(mul(p, p))}, not ${F(y)}.`], ...(v(p) < 1 ? [[sub(W(1), p), `${F(p)} + ${F(sub(W(1), p))} is 1, but the numbers are multiplied.`] as DC] : []),
  ], `${k ? `From ${F(c)} to ${F(C)} the number is multiplied by ${F(y)}.` : `The result is ${F(c)} again.`} So ${F(p)} times the blank must be ${F(y)}: ${F(p)} ${X} ${F(q)} = ${F(y)}.`);
};
/** 4.8.1: one factor and the product change, so the other factor must change. */
const mv = (d: number) => (d ? `moves ${places(Math.abs(d))} to the ${d > 0 ? "left" : "right"}` : "stays where it is");
const np: Maker = (rnd) => {
  const [x, y] = re(() => { const x = int(rnd, 12, 98), y = int(rnd, 12, 98); return x % 10 && y % 10 && (x * y) % 10 ? [x, y] : undefined; }), [p1, q1] = pick(rnd, [[1, 1], [1, 2], [2, 1]]), [p2, t] = re(() => { const p = int(rnd, 0, 2), t = int(rnd, 0, 3), z = t - p; return p !== p1 && t !== p1 + q1 && z !== q1 && z >= -1 && z <= 2 ? [p, t] : undefined; });
  const f = (n: number, p: number) => F(nm([n, p])), z = t - p2, r = nm([y, z]), A1 = f(x, p1), A2 = f(x, p2), P1 = f(x * y, p1 + q1), P2 = f(x * y, t);
  return xq(rnd, L, `${A1} ${X} ${f(y, q1)} = ${P1}. ${form(rnd, "Use it to find the missing number:", "What number makes the next one true?")} ${A2} ${X} ___ = ${P2}`, r, ([1, -1, 2, -2] as const).map((k): DC => [sh(r, k), `${A2} ${X} ${F(sh(r, k))} is ${F(mul([x, p2], sh(r, k)))}, not ${P2}.`]),
    `The digits stay the same, so the missing number has the digits ${String(y)[0]} and ${String(y)[1]}. From ${A1} to ${A2} the point ${mv(p2 - p1)}, and from ${P1} to ${P2} it ${mv(t - p1 - q1)}. So ${f(y, q1)} becomes ${F(r)}: ${A2} ${X} ${F(r)} = ${P2}.`);
};
/** 4.8.2: two kinds of coins, then what is missing. */
const COINS: [string, string, Dn][] = [["quarter", "quarters", [25, 2]], ["dime", "dimes", T(1)], ["nickel", "nickels", [5, 2]]];
const mo: Maker = (rnd) => {
  const N = who(rnd), [c, d] = shuf(rnd, COINS), [m, n] = re(() => { const m = int(rnd, 12, 39), n = int(rnd, 12, 39); return m !== n ? [m, n] : undefined; }), A = mul(W(m), c[2]), B = mul(W(n), d[2]), S = add(A, B), G = above(rnd, v(S), 5, 1), r = sub(W(G), S), ct = (x: typeof c) => `${x[2][0] * 10 ** (2 - x[2][1])} cents`;
  return xq(rnd, L, `${N} has ${m} ${c[1]} and ${n} ${d[1]} in a jar. How much more money does ${N} need to have $${G}?`, r, [
    [S, "That is what is in the jar. How much is still missing?"], [sub(W(G), A), `That leaves out the ${d[1]}.`], [sub(W(G), B), `That leaves out the ${c[1]}.`], [sub(W(G), add(mul(W(n), c[2]), mul(W(m), d[2]))), `That mixes up the numbers of ${c[1]} and ${d[1]}.`], [add(r, W(1)), `The jar holds ${M(S)}, not ${M(sub(S, W(1)))}.`],
  ], `A ${c[0]} is ${ct(c)}: ${m} ${X} ${M(c[2])} = ${M(A)}. A ${d[0]} is ${ct(d)}: ${n} ${X} ${M(d[2])} = ${M(B)}. The jar holds ${M(S)}, and $${G} − ${M(S)} = ${M(r)}.`, M);
};
/** 4.9.1: the first hour has another price. */
const mw: Maker = (rnd) => {
  const N = who(rnd), boat = rnd() < 0.5, k = int(rnd, 1, 6), h: Dn = [10 * k + 5, 1], h1 = sub(h, W(1)), r = nm([int(rnd, boat ? 31 : 11, boat ? 89 : 39) * 10, 2]), f = re(() => { const f = boat ? md(rnd, 9.05, 19.95) : md(rnd, 4.05, 8.95); return v(f) > v(r) ? f : undefined; }), B = mul(h1, r), S = add(f, B), g = boat ? "A boat" : "Parking";
  return xq(rnd, L, `${g} costs ${M(f)} for the first hour and ${M(r)} for each hour after that. ${N} ${boat ? "rents a boat" : "parks"} for ${F(h)} hours. How much does ${N} pay?`, S, [
    [add(f, mul(h, r)), `That pays for the first hour twice. After it, only ${F(h1)} hours are left.`], [mul(h, f), `That uses the price of the first hour for all ${F(h)} hours.`], [B, "That leaves out the first hour."], [mul(h, r), `The first hour costs ${M(f)}.`], [add(f, r), "That pays for 2 hours only."], [add(f, mul(W(fl(h1)), r)), "That leaves out the last half hour."],
  ], `After the first hour, ${F(h)} − 1 = ${F(h1)} hours are left: ${mm(h1, r)} = ${M(B)}. With the first hour: ${M(f)} + ${M(B)} = ${M(S)}.`, M);
};
/** 4.9.2: pay, spending, weeks, then what is missing. */
const ms: Maker = (rnd) => {
  const N = who(rnd), [r, h, c, w] = re(() => { const r = md(rnd, 8.05, 15.95), h = dd(rnd, 1.5, 6.5, 1), c = md(rnd, 2.05, 9.95), w = int(rnd, 3, 8); return cents(mul(r, h)) && v(mul(r, h)) > v(c) + 8 ? ([r, h, c, w] as const) : undefined; });
  const Wk = mul(r, h), K = sub(Wk, c), S = mul(W(w), K), B = above(rnd, v(S), 50, 1), z = sub(W(B), S), o = B < 200 ? "skateboard" : "bike";
  return xq(rnd, L, `${N} wants to buy a ${o} for $${B}. Each week ${N} works ${F(h)} hours for ${M(r)} an hour, spends ${M(c)} and saves the rest. How much money is still missing after ${w} weeks?`, z, [
    [S, "That is what is saved. How much is still missing?"], [sub(W(B), mul(W(w), Wk)), `That forgets the ${M(c)} spent each week.`], [sub(W(B), sub(mul(W(w), Wk), c)), `That takes away the ${M(c)} only once, not every week.`], [sub(W(B), K), "That saves for one week only."], [sub(W(B), mul(W(w - 1), K)), `That saves for only ${w - 1} weeks.`],
  ], `One week: ${mm(h, r)} = ${M(Wk)}, and ${M(Wk)} − ${M(c)} = ${M(K)} saved. In ${w} weeks: ${w} ${X} ${M(K)} = ${M(S)}. Still missing: $${B} − ${M(S)} = ${M(z)}.`, M);
};

const METRIC = { d: "kilometers", m: "kilograms" }, US = { d: "miles", m: "pounds" };
export const EXTRA4 = { pe, pt, pm, es, bk, ar, m1, mm: mmX, ww: ww(METRIC), dp, gr, gd, av, dd: ddX, dt, np, mo, mw, ms };
export const EXTRA4_US = ww(US);

// ======================= the levels' own third questions =======================
/** 4.1.2, easy: from the move of the point to the factor. */
const ptMove: Maker = (rnd) => {
  const N = who(rnd), a = dd(rnd, 1.01, 99.9, pick(rnd, [1, 2, 3])), k0 = int(rnd, 0, 2), k = int(rnd, k0 + 1, 3);
  return tenQ("easy", form(rnd, `${N} multiplies ${F(a)} by a number. The point moves ${places(k)} to the right. By what number does ${N} multiply?`, `By what number must ${N} multiply ${F(a)} so that the point moves ${places(k)} to the right?`), k, k0, (e) => `${cm(10 ** e)} has ${e} zero${s(e)}, so it moves the point ${places(e)}.`, `${cm(10 ** k)} has ${k} zero${s(k)}, so it moves the point ${places(k)}: ${F(a)} ${X} ${cm(10 ** k)} = ${F(sh(a, k))}.`);
};
/** 4.1.2, hard: how many times as great. */
const ptRatio: Maker = (rnd) => {
  const k0 = int(rnd, 0, 3), [i, j, c] = re(() => { const i = int(rnd, 1, 3), j = int(rnd, 1, 3), c = pick(rnd, [-1, 1, 2]), d = i - j + c; return i !== j && d > k0 && d <= 4 ? [i, j, c] : undefined; }), d = i - j + c, a = dd(rnd, 1.1, 9.9, 1), b = sh(a, -c), A = sh(a, i), B = sh(b, j), x = `${F(a)} ${X} ${cm(10 ** i)}`, y = `${F(b)} ${X} ${cm(10 ** j)}`;
  return tenQ("hard", form(rnd, `How many times as great as ${y} is ${x}?`, `${x} is how many times as great as ${y}?`), d, k0, (e) => `${F(B)} ${X} ${cm(10 ** e)} is ${F(sh(B, e))}, not ${F(A)}.`, `${x} = ${F(A)} and ${y} = ${F(B)}. From ${F(B)} to ${F(A)} the point moves ${places(d)}.`);
};
/** 4.1.3, medium: a chain read backward. */
const pmBack: Maker = (rnd) => {
  const N = who(rnd), x = dd(rnd, 0.011, 9.99, pick(rnd, [2, 3])), [i, j] = pick(rnd, [[1, 1], [1, 2], [2, 1]]), A = sh(x, i + j);
  return xq(rnd, "medium", form(rnd, `${N} multiplies a number by ${10 ** i} and then the result by ${10 ** j}. In the end ${N} has ${F(A)}. What was the number at the start?`, `${N} thinks of a number, multiplies it by ${10 ** i} and then by ${10 ** j}, and gets ${F(A)}. What is ${N}'s number?`), x, [
    [sh(A, -i), `That goes back only from ${X} ${10 ** i}. Go back from ${X} ${10 ** j}, too.`], [sh(x, -1), "The point moved one place too many to the left."], [sh(x, 1), "The point must move one place more to the left."], [sh(A, i + j), `That multiplies ${F(A)} again. Go backward.`], [sh(x, -2), "The point moved two places too many to the left."],
  ], `${10 ** i} and then ${10 ** j} move the point ${places(i + j)} to the right in all. Going back from ${F(A)}, it moves ${places(i + j)} to the left: ${F(x)}.`);
};
/** 4.2.1, medium: a decimal that fits an estimate. */
const esBack: Maker = (rnd) => {
  const N = who(rnd), m = int(rnd, 3, 9), r = int(rnd, 4, 9), near = (n: number): Dn => [10 * n + pick(rnd, [-4, -3, -2, -1, 1, 2, 3, 4]), 1], ok = near(r), k = int(rnd, 0, 3);
  return tq("medium", form(rnd, `${N} rounds a decimal to the nearest whole number to estimate ${m} times the decimal. The estimate is ${m * r}. Which can be the decimal?`, `Which decimal can it be? ${N} rounds it to the nearest whole number, multiplies by ${m} and gets the estimate ${m * r}.`), F(ok), [-3, -2, -1, 1, 2, 3].slice(3 - k, 6 - k).map((o): TCand => { const x = near(r + o); return [F(x), `${F(x)} rounds to ${r + o}, and ${m} ${X} ${r + o} = ${m * (r + o)}, not ${m * r}.`]; }),
    `${m} ${X} ${r} = ${m * r}, so the decimal must round to ${r}. ${F(ok)} rounds to ${r}.`);
};
/** 4.2.1, hard: is the money enough, and why. */
const esEnough: Maker = (rnd) => {
  const N = who(rnd), yes = rnd() < 0.5, r = int(rnd, 5, 20), a: Dn = nm([100 * r + (yes ? -5 : 5) * int(rnd, 1, 9), 2]), m = int(rnd, 3, 9), [, many] = goods(rnd, a), B = m * r, o = [`Yes: each one costs less than $${r}`, `No: each one costs more than $${r}`, `Yes: one of them costs less than $${B}`, "Nobody can tell without the exact cost"];
  return tq("hard", form(rnd, `${N} has $${B} and wants to buy ${m} ${many} at ${M(a)} each. Is the money enough? Answer without the exact cost.`, `${m} ${many} cost ${M(a)} each. Is $${B} enough for all of them? Answer without the exact cost.`), o[yes ? 0 : 1], shuf(rnd, [
    [o[yes ? 1 : 0], `${M(a)} is ${yes ? "less" : "more"} than $${r}.`], [o[2], `That looks at one of them only, but there are ${m}.`], [o[3], `An estimate is enough here: compare ${M(a)} with $${r}.`],
  ] as TCand[]), `${m} ${X} $${r} = $${B}, and ${M(a)} is ${yes ? "less" : "more"} than $${r}. So all ${m} cost ${yes ? "less" : "more"} than $${B}.`);
};
/** 4.4.1, easy: the same number added again and again. */
const m1Rep: Maker = (rnd) => {
  const m = int(rnd, 4, 6), a = dd(rnd, 1.2, 9.8, 1), r = mul(W(m), a), l = Array(m).fill(F(a)).join(" + ");
  return xq(rnd, "easy", form(rnd, `Use multiplication: what is ${l}?`, `What is ${l}? Write it as a product first.`), r, [
    [mul(W(m - 1), a), `That is ${m - 1} times ${F(a)}. Count again: there are ${m}.`], [mul(W(m + 1), a), `That is ${m + 1} times ${F(a)}. Count again: there are ${m}.`], sNC(a, m), ...sP(r), sAdd(W(m), a),
  ], `${F(a)} is added ${m} times, so it is ${m} ${X} ${F(a)}. ${how(W(m), a)}`);
};
/** 4.4.1, hard: back from a division. */
const m1Div: Maker = (rnd) => {
  const N = who(rnd), m = int(rnd, 3, 9), a = dd(rnd, 1.11, 19.99, 2), r = mul(W(m), a);
  return xq(rnd, "hard", form(rnd, `${N} divides a number by ${m} and gets ${F(a)}. What is the number?`, `${N} thinks of a number. Divided by ${m}, it is ${F(a)}. What is ${N}'s number?`), r, [
    sNC(a, m), sCF(a, m), ...sP(r), sAdd(W(m), a), [mul(W(m - 1), a), `That is only ${m - 1} times ${F(a)}.`],
  ], `Multiplication undoes division, so the number is ${m} ${X} ${F(a)}. ${how(W(m), a)}`);
};
/** 4.4.2, easy: the second partial product. */
const mmRow: Maker = (rnd) => {
  const N = who(rnd), b = two0(rnd, 12, 69), a = dd(rnd, 1.2, 9.8, 1), o = b % 10, t = b - o, A = mul(W(o), a), r = mul(W(t), a);
  return xq(rnd, "easy", form(rnd, `To find ${mx(W(b), a)}, ${N} adds two products. The first one is ${mx(W(o), a)} = ${F(A)}. What is the other one?`, `${N} splits ${b} into tens and ones to find ${mx(W(b), a)}. The ones give ${mx(W(o), a)} = ${F(A)}. What do the tens give?`), r, [
    [mul(W(t / 10), a), `The ${t / 10} of ${b} stands for ${t}.`], [add(A, r), "That is both products together."], [A, "That is the first product."], ...sP(r),
  ], `${b} = ${t} + ${o}, so the other product is ${mx(W(t), a)} = ${F(r)}.`);
};
/** 4.4.2, hard: two products with a common factor. */
const mmShare: Maker = (rnd) => {
  const S = pick(rnd, [100, 200, 300, 400]), g = two0(rnd, 11, S - 11), h = S - g, a = dd(rnd, 1.2, 9.98, pick(rnd, [1, 2])), r = mul(W(S), a);
  return xq(rnd, "hard", form(rnd, `Find a short way: what is ${g} ${X} ${F(a)} + ${h} ${X} ${F(a)}?`, `What is ${g} ${X} ${F(a)} + ${h} ${X} ${F(a)}? Look for a short way.`), r, [
    [mul(W(2 * S), a), `${F(a)} is counted twice there: ${g} groups and ${h} groups are ${S} groups.`], [mul(W(g), a), "That is the first product only."], [mul(W(h), a), "That is the second product only."], [mul(W(S - 10), a), `${g} + ${h} is ${S}, not ${S - 10}.`], ...sP(r),
  ], `${g} groups of ${F(a)} and ${h} groups of ${F(a)} are ${S} groups of ${F(a)}: ${S} ${X} ${F(a)} = ${F(r)}.`);
};
/** 4.4.4, medium: one part was not multiplied. */
const dpMiss: Maker = (rnd) => {
  const N = who(rnd), m = int(rnd, 4, 9), a = re(() => { const a = dd(rnd, 2.1, 9.9, 1); return a[0] % 10 > 1 ? a : undefined; }), w = fl(a), f = fr(a), r = mul(W(m - 1), f), P = mul(W(m), a), Q = add(W(m * w), f);
  return xq(rnd, "medium", form(rnd, `To find ${m} ${X} ${F(a)}, ${N} adds ${m * w} and ${F(f)}. How much too small is ${N}'s answer?`, `${N} knows that ${m} ${X} ${w} = ${m * w} and adds ${F(f)} to find ${m} ${X} ${F(a)}. How much is missing in ${N}'s answer?`), r, [
    [mul(W(m), f), `${m} ${X} ${F(f)} is needed, but ${N} has one ${F(f)} already.`], [f, `${N} has one ${F(f)} already. ${m} of them are needed.`], [P, "That is the right product, not what is missing."], [Q, `That is ${N}'s answer, not what is missing.`], ...sP(r),
  ], `${m} ${X} ${F(a)} = ${F(P)}, but ${N} gets ${m * w} + ${F(f)} = ${F(Q)}. ${F(P)} − ${F(Q)} = ${F(r)}. ${F(f)} must be multiplied by ${m}, too.`);
};
/** 4.6.3, easy: one factor becomes ten times smaller. */
const ddTenth: Maker = (rnd) => {
  const a = dd(rnd, 1.2, 9.8, 1), m = int(rnd, 2, 9), A = mul(a, W(m)), r = sh(A, -1);
  return xq(rnd, "easy", form(rnd, `${mx(a, W(m))} = ${F(A)}. Use it: what is ${mx(a, T(m))}?`, `Use ${mx(a, W(m))} = ${F(A)}: what is ${mx(a, T(m))}?`), r, [
    [A, `${F(T(m))} is less than ${m}, so the product must be less, too.`], [sh(r, -1), "The point moved one place too many to the left."], [sh(r, 2), "The point moved the wrong way."], [sh(r, -2), "The point moved two places too many to the left."],
  ], `${F(T(m))} is ${m} tenths. The point of ${m} moves one place to the left, so the point of ${F(A)} does, too: ${F(r)}.`);
};
/** 4.6.3, hard: the product and the sum. */
const ddOver: Maker = (rnd) => {
  const [a, b] = re(() => { const a = dd(rnd, 2.1, 9.8, 1), b = dd(rnd, 2.1, 9.8, 1); return a[0] !== b[0] && v(mul(a, b)) > v(add(a, b)) + 1 ? [a, b] : undefined; }), P = mul(a, b), S = add(a, b), r = sub(P, S);
  return xq(rnd, "hard", form(rnd, `How much greater is the product of ${F(a)} and ${F(b)} than their sum?`, `Multiply ${F(a)} and ${F(b)}. Then add ${F(a)} and ${F(b)}. How much greater is the product than the sum?`), r, [
    [P, "That is the product. Subtract the sum."], [S, "That is the sum."], [add(P, S), "That adds the sum. How much greater is a difference."], [sub(P, a), `That subtracts only ${F(a)}.`], [sub(P, b), `That subtracts only ${F(b)}.`], [sub(sX(a, b)[0] as Dn, S), "That leaves out the cross parts of the product."],
  ], `The product: ${mx(a, b)} = ${F(P)}. The sum: ${F(a)} + ${F(b)} = ${F(S)}. ${F(P)} − ${F(S)} = ${F(r)}.`);
};
/** 4.7.1, easy: the product as a number of thousandths. */
const dtCount: Maker = (rnd) => {
  const a = int(rnd, 2, 9), b = two0(rnd, 11, 99), A = T(a), B: Dn = [b, 2], r = a * b;
  return xq(rnd, "easy", form(rnd, `How many thousandths is ${mx(A, B)}?`, `${mx(A, B)} is how many thousandths?`), W(r), [
    [W(10 * r), "That is ten times too many."], [W(a + b), "That adds the digits instead of multiplying them."], [[r, 1], "That is how many hundredths it is."], [W(a * Math.floor(b / 10) * 10), `That leaves out the ${b % 10} hundredth${s(b % 10)} of ${F(B)}.`],
  ], `${a} tenths times ${b} hundredths is ${a} ${X} ${b} = ${r} thousandths: ${F([r, 3])}.`, (d) => cm(d[0]));
};
/** 4.7.1, hard: how much a factor less than 1 takes away. */
const dtLess: Maker = (rnd) => {
  const a = int(rnd, 2, 9), B = dd(rnd, 1.11, 9.99, 2), A = T(a), P = mul(A, B), r = sub(B, P);
  return xq(rnd, "hard", form(rnd, `How much less is ${mx(A, B)} than ${F(B)}?`, `${mx(A, B)} is less than ${F(B)}. How much less?`), r, [
    [P, `That is ${mx(A, B)} itself. Subtract it from ${F(B)}.`], [sub(W(1), A), `That is how much less ${F(A)} is than 1. Multiply it by ${F(B)}.`], [sub(B, A), `That subtracts ${F(A)}, but ${F(B)} is multiplied by it.`], [add(B, P), "That adds the product. How much less is a difference."], ...sP(r),
  ], `${mx(A, B)} = ${F(P)}, and ${F(B)} − ${F(P)} = ${F(r)}. It is also ${mx(T(10 - a), B)}, because ${F(A)} + ${F(T(10 - a))} = 1.`);
};
/** 4.8.2, easy: dollars and cents apart, then together. */
const moJoin: Maker = (rnd) => {
  const m = int(rnd, 4, 9), a = re(() => { const a = md(rnd, 2.15, 19.95); return m * (nm([a[0] * 10 ** (2 - a[1]), 0])[0] % 100) >= 100 ? a : undefined; }), d = fl(a), c = (a[0] * 10 ** (2 - a[1])) % 100, r = mul(W(m), a);
  return xq(rnd, "easy", form(rnd, `${m} ${X} $${d} = $${m * d}, and ${m} ${X} ${c} cents = ${m * c} cents. What is ${m} ${X} ${M(a)}?`, `What is ${m} ${X} ${M(a)}? Use ${m} ${X} $${d} = $${m * d} and ${m} ${X} ${c} cents = ${m * c} cents.`), r, [
    [add(W(m * d), [(m * c) % 100, 2]), `That forgets the dollars in ${m * c} cents.`], [add(W(m * d), [c, 2]), `That adds ${c} cents only once.`], [W(m * d), "That leaves out the cents."], [add(W(m * d), [m * c, 1]), `${m * c} cents are ${M([m * c, 2])}.`], [add(r, W(1)), `${m * c} cents are ${M([m * c, 2])}, not ${M([m * c + 100, 2])}.`],
  ], `${m * c} cents are ${M([m * c, 2])}, and $${m * d} + ${M([m * c, 2])} = ${M(r)}.`, M);
};
/** 4.8.2, hard: what is missing to a round amount. */
const moTo: Maker = (rnd) => {
  const m = int(rnd, 3, 9), a = md(rnd, 2.05, 14.95), P = mul(W(m), a), B = above(rnd, v(P), 10, 1), r = sub(W(B), P);
  return xq(rnd, "hard", form(rnd, `What amount makes this true? ${m} ${X} ${M(a)} + ___ = $${B}`, `Find the missing amount: $${B} = ${m} ${X} ${M(a)} + ___`), r, [
    [P, `That is ${m} ${X} ${M(a)}. How much is missing to $${B}?`], [sub(W(B), a), `That takes ${M(a)} away only once.`], [add(W(B), P), "That adds the product. The blank is what is missing."], [add(r, W(1)), "That is 1 dollar too much: regroup the cents."], [sub(W(B), mul(W(m - 1), a)), `That multiplies by ${m - 1}, not by ${m}.`],
  ], `${m} ${X} ${M(a)} = ${M(P)}, and $${B} − ${M(P)} = ${M(r)}.`, M);
};
/** 4.9.1, easy: which expression tells the story. */
const mwExpr: Maker = (rnd) => {
  const N = who(rnd), m = int(rnd, 3, 9), a = md(rnd, 4.05, 24.95), c = md(rnd, 0.85, 3.45), [, many] = goods(rnd, a), x = M(a), y = M(c);
  return tq("easy", `${N} buys ${m} ${many} at ${x} each and one card for ${y}. Which expression shows how much ${N} pays?`, `${m} ${X} ${x} + ${y}`, shuf(rnd, [
    [`${m} ${X} (${x} + ${y})`, `That buys ${m} cards, too. There is only one.`], [`${m} + ${x} + ${y}`, `The ${m} ${many} cost ${x} each, so multiply.`], [`${m} ${X} ${x} − ${y}`, "The card costs money, too, so add its price."], [`${m} ${X} ${y} + ${x}`, `That buys ${m} cards and one of the ${many}.`],
  ] as TCand[]), `The ${many} cost ${m} ${X} ${x}, and the card is added once: ${m} ${X} ${x} + ${y}.`);
};
/** 4.9.1, hard: the cost and what is saved already. */
const mwNeed: Maker = (rnd) => {
  const N = who(rnd), m = int(rnd, 3, 7), a = md(rnd, 5.05, 24.95), [, many] = goods(rnd, a), P = mul(W(m), a), S = int(rnd, Math.ceil(v(P) * 0.3), Math.floor(v(P)) - 2), r = sub(P, W(S));
  return xq(rnd, "hard", form(rnd, `${N} wants to buy ${m} ${many} at ${M(a)} each and has saved $${S}. How much more money does ${N} need?`, `${N} has saved $${S} for ${m} ${many} that cost ${M(a)} each. How much more money does ${N} need?`), r, [
    [P, `That is the whole cost. ${N} has $${S} already.`], [add(P, W(S)), "That adds the saved money. Subtract it."], [sub(mul(W(m - 1), a), W(S)), `That pays for only ${m - 1} ${many}.`], [add(r, W(1)), `${M(add(r, W(1)))} and $${S} are more than ${M(P)}.`],
  ], `${m} ${X} ${M(a)} = ${M(P)}, and ${M(P)} − $${S} = ${M(r)}.`, M);
};
/** 4.9.2, easy: one coupon for the whole bill. */
const msCoupon: Maker = (rnd) => {
  const N = who(rnd), m = int(rnd, 3, 6), a = md(rnd, 4.05, 8.95), c = md(rnd, 1.05, 3.95), P = mul(W(m), a), r = sub(P, c);
  return xq(rnd, "easy", form(rnd, `${N} buys ${m} sandwiches at ${M(a)} each. A coupon takes ${M(c)} off the total. How much does ${N} pay?`, `${m} sandwiches cost ${M(a)} each, and ${N} has a coupon for ${M(c)} off the total. How much does ${N} pay for them?`), r, [
    [P, "That forgets the coupon."], [add(P, c), "A coupon makes the total less, not more."], [mul(W(m), sub(a, c)), `That uses the coupon ${m} times. It counts only once.`], [sub(a, c), "That is only one sandwich."],
  ], `${m} ${X} ${M(a)} = ${M(P)}, and ${M(P)} − ${M(c)} = ${M(r)}.`, M);
};
/** 4.9.2, medium: a price told by a comparison. */
const msLess: Maker = (rnd) => {
  const m = int(rnd, 2, 5), n = re(() => { const n = int(rnd, 2, 5); return n !== m ? n : undefined; }), a = md(rnd, 9.05, 17.95), c = md(rnd, 2.05, 5.95), b = sub(a, c), A = mul(W(m), a), B = mul(W(n), b), r = add(A, B);
  return xq(rnd, "medium", form(rnd, `A zoo ticket costs ${M(a)} for an adult and ${M(c)} less for a child. How much do tickets for ${m} adults and ${n} children cost?`, `An adult pays ${M(a)} for a bus trip. A child pays ${M(c)} less than an adult. How much do ${m} adults and ${n} children pay in all?`), r, [
    [add(A, mul(W(n), c)), `${M(c)} is how much less a child pays, not a child's price.`], [mul(W(m + n), a), "That uses the adults' price for the children, too."], [sub(mul(W(m + n), a), c), `That takes off ${M(c)} for only one child.`], [A, "That is the adults only."], [add(a, b), "That is one adult and one child only."], [mul(W(m + n), b), "That uses the children's price for the adults, too."],
  ], `A child pays ${M(a)} − ${M(c)} = ${M(b)}. Adults: ${m} ${X} ${M(a)} = ${M(A)}. Children: ${n} ${X} ${M(b)} = ${M(B)}. In all: ${M(A)} + ${M(B)} = ${M(r)}.`, M);
};
/** 4.9.2, hard: which offer is cheaper, and by how much. */
const msPlan: Maker = (rnd) => {
  const N = who(rnd), [e, x, y, n] = re(() => { const e = md(rnd, 5.05, 19.95), x = md(rnd, 1.05, 2.95), y = md(rnd, 3.05, 5.95), n = int(rnd, 5, 14), d = v(e) + n * v(x) - n * v(y); return Math.abs(d) > 1 ? ([e, x, y, n] as const) : undefined; });
  const A = add(e, mul(W(n), x)), B = mul(W(n), y), up = v(A) > v(B), r = up ? sub(A, B) : sub(B, A), city = ["East Fair", "West Fair"];
  return xq(rnd, "hard", `At ${city[0]}, the entrance costs ${M(e)} and each ride costs ${M(x)}. At ${city[1]}, the entrance is free and each ride costs ${M(y)}. ${N} wants to go on ${n} rides. How much does ${N} save at the cheaper fair?`, r, [
    [mul(W(n), sub(y, x)), `That leaves out the entrance to ${city[0]}.`], [A, `That is what ${city[0]} costs.`], [B, `That is what ${city[1]} costs.`], [add(A, B), "That adds both costs. What is saved is a difference."], ...(v(e) + v(x) > v(y) ? [[sub(add(e, x), y), "That compares only one ride."] as DC] : []),
  ], `${city[0]}: ${n} ${X} ${M(x)} = ${M(mul(W(n), x))}, and with the entrance ${M(A)}. ${city[1]}: ${n} ${X} ${M(y)} = ${M(B)}. The difference is ${up ? `${M(A)} − ${M(B)}` : `${M(B)} − ${M(A)}`} = ${M(r)}.`, M);
};
export const THIRD4: Partial<Record<keyof typeof EXTRA4, Thirds>> = {
  pt: { easy: ptMove, hard: ptRatio }, pm: { medium: pmBack }, es: { medium: esBack, hard: esEnough }, m1: { easy: m1Rep, hard: m1Div }, mm: { easy: mmRow, hard: mmShare }, dp: { medium: dpMiss },
  dd: { easy: ddTenth, hard: ddOver }, dt: { easy: dtCount, hard: dtLess }, mo: { easy: moJoin, hard: moTo }, mw: { easy: mwExpr, hard: mwNeed }, ms: { easy: msCoupon, medium: msLess, hard: msPlan },
};
