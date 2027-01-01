// Algebra 1 Topic 7: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra07.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, lin, type Maker, nb2, pm, pol, pZ, quad, sZ, whole, xn, xq } from "./build";
import { D, ex, gcd, half, M, re, u, X, z } from "./shared";
import { model, tiles2 } from "./pics";

const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
const L = (a: number, b: number, v = "x") => `(${lin(a, b, v)})`, nz = (c: [number, string][]) => c.filter(([v]) => v !== 0) as [number, string][];

/** 7.1.1: the degree with the same letter in two terms */
const pvo: Maker = mk((r) => {
  const p = int(r, 2, 7), q = int(r, 1, 9), s = int(r, 1, 6), k = int(r, 1, 12), A = k + p, B = q + k + s, E = Math.max(A, B), c = int(r, 2, 9), d = int(r, 2, 9) * (half(r) ? 1 : -1), up = (n: number) => (n === 1 ? "" : ex(n)); if (A === B) return undefined;
  return xn(r, `For which k does the polynomial ${c}a^(k)b${up(p)} ${pm(d)}a${up(q)}b^(k + ${s}) have the degree ${E}?`, k, [
    [A > B ? E - q - s : E - p, `Then the degree is ${Math.max(A > B ? E - q - s + p : E, A > B ? E : E - p + q + s)}. The term with the greater sum of exponents counts.`], [E - Math.max(p, s, q), "Add the exponents of both letters in each term."], [E, "The degree of a term is the sum of its exponents, not only k."], [A > B ? k + p : k + s, `That is ${A > B ? `k + ${p}` : `k + ${s}`}. The question asks for k.`], [(E * 2 - p - q - s) / 2, "Do not add the two terms. Only the greater degree counts."], [k + 1, "Then the degree is 1 too high."], [k - 1, "Then the degree is 1 too low."],
  ], `The degrees of the terms are ${nb2(`k + ${p}`)} and ${nb2(`k + ${q + s}`)}. The greater one is ${nb2(`k + ${Math.max(p, q + s)}`)}. So ${nb2(`k + ${Math.max(p, q + s)} = ${E}`)}, and k = ${k}.`, IN);
});
/** 7.1.2: a sum and a difference */
const asp: Maker = mk((r) => {
  const A = [z(r, 1, 9), z(r, 1, 9), z(r, 1, 12)], B = [z(r, 1, 9), z(r, 1, 9), z(r, 1, 12)], sm = A.map((a, i) => a + B[i]), df = A.map((a, i) => a - B[i]), q = (c: number[]) => quad(c[0], c[1], c[2]), f = half(r), W = f ? A : B, O = f ? B : A; if (sm.some((v) => !v) || df.some((v) => !v)) return undefined;
  return xq(r, `The sum of two polynomials is ${q(sm)}. The first one minus the second one is ${q(df)}. Which polynomial is the ${f ? "first" : "second"} one?`, q(W), [
    [q(O), `That is the ${f ? "second" : "first"} one.`], [q(W.map((v) => 2 * v)), "That is two times the polynomial. Divide every term by 2."], [q([W[0], 2 * W[1], 2 * W[2]]), "Divide every term by 2, not only the first one."], [q([W[0], W[1], O[2]]), "The last number belongs to the other polynomial."], [q([W[0], O[1], W[2]]), "The term with x belongs to the other polynomial."],
  ], `${f ? "Add" : "Subtract"} the two: (first + second) ${f ? "+" : M} (first ${M} second) is two times the ${f ? "first" : "second"} one. That gives ${q(W.map((v) => 2 * v))}. Divide by 2: ${q(W)}.`);
});
/** 7.1.3: two times one row minus the other one */
const ast: Maker = mk((r) => {
  const t = () => [z(r, 1, 2), z(r, 1, 3), z(r, 1, 4)], A = t(), B = t(), f = half(r), k = 2, W = A.map((a, i) => (f ? k * a - B[i] : a - k * B[i])), q = (c: number[]) => quad(c[0], c[1], c[2]); if (W.filter((v) => v).length < 3) return undefined;
  const g = (m: number, n: number) => A.map((a, i) => m * a + n * B[i]);
  return xq(r, f ? "Take the first row two times, and subtract the second row. Which polynomial is left?" : "Take the first row, and subtract the second row two times. Which polynomial is left?", q(W), [
    [q(f ? g(1, -1) : g(1, -1)), `The ${f ? "first" : "second"} row counts two times.`], [q(f ? g(2, 1) : g(1, 2)), "Subtract the second row: turn every tile over."], [q(W.map((v) => -v)), "The order is switched: start with the first row."], [q([W[0], W[1], A[2] - B[2]]), "The small squares count two times, too."], [q([W[0], f ? 2 * A[1] + B[1] : A[1] + 2 * B[1], W[2]]), "Look at the long tiles again. Turn every tile of the second row over."],
  ], `The rows show ${q(A)} and ${q(B)}. Two times the ${f ? "first" : "second"} one is ${q((f ? A : B).map((v) => 2 * v))}. Subtract every kind of tile: ${q(W)}.`, { pic: tiles2([A, B]) });
});
/** 7.1.4: a square with the same perimeter */
const per: Maker = mk((r) => {
  const a = int(r, 2, 9), c = int(r, 1, 9), b = z(r, 1, 12), d = z(r, 1, 12), U = u("meters", "feet"), sq = half(r); if ((a + c) % 2 || (b + d) % 2 || !(b + d) || a === c && b === d || a + b < 1 || c + d < 1) return undefined;
  if (sq) return xq(r, `A rectangle is ${L(a, b)} ${U} long and ${L(c, d)} ${U} wide. A square has the same perimeter. Which polynomial is the side of the square, in ${U}?`, lin((a + c) / 2, (b + d) / 2), [
    [lin(a + c, b + d), "That is length plus width, and it is two sides of the square."], [lin(2 * (a + c), 2 * (b + d)), "That is the perimeter. Divide it by 4."], [lin((a + c) / 2, b + d), "Divide both terms, also the number without x."], [lin(a + c, (b + d) / 2), "Divide both terms, also the one with x."], [lin((a + c) / 2, (b - d) / 2), `Look at the sign of ${abs(d)} when you add.`],
  ], `The perimeter is ${nb2(`2(${lin(a + c, b + d)}) = ${lin(2 * (a + c), 2 * (b + d))}`)}. A square has four equal sides, so divide by 4: ${lin((a + c) / 2, (b + d) / 2)}.`);
  if ((a + c) % 3 || (b + d) % 3) return undefined; const p = (2 * (a + c)) / 3, s = (2 * (b + d)) / 3;
  return xq(r, `A rectangle is ${L(a, b)} ${U} long and ${L(c, d)} ${U} wide. A triangle with three equal sides has the same perimeter. Which polynomial is one side of the triangle, in ${U}?`, lin(p, s), [
    [lin(3 * p, 3 * s), "That is the perimeter. Divide it by 3."], [lin(a + c, b + d), "That is only half of the perimeter."], [lin(p, 3 * s), "Divide both terms, also the number without x."], [lin(3 * p, s), "Divide both terms, also the one with x."], [lin((a + c) / 2, (b + d) / 2), "That is the side of a square. A triangle has three sides."],
  ], `The perimeter is ${nb2(`2(${lin(a + c, b + d)}) = ${lin(3 * p, 3 * s)}`)}. The triangle has three equal sides, so divide by 3: ${lin(p, s)}.`);
});
/** 7.2.1: the fourth part of an area model */
const mam: Maker = mk((r) => {
  const a = int(r, 1, 6), c = int(r, 1, 4), p = z(r, 1, 9), q = z(r, 1, 9), A = a * c, O = a * q, I = p * c, w = p * q; if (abs(O) === abs(I) || A === 1 || gcd(a, p) > 1 && half(r)) return undefined;
  return xn(r, `This is an area model of a product of two binomials. Its sides are missing. Which number is k?`, w, [
    [O + I, "That is the sum of the two parts with x."], [O * I, `That is ${sZ(O)} ${X} ${pZ(I)}. Divide it by the ${A} of the first part.`], [O * I * A, `Divide by ${A}. Do not multiply by it.`], [-w, WR], [(O * I) / a === w ? w + 1 : (O * I) / a, `Divide by all of the ${A}.`], [O - I, "Look at the rows and the columns: each part is a product of two sides."], [w + A, "Go from part to part: in each row, the numbers have the same quotient."],
  ], `In the first row, ${nb2(`${pol([O, "x"])}`)} is ${nb2(`${pol([A, "x²"])}`)} times a number divided by x. The second row has the same quotient. So ${nb2(`k ${D} ${pZ(I)} = ${sZ(O)} ${D} ${A}`)}, and k = ${sZ(O)} ${X} ${pZ(I)} ${D} ${A} = ${sZ(w)}.`, { ...SI, pic: model(["", ""], ["", ""], [[pol([A, "x²"]), pol([O, "x"])], [pol([I, "x"]), "k"]]) });
});
/** 7.2.2: one coefficient tells k, k tells another one */
const mpo: Maker = mk((r) => {
  const a = int(r, 1, 4), b = z(r, 1, 7), c = z(r, 1, 9), k = z(r, 1, 8), x1 = a * c + b * k, x2 = b + a * k; if (!x1 || !x2) return undefined; // (x² + kx + c)(ax + b)
  return xn(r, `In the product ${nb2(`(x² + kx ${pm(c)})(${lin(a, b)})`)}, the coefficient of x is ${sZ(x1)}. What is the coefficient of x²?`, x2, [
    [k, "That is k. Now find the two terms with x²."], [b, `That is only one of the two terms with x²: x² ${X} ${pZ(b)}.`], [a * k, `That is only one of the two terms with x²: kx times ${pol([a, "x"])}.`], [-x2, WR], [b + (a * (x1 + a * c)) / b, `The terms with x are ${pol([a * c, "x"])} and ${b === 1 ? "" : b === -1 ? M : sZ(b)}kx. Look at the signs.`], [b - a * k, "Look at the sign of k."], [x1, "That is the coefficient of x."],
  ], `The terms with x: ${nb2(`${b === 1 ? "" : b === -1 ? M : sZ(b)}k ${pm(a * c)} = ${sZ(x1)}`)}, so k = ${sZ(k)}. The terms with x² are ${nb2(pol([b, "x²"]))} and ${nb2(pol([a * k, "x²"]))}. So the coefficient is ${sZ(b)} + ${pZ(a * k)} = ${sZ(x2)}.`, SI);
});
/** 7.2.3: the number of tiles */
const mbt: Maker = mk((r) => {
  const a = int(r, 1, 4), c = int(r, 1, 4), p = int(r, 1, 7), q = int(r, 1, 7), s1 = half(r) ? 1 : -1, s2 = half(r) ? 1 : -1, N = (a + p) * (c + q), w = N - a * c - p * q; if (a * c === p * q) return undefined;
  return xn(r, `You build a rectangle for ${nb2(`${L(a, s1 * p)}${L(c, s2 * q)}`)} with algebra tiles. How many long tiles do you need inside it${s1 * s2 < 0 || s1 < 0 ? ", in both colors together" : ""}?`, w, [
    [N, "Those are all the tiles inside, also the squares."], [p * q, "Those are the small squares."], [a * c, "Those are the large squares."], [a + c, "Those are the long tiles at the two sides. Count the ones inside."], [a * q, "Those are the long tiles of one part only."], [p * c, "Those are the long tiles of one part only."], [abs(a * s2 * q + s1 * p * c), "That is the number after removing the zero pairs. The rectangle needs all of them."], [p + q, "Those are the small tiles at the two sides."],
  ], `There are two parts with long tiles. The ${a} x-tile${a > 1 ? "s" : ""} of one side meet${a > 1 ? "" : "s"} ${q} small one${q > 1 ? "s" : ""}: ${a} ${X} ${q} = ${a * q}. The ${p} small one${p > 1 ? "s" : ""} of that side meet${p > 1 ? "" : "s"} ${c} x-tile${c > 1 ? "s" : ""}: ${p} ${X} ${c} = ${p * c}. Together: ${a * q} + ${p * c} = ${w}.`, IN);
});
/** 7.2.4: the last number first, then the middle one */
const mbi: Maker = mk((r) => {
  const a = int(r, 1, 5), c = int(r, 1, 5), k = z(r, 1, 9), q = z(r, 2, 9), E = k * q, m = a * q + c * k; if (!m || a * c === 1 && half(r) || q === k) return undefined; const A = a * c;
  return xn(r, `For every x, ${nb2(`(${pol([a, "x"])} + k)${L(c, q)} = ${pol([A, "x²"])} + mx ${pm(E)}`)}. What is m?`, m, [
    [k, "That is k. Now work out the middle term."], [q + k, "The numbers in front of x count, too, when you multiply."], [a * q - c * k, `k is ${sZ(k)}. Look at its sign.`], [a * k + c * q, "The outer terms and the inner terms are multiplied. Here the wrong pairs are taken."], [a * q, "That is only one of the two middle products."], [c * k, "That is only one of the two middle products."], [-m, WR], [E - a * q, `The last number is k ${X} ${pZ(q)}. So divide to find k.`],
  ], `The last terms give ${nb2(`k ${X} ${pZ(q)} = ${sZ(E)}`)}, so k = ${sZ(k)}. The middle products are ${nb2(pol([a * q, "x"]))} and ${nb2(pol([c * k, "x"]))}. So m = ${sZ(a * q)} + ${pZ(c * k)} = ${sZ(m)}.`, SI);
});
/** 7.3.1: a difference of squares without solving a system */
const msp: Maker = mk((r) => {
  const x = int(r, 2, 20), y = z(r, 1, 15), s = x + y, d = x - y, E = x * x - y * y; if (!s || !d || s < 2 || abs(E) > 400 || d === 1) return undefined; const f = half(r);
  return xn(r, `${nb2(`x² ${M} y² = ${sZ(E)}`)} and ${nb2(f ? `x + y = ${sZ(s)}` : `x ${M} y = ${sZ(d)}`)}. What is x?`, x, [
    [f ? d : s, `That is ${f ? `x ${M} y` : "x + y"}.`], [y, "That is y."], [s + d, "That is two times x."], [f ? E - s : E - d, `(x + y)(x ${M} y) is a product. So divide ${sZ(E)}, do not subtract.`], [E / 2, "Use (x + y)(x " + M + " y) first."], [abs(E) ** 0.5, `x² ${M} y² is not (x ${M} y)².`], [x + 1, `Test it: then y is not a number that fits both equations.`], [x - 1, `Test it: then y is not a number that fits both equations.`],
  ], `${nb2(`x² ${M} y² = (x + y)(x ${M} y)`)}. So ${nb2(f ? `x ${M} y = ${sZ(E)} ${D} ${sZ(s)} = ${sZ(d)}` : `x + y = ${sZ(E)} ${D} ${sZ(d)} = ${sZ(s)}`)}. Add the two equations: ${nb2(`2x = ${sZ(s)} + ${pZ(d)} = ${sZ(s + d)}`)}. So x = ${x}.`, IN);
});
/** 7.3.2: a square becomes a rectangle */
const mar: Maker = mk((r) => {
  const a = int(r, 2, 15), b = int(r, 1, a - 1), e = half(r) ? 0 : int(r, 1, 30) * (half(r) ? 1 : -1), x = (a * b + e) / (a - b), U = u("meters", "feet"), o = pick(r, ["playground", "garden", "parking lot", "hall floor"]); if (!whole(x) || x <= b + 2 || x > u(40, 90) || x === a) return undefined;
  return xn(r, `One side of a square ${o} gets ${a} ${U} longer, and the other one ${b} ${b === 1 ? u("meter", "foot") : U} shorter. The area ${e ? `gets ${abs(e)} square ${abs(e) === 1 ? u("meter", "foot") : U} ${e > 0 ? "larger" : "smaller"}` : "stays the same"}. How long was a side of the square, in ${U}?`, x, [
    [x + a, "That is the new long side."], [x - b, "That is the new short side."], [a * b, `Divide by the number in front of x, ${a - b}, too.`], [(a * b + e) / (a + b), `The middle terms are ${a}x and ${M}${b === 1 ? "" : b}x, so together ${a - b === 1 ? "x" : `${a - b}x`}.`], [x * x, "That is the area of the square."], [x + 1, `Test it: the two areas are ${sZ((x + 1) ** 2)} and ${sZ((x + 1 + a) * (x + 1 - b))}.`], [x - 1, `Test it: the two areas are ${sZ((x - 1) ** 2)} and ${sZ((x - 1 + a) * (x - 1 - b))}.`],
  ].filter(([v]) => v !== x) as [number, string][], `The new area is ${nb2(`(x + ${a})(x ${M} ${b}) = ${quad(1, a - b, -a * b)}`)}. Compare it with x²: ${nb2(`${lin(a - b, -a * b)} = ${sZ(e)}`)}. So ${a - b === 1 ? "" : `${nb2(`${a - b}x = ${sZ(a * b + e)}`)} and `}x = ${x}.`, IN);
});
/** 7.4.1: which number fits the GCF */
const gcm: Maker = mk((r) => {
  const g = int(r, 2, 15), m = pick(r, [4, 6, 8, 9, 10, 12]), N = g * m, t = int(r, 2, 9), K = g * t, lo = Math.floor((K - 1) / 10) * 10, hi = lo + 10 * int(r, 1, 3); if (gcd(t, m) > 1 || N > 180 || lo < 10) return undefined; const all = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((k) => gcd(k, N) === g); if (all.length !== 1 || all[0] !== K) return undefined;
  const p = int(r, 2, 6), q = int(r, 1, 6), e = (n: number) => (n === 1 ? "" : ex(n)), lw = Math.min(p, q); if (p === q) return undefined;
  const mu = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((k) => k % g === 0 && k !== K).map((k): [number, string] => [k, `The greatest common factor of ${N} and ${k} is ${gcd(k, N)}, not ${g}.`]);
  return xn(r, `The greatest common factor (GCF) of ${N}n${e(p)} and kn${e(q)} is ${g}n${e(lw)}. k is a whole number from ${lo} to ${hi}. What is k?`, K, [
    ...mu, [t, `k is ${t} times ${g}.`], [K + 1, `${g} must divide k.`], [K - 1, `${g} must divide k.`], [K + 2, `The greatest common factor of ${N} and ${K + 2} is ${gcd(K + 2, N)}, not ${g}.`], [K - 2, `The greatest common factor of ${N} and ${K - 2} is ${gcd(K - 2, N)}, not ${g}.`],
  ], `${g} divides k, so k is ${mu.length ? `one of ${[...mu.map(([k]) => k as number), K].sort((a, b) => a - b).join(", ")}` : `${K}, the only multiple of ${g} from ${lo} to ${hi}`}. ${N} is ${g} ${X} ${m}, and ${K} is ${g} ${X} ${t}. ${m} and ${t} have no common factor${mu.length ? `, but for the others, the greatest common factor is larger` : ""}.`, IN);
});
/** 7.4.2: two missing numbers behind the GCF */
const fom: Maker = mk((r) => {
  const g = int(r, 2, 9), m = int(r, 2, 9), a = z(r, 1, 9), b = z(r, 2, 9), e = int(r, 1, 3), k = g * b, t = k + m; if (gcd(gcd(m, a), b) > 1 || !t) return undefined; const p = (n: number) => (n === 0 ? "" : n === 1 ? "x" : `x${ex(n)}`);
  return xn(r, `For every x, ${nb2(`${g * m}${p(e + 2)} ${pm(g * a, p(e + 1))} + k${p(e)}`)} = ${nb2(`${g}${p(e)}(mx² ${pm(a, "x")} ${pm(b)})`)}. What is k + m?`, t, [
    [k, "That is only k."], [m, "That is only m."], [b + m, `k is ${g} times ${sZ(b)}.`], [k + g * m, `That is k + ${g * m}. Divide ${g * m} by ${g} to get m.`], [k - m, "That is k minus m."], [-k + m, `Look at the sign of k: ${g} ${X} ${pZ(b)} = ${sZ(k)}.`], [k + g * m - g, `m is ${g * m} divided by ${g}. Do not subtract.`],
  ], `The first terms: ${nb2(`${g}m = ${g * m}`)}, so m = ${m}. The last terms: k = ${g} ${X} ${pZ(b)} = ${sZ(k)}. So k + m = ${sZ(k)} + ${m} = ${sZ(t)}.`, SI);
});
/** 7.5.1: one factor is known */
const fq1: Maker = mk((r) => {
  const p = z(r, 2, 15), q = z(r, 1, 15), C = p * q, k = p + q, v = pick(r, ["x", "n", "a"]); if (!k || p === q) return undefined;
  return xn(r, `${nb2(`(${lin(1, p, v)})`)} is a factor of ${nb2(`${v}² + k${v} ${pm(C)}`)}. What is k?`, k, [
    [q, "That is the number in the other factor."], [p, "That is the number in the factor that you know."], [q - p, "Add the two numbers. Do not subtract them."], [p - q, `The product must be ${sZ(C)}. Look at the sign of the other number.`], [-k, WR], [C - p, `The product is ${sZ(C)}, so divide by ${sZ(p)}. Do not subtract it.`], [C / abs(p) + abs(p), "Look at the signs of both numbers."], [k + 1, `Multiply back: the last term or the middle term does not fit.`],
  ], `The two numbers have the product ${sZ(C)}. One is ${sZ(p)}, so the other one is ${sZ(C)} ${D} ${pZ(p)} = ${sZ(q)}. Their sum is k = ${sZ(p)} + ${pZ(q)} = ${sZ(k)}.`, SI);
});
/** 7.6.1: one factor is known, with a number in front */
const fqa: Maker = mk((r) => {
  const a = int(r, 2, 6), p = z(r, 1, 9), c = int(r, 1, 6), q = z(r, 1, 9), A = a * c, C = p * q, k = a * q + c * p; if (!k || gcd(a, p) > 1 || gcd(c, q) > 1 || a === c && p === q) return undefined;
  return xn(r, `${nb2(L(a, p))} is a factor of ${nb2(`${A}x² + kx ${pm(C)}`)}. What is k?`, k, [
    [q + p, "The numbers in front of x count, too, when you multiply."], [a * p + c * q, "The outer terms and the inner terms are multiplied. Here the wrong pairs are taken."], [a * q, "That is only one of the two middle products."], [c * p, "That is only one of the two middle products."], [a * q - c * p, "Look at the signs of the two middle products."], [-k, WR], [q, `That is the number in the other factor, ${L(c, q)}.`], [k + 1, "Multiply your two factors, and compare the middle term."],
  ], `The other factor starts with ${nb2(`${A}x² ${D} ${a}x = ${pol([c, "x"])}`)}, and it ends with ${sZ(C)} ${D} ${pZ(p)} = ${sZ(q)}. So it is ${L(c, q)}. The middle products are ${nb2(pol([a * q, "x"]))} and ${nb2(pol([c * p, "x"]))}: k = ${sZ(a * q)} + ${pZ(c * p)} = ${sZ(k)}.`, SI);
});
/** 7.6.2: the number that makes grouping possible */
const fgr: Maker = mk((r) => {
  const a = int(r, 1, 5), b = z(r, 1, 9), p = z(r, 2, 9), v = pick(r, ["x", "n", "t"]), w = half(r); if (gcd(a, b) > 1) return undefined; // (ax + b)(x² + p): w: k is the number without x, else the one of x²
  const P = a * p, E = b * p, k = w ? E : b, t = w ? pol([a, `${v}³`], [b, `${v}²`], [P, v]) + "\u00a0+\u00a0k" : `${pol([a, `${v}³`])}\u00a0+\u00a0k${v}²\u00a0${pm(P, v)}\u00a0${pm(E)}`;
  return xn(r, `The polynomial ${nb2(t)} can be factored by grouping, and both groups have the same binomial in parentheses. Which number is k?`, k, [
    [p, `That is the factor in front of the second group.`], [w ? b : E, w ? "That is the last number of the first group. The second group is a multiple of it." : "That is the last number of the second group. Divide it by the factor in front of that group."], [-k, WR], [w ? P * b : (E * 1) / P, w ? `The factor in front of the second group is ${sZ(p)}, not ${sZ(P)}.` : `The factor in front of the second group is ${sZ(p)}, not ${sZ(P)}.`], [w ? P + b : E - p, "The second group is a multiple of the first parentheses, so multiply or divide."], [k + 1, "Then the two groups have different parentheses."], [k - 1, "Then the two groups have different parentheses."],
  ], w ? `The first group is ${nb2(`${v}²(${lin(a, b, v)})`)}. The second group must have the same parentheses. ${pol([P, v])} is ${sZ(p)} times ${pol([a, v])}. So k = ${sZ(p)} ${X} ${pZ(b)} = ${sZ(E)}.` : `${pol([a, `${v}³`])} gives ${nb2(`${v}²(${pol([a, v])} + k)`)}. In the second group, ${pol([P, v])} is ${sZ(p)} times ${pol([a, v])}. So ${nb2(`${sZ(p)}k = ${sZ(E)}`)}, and k = ${sZ(b)}.`, SI);
});
/** 7.6.3: from loose tiles to a perimeter */
const fqt: Maker = mk((r) => {
  const a = int(r, 1, 3), p = int(r, 1, 6), q = int(r, 1, 6), A = a, B = a * q + p, C = p * q; if (gcd(a, p) > 1 || B > 13 || C > 12) return undefined; const P = (m: number, n: number) => lin(m, n);
  return xq(r, `All these tiles make one rectangle. Which polynomial is its perimeter?`, P(2 * (a + 1), 2 * (p + q)), [
    [P(a + 1, p + q), "That is one length and one width. Take two of each."], [quad(A, B, C), "That is the area. Find the two sides, and go once around."], [P(2 * (A + 1), 2 * (C + 1)), `Then the sides would be ${P(a, C)} and x + 1. These sides need ${a + C} long tiles.`], [P(2 * (a + 1), 2 * B), `${B} is the number of long tiles, not the sum of the two numbers at the sides.`], [P(2 * (a + 1), p + q), "Double both terms, also the number without x."], [P(2 * (a + 1), 2 * (p + q) + 2), "Count the small tiles at the two sides again."],
  ], `The tiles show ${nb2(quad(A, B, C))}. The sides are ${nb2(P(a, p))} and ${nb2(P(1, q))}, because their product has ${B} long tiles and ${C} small one${C > 1 ? "s" : ""}. Once around: ${nb2(`2(${P(a + 1, p + q)}) = ${P(2 * (a + 1), 2 * (p + q))}`)}.`, { pic: tiles2([[A, B, C]]) });
});
/** 7.7.1: the first number of a perfect square */
const fsp: Maker = mk((r) => {
  const a = int(r, 2, 15), b = int(r, 2, 15) * (half(r) ? 1 : -1), m = 2 * a * b, v = pick(r, ["x", "n", "y"]); if (gcd(a, b) > 1 || a === abs(b) || a * a === abs(m) / 2) return undefined;
  return xn(r, `${nb2(`k${v}² ${pm(m, v)} ${pm(b * b)}`)} is the square of a binomial. Which number is k?`, a * a, [
    [a, `That is the square root of k.`], [4 * a * a, `The middle term has the product two times. So take half of ${abs(m)} first.`], [abs(m) / 2, `That is half of ${abs(m)}. Divide it by ${abs(b)}, too.`], [2 * a, `That is ${abs(m)} ${D} ${abs(b)}. Take half of it, and square it.`], [(a + 1) ** 2, `Test it: the middle term would be ${pol([2 * (a + 1) * b, v])}.`], [(a - 1) ** 2, `Test it: the middle term would be ${pol([2 * (a - 1) * b, v])}.`], [b * b, "That is the last number."],
  ].filter(([n]) => n !== 0) as [number, string][], `The square root of ${b * b} is ${abs(b)}. The middle term is two times the product of the roots: ${abs(m)} ${D} 2 ${D} ${abs(b)} = ${a}. So the first root is ${a}${v}, and k = ${a}² = ${a * a}. It is ${nb2(`(${lin(a, b, v)})²`)}.`, IN);
});
/** 7.7.2: completely factored, and then compared */
const fpo: Maker = mk((r) => {
  const g = int(r, 2, 6), m = z(r, 1, 9), n = z(r, 1, 9), e = int(r, 1, 2), s = m + n, p = m * n, d = m - n, x = (k: number) => (k === 1 ? "x" : `x${ex(k)}`); if (m <= n || abs(g * p) > 400) return undefined;
  return xn(r, `${nb2(pol([g, x(e + 2)], [g * s, x(e + 1)], [g * p, x(e)]))} is the same as ${nb2(`${g}${x(e)}(x + m)(x + n)`)}, and m is greater than n. What is ${nb2(`m ${M} n`)}?`, d, nz([
    [s, `That is m + n.`], [p, "That is m times n."], [m, "That is only m."], [n, "That is only n."], [g * s, `Take ${g}${x(e)} out first. Then the sum of m and n is ${sZ(s)}.`], [abs(abs(m) - abs(n)), `m is ${sZ(m)} and n is ${sZ(n)}. Look at the signs.`], [abs(m) + abs(n), `m is ${sZ(m)} and n is ${sZ(n)}. Look at the signs.`], [-d, "m is the greater number, so the difference is positive."], [d + 1, "Multiply back to test your m and n."],
  ]).filter(([v]) => v !== d), `Take ${g}${x(e)} out: ${nb2(quad(1, s, p))} is left. Two numbers with the product ${sZ(p)} and the sum ${sZ(s)} are ${sZ(m)} and ${sZ(n)}. So ${nb2(`m ${M} n = ${sZ(m)} ${M} ${pZ(n)} = ${d}`)}.`, SI);
});
export const EXTRA7 = { pvo, asp, ast, per, mam, mpo, mbt, mbi, msp, mar, gcm, fom, fq1, fqa, fgr, fqt, fsp, fpo };
