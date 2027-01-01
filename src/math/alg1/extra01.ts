// Algebra 1 Topic 1: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra01.ts works every answer out again.
import { int, pick, shuffled } from "../gk";
import type { Question } from "../course";
import { abs, type Cn, fra, lin, type Maker, nb2, pm, pol, pZ, sZ, whole, xn, xt } from "./build";
import { cut, D, gcd, gP, half, M, NB, piece, type R, re, retry, type Rel, sgQ, type Sol, sT, stQ, u, who, X, z } from "./shared";
import { rowA, rows, setT } from "./t01";

const SI = { int: true, below: true } as const, IN = { int: true } as const, FR = { f: fra, below: true } as const, i1 = (n: number): R => [n, 1];
const WR = "The number is right, but its sign is wrong.";
const two = <T,>(r: () => number, l: T[]): [T, T] => { const s = shuffled(r, l); return [s[0], s[1]]; };
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
/** how an inequality sign is said in a check */
const open = (w: Rel) => w === "<" || w === ">";

/** 1.1.1: two conditions for the same subset */
const sas: Maker = (r) => {
  const n = int(r, 4, 9), A = [...new Set(Array.from({ length: 30 }, () => z(r, 1, 30)))].slice(0, n).sort((a, b) => a - b), [a, b] = two(r, A), v = 2 ** (n - 2), x = sZ(a), y = sZ(b);
  return xn(r, `A = ${setT(A)}. How many subsets of A contain the number ${x}, but not the number ${y}?`, v, [
    [2 ** n, `That is the number of all subsets of A.`], [2 ** (n - 1), `Those are all subsets that contain ${x}. Half of them contain ${y}, too.`], [n - 2, "That is the number of the other elements. Each of them is in the subset or not."], [v - 1, `The set {${x}} alone counts, too.`], [2 * (n - 2), `Multiply 2 by itself, once for each of the other ${n - 2} elements.`], [v / 2, "That is one factor 2 too few."], [2 ** n - v, `Those are all the subsets that do not fit.`],
  ], `For ${x} and ${y} there is no choice: ${x} is in, and ${y} is not. Each of the other ${n - 2} elements is in or not: ${Array(n - 2).fill(2).join(` ${X} `)} = ${v}.`, IN);
};
/** 1.1.2: the roots must cancel after the larger one is simplified */
const pri: Maker = (r) => {
  const b = pick(r, [2, 3, 5, 6, 7, 10]), s = int(r, 2, 5), a = z(r, 2, 9), N = s * s * b, v = -a * s, c = z(r, 1, 20), q = half(r), t = (n: number, k: number) => `${n === 1 ? "" : n === -1 ? M : sZ(n)}√${k}`;
  return xn(r, `For exactly one number k, ${nb2(`${q ? `${sZ(c)} ${a < 0 ? M : "+"} ${abs(a) === 1 ? "" : abs(a)}√${N}` : t(a, N)} + k√${b}`)} is a rational number. Which number is k?`, v, [
    [-v, `Then the two terms with √${b} do not cancel. They have the same sign.`], [-a, `√${N} is not √${b}, but ${s}√${b}.`], [a, `√${N} is not √${b}, but ${s}√${b}. And the terms must cancel.`], [-a * s * s, `√${N} = √${s * s} ${X} √${b}, and √${s * s} is ${s}, not ${s * s}.`], [a * s * s, `√${s * s} is ${s}, not ${s * s}. And the terms must cancel.`], [-(abs(a) + s) * Math.sign(a), `${nb2(`${sZ(a)} ${X} ${s}√${b}`)} is a product: multiply ${pZ(a)} by ${s}.`], [-s, `The factor ${sZ(a)} in front of √${N} counts, too.`],
  ], `√${N} = √${s * s} ${X} √${b} = ${s}√${b}, so ${t(a, N)} = ${t(a * s, b)}. A multiple of √${b} is irrational, if it is not 0. So the two terms must cancel: k = ${sZ(v)}.`, SI);
};
/** 1.1.3: between two fractions, and in simplest form */
const cor: Maker = mk((r) => {
  const d = pick(r, [8, 9, 10, 12, 14, 15, 16, 18, 20]), f = (): [number, number] => { const n = pick(r, [3, 4, 5, 6, 7, 8]), t = int(r, 1, n - 1); return [t, n]; }, a = f(), b = f(), lo = -a[0] / a[1], hi = b[0] / b[1]; if (gcd(...a) > 1 || gcd(...b) > 1) return undefined;
  const all = Array.from({ length: 2 * d + 1 }, (_, i) => i - d).filter((k) => k / d > lo && k / d < hi), ok = all.filter((k) => k && gcd(abs(k), d) === 1), v = ok.length; if (v < 4 || v > 12 || whole(lo * d) || whole(hi * d)) return undefined;
  const pos = ok.filter((k) => k > 0).length, L = `${M}${a[0]}/${a[1]}`, H = `${b[0]}/${b[1]}`, dc = (x: number) => String(Math.round(x * 1000) / 1000).replace("-", M);
  return xn(r, `How many fractions k/${d}, where k is an integer, lie between ${L} and ${H} and are already in simplest form?`, v, [
    [all.length, `Those are all the fractions between them. Some of them can be simplified.`], [pos, "The fractions below 0 count, too."], [v - pos, "Those are only the negative ones."], [v + 1, `0/${d} is 0 and can be simplified.`], [all.length - 1, "Leaving out 0 is not enough: other fractions can be simplified, too."],
  ], `${L} is ${whole(lo * 1000) ? "" : "about "}${dc(lo)} and ${H} is ${whole(hi * 1000) ? "" : "about "}${dc(hi)}, so k goes from ${sZ(all[0])} to ${sZ(all[all.length - 1])}. Only for k = ${ok.map(sZ).join(", ")} do k and ${d} have no common factor but 1. That makes ${v}.`, IN);
});
/** 1.1.4: three sums of two numbers */
const asr: Maker = mk((r) => {
  const d = pick(r, [6, 8, 10, 12, 20]), q = () => z(r, 1, 3 * d) / d, [x, y, w] = [q(), q(), q()], a = x + y, b = y + w, c = x + w, s = x + y + w; if (new Set([x, y, w, s, a, b, c].map((v) => fra(v))).size < 7 || !a || !b || !c || !s || whole(s)) return undefined;
  const F = fra, P = (v: number) => (v < 0 ? `(${F(v)})` : F(v)), T = 2 * s;
  return xn(r, `x + y = ${F(a)}, y + z = ${F(b)} and x + z = ${F(c)}. What is x + y + z?`, s, [
    [T, "In the sum of the three right sides, each letter counts twice. Divide by 2."], [T / 3, "Each letter is there twice, not three times. Divide by 2."], [x, "That is only x."], [y, "That is only y."], [w, "That is only z."], [-s, WR], [a + b, "That sum has y twice, and the third equation is not used yet."],
  ], `Add all three: ${F(a)} + ${P(b)} + ${P(c)} = ${F(T)}. Each letter is in it twice. So x + y + z = ${F(T)} ${D} 2 = ${F(s)}.`, { ...FR, u: 1 / d });
});
/** 1.1.5: two steps undone */
const mdr: Maker = mk((r) => {
  const q = (s = true): R => { const n = int(r, 2, 9); let t = int(r, 1, 11); while (gcd(t, n) > 1 || t === n) t = int(r, 1, 11); return [(s && half(r) ? -1 : 1) * t, n]; }, a = q(), b = q(), n = q(), val = (f: R) => f[0] / f[1], A = val(a), B = val(b), N = val(n), c = (N * A) / B, F = fra, P = (v: number) => (v < 0 ? `(${F(v)})` : F(v));
  const den = (v: number) => Number(/\/(\d+)$/.exec(F(v))?.[1] ?? 1); if (den(c) > 40 || abs(c) > 12 || (A > 0 && B > 0 && N > 0) || abs(c - N) < 1e-9 || abs(A) === abs(B)) return undefined;
  const m = c * B;
  return xn(r, `A number is multiplied by ${F(A)}. Then the product is divided by ${F(B)}. The result is ${F(c)}. What was the number?`, N, [
    [c, "That is the result."], [(c * A) / B, "You did the same two steps again. Undo them: multiply and divide are switched."], [m, `That is the product after the first step. Divide it by ${F(A)}.`], [m * A, `The last step back is to divide by ${F(A)}, not to multiply by it.`], [c / B / A, `A division by ${F(B)} is undone by a multiplication by ${F(B)}.`], [-N, WR],
  ], `Go back from the end. The division by ${F(B)} is undone by a multiplication: ${F(c)} ${X} ${P(B)} = ${F(m)}. Then divide by ${F(A)}: ${F(m)} ${D} ${P(A)} = ${F(N)}.`, FR);
});
/** 1.1.6: only some of the roots in the list */
const sri: Maker = (r) => {
  const b = pick(r, [2, 3, 5, 6, 7]), v = int(r, 3, b < 4 ? 12 : 7), n = int(r, v * v * b, (v + 1) * (v + 1) * b - 1), N = b * n, all = Math.floor(Math.sqrt(N));
  return xn(r, `Look at the list √${b}, √${2 * b}, √${3 * b}, …, √${sZ(N)}: under each root is the next multiple of ${b}. How many of these numbers are rational?`, v, [
    [all, `Those are all the square numbers from 1 to ${sZ(N)}. But not all of them are multiples of ${b}.`], [n - v, "That is how many are irrational."], [n, "That is how many numbers the list has."], [Math.floor(Math.sqrt(n)) === v ? v + 1 : Math.floor(Math.sqrt(n)), `The list goes to √${sZ(N)}. Look for multiples of ${b * b} that are square numbers.`], [Math.floor(all / 2), `A square number that is a multiple of ${b} is a multiple of ${b * b}.`], [v - 1, `The root of ${sZ(v * v * b * b)} is in the list, too.`],
  ], `A root is rational if the number under it is a square number. A square number that is a multiple of ${b} is the square of a multiple of ${b}. The list goes to ${sZ(N)}, so the last one is ${v * b}² = ${sZ(v * v * b * b)}. That makes ${v} numbers: ${b}², ${2 * b}²${v > 3 ? ", …" : ""}${v > 2 ? `, ${v * b}²` : ""}.`, IN);
};
/** 1.2.1: two equations with the same solution */
const vos: Maker = mk((r) => {
  const x = z(r, 2, 9), a = int(r, 2, 7), b = z(r, 2, 15), k = z(r, 1, 9), p = int(r, 2, 6), q = z(r, 2, 7), c = p * (x - k) + q * x, e = `${nb2(`${p}(x ${M} k) ${pm(q, "x")} = ${sZ(c)}`)}`; if (abs(c) > 90 || !c || k === x || k === -x) return undefined;
  return xn(r, `${nb2(`${lin(a, b)} = ${sZ(a * x + b)}`)} and ${e} have the same solution. Which number is k?`, k, [
    [x, "That is x, the solution of both equations. Put it into the second one to find k."], [-k, WR], [x - k, `That is the value of ${nb2(`x ${M} k`)}. One more step: what is k?`], [p * x - p * k, `That is ${nb2(`${p}(x ${M} k)`)}. Divide by ${p}, and then find k.`], [x + (c - q * x), `Divide ${sZ(c - q * x)} by ${p} first.`], [x + k, `In the parentheses, k is subtracted.`],
  ], `The first equation gives ${nb2(`${a === 1 ? "" : a}x = ${sZ(a * x)}`)}, so x = ${sZ(x)}. Put it into the second one: ${nb2(`${p}(${sZ(x)} ${M} k)`)} ${pm(q * x)} = ${sZ(c)}. So ${nb2(`${p}(${sZ(x)} ${M} k) = ${sZ(c - q * x)}`)}, and ${nb2(`${sZ(x)} ${M} k = ${sZ(x - k)}`)}. That gives k = ${sZ(k)}.`, SI);
});
/** 1.2.2: what is left after three steps */
const wp2: Maker = mk((r) => {
  const n = who(r), w = int(r, 6, 20), x = int(r, 6, 45), s = int(r, 2, 16) * 5, T = s + w * x, c = int(r, 3, 24) * 5, left = T / 2 - c; if (T % 2 || left < 15 || left % 5 || left === c) return undefined;
  const th = pick(r, [["a used bike", "a helmet"], ["a train trip", "a backpack"], ["a guitar", "a music stand"], ["a tennis racket", "sports shoes"], ["a desk", "a lamp"]]);
  return xn(r, `${n} has $${s} and then saves the same amount every week for ${w} weeks. Half of all the money goes for ${th[0]}, and $${c} of the rest for ${th[1]}. Now $${left} is left. How much does ${n} save every week?`, x, [
    [(2 * left + c - s) / w, `The $${c} are paid after the half is gone. Add them back first, and then double.`], [(left + c - s) / w, "Half of the money was already spent. Double the rest."], [(2 * (left + c)) / w, `The $${s} at the start were not saved in these weeks. Subtract them.`], [(2 * (left + c) + s) / w, `Subtract the $${s} at the start, do not add them.`], [(2 * (left - c) - s) / w, `Add the $${c} back, do not subtract them again.`], [(2 * left - s) / w, `The $${c} for ${th[1]} are missing.`],
  ], `Go back from the end. Before ${th[1]}: $${left} + $${c} = $${left + c}. That is half of the money, so all of it was $${sZ(T)}. Without the $${s} at the start: $${sZ(T)} ${M} $${s} = $${sZ(w * x)} in ${w} weeks. $${sZ(w * x)} ${D} ${w} = $${x}.`, { f: (v) => (Number.isInteger(v) ? `$${v}` : `$${v.toFixed(2)}`), u: 1, ok: (v) => whole(v * 100) });
});
/** 1.2.3: one solution from another */
const tsl: Maker = mk((r) => {
  const y = z(r, 2, 12), d = int(r, 1, 9), more = half(r), x = more ? y + d : y - d, a = z(r, 2, 9), b = z(r, 2, 20), p = int(r, 2, 9), q = z(r, 2, 20); if (!x || abs(x) < 2 || x === a || abs(a * x + b) > 120) return undefined;
  const c = a * x + b;
  return xn(r, `The solution of ${nb2(`ax ${pm(b)} = ${sZ(c)}`)} is ${d} ${more ? "greater" : "less"} than the solution of ${nb2(`${lin(p, q, "y")} = ${sZ(p * y + q)}`)}. Which number is a?`, a, [
    [x, "That is the solution of the first equation. Put it in for x to find a."], [y, "That is the solution of the second equation."], [(a * x) / y, `The solution of the first equation is not ${sZ(y)}. It is ${d} ${more ? "greater" : "less"}.`], [(a * x) / (more ? y - d : y + d), `"${d} ${more ? "greater" : "less"}" means ${more ? "add" : "subtract"} ${d}.`], [c / x, `${b < 0 ? "Add" : "Subtract"} ${abs(b)} on both sides before you divide.`], [-a, WR], [c - b - x, `${nb2(`a ${X} ${pZ(x)}`)} is a product: divide by ${sZ(x)}, do not subtract it.`],
  ], `The second equation: ${nb2(`${p}y = ${sZ(p * y)}`)}, so y = ${sZ(y)}. Then x = ${sZ(y)} ${more ? "+" : M} ${d} = ${sZ(x)}. Put it into the first one: ${nb2(`a ${X} ${pZ(x)} ${pm(b)} = ${sZ(c)}`)}, so ${nb2(`a ${X} ${pZ(x)} = ${sZ(a * x)}`)} and a = ${sZ(a)}.`, SI);
});
/** 1.2.4: not x, but the value of a whole row */
const atl: Maker = (r) => re(() => {
  const a = int(r, 1, 4), c = int(r, -2, 3), x = z(r, 1, 4), b = z(r, 1, 6), d = (a - c) * x + b, v = a * x + b; if (!c || abs(a - c) < 2 || !d || abs(d) > 7 || !v || v === x || d === b) return undefined;
  const p = rows(rowA(a, b), rowA(c, d)); if (!p?.pic) return undefined;
  return xn(r, "Blue tiles count x and yellow ones 1. Red tiles are their opposites. Both rows have the same value. What is the value of each row?", v, [
    [x, "That is the value of one tile with x. Put it into one of the rows."], [-v, WR], [a * x, `Those are only the tiles with x on the left. Count the small ones, too.`], [a * x - b, `The small tiles on the left count ${sZ(b)}.`], [2 * v, "That is the value of both rows together."], [-a * x + b, `x is ${sZ(x)}, with this sign.`], [d - b, "That is the difference of the small tiles."],
  ], `The rows show ${nb2(`${lin(a, b)} = ${lin(c, d)}`)}. So ${nb2(`${pol([a - c, "x"])} = ${sZ(d - b)}`)} and x = ${sZ(x)}. Put it into the left row: ${a === 1 ? "" : `${a} ${X} `}${a === 1 ? sZ(x) : pZ(x)} ${pm(b)} = ${sZ(v)}. The right row: ${c === 1 ? sZ(x) : `${sZ(c)} ${X} ${pZ(x)}`} ${pm(d)} = ${sZ(v)}.`, { ...SI, pic: p.pic });
});
/** 1.3.1: words that compare two expressions */
const vb2: Maker = mk((r) => {
  const a = int(r, 2, 9), c = int(r, 2, 9), b = z(r, 1, 9), d = z(r, 1, 9), x = z(r, 2, 15), t = a * (x + b) - c * (x + d), n = abs(t); if (abs(a - c) < 2 || n < 2 || n > 40 || b === d) return undefined;
  const A = nb2(`${a}(x ${pm(b)})`), C = nb2(`${c}(x ${pm(d)})`), w = t > 0 ? "greater" : "less", df = a - c, S = (k: number) => k / df;
  return xn(r, `For which number x is the value of ${A} exactly ${n} ${w} than the value of ${C}?`, x, [
    [S(c * d - a * b - t), `${A} is the ${t > 0 ? "greater" : "lesser"} one. So ${t > 0 ? "add" : "subtract"} the ${n} on the side of ${C}.`], [S(c * d - a * b), `The two values are not equal: they differ by ${n}.`], [S(d - b + t), `${a} multiplies both terms in its parentheses, and ${c} does, too.`], [S(c * d + a * b + t), `Look at the sign of ${sZ(a * b)} when you bring it to the other side.`], [df * x, `That is ${nb2(`${pol([df, "x"])}`)}. Divide by ${sZ(df)}, too.`], [-x, WR],
  ], `${nb2(`${a}(x ${pm(b)}) = ${c}(x ${pm(d)}) ${pm(t)}`)}. Multiply out: ${nb2(`${lin(a, a * b)} = ${lin(c, c * d + t)}`)}. So ${nb2(`${pol([df, "x"])} = ${sZ(df * x)}`)} and x = ${sZ(x)}.`, SI);
});
/** 1.3.2: a letter in two places */
const nos: Maker = (r) => {
  const n = z(r, 2, 12), d = z(r, 2, 9), all = half(r), c = all ? n * d : re(() => { const k = z(r, 2, 60); return k !== n * d && k !== -n * d ? k : undefined; }), e = nb2(`kx ${pm(c)} = ${pol([n, "x"], [d, "k"])}`), K = `k = ${sZ(n)}`, S = (a: string, b: string) => `For ${K} ${a}, for every other k ${b}`, E = "every number x", N0 = "no number x", O = "exactly one number x";
  const lft = `For ${K} the terms with x are equal. On the right, ${pZ(d)} ${X} ${pZ(n)} = ${sZ(d * n)} is left, and on the left ${sZ(c)}`;
  return xt(r, `k stands for a fixed number in ${e}. Which numbers x solve the equation?`, S(all ? E : N0, O), [
    [S(all ? N0 : E, O), all ? `${lft}. These are equal numbers.` : `${lft}. These are different numbers.`], [S(O, all ? E : N0), `It is the other way around: for ${K} the terms with x cancel.`], [S(all ? E : N0, N0), "If k is another number, the factors of x are different. Then x does not cancel."], [S(O, O), `For ${K} the terms with x cancel, so no single number is left.`],
  ], `${lft}. ${all ? "Both sides are always equal" : "Both sides are never equal"}. For every other k the factors of x are different, so there is exactly one solution.`);
};
/** 1.3.3: ages, today and later */
const vw3: Maker = mk((r) => {
  const n = who(r), k = int(r, 3, 6), m = 2, x = int(r, 4, 15), t = (k - m) * x / (m - 1); if (k * x < 24 || k * x > 62 || t > 45) return undefined;
  const p = pick(r, k * x < 40 ? ["aunt", "uncle", "math teacher", "coach"] : k * x - x >= 40 ? ["grandmother", "grandfather"] : ["aunt", "uncle", "piano teacher", "coach"]), y = t;
  return xn(r, `${n}'s ${p} is ${k} times as old as ${n} today. In ${y} years, the ${p} will be only twice as old as ${n}. How old is the ${p} today?`, k * x, [
    [x, `That is the age of ${n} today.`], [x + y, `That is the age of ${n} in ${y} years.`], [k * x + y, `That is the age of the ${p} in ${y} years.`], [2 * y, `In ${y} years, both of them are ${y} years older, not only the ${p}.`], [(k * y) / (k - 1), `Both of them get older: add ${y} to both ages.`], [(k * y) / (k + 2), "Subtract the same term on both sides, do not add it."],
  ], `Today ${n} is x years old, and the ${p} is ${k}x. In ${y} years: ${nb2(`${k}x + ${y} = 2(x + ${y})`)}, so ${nb2(`${k}x + ${y} = 2x + ${2 * y}`)}. That gives ${nb2(`${k - 2 === 1 ? "" : k - 2}x = ${y}`)} and x = ${x}. The ${p} is ${k} ${X} ${x} = ${k * x}.`, IN);
});
/** 1.3.4: a fraction bar after a minus sign */
const emr: Maker = mk((r) => {
  const [m, n] = pick(r, [[2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2], [3, 5], [5, 3], [4, 5]]), a = int(r, 1, 5), b = z(r, 1, 12), c = int(r, 1, 4), d = z(r, 1, 12), x = z(r, 2, 15), p = a * x + b, q = c * x + d; if (p % m || q % n || gcd(a, abs(b)) > 1 && a > 1) return undefined;
  const s = p / m - q / n, L = m * n, k = a * n - c * m, C = s * L - n * b + m * d; if (!s || abs(s) > 20 || abs(k) < 2) return undefined;
  const E = nb2(`(${lin(a, b)})/${m} ${M} (${lin(c, d)})/${n} = ${sZ(s)}`);
  return xn(r, `Which number x solves ${E}?`, x, [
    [(s * L - n * b - m * d) / k, `The fraction bar works like parentheses: the minus sign belongs to both terms of ${lin(c, d)}.`], [(s - n * b + m * d) / k, `Multiply the right side by ${L}, too.`], [(s * L - b + d) / (a - c || k), `Multiply every term by ${L}. The first fraction keeps the factor ${n}, the second one ${m}.`], [C, `That is ${nb2(pol([k, "x"]))}. Divide by ${sZ(k)}, too.`], [-x, WR], [(s * L - m * b + n * d) / (a * m - c * n || k), `${L} ${D} ${m} = ${n}, so the first numerator is multiplied by ${n}.`],
  ], `Multiply by ${L}: ${nb2(`${n}(${lin(a, b)}) ${M} ${m}(${lin(c, d)}) = ${sZ(s * L)}`)}. Multiply out: ${nb2(`${lin(a * n, n * b)} ${pm(-m * c, "x")} ${pm(-m * d)} = ${sZ(s * L)}`)}. Combine like terms: ${nb2(`${lin(k, n * b - m * d)} = ${sZ(s * L)}`)}. So ${nb2(`${pol([k, "x"])} = ${sZ(C)}`)} and x = ${sZ(x)}.`, SI);
});
/** 1.3.5: two missing numbers */
const cno: Maker = mk((r) => {
  const m = int(r, 2, 7), h = z(r, 1, 9), c = z(r, 2, 9), a = z(r, 2, 9), R = a * m + c, b = a * h, v = a + b; if (!R || abs(R) === abs(c) || abs(v) < 2 || a === b || R === a) return undefined;
  return xn(r, `${nb2(`a(${lin(m, h)}) ${pm(c, "x")} = ${pol([R, "x"])} + b`)} is true for every number x. What is a + b?`, v, [
    [a, "That is only a. Find b, too, and add both."], [b, "That is only b. Add a."], [(R / m) * (1 + h), `The left side has the term ${nb2(pol([c, "x"]))}, too.`], [((R + c) / m) * (1 + h), `Bring ${nb2(pol([c, "x"]))} to the other side with the opposite sign.`], [a + h, `The ${sZ(h)} in the parentheses is multiplied by a, too.`], [a - b, `b is ${sZ(b)}, with this sign. Add it.`], [-v, WR], [a * b, "That is the product of a and b."],
  ], `The factors of x must be equal: ${nb2(`${m}a ${pm(c)} = ${sZ(R)}`)}, so ${nb2(`${m}a = ${sZ(a * m)}`)} and a = ${sZ(a)}. The numbers without x must be equal, too: b = ${sZ(a)} ${X} ${pZ(h)} = ${sZ(b)}. So a + b = ${sZ(a)} ${pm(b)} = ${sZ(v)}.`, SI);
});
/** 1.3.6: only the first and the last line are left */
const csl: Maker = mk((r) => {
  const a = int(r, 2, 9), c = int(r, 2, 9), x = z(r, 2, 12), h = z(r, 2, 12), b = z(r, 2, 15), d = a * (x - h) + b - c * x; if (a === c || !d || abs(d) > 60 || h === x || h === -x || h === b) return undefined;
  return xn(r, `${who(r)} solved an equation. Water made most of the lines unreadable. Which number belongs in place of the question mark?\nLine${NB}1:${NB}${nb2(`${a}(x ${M} ?) ${pm(b)} = ${lin(c, d)}`)}\nLine${NB}5:${NB}${nb2(`x = ${sZ(x)}`)}`, h, [
    [x, "That is x. Put it into line 1."], [x - h, `That is the value of the parentheses. ${sZ(x)} minus the missing number gives it.`], [-h, WR], [c * x + d - b - a * x, `Divide by ${a}: the ${a} multiplies the missing number, too.`], [x + h, "In the parentheses, the missing number is subtracted."], [c * x + d, "That is the value of the right side."], [a * (x - h), `That is the value of ${nb2(`${a}(x ${M} ?)`)}. Divide by ${a} next.`],
  ], `Put x = ${sZ(x)} into line 1. The right side is ${c} ${X} ${pZ(x)} ${pm(d)} = ${sZ(c * x + d)}. So ${nb2(`${a}(${sZ(x)} ${M} ?) = ${sZ(c * x + d)} ${pm(-b)} = ${sZ(a * (x - h))}`)}, and the parentheses have the value ${sZ(x - h)}. The missing number is ${sZ(h)}.`, SI);
});
/** 1.4.1: the letter stands in the numerator and in the denominator */
const rme: Maker = mk((r) => {
  const a = int(r, 2, 9), b = z(r, 1, 9), c = int(r, 2, 9), d = z(r, 1, 9); if (a === c || a * d === b * c || abs(b) === abs(d) || b === -a) return undefined;
  const T = (p: string, q: string) => nb2(`x = (${p})/(${q})`), g = (m: number, n: number) => pol([m, "y"], [n, ""]);
  return xt(r, `Solve ${nb2(`y = (${lin(a, b)})/(${lin(c, d)})`)} for x.`, T(g(-d, b).startsWith(M) && d > 0 ? pol([b, ""], [-d, "y"]) : g(-d, b), g(c, -a)), [
    [T(pol([b, ""], [d, "y"]), g(c, -a)), `Look at the sign when ${nb2(pol([d, "y"]))} goes to the other side.`], [T(d > 0 ? pol([b, ""], [-d, "y"]) : g(-d, b), g(c, a)), `Look at the sign when ${a}x goes to the other side.`], [T(g(c, d), g(a, b)), "Switching x and y, or turning the fraction around, does not solve for x."], [T(g(c, -a), d > 0 ? pol([b, ""], [-d, "y"]) : g(-d, b)), "The fraction is upside down."], [T(pol([b - d, ""]), g(c, -a)), `Multiply both terms of ${lin(c, d)} by y, not only the first one.`],
  ], `Multiply by ${lin(c, d)}: ${nb2(`${pol([c, "xy"], [d, "y"])} = ${lin(a, b)}`)}. Bring the terms with x to one side: ${nb2(`${c}xy ${M} ${a}x = ${d > 0 ? pol([b, ""], [-d, "y"]) : g(-d, b)}`)}. Factor out x: ${nb2(`x(${c}y ${M} ${a}) = ${d > 0 ? pol([b, ""], [-d, "y"]) : g(-d, b)}`)}. Then divide.`);
});
const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
/** 1.4.2: two starts at different times */
const rtw: Maker = mk((r) => {
  const a = who(r), b = re(() => { const n = who(r); return n === a ? undefined : n; }), v = int(r, u(10, 6), u(19, 12)) * 5, w = int(r, u(10, 6), u(20, 13)) * 5, s = int(r, 12, 16) * 30, h = pick(r, [30, 60, 90, 120]), t = int(r, 2, 12) * 15, d = (v * h + (v + w) * t) / 60, K = u("km", "mi"), sp = u("km/h", "mph"), e = s + h + t; if (!whole(d) || v === w || e > 715 || d > u(700, 450)) return undefined;
  const q = (m: number) => whole(m) && m > s && m < 720 && m !== e, c: [number, string][] = [[s + t, `Count this time from ${clock(s + h)}, when both of them are on the road.`], [s + h + (d * 60) / (v + w), `At ${clock(s + h)}, ${a} has already driven ${sZ(v * h / 60)} ${K}. Subtract them from the distance.`], [s + (d * 60) / (v + w), `${b} starts later, so they do not both drive from ${clock(s)} on.`], [e + 15, `Then they drive ${sZ(d + (v + w) / 4)} ${K} together. That is too much.`], [e - 15, `Then they drive only ${sZ(d - (v + w) / 4)} ${K} together.`], [e + 30, `Then they drive ${sZ(d + (v + w) / 2)} ${K} together. That is too much.`]]; if ([v * h / 60, (v + w) / 4, (v + w) / 2].some((n) => !whole(n))) return undefined;
  const l = c.filter(([m]) => q(m)); if (new Set(l.map(([m]) => m)).size < 3) return undefined;
  const hs = (m: number) => (m === 60 ? "1 hour" : m < 60 ? `${m} minutes` : m % 60 ? `${Math.floor(m / 60)} ${m < 120 ? "hour" : "hours"} ${m % 60} minutes` : `${m / 60} hours`);
  return xt(r, `Two towns are ${sZ(d)} ${K} apart. ${a} leaves the first town at ${clock(s)} in the morning and drives at ${v} ${sp}. ${b} leaves the other town at ${clock(s + h)} and comes toward ${a} on the same road at ${w} ${sp}. At what time do they meet?`, clock(e), l.map(([m, x]): [string, string] => [clock(m), x]), `Until ${clock(s + h)}, ${a} drives ${sZ(v * h / 60)} ${K}. ${sZ(d)} ${M} ${sZ(v * h / 60)} = ${sZ(d - v * h / 60)} ${K} are left. From then on, both drive: ${v} + ${w} = ${v + w} ${K} each hour. ${sZ(d - v * h / 60)} ${K} take ${hs(t)}.`);
});
/** 1.5.1: the integers that do not solve it */
const sms: Maker = mk((r) => {
  const a = int(r, 3, 9), c = int(r, 1, a - 2), e = int(r, 4, 24), b = z(r, 1, 9), w = pick(r, [">", "≥"] as Rel[]), d = (a - c) * e + a * b, v = w === ">" ? e : e - 1; if (!d || abs(d) > 150) return undefined;
  return xn(r, `How many positive integers x are not solutions of ${nb2(`${a}(x ${pm(b)}) ${w} ${lin(c, d)}`)}?`, v, [
    [w === ">" ? e - 1 : e, w === ">" ? `The sign is >, so ${e} is not a solution and counts here.` : `The sign is ≥, so ${e} is a solution. It does not count here.`], [e + 1, "0 is not a positive integer, and the count starts at 1."], [(d - b) / (a - c), `The ${a} multiplies the ${abs(b)} in the parentheses, too.`], [(a - c) * e, `That is ${nb2(pol([a - c, "x"]))}. Divide by ${a - c}, too.`], [(d + a * b) / (a - c), `${b < 0 ? "Add" : "Subtract"} ${abs(a * b)} on both sides.`], [Math.round(d / a), `There are terms with x on both sides. Subtract ${nb2(pol([c, "x"]))} first.`],
  ], `Multiply out: ${nb2(`${lin(a, a * b)} ${w} ${lin(c, d)}`)}. That gives ${nb2(`${pol([a - c, "x"])} ${w} ${sZ((a - c) * e)}`)}, so x ${w} ${e}. The positive integers that do not fit are 1, 2, …, ${v}. That makes ${v}.`, IN);
});
/** 1.5.2: the factor of x is found from the graph */
const gms: Maker = mk((r) => {
  const w = pick(r, ["<", ">", "≤", "≥"] as Rel[]), x = z(r, 2, 8), m = z(r, 1, 6), k = m - int(r, 2, 9), b = z(r, 1, 15), d = k * x + b - m * x, t = ({ "<": ">", ">": "<", "≤": "≥", "≥": "≤" } as Record<string, Rel>)[w], g = gP(r, [cut(t, i1(x))]); if (!g || !k || !d || abs(d) > 60 || k === x) return undefined;
  return xn(r, `This is the graph of ${nb2(`kx ${pm(b)} ${w} ${lin(m, d)}`)}. Which number is k?`, k, [
    [k - m, `That is ${nb2(`k ${pm(-m)}`)}, the factor of x after you bring ${nb2(pol([m, "x"]))} to the left side.`], [-k, WR], [k * x, `That is the value of kx for x = ${sZ(x)}. Divide by ${sZ(x)}.`], [m * x + d, `That is the value of the right side for x = ${sZ(x)}.`], [(m * x + d) / x, `${b < 0 ? "Add" : "Subtract"} ${abs(b)} on both sides before you divide.`], [(d - b) / x, `The term ${nb2(pol([m, "x"]))} on the right side is missing.`], [x, "That is the number at the circle. It is x, not k."],
  ], `At the circle, x = ${sZ(x)}, both sides are equal. The right side is ${sZ(m * x + d)}. So ${nb2(`k ${X} ${pZ(x)} ${pm(b)} = ${sZ(m * x + d)}`)}, ${nb2(`k ${X} ${pZ(x)} = ${sZ(k * x)}`)} and k = ${sZ(k)}. It fits the arrow: ${nb2(`${sZ(k)} ${pm(-m)} = ${sZ(k - m)}`)} is negative, so the sign turns around.`, { ...SI, ...g });
});
const GO: [string, number[], number[], number[]][] = [["posters", [8, 15], [15, 40], [100, 250]], ["mugs", [7, 14], [15, 45], [100, 250]], ["T-shirts", [12, 20], [20, 60], [200, 500]], ["photo books", [14, 25], [20, 50], [200, 500]], ["calendars", [9, 16], [15, 45], [120, 300]], ["caps", [10, 18], [18, 50], [150, 400]]];
/** 1.5.3: two greatest numbers and their difference */
const wms: Maker = mk((r) => {
  const [t, p0, f0, b0] = pick(r, GO), a = int(r, p0[0], p0[1]), b = a - int(r, 2, 5), f = int(r, f0[0], f0[1]), B = int(r, b0[0] / 10, b0[1] / 10) * 10, x = Math.floor(B / a), y = Math.floor((B - f) / b), v = y - x; if (v < 2 || v > 15 || !(B % a) || !((B - f) % b)) return undefined;
  const q = (B - f) / b - B / a;
  return xn(r, `Print shop A sells ${t} at $${a} each. Shop B takes $${f} for the design and then $${b} for each one. You have $${B}. How many more ${t} can you get at shop B than at shop A?`, v, [
    [y, `That is how many you can get at shop B.`], [x, `That is how many you can get at shop A.`], [Math.floor(B / b) - x, `Shop B also takes $${f} for the design. Subtract them from your money first.`], [Math.ceil(q) === v ? v + 1 : Math.ceil(q), "Find the whole number for each shop first, and then subtract."], [Math.ceil((B - f) / b) - x, `At shop B, ${y + 1} ${t} cost $${f + b * (y + 1)}. That is too much.`], [y - Math.ceil(B / a), `At shop A, ${x + 1} ${t} cost $${a * (x + 1)}. That is too much.`],
  ], `Shop A: ${nb2(`${a}x ≤ ${B}`)}, and the greatest whole number is ${x}. Shop B: ${nb2(`${f} + ${b}x ≤ ${B}`)}, so ${nb2(`${b}x ≤ ${B - f}`)}, and the greatest whole number is ${y}. ${y} ${M} ${x} = ${v}.`, IN);
});
/** 1.5.4: how many solutions decide the missing number */
const sts: Maker = mk((r) => {
  const m = int(r, 2, 7), n = int(r, 3, 9), c = z(r, 2, 20), G = half(r), lo = c + m * n, hi = c + m * (n + 1) - 1, v = G ? hi : lo; if (abs(v) < 2) return undefined;
  return xn(r, `Exactly ${n} positive integers are solutions of ${nb2(`${M}${m}x + a ≥ ${sZ(c)}`)}. What is the ${G ? "greatest" : "least"} integer a for which this is true?`, v, [
    [G ? lo : hi, `That is the ${G ? "least" : "greatest"} one.`], [hi + 1, `For a = ${sZ(hi + 1)}, ${n + 1} is a solution, too.`], [lo - 1, `For a = ${sZ(lo - 1)}, ${n} is not a solution any more.`], [m * n - c, `Add ${nb2(`${m}x`)} on both sides: ${nb2(`a ≥ ${sZ(c)} + ${m}x`)}.`], [-v, WR], [G ? hi - c : lo - c, `The ${sZ(c)} on the right side counts, too.`],
  ], `The solutions must be 1, 2, …, ${n}. So ${n} fits: a ≥ ${sZ(c)} + ${m} ${X} ${n} = ${sZ(lo)}. And ${n + 1} does not fit: a < ${sZ(c)} + ${m} ${X} ${n + 1} = ${sZ(hi + 1)}. So a goes from ${sZ(lo)} to ${sZ(hi)}, and the ${G ? "greatest" : "least"} integer is ${sZ(v)}.`, SI);
});
/** 1.5.5: what happens to the circle if the right side changes? */
const gts: Maker = mk((r) => {
  const a = z(r, 2, 6), b = z(r, 1, 15), x = z(r, 1, 7), s = z(r, 2, 7), w = pick(r, ["<", ">", "≤", "≥"] as Rel[]), up = a > 0 === (w === ">" || w === "≥"), t = (up ? (open(w) ? ">" : "≥") : open(w) ? "<" : "≤") as Rel, k = a * s, v = x + s, g = gP(r, [cut(t, i1(x))]); if (!g || !v || abs(v) > 20 || v === s || v === k) return undefined;
  return xn(r, `This is the graph of ${nb2(`${lin(a, b)} ${w} c`)}. Now the right side gets ${abs(k)} ${k > 0 ? "greater" : "less"}: ${nb2(`${lin(a, b)} ${w} c ${pm(k)}`)}. At which number is the circle then?`, v, [
    [x + k, `x is multiplied by ${sZ(a)}. So the circle does not move by ${abs(k)}.`], [x - s, a < 0 ? "The factor of x is negative, so the circle moves the other way." : "The circle moves the other way."], [s, `That is how far the circle moves. It starts at ${sZ(x)}.`], [x, "That is the circle of the old graph."], [x - k, `Divide the change by ${sZ(a)}, and then move the circle from ${sZ(x)}.`], [-v, WR],
  ], `At the circle, both sides are equal. So c = ${sZ(a)} ${X} ${pZ(x)} ${pm(b)} = ${sZ(a * x + b)}, and the new right side is ${sZ(a * x + b + k)}. ${nb2(`${lin(a, b)} = ${sZ(a * x + b + k)}`)} gives ${nb2(`${pol([a, "x"])} = ${sZ(a * v)}`)}, so x = ${sZ(v)}.`, { ...SI, ...g });
});
/** 1.6.1: a graph, and a negative factor of x */
const wig: Maker = mk((r) => {
  const m = z(r, 2, 6), n = z(r, 1, 12), p = int(r, -7, 3), q = p + int(r, 2, 6), g = gP(r, [piece(i1(p), false, i1(q), false)]), A = m * (m > 0 ? p : q) + n, B = m * (m > 0 ? q : p) + n, lo = half(r), v = lo ? A : B; if (!g || !p || !q || !A || !B || A === -B || v === p || v === q) return undefined;
  return xn(r, `This is the graph of ${nb2(`a ≤ ${lin(m, n)} ≤ b`)}. Which number is ${lo ? "a" : "b"}?`, v, [
    [lo ? B : A, m < 0 ? `The factor of x is negative. So the ${lo ? "least" : "greatest"} value belongs to the ${lo ? "greatest" : "least"} x.` : `That is ${lo ? "b" : "a"}, the other end.`], [lo === m > 0 ? p : q, "That is a number for x. Put it into the part in the middle."], [v - n, `Do not forget the ${sZ(n)} in the middle part.`], [v - 2 * n, `The number in the middle part is ${sZ(n)}, with this sign.`], [-v, WR], [(lo === m > 0 ? p : q) + n, `x is multiplied by ${sZ(m)} first.`],
  ], `The graph goes from ${sZ(p)} to ${sZ(q)}. For x = ${sZ(p)}, the middle is ${sZ(m)} ${X} ${pZ(p)} ${pm(n)} = ${sZ(m * p + n)}. For x = ${sZ(q)}, it is ${sZ(m)} ${X} ${pZ(q)} ${pm(n)} = ${sZ(m * q + n)}. So ${nb2(`${sZ(A)} ≤ ${lin(m, n)} ≤ ${sZ(B)}`)}, and ${lo ? "a" : "b"} = ${sZ(v)}.`, { ...SI, ...g });
});
/** the circles the other way, one end only, the numbers outside */
const ENDS = "Look at the signs again: < and > leave the number itself out, ≤ and ≥ take it in.";
/** 1.6.2: x in all three parts */
const sci: Maker = mk((r) => retry((s) => {
  const p = int(s, -9, 4), q = p + int(s, 3, 9), a = int(s, 1, 4), b = a + int(s, 1, 4), c = b - int(s, 1, 3), n = z(s, 1, 12), e = a * p + 0, A = (b - a) * p + n, ao = half(s), bo = half(s), C = (b - c) * q + n; if (c < 0 || !p || !q || !A || !C || e === null || (a === c && !c)) return undefined;
  const S0: Sol = [piece(i1(p), ao, i1(q), bo)], t = nb2(`${lin(a, A)} ${ao ? "<" : "≤"} ${lin(b, n)} ${bo ? "<" : "≤"} ${lin(c, C)}`);
  return stQ(s, "extra", `Solve ${t}.`, "x", S0, [
    [[piece(i1(p), !ao, i1(q), !bo)], ENDS], [[cut(ao ? ">" : "≥", i1(p))], "That is only the left part. The right part must be true, too."], [[cut(bo ? "<" : "≤", i1(q))], "That is only the right part. The left part must be true, too."], [[{ b: i1(p), bo: !ao }, { a: i1(q), ao: !bo }], "Those are the numbers outside. Both parts must be true, so the numbers lie between."], [[piece(i1(-q), bo, i1(-p), ao)], "The signs of the two numbers are wrong."],
  ], `Split it into two inequalities. Left: ${nb2(`${lin(a, A)} ${ao ? "<" : "≤"} ${lin(b, n)}`)}, so ${nb2(`${sZ((b - a) * p)} ${ao ? "<" : "≤"} ${pol([b - a, "x"])}`)}${b - a > 1 ? ` and ${nb2(`x ${ao ? ">" : "≥"} ${sZ(p)}`)}` : ""}. Right: ${nb2(`${lin(b, n)} ${bo ? "<" : "≤"} ${lin(c, C)}`)}, so ${nb2(`${pol([b - c, "x"])} ${bo ? "<" : "≤"} ${sZ((b - c) * q)}`)}${b - c > 1 ? ` and ${nb2(`x ${bo ? "<" : "≤"} ${sZ(q)}`)}` : ""}. Both must be true.`);
})(r, "extra"));
/** 1.6.3: the numbers that are left over */
const gsc: Maker = mk((r) => {
  const p = int(r, -5, 1), q = p + int(r, 2, 5), a = int(r, 2, 5), b = z(r, 1, 9), c = int(r, 2, 5), d = z(r, 1, 9), ao = half(r), bo = half(r); if (!p || !q) return undefined;
  const t = `${nb2(`${lin(a, b)} ${ao ? "<" : "≤"} ${sZ(a * p + b)}`)} or ${nb2(`${lin(c, d)} ${bo ? ">" : "≥"} ${sZ(c * q + d)}`)}`, S0: Sol = [piece(i1(p), !ao, i1(q), !bo)], out: Sol = [{ b: i1(p), bo: ao }, { a: i1(q), ao: bo }];
  return sgQ(r, "extra", `Which graph shows all numbers x that are not solutions of ${t}?`, S0, [
    [out, "Those are the solutions. The question asks for all the other numbers."], [[piece(i1(p), ao, i1(q), bo)], `${sZ(p)} ${ao ? "is not a solution, so it belongs to this graph" : "is a solution, so it does not belong to this graph"}. ${sZ(q)} ${bo ? "is not a solution and belongs to it" : "is a solution and does not belong to it"}.`], [[{ b: i1(p), bo: !ao }, { a: i1(q), ao: !bo }], `For x = ${sZ((p + q) / 2).includes(".") ? sZ(p + 1) : sZ((p + q) / 2)} neither part is true. So the graph must show it.`], ...(ao !== bo ? [[[piece(i1(p), ao, i1(q), !bo)], `Look at ${sZ(p)}: ${ao ? "it is not a solution, so it belongs to this graph" : "it is a solution, so it does not belong to this graph"}.`] as [Sol, string]] : [[[piece(i1(p), !ao, i1(q), bo)], `Look at ${sZ(q)}: ${bo ? "it is not a solution, so it belongs to this graph" : "it is a solution, so it does not belong to this graph"}.`] as [Sol, string]]),
  ], `The solutions are ${nb2(`x ${ao ? "<" : "≤"} ${sZ(p)}`)} or ${nb2(`x ${bo ? ">" : "≥"} ${sZ(q)}`)}. All other numbers lie between: ${sT("x", S0)}.`, {}, 1, 1);
});
/** 1.6.4: a graph and one more condition */
const gci: Maker = mk((r) => {
  const p = int(r, -7, 2), q = p + int(r, 2, 6), ao = half(r), bo = half(r), lo = p - int(r, 1, 6), hi = q + int(r, 1, 6), lw = half(r), hw = half(r), S0: Sol = [{ b: i1(p), bo: ao }, { a: i1(q), ao: bo }], g = gP(r, S0); if (!g) return undefined;
  const In = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((n) => (lw ? n > lo : n >= lo) && (hw ? n < hi : n <= hi)), ok = In.filter((n) => (ao ? n < p : n <= p) || (bo ? n > q : n >= q)), v = ok.length; if (v < 3 || v > 11) return undefined;
  const e = (ao ? 1 : 0) + (bo ? 1 : 0);
  return xn(r, `How many integers x are in this graph and also satisfy ${nb2(`${sZ(lo)} ${lw ? "<" : "≤"} x ${hw ? "<" : "≤"} ${sZ(hi)}`)}?`, v, [
    [In.length, `Those are all integers with ${nb2(`${sZ(lo)} ${lw ? "<" : "≤"} x ${hw ? "<" : "≤"} ${sZ(hi)}`)}. Some of them are not in the graph.`], [In.length - v, "Those are the ones that the graph leaves out."], [v + e, "A number with an open circle does not belong to the graph."], [ok.filter((n) => n >= q).length, "That counts only the arrow to the right."], [ok.filter((n) => n <= p).length, "That counts only the arrow to the left."], [v + (lw ? 1 : 0) + (hw ? 1 : 0), `Look at the ends ${sZ(lo)} and ${sZ(hi)}: < leaves the number itself out.`], [v - (lw ? 0 : 1) - (hw ? 0 : 1), `Look at the ends ${sZ(lo)} and ${sZ(hi)}: ≤ takes the number itself in.`],
  ], `The graph shows ${sT("x", S0)}. Both conditions are true for ${ok.map(sZ).join(", ")}. That makes ${v}.`, { ...IN, ...g });
});
/** 1.7.1: two absolute values are equal */
const sae: Maker = mk((r) => retry((s) => {
  const a = int(s, 2, 5), c = int(s, 1, a - 1), x = z(s, 1, 9), y = z(s, 1, 9), b2 = (c - a) * x, s2 = -(a + c) * y, b = (b2 + s2) / 2, d = (s2 - b2) / 2; if (x === y || x === -y || !whole(b) || !whole(d) || !b || !d || abs(b) > 30 || abs(d) > 30) return undefined; // ax + b = cx + d at x, = −cx − d at y
  const [p, q] = [Math.min(x, y), Math.max(x, y)], P = (n: number) => [{ a: i1(n), b: i1(n) }], S0: Sol = [...P(p), ...P(q)], t = (m: number, n: number) => lin(m, n);
  return stQ(s, "extra", `Solve ${nb2(`|${t(a, b)}| = |${t(c, d)}|`)}.`, "x", S0, [
    [P(x), "That is only one of them. The two parts in the bars can also be opposite numbers."], [P(y), "That is only one of them. The two parts in the bars can also be equal numbers."], [[...P(-q), ...P(-p)], "The signs of both numbers are wrong."], ...(x !== 0 && abs(x) !== abs(y) ? [[[...P(-abs(x)), ...P(abs(x))], "The two solutions are not opposite numbers. Solve a second equation with opposite parts."] as [Sol, string]] : []), [[], `Test x = ${sZ(x)}: both sides are ${abs(a * x + b)}.`],
  ], `The parts in the bars are equal or opposite. Equal: ${nb2(`${t(a, b)} = ${t(c, d)}`)} gives x = ${sZ(x)}. Opposite: ${nb2(`${t(a, b)} = ${t(-c, -d)}`)} gives x = ${sZ(y)}.`, {}, 2);
})(r, "extra"));
/** 1.7.2: two conditions for the same distance */
const sai: Maker = mk((r) => {
  const c = z(r, 2, 15), k = int(r, 1, 5), m = k + int(r, 2, 7), w1 = half(r), w2 = half(r), A = nb2(`|x ${pm(-c)}|`), n = (w2 ? m - 1 : m) - (w1 ? k : k - 1), v = 2 * n; if (n < 2) return undefined;
  const f = w1 ? k + 1 : k, l = w2 ? m - 1 : m;
  return xn(r, `How many integers x satisfy ${nb2(`${k} ${w1 ? "<" : "≤"} ${A} ${w2 ? "<" : "≤"} ${m}`)}?`, v, [
    [n, `Those are only the ones on one side of ${sZ(c)}.`], [2 * l + 1, `Those are all integers with ${nb2(`${A} ${w2 ? "<" : "≤"} ${m}`)}. The ones near ${sZ(c)} do not fit the left part.`], [2 * (m - k), `Look at the two signs again: ≤ takes the number itself in, < leaves it out.`], [v + 2, `Look at the two signs again: ≤ takes the number itself in, < leaves it out.`], [v + 1, `The distance of ${sZ(c)} from itself is 0, and that is too small.`], [m - k, "x can be greater than the middle or less than it."],
  ], `${A} is the distance between x and ${sZ(c)}. It must be ${f === l ? f : n === 2 ? `${f} or ${l}` : `${f}, ${n === 3 ? `${f + 1}` : "…"} or ${l}`}. To the right, x goes from ${sZ(c + f)} to ${sZ(c + l)}, and to the left from ${sZ(c - f)} to ${sZ(c - l)}. That is 2 ${X} ${n} = ${v}.`, IN);
});
const dots = (p: number, q: number): Sol => [{ a: i1(p), b: i1(p) }, { a: i1(q), b: i1(q) }];
/** 1.7.3: two missing numbers from two points */
const gae: Maker = mk((r) => {
  const p = int(r, -7, 3), q = p + int(r, 1, 5) * 2, n = pick(r, [1, 2, 3]), a = (-n * (p + q)) / 2, b = (n * (q - p)) / 2, v = a + b, g = gP(r, dots(p, q)); if (!g || !a || v === a || abs(a) === b || !v) return undefined;
  const P = n === 1 ? "x" : `${n}x`, c = (p + q) / 2;
  return xn(r, `This graph shows all solutions of ${nb2(`|${P} + a| = b`)}. What is a + b?`, v, [
    [b - a, `a is ${sZ(a)}. For x = ${sZ(c)}, the middle, the part in the bars must be 0.`], [a + 2 * b, n === 1 ? "b is the distance from the middle, not the distance between the two points." : `b belongs to the distance from the middle, not to the distance between the two points.`], [a, "That is only a. Add b."], [b, "That is only b. Add a."], [p + q, "Those are the two solutions added. Find a and b first."], ...(n > 1 ? [[a / n + b / n, `x is multiplied by ${n}. So both distances get ${n} times as large.`] as Cn] : []), [-v, WR],
  ], `The middle of ${sZ(p)} and ${sZ(q)} is ${sZ(c)}. There the part in the bars is 0: ${nb2(`${n === 1 ? "" : `${n} ${X} `}${n === 1 ? sZ(c) : pZ(c)} + a = 0`)}, so a = ${sZ(a)}. At x = ${sZ(q)}, it is b = ${n === 1 ? "" : `${n} ${X} `}${n === 1 ? sZ(q) : pZ(q)} ${pm(a)} = ${sZ(b)}. So a + b = ${sZ(a)} + ${b} = ${sZ(v)}.`, { ...SI, ...g });
});
/** 1.7.4: a negative factor in front of the bars */
const gai: Maker = mk((r) => {
  const c = z(r, 1, 6), d = int(r, 1, 5), m = int(r, 2, 6), k = z(r, 1, 12), near = half(r), cl = half(r), w = (near ? (cl ? "≥" : ">") : cl ? "≤" : "<") as Rel, a = k + m * d, p = c - d, q = c + d, S0: Sol = near ? [piece(i1(p), !cl, i1(q), !cl)] : [{ b: i1(p), bo: !cl }, { a: i1(q), ao: !cl }], g = gP(r, S0); if (!g || !a || a === k || a === d) return undefined;
  return xn(r, `This graph shows all solutions of ${nb2(`${M}${m}|x ${pm(-c)}| + a ${w} ${sZ(k)}`)}. Which number is a?`, a, [
    [k - m * d, `The factor in front of the bars is ${M}${m}. Put it in with its sign.`], [k + 2 * m * d, `The distance from the middle is ${d}, not ${2 * d}.`], [k + d, `The distance ${d} is multiplied by ${M}${m} first.`], [m * d, `The ${sZ(k)} on the right side counts, too.`], [-a, WR], [d, "That is the distance from the middle to a circle."], [k + m * abs(c), `Put a number at a circle in for x. For x = ${sZ(c)}, the middle, the bars are 0.`],
  ], `The middle of the two circles is ${sZ(c)}, and the distance to each of them is ${d}. At a circle, both sides are equal: ${nb2(`${M}${m} ${X} ${d} + a = ${sZ(k)}`)}. So a = ${sZ(k)} + ${m * d} = ${sZ(a)}.`, { ...SI, ...g });
});

export const EXTRA1 = { sas, pri, cor, asr, mdr, sri, vos, wp2, tsl, atl, vb2, nos, vw3, emr, cno, csl, rme, rtw, sms, gms, wms, sts, gts, wig, sci, gsc, gci, sae, sai, gae, gai };

