// Algebra 1 Topic 9: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra09.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, lin, type Maker, nb2, pm, pol, pZ, quad, sZ, whole, xn } from "./build";
import { D, gcd, half, M, re, u, X, z } from "./shared";
import { curves, tab } from "./pics";

const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
type W = [number, string][];
const cf = (a: number) => (a === 1 ? "" : a === -1 ? M : sZ(a)), bx = (h: number) => `(x ${h < 0 ? "+" : M} ${abs(h)})`, sq = (n: number) => Number.isInteger(Math.sqrt(n)), free = (n: number) => [4, 9, 25, 49, 121].every((k) => n % k);
const rt = (k: number, m: number) => `${k === 1 ? "" : k}√${m}`;

/** 9.1.1: one solution is in the table, the other one is not */
const fst: Maker = mk((r) => {
  const p = z(r, 1, 7), q = p + int(r, 5, 11), b = -(p + q), t = half(r) ? 1 : -1, A = (p + q) / 2, k = z(r, 2, 15), c = p * q + k, n = Math.ceil(A) + 1, lo = n - 6, out = q > n && p >= lo ? q : undefined; if (out === undefined || !b || !c || !q) return undefined;
  const xs = Array.from({ length: 7 }, (_, i) => lo + i), f = (x: number) => x * x + b * x + c, X1 = t > 0 ? xs : xs.map((x) => -x).reverse(), s = (x: number) => t * x; // t −1: everything mirrored
  const w = s(q), g = s(p), pr = 2 * A; if (!xs.includes(p)) return undefined;
  return xn(r, `The table is for y = ${quad(1, t * b, c)}. What is the other solution of ${nb2(`${quad(1, t * b, p * q)} = 0`)}, the one that is not in the table?`, w, [
    [g, "That is the solution in the table. Use the symmetry to find the other one."], [s(A * 2 - q + 1), "There y has another value."], [-g, `The axis of symmetry is not at x = 0.`], [k, `That is the value of y to look for, not an x.`], [-w, WR], [w + 1, "Both solutions must have the same distance from the axis."], [w - 1, "Both solutions must have the same distance from the axis."], [s(pr), "That is the sum of the two solutions."],
  ], `${quad(1, t * b, p * q)} is ${abs(k)} ${k > 0 ? "less" : "more"} than y, so look for y = ${sZ(k)}. It is there at x = ${sZ(g)}. Equal values show the axis: x = ${Number.isInteger(A) ? sZ(s(A)) : sZ(s(A))}. ${sZ(g)} is ${Number.isInteger(A - p) ? A - p : sZ(A - p)} from it, so the other solution is ${sZ(s(A))} ${t > 0 ? "+" : M} ${sZ(A - p)} = ${sZ(w)}.`, { ...SI, pic: tab(X1, X1.map((x) => f(t * x)), ["x", "y"]) });
});
/** 9.1.2: an equation from words, its solution in tenths */
const ast: Maker = mk((r) => {
  const d = int(r, 1, 9), P = int(r, 20, 150), x = (-d + Math.sqrt(d * d + 4 * P)) / 2, t = Math.round(x * 10) / 10, sm = half(r), w = Math.round((sm ? t : t + d) * 10) / 10; if (abs(x - t) < 0.006 || abs(x - t) > 0.04 || Number.isInteger(t)) return undefined;
  const g = (v: number) => Math.round(v * (v + d) * 100) / 100, f1 = (v: number) => Math.round(v * 10) / 10;
  return xn(r, `Two positive numbers have the product ${P}, and one is ${d} greater than the other. What is the ${sm ? "smaller" : "greater"} one, to the nearest tenth?`, w, ([
    [f1(sm ? t + d : t), `That is the ${sm ? "greater" : "smaller"} one.`], ...[0.1, -0.1, 0.2, -0.2].map((e): [number, string] => [f1(w + e), `Test it: ${f1(t + e)} ${X} ${f1(t + e + d)} is ${g(f1(t + e))}. That is not as close to ${P}.`]), [f1(Math.sqrt(P)), `That is about the square root of ${P}. But the two numbers are not equal.`], [f1(P / d), `Do not divide ${P} by ${d}: the difference is ${d}, not one of the numbers.`],
  ] as W).filter(([v]) => v > 0 && v !== w), `With the smaller number x, x(x + ${d}) = ${P}. Try whole numbers first, then tenths: for x = ${t}, the product is ${g(t)}, and that is closest to ${P}. So the numbers are about ${t} and ${f1(t + d)}.`);
});
/** 9.2.1: one solution gives the number in front of x, and then the other one */
const sqf: Maker = mk((r) => {
  const a = int(r, 1, 5), p = z(r, 1, 9), q = z(r, 1, 9), C = a * p * q, k = -a * (p + q); if (p === q || !k) return undefined;
  return xn(r, `One solution of ${nb2(`${pol([a, "x²"])} + kx ${pm(C)} = 0`)} is ${nb2(`x = ${sZ(p)}`)}. What is the other solution?`, q, [
    [k, "That is k. Now factor the left side."], [-q, `Here the other factor is ${bx(q)}. It is 0 at the opposite number.`], [-p, "With k, the two solutions are not opposite numbers."], [C / p, a === 1 ? "Look at the sign." : `Divide by the ${a} in front of x², too.`], [p * q, `That is the product of both solutions. Divide by ${sZ(p)}.`], [p + q, `That is the sum of both solutions. Subtract ${sZ(p)}.`], [q + 1, `Test it: then the left side is not 0.`], [q - 1, `Test it: then the left side is not 0.`],
  ], `Put ${sZ(p)} in: ${nb2(`${sZ(a * p * p)} ${abs(p) === 1 ? (p < 0 ? `${M} k` : "+ k") : `${p < 0 ? M : "+"} ${abs(p)}k`} ${pm(C)} = 0`)}, so k = ${sZ(k)}. Then ${nb2(`${quad(a, k, C)} = ${cf(a)}${bx(p)}${bx(q)}`)}. So the other solution is ${sZ(q)}.`, SI);
});
/** 9.2.2: the product of the two solutions */
const zpp: Maker = mk((r) => {
  const a = int(r, 2, 6), p = z(r, 1, 8), c = int(r, 2, 6), q = z(r, 1, 9), k = -c * q, P = p * q, sum = half(r), E = sum ? p + q : P; if (p === q || sum && !E) return undefined;
  return xn(r, `The two solutions of ${nb2(`(${lin(a, -a * p)})(${c}x + k) = 0`)} have the ${sum ? "sum" : "product"} ${sZ(E)}. What is k?`, k, [
    [q, `That is the second solution. Now make ${c}x + k equal to 0 there.`], [-k, `At x = ${sZ(q)}, ${c}x is ${sZ(c * q)}. What must k be, so that the sum is 0?`], [p, "That is the first solution."], [-q, `Multiply by the ${c} in front of x, too.`], [sum ? -c * (E - a * p) : -c * (P / (a * p)), `The first solution is ${sZ(p)}, not ${sZ(a * p)}.`], [sum ? -c * (p + E) : -c * (P - p), sum ? `Subtract ${sZ(p)} from ${sZ(E)}.` : `Divide ${sZ(P)} by ${sZ(p)}. Do not subtract.`], [k + c, `Then the second solution is ${sZ(q - 1)}.`], [k - c, `Then the second solution is ${sZ(q + 1)}.`],
  ].filter(([v]) => whole(v as number)) as W, `The first factor is 0 at x = ${sZ(p)}. So the other solution is ${sum ? `${sZ(E)} ${M} ${pZ(p)}` : `${sZ(P)} ${D} ${pZ(p)}`} = ${sZ(q)}. There the second factor is 0: ${nb2(`${c} ${X} ${pZ(q)} + k = 0`)}, so k = ${sZ(k)}.`, SI);
});
/** 9.2.3: two zeros and another point */
const wqz: Maker = mk((r) => {
  const a = z(r, 1, 5), p = z(r, 1, 7), q = p + int(r, 2, 9), m = z(r, 1, 9), n = half(r) ? 0 : z(r, 1, 9), f = (x: number) => a * (x - p) * (x - q); if (!q || !f(m) || !f(n) || m === n || f(m) === f(n) || abs(f(m)) > 300 || abs(f(n)) > 300) return undefined;
  const w = f(n), pp = (x: number) => (x - p) * (x - q);
  return xn(r, `A quadratic function f has the zeros ${sZ(p)} and ${sZ(q)}, and ${nb2(`f(${sZ(m)}) = ${sZ(f(m))}`)}. What is f(${n ? sZ(n) : "0"})?`, w, [
    [pp(n), `The number in front of the parentheses is ${sZ(a)}, not 1.`], [a, "That is the number in front of the parentheses. Now put the other x in."], [-w, WR], [f(m) * pp(n), `Divide ${sZ(f(m))} by the product of the two factors at x = ${sZ(m)}, ${sZ(pp(m))}.`], [a * (n + p) * (n + q), "At a zero p, the factor is x − p. Here the signs are switched."], [a * (n - p + n - q), "The two factors are multiplied, not added."], [w + a, `Work out the two factors again.`], [w - a, `Work out the two factors again.`],
  ].filter(([v]) => v !== w) as W, `f(x) = a${bx(p)}${bx(q)}. At x = ${sZ(m)}, the factors are ${sZ(m - p)} and ${sZ(m - q)}: ${nb2(`${cf(pp(m))}a = ${sZ(f(m))}`)}, so a = ${sZ(a)}. At x = ${n ? sZ(n) : "0"}: ${abs(a) === 1 ? cf(a) : `${sZ(a)} ${X} `}${pZ(n - p)} ${X} ${pZ(n - q)} = ${sZ(w)}.`, SI);
});
/** 9.3.1: back under the root */
const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", up = (n: number) => (n === 1 ? "" : String(n).split("").map((c) => UP[+c]).join(""));
const srv: Maker = mk((r) => {
  const a = int(r, 2, 9), m = pick(r, [2, 3, 5, 6, 7, 10, 11]), e = int(r, 2, 6), v = pick(r, ["x", "a", "n"]), K = a * a * m, N = 2 * e + 1, w = K + N;
  return xn(r, `${nb2(`√(k${v}^(m)) = ${a}${v}${up(e)} ${X} √(${m}${v})`)} for positive ${v}. What is k + m?`, w, [
    [K, "That is only k. Add m, too."], [a * m + N, `The ${a} comes out of the root of ${a * a}. So square it.`], [K + 2 * e, `There is one more ${v} under the root.`], [K + e + 1, `The exponent ${e} is doubled under the root.`], [K + e * e + 1, `The exponent is doubled, not squared.`], [a * a + m + N, `${a * a} and ${m} are factors. Multiply them.`], [K - N, "Add the two numbers. Do not subtract them."], [N, "That is only m. Add k, too."],
  ], `Bring everything under the root: ${a} is the root of ${a * a}, and ${v}${up(e)} is the root of ${v}${up(2 * e)}. So k = ${a * a} ${X} ${m} = ${sZ(K)}, and m = ${2 * e} + 1 = ${N}. Together: ${sZ(w)}.`, IN);
});
/** 9.3.2: a product without roots */
const mrs: Maker = mk((r) => {
  const a = int(r, 2, 15), b = int(r, 1, 5), k = pick(r, [2, 3, 5, 6, 7, 10, 11, 13, 14, 15]), P = a * a - b * b * k; if (!P || gcd(a, b) > 1) return undefined; const R = `${b === 1 ? "" : b}√k`;
  return xn(r, `${nb2(`(${a} + ${R})(${a} ${M} ${R}) = ${sZ(P)}`)}. What is k?`, k, [
    ...(b > 1 ? [[b * b * k, `Divide by ${b * b}, too: that is the square of ${b}.`], [b * k, `Square the ${b}, too, when you multiply.`]] as W : []), [k * k, `The square of √k is k. Do not square once more.`], [abs(2 * a - P) / b, `The square of ${a} is ${a * a}.`], [a * a + P, `Here ${a * a} minus the second square is ${sZ(P)}. Look at the sign.`], [k + 1, `Test it: then the product is ${sZ(P - b * b)}.`], [k - 1, `Test it: then the product is ${sZ(P + b * b)}.`], [k + 2, `Test it: then the product is ${sZ(P - 2 * b * b)}.`],
  ].filter(([v]) => whole(v as number) && v !== k) as W, `The middle products cancel. The square of ${a} is ${a * a}, and the square of ${R} is ${b === 1 ? "k" : `${b * b}k`}. So ${nb2(`${a * a} ${M} ${b === 1 ? "k" : `${b * b}k`} = ${sZ(P)}`)}${b === 1 ? "" : `, ${b * b}k = ${b * b * k}`} and k = ${k}.`, IN);
});
/** 9.3.3: a sum of two roots as one root */
const ssr: Maker = mk((r) => {
  const m = pick(r, [2, 3, 5, 6, 7]), a = int(r, 1, 8), b = int(r, 1, 7), s = half(r) ? 1 : -1, t = a + s * b, w = t * t * m, A = a * a * m, B = b * b * m; if (a === b || t < 2 || a + b < 3) return undefined;
  return xn(r, `${nb2(`√${A} ${s > 0 ? "+" : M} √${B} = √n`)}. What is n?`, w, [
    [A + s * B, "The numbers under two roots cannot be added or subtracted. Simplify each root first."], [t * m, `Square ${t} before it goes under the root.`], [t * t, `${m} stays under the root, too.`], [(a - s * b) ** 2 * m, "Look at the sign between the two roots."], [t, `That is the number in front of √${m}.`], [A * B, "The product of the numbers belongs to a product of roots."], [w + m, `Take ${t} times ${t}, and then times ${m}.`], [w - m, `Take ${t} times ${t}, and then times ${m}.`],
  ].filter(([v]) => v as number > 0 && v !== w) as W, `${[[A, a], [B, b]].filter(([, k]) => k > 1).map(([N, k]) => `√${N} = ${rt(k, m)}`).join(" and ")}. ${s > 0 ? "Together they are" : "The difference is"} ${rt(t, m)}. And ${t} is the root of ${t * t}, so n = ${t * t} ${X} ${m} = ${sZ(w)}.`, { ...IN, f: sZ });
});
/** 9.4.1: how far the two solutions are apart */
const sqrt1: Maker = mk((r) => {
  const a = z(r, 2, 6), h = z(r, 1, 9), d = int(r, 1, 7), c = -a * d * d, e = half(r) ? 0 : z(r, 1, 30), w = e - a * d * d; if (!w) return undefined; // a(x − h)² + k = e
  return xn(r, `The two solutions of ${nb2(`${sZ(a)}${bx(h)}² + k = ${sZ(e)}`)} are ${2 * d} apart. What is k?`, w, [
    [e - a * 4 * d * d, `Each solution is half of ${2 * d} from ${sZ(h)}.`], [e - a * d, `Square ${d}, too.`], [e + a * d * d, `The square is ${d * d}. Bring ${sZ(a * d * d)} to the other side with the opposite sign.`], [e - d * d, `Multiply the square by ${sZ(a)}, too.`], [c, e ? `The right side is ${sZ(e)}, not 0.` : WR], [-w, WR], [d * d, `That is the value of ${bx(h)}².`], [w + a, `Then ${bx(h)}² is ${d * d - 1}.`], [w - a, `Then ${bx(h)}² is ${d * d + 1}.`],
  ].filter(([v]) => v !== w) as W, `Both solutions are equally far from ${sZ(h)}: x ${h < 0 ? "+" : M} ${abs(h)} is ${d} or ${sZ(-d)}. So the square is ${d * d}, and ${nb2(`${sZ(a)} ${X} ${d * d} + k = ${sZ(e)}`)}. Then k = ${sZ(e)} ${M} ${pZ(a * d * d)} = ${sZ(w)}.`, SI);
});
/** 9.5.1: the least value tells the middle term */
const wvf: Maker = mk((r) => {
  const h = int(r, 1, 12), m = z(r, 1, 30), c = m + h * h, neg = half(r), w = neg ? -2 * h : 2 * h; if (!c) return undefined;
  return xn(r, `The least value of ${nb2(`f(x) = x² + bx ${pm(c)}`)} is ${sZ(m)}, and b is ${neg ? "negative" : "positive"}. What is b?`, w, ([
    [neg ? -h : h, "That is half of b: the number in the parentheses."], [neg ? -h * h : h * h, "That is the square of half of b."], [-w, `b is ${neg ? "negative" : "positive"}.`], [neg ? m - c - m : c + m, `The square of half of b is ${sZ(c)} ${M} ${pZ(m)}.`], [w + (neg ? -2 : 2), `Then the least value is ${sZ(c - (h + 1) ** 2)}.`], [w - (neg ? -2 : 2), `Then the least value is ${sZ(c - (h - 1) ** 2)}.`], [w * 2, "Half of b stands in the parentheses, not two times b."],
  ] as W).filter(([v]) => v !== w && v !== 0), `In vertex form, f(x) = (x + b/2)² + ${nb2(`(${sZ(c)} ${M} (b/2)²)`)}. The least value is ${sZ(m)}, so (b/2)² = ${sZ(c)} ${M} ${pZ(m)} = ${h * h}. b is ${neg ? "negative" : "positive"}, so b/2 = ${sZ(w / 2)} and b = ${sZ(w)}.`, SI);
});
/** 9.5.2: from the solutions back to the equation */
const scs: Maker = mk((r) => {
  const h = z(r, 1, 10), n = pick(r, [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19]), b = -2 * h, c = h * h - n, w = b + c; if (!w || !c) return undefined;
  return xn(r, `The solutions of ${nb2("x² + bx + c = 0")} are ${nb2(`${sZ(h)} ± √${n}`)}. What is b + c?`, w, [
    [c, "That is only c. Add b, too."], [b, "That is only b. Add c, too."], [-b + c, `In the equation, the sign of b is the opposite one of ${sZ(h)}.`], [b + h * h + n, `Bring ${n} to the left side: its sign changes.`], [b - c, `c is the number on the left side: ${h * h} ${M} ${n}.`], [b / 2 + c, `The middle term has ${abs(h)} two times.`], [b + h * h - n * n, `The square of √${n} is ${n}.`], [w + 1, "Multiply the square out again."],
  ], `Go back: ${bx(h)}² = ${n}. Multiply out: ${nb2(`${quad(1, b, h * h)} = ${n}`)}. Bring ${n} to the left: ${nb2(`${quad(1, b, c)} = 0`)}. So b + c = ${sZ(b)} + ${pZ(c)} = ${sZ(w)}.`, SI);
});
/** 9.5.3: two facts about a perfect square */
const cts: Maker = mk((r) => {
  const m = int(r, 3, 15), neg = half(r), b = neg ? -2 * m : 2 * m, c = m * m, d = c - b, k = half(r), w = k ? b : c;
  return xn(r, `${nb2("x² + bx + c")} is the square of a binomial. b is ${neg ? "negative" : "positive"}, and c is ${d} greater than b. What is ${k ? "b" : "c"}?`, w, ([
    [k ? c : b, `That is ${k ? "c" : "b"}.`], [neg ? -m : m, "That is half of b."], [k ? b + (neg ? -2 : 2) : (m + 1) ** 2, `Test it: then c ${M} b is ${(m + 1) ** 2 - (neg ? -2 : 2) * (m + 1)}.`], [k ? b - (neg ? -2 : 2) : (m - 1) ** 2, `Test it: then c ${M} b is ${(m - 1) ** 2 - (neg ? -2 : 2) * (m - 1)}.`], [d, `That is c ${M} b.`], [-b, neg ? "Here b is negative." : "Here b is positive."], [k ? 2 * b : 4 * c, "c is the square of half of b."],
  ] as W).filter(([v]) => v !== w), `Call half of b n. Then b = 2n and c = n². So ${nb2(`n² ${M} 2n = ${d}`)}, and ${nb2(`${quad(1, -2, -d).replace(/x/g, "n")} = (n ${M} ${neg ? m + 2 : m})(n + ${neg ? m : m - 2})`)} = 0. b is ${neg ? "negative" : "positive"}, so n = ${sZ(b / 2)}. Then b = ${sZ(b)} and c = ${c}.`, SI);
});
/** 9.6.1: the number under the root tells c */
const sqq: Maker = mk((r) => {
  const a = int(r, 1, 5), b = z(r, 1, 11), c = z(r, 1, 9), E = b * b - 4 * a * c; if (E < 2 || sq(E) || !free(E) || E > 300) return undefined;
  return xn(r, `The solutions of ${nb2(`${quad(a, b, 0).replace(/ [+−] 0$/, "")} + c = 0`)} are ${nb2(`(${sZ(-b)} ± √${E})/${2 * a}`)}. What is c?`, c, [
    [-c, `Under the root stands b² ${M} 4ac. Look at the sign.`], [(b * b - E) / 4, `Divide by a = ${a}, too.`], [(b * b - E) / a, "Divide by 4, too."], [b * b - E, `That is 4ac. Divide it by ${4 * a}.`], [(b * b - E) / (2 * a), `Divide by 4a, and not by 2a.`], [E, "That is the number under the root."], [c + 1, `Test it: then the number under the root is ${sZ(E - 4 * a)}.`], [c - 1, `Test it: then the number under the root is ${sZ(E + 4 * a)}.`],
  ].filter(([v]) => v !== c && whole(v as number)) as W, `Under the root stands ${nb2(`b² ${M} 4ac = ${b * b} ${M} ${4 * a}c`)}. So ${nb2(`${b * b} ${M} ${4 * a}c = ${E}`)}, ${4 * a}c = ${sZ(b * b - E)} and c = ${sZ(c)}.`, SI);
});
/** 9.6.2: the discriminant is 0, and k stands in two places */
const dsc: Maker = mk((r) => {
  const k = int(r, 1, 16), L = int(r, 1, 36), m = Math.sqrt(k * L), s = L - k, b = 2 * m * (half(r) ? 1 : -1); if (!sq(k * L) || !s || L <= 0 || m > 30) return undefined; const o = -L;
  return xn(r, `k is positive, and ${nb2(`kx² ${pm(b, "x")} + (k ${pm(s)}) = 0`)} has exactly one real solution. What is k?`, k, ([
    [L, `That is k ${pm(s)}.`], [o, "k is positive."], [m, `${m * m} is the product of k and k ${pm(s)}, not the square of k.`], [m * m, `That is k times (k ${pm(s)}).`], [k + 1, `Test it: then the discriminant is ${sZ(b * b - 4 * (k + 1) * (k + 1 + s))}, not 0.`], [k > 1 ? k - 1 : k + 2, `Test it: then the discriminant is ${sZ(b * b - 4 * (k > 1 ? k - 1 : k + 2) * ((k > 1 ? k - 1 : k + 2) + s))}, not 0.`], [k + 3, `Test it: then the discriminant is ${sZ(b * b - 4 * (k + 3) * (k + 3 + s))}, not 0.`],
  ] as W).filter(([v]) => v !== k), `The discriminant must be 0: ${nb2(`${sZ(b * b)} ${M} 4k(k ${pm(s)}) = 0`)}. So ${nb2(`k(k ${pm(s)}) = ${m * m}`)}, and ${nb2(`${quad(1, s, -m * m).replace(/x/g, "k")} = 0`)}. The solutions are ${k} and ${sZ(o)}. k is positive, so k = ${k}.`, IN);
});
/** 9.6.3: the perimeter and the area */
const qwp: Maker = mk((r) => {
  const U = u("meters", "feet"), a = int(r, u(6, 18), u(40, 110)), b = int(r, u(4, 12), a - 2), S = a + b, A = a * b, lg = half(r), w = lg ? a : b, o = pick(r, ["garden", "playground", "parking lot", "field", "schoolyard"]); if (a > 2.5 * b) return undefined;
  return xn(r, `A fence of ${2 * S} ${U} goes once around a rectangular ${o}. Its area is ${sZ(A)} square ${U}. How long is the ${lg ? "longer" : "shorter"} side, in ${U}?`, w, [
    [lg ? b : a, `That is the ${lg ? "shorter" : "longer"} side.`], [S, "That is one long and one short side together."], [a - b, "That is the difference of the two sides."], [A / S, "Do not divide the area by the length of the fence. Write an equation."], [S / 2, `Then it is a square, and its area is ${sZ((S * S) / 4)}.`], [w + 1, `Test it: then the area is ${sZ((w + 1) * (S - w - 1))}.`], [w - 1, `Test it: then the area is ${sZ((w - 1) * (S - w + 1))}.`], [w + 2, `Test it: then the area is ${sZ((w + 2) * (S - w - 2))}.`],
  ].filter(([v]) => whole(v as number) && v !== w) as W, `One long and one short side are half of ${2 * S}: ${S} ${U}. With one side x, the other one is ${S} ${M} x. So ${nb2(`x(${S} ${M} x) = ${sZ(A)}`)}, and ${nb2(`${quad(1, -S, A)} = 0`)}. That is ${nb2(`(x ${M} ${a})(x ${M} ${b}) = 0`)}. The sides are ${a} and ${b} ${U}.`, { ...IN, f: sZ });
});
/** 9.7.1: a line far above or below the picture */
const slg: Maker = mk((r) => {
  const a = pick(r, [1, 1, 2, -1, -1, -2]), h = z(r, 1, 3), k = z(r, 1, 3), d = int(r, 4, 15), y = k + a * d * d, s = a > 0 ? 1 : -1, wy: [number, number] = s > 0 ? [Math.min(-1, k - 2), k + 8] : [k - 8, Math.max(1, k + 2)]; // the x-axis is always in the picture
  return xn(r, `The line ${nb2(`y = ${sZ(y)}`)} meets this parabola at two points ${s > 0 ? "above" : "below"} the picture. How far apart are they?`, 2 * d, [
    [d, "That is the distance from the axis to one point. The other one is on the other side."], [d * d, `That is the square of the distance from the axis.`], [h + d, "That is the x-value of one of the points."], [abs(y - k), `That is how far the line is from the vertex.`], [d + 1, `The distance from the axis is ${d}, and there are two sides.`], [2 * d + 2 * h, "The two points lie on both sides of the axis, at the same distance."], [2 * d + 2, `Test it: ${d + 1} from the axis, the height is ${sZ(k + a * (d + 1) ** 2)}.`], [2 * d - 2, `Test it: ${d - 1} from the axis, the height is ${sZ(k + a * (d - 1) ** 2)}.`],
  ].filter(([v]) => v !== 2 * d && v as number > 0) as W, `The vertex is (${sZ(h)}, ${sZ(k)}), and 1 to the side changes the height by ${sZ(a)}. So y = ${cf(a)}${bx(h)}² ${pm(k)}. At the height ${sZ(y)}: ${nb2(`${cf(a)}${bx(h)}² = ${sZ(y - k)}`)}${a === 1 ? "" : `, so ${bx(h)}² = ${d * d}`}. Then x is ${d} to the left or to the right of the axis. The points are ${2 * d} apart.`, { ...IN, pic: curves([(x) => a * (x - h) ** 2 + k], [h - 4, h + 4], wy, { pts: [[h, k], [h + 1, k + a]] }) });
});
/** 9.7.2: one meeting point gives the other one */
const sls: Maker = mk((r) => {
  const a = pick(r, [1, 1, 1, 2, -1]), p = z(r, 1, 7), q = z(r, 1, 9), m = z(r, 1, 6), k = z(r, 1, 12), b = m - a * (p + q), c0 = k + a * p * q; if (p === q || !b || !c0) return undefined;
  return xn(r, `The parabola ${nb2(`y = ${quad(a, b, 0).replace(/ [+−] 0$/, "")} + c`)} and the line ${nb2(`y = ${lin(m, k)}`)} meet at ${nb2(`x = ${sZ(p)}`)}. At which other x do they meet?`, q, [
    [c0, "That is c. Now set both sides equal."], [m * p + k, `That is the height of the point at x = ${sZ(p)}.`], [-q, WR], [-p, `The two points do not have the y-axis as a mirror line.`], [-b / a - p, "That is the point of the parabola with the same height. But the line is not horizontal."], [p + q, `That is the sum of the two x-values. Subtract ${sZ(p)}.`], [p * q, `That is the product of the two x-values. Divide by ${sZ(p)}.`], [q + 1, "Test it: the two heights are not equal."], [q - 1, "Test it: the two heights are not equal."],
  ], `At x = ${sZ(p)}, the line has the height ${sZ(m * p + k)}. So ${sZ(a * p * p + b * p)} + c = ${sZ(m * p + k)}, and c = ${sZ(c0)}. Set both equal, and bring everything to the left: ${nb2(`${quad(a, b - m, c0 - k)} = 0`)}. That is ${nb2(`${cf(a)}${bx(p)}${bx(q)} = 0`)}. So the other one is x = ${sZ(q)}.`, SI);
});
export const EXTRA9 = { fst, ast, sqf, zpp, wqz, srv, mrs, ssr, sqrt1, wvf, scs, cts, sqq, dsc, qwp, slg, sls };
