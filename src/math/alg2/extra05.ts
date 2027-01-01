// Algebra 2 Topic 5: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg2/extra05.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Maker } from "./build";
import { ev, li, mu, near, type Pl, Q as Q0, sub, T, up, WR } from "./poly03";
import { N as N0, P as P0, sg, tl as tq, xh } from "./quad02";
import { fr } from "./rat04";
import { nearR, rad, RS, rt, sol, V } from "./rad05";
import { abs, BR, form, type Gen, gcd, half, imp, INF, isI, iv, M, nb, type NC, pm, pt, re, sZ, type TC, X, z } from "./shared";
import { exq, free, over, whole } from "./t05a";
import { at, bk, comp, fg, fgP, fn, I, ORDER, put, tables, TB, wh } from "./t05b";

const XL = "extra" as Parameters<Gen>[1];
const N = (r: Rnd, q: string, a: number, c: NC, why: string, o: Parameters<typeof N0>[6] = {}) => N0(r, XL, q, a, c, why, o), P = (r: Rnd, q: string, a: string, c: TC, why: string) => P0(r, XL, q, a, c, why), Q = (r: Rnd, q: string, a: string, c: TC, why: string, m: TC) => Q0(r, XL, q, a, c, why, m);
const mk = (f: (r: Rnd) => ReturnType<typeof N>): Maker => (r) => re(() => f(r));
const wr = (l: [number | undefined, string][]): NC => l.filter((c): c is [number, string] => c[0] !== undefined);

/** 5.1.1: n from an odd root, then a root of n² with one more factor */
const ri = mk((r) => {
  const [p, op, e, k, w] = pick(r, [[3, 0, 2, 4, 1], [5, 0, 2, 4, 2], [5, 0, 1, 3, 3], [5, 0, 4, 6, 1], [3, 1, 2, 4, 2], [3, 1, 3, 3, 3]]), b = int(r, 2, p === 5 ? 3 : 5), n = -(b ** p), m = b ** e, A = b ** w, u = op ? n * n * m : (n * n) / m, x = (v: number) => (op ? v * m : v / m);
  return N(r, `${nb(`${rt(p, "n")} = ${M}${b}`)}. ${wh(r, `${RS(k)}(n² ${op ? X : "÷"} ${m})`)}`, A, [[-A, "n is negative, but n² is positive."], [Math.round(Math.sqrt(u) * 1e4) / 1e4, `That is the square root. Here you need ${k} equal factors.`], [x(b * b), `${M}${b} is the root of n, not n.`], [b ** w * b, "Work out the number under the root once more."], [abs(n), "That is n without its sign. Go on with n²."]].filter(([v]) => isI(v as number)) as NC, `${nb(`n = (${M}${b})${exq(p)} = ${sZ(n)}`)}, and ${nb(`n² = ${sZ(n * n)}`)}. ${nb(`${sZ(n * n)} ${op ? X : "÷"} ${m} = ${sZ(u)}`)}, and ${nb(`${rt(k, u)} = ${A}`)}.`);
});
const POWS: [number, [number, number][]][] = [[64, [[2, 8], [3, 4], [6, 2]]], [729, [[2, 27], [3, 9], [6, 3]]], [256, [[2, 16], [4, 4]]], [81, [[2, 9], [4, 3]]], [625, [[2, 25], [4, 5]]], [1296, [[2, 36], [4, 6]]], [1024, [[2, 32], [5, 4]]], [4096, [[2, 64], [3, 16], [4, 8], [6, 4]]]];
/** 5.1.2: n from the root of a fraction, then another root with n below the line */
const rq = mk((r) => {
  const [n, l] = pick(r, POWS), [i, s] = pick(r, l), [j, w] = pick(r, l), q = int(r, 2, i > 4 ? 3 : i > 3 ? 5 : 10), t = int(r, 1, j > 4 ? 3 : j > 3 ? 5 : 10), Qd = q ** i, Tn = t ** j; if (i === j || gcd(s, q) > 1 || gcd(t, w) > 1) return undefined;
  return N(r, `${nb(`${RS(i)}(n/${sZ(Qd)}) = ${s}/${q}`)}. ${wh(r, `${RS(j)}(${sZ(Tn)}/n)`)}`, t / w, [[t / s, `${s} is the ${i === 2 ? "square root" : "root with the index " + i} of n. Now the index is ${j}.`], [w / t, "That is upside down."], [Tn / w, `Take the root of ${sZ(Tn)}, too.`], [t / n, `Take the root of n, too: n is ${sZ(n)}.`], [t / (w + 1), `${nb(`${w + 1}${exq(j)} = ${sZ((w + 1) ** j)}`)}, not ${sZ(n)}.`]], `${nb(`n = ${s}${exq(i)} = ${sZ(n)}`)}. Then ${nb(`${rt(j, Tn)} = ${t}`)} and ${nb(`${rt(j, n)} = ${w}`)}. So the value is ${nb(`${t}/${w}`)}.`, { below: false });
});
/** 5.1.3: a from one power, then another power of a */
const rx = mk((r) => {
  const [c, m] = pick(r, [[2, 6], [3, 6], [2, 4], [3, 4], [5, 4], [2, 8], [4, 6], [2, 12], [10, 4], [10, 6]] as [number, number][]), ds = [2, 3, 4, 6].filter((d) => m % d === 0), q = pick(r, ds), s = pick(r, ds), p = pick(r, [1, 2, 3, 5]), t = pick(r, [1, 2, 3]), v = c ** ((m * p) / q), w = c ** ((m * t) / s), a = c ** m; if (q === s || gcd(p, q) > 1 || gcd(t, s) > 1 || p === 1 || v > 1100 || w > 1000 || a > 1e6) return undefined;
  const E = (x: number, y: number) => `^(${x}/${y})`;
  return N(r, `a is positive, and ${nb(`a${E(p, q)} = ${sZ(v)}`)}. ${wh(r, nb(`a^(${M}${t}/${s})`))}`, 1 / w, [[w, `The minus sign in the exponent means 1 divided by ${nb(`a${E(t, s)}`)}.`], [-w, "The minus sign in the exponent does not make the value negative."], [1 / a, `That is 1 divided by a. Use the exponent ${t}/${s}, too.`], [1 / v, `${sZ(v)} is not a. First find a.`], [1 / (w * c), "Work out the root of a once more."]], `The root with the index ${q} of a is ${sZ(c ** (m / q))}, because ${nb(`${sZ(c ** (m / q))}${exq(p)} = ${sZ(v)}`)}. So ${nb(`a = ${sZ(c ** (m / q))}${exq(q)} = ${sZ(a)}`)}. Then ${nb(`${sZ(a)}${E(t, s)} = ${sZ(w)}`)}, and the value is ${nb(`1/${sZ(w)}`)}.`, { below: false });
});
/** 5.2.1: two roots with different indices as one root */
const mr = mk((r) => {
  const [i, j, k] = pick(r, [[2, 3, 6], [2, 3, 6], [2, 4, 4], [3, 6, 6], [2, 6, 6], [2, 8, 8]]), a = pick(r, [2, 3, 5, 6, 7]), b = pick(r, [2, 3, 4, 5, 6, 7, 10]), A = a ** (k / i), B = b ** (k / j), c = A * B; if (!free(j, b) || !free(k, c) || c > 3000 || [2, 3].some((d) => k % d === 0 && whole(d, c))) return undefined; const o = (n: number, m: number) => (n > 9 ? "" : rt(n, m));
  return V(r, XL, `${form(r, `Which single root is equal to ${nb(`${rt(i, a)} ${X} ${rt(j, b)}`)}?`, `Write ${nb(`${rt(i, a)} ${X} ${rt(j, b)}`)} as one root.`)}`, rt(k, c), [[o(k, a * b), "You can multiply the numbers only when both roots have the same index."], [o(i + j, a * b), "Do not add the indices. Write both roots with the same index."], [o(k, A + B), "The two powers are multiplied, not added."], [o(i, a * b), "You can multiply the numbers only when both roots have the same index."], [o(k, (a * b) ** (k / i)), `${b} needs its own exponent: ${nb(`${k} ÷ ${j} = ${k / j}`)}.`]], `Write both roots with the index ${k}. ${nb(`${rt(i, a)} = ${RS(k)}(${a}${k / i > 1 ? exq(k / i) : ""}) = ${rt(k, A)}`)}${k === j ? "" : ` and ${nb(`${rt(j, b)} = ${RS(k)}(${b}${exq(k / j)}) = ${rt(k, B)}`)}`}. Then ${nb(`${sZ(A)} ${X} ${sZ(B)} = ${sZ(c)}`)}.`, nearR(1, k, c));
});
/** 5.2.2: the number under the root, when the simplest form is given */
const qr = mk((r) => {
  const q = pick(r, [3, 3, 4]), n = pick(r, [2, 3, 4, 5, 6, 7, 9, 10, 11, 25]), [k, w] = over(q, n), d = int(r, 2, 9), c = d * w; if (!free(q, n) || n === k || whole(2, n) && q === 4) return undefined;
  return N(r, `n is a whole number, and ${nb(`${c}/${rt(q, "n")} = ${d}${rt(q, k)}`)}. ${form(r, "What is n?", "Find n.")}`, n, [[k, `${nb(`${c}/${rt(q, k)}`)} is not equal to ${nb(`${d}${rt(q, k)}`)}.`], [w, `${w} is ${rt(q, w ** q)}. Divide ${sZ(w ** q)} by ${sZ(k)}, too.`], [w ** q, `Divide ${sZ(w ** q)} by ${sZ(k)}, too.`], [c - d, `Divide ${c} by ${d}. Do not subtract.`], [w * k, `Write ${w} as a root first: ${nb(`${w} = ${rt(q, w ** q)}`)}.`]], `Divide by ${d}: ${nb(`${w}/${rt(q, "n")} = ${rt(q, k)}`)}. So ${nb(`${rt(q, "n")} ${X} ${rt(q, k)} = ${w} = ${rt(q, w ** q)}`)}, and ${nb(`n = ${sZ(w ** q)} ÷ ${sZ(k)} = ${n}`)}.`, { below: false });
});
/** 5.2.3: the perimeter from the area and one side */
const ar = mk((r) => {
  const m = pick(r, [2, 3, 5, 6, 7]), p = int(r, 2, 6), q = int(r, 2, 9), A = p * q * m, s = p * p * m; if (p === q) return undefined;
  return V(r, XL, `A rectangle has the area ${sZ(A)}, and one side has the length √${s}. ${form(r, "What is its perimeter in simplest form?", "Find its perimeter in simplest form.")}`, rad(2 * (p + q), 2, m), [[rad(p + q, 2, m), "That is only one long side and one short side. The perimeter has all four sides."], [rad(2 * p * q, 2, m), "Add the sides. Do not multiply them."], [rad(2 * (p + q), 2, 2 * m), "Add only the numbers in front of the roots. The number under the root stays."], [rad(q, 2, m), "That is only the other side."], [rad(p * p + q, 2, m), `${nb(`√${s} = ${p}√${m}`)}. Use this length two times.`]], `${nb(`√${s} = ${p}√${m}`)}. The other side is ${nb(`${sZ(A)}/(${p}√${m}) = ${q}√${m}`)}. The perimeter is ${nb(`2 ${X} ${p}√${m} + 2 ${X} ${q}√${m} = ${2 * (p + q)}√${m}`)}.`, nearR(2 * (p + q), 2, m));
});
/** 5.2.4: a long sum where almost everything cancels */
const cj = mk((r) => {
  const a = int(r, 1, 6), b = int(r, a + 1, 12), s = a * a, t = b * b, d = pick(r, [1, 1, 2, 3, 4, 5]), n = (t - s) / d, f = (x: number) => `1/(√${x} + √${x + d})`; if (!isI(n) || n < 5) return undefined;
  return N(r, `${form(r, "What is the value of this sum?", "Work out this sum.")} ${nb(`${f(s)} + ${f(s + d)} + … + ${f(t - d)}`)}`, (b - a) / d, [[(b + a) / d, "The conjugates have a minus sign, so you get a difference of two roots."], [(b - a) * d, `Each denominator becomes ${d}, so divide by ${d}.`], [n, `That is how many fractions there are. Their values are not 1.`], [d > 1 ? b - a : 1 / (a + b), d > 1 ? `Each denominator becomes ${d}, so divide by ${d}.` : "Do not add the denominators. Use the conjugate of each one."], [b / d, `√${s} does not cancel, either.`]], `With the conjugate, each fraction becomes a difference${d > 1 ? ` over ${d}` : ""}: the first one is ${nb(d > 1 ? `(√${s + d} − √${s})/${d}` : `√${s + d} − √${s}`)}. In the sum, all roots in the middle cancel. ${nb(d > 1 ? `(√${t} − √${s})/${d} = (${b} − ${a})/${d}` : `√${t} − √${s} = ${b} − ${a}`)}, and this is ${imp((b - a) / d)}.`, { below: false });
});
/** 5.2.5: a missing index, and then a missing exponent */
const vr = mk((r) => {
  const n = int(r, 3, 7), p = int(r, 2, 5), q = int(r, 2, 5), c = int(r, 1, n - 1), d = int(r, 1, n - 1), a = n * p + c, b = n * q + d; if (p === q && c === d) return undefined; const e = "^(1/n)";
  return N(r, `x and y are positive, and n and b are whole numbers. ${nb(`(${up(a)}y^(b))${e} = ${up(p)}${up(q, "y")}(${up(c)}${up(d, "y")})${e}`)}. ${form(r, "What is b?", "Find b.")}`, b, [[n, "That is n, the index of the root. Now use it for y."], [n * q, `The ${up(d, "y")} that stays under the root counts, too.`], [q + d, "Do not add the exponents. Each y outside comes from n equal factors inside."], [a * q, "First find n with the exponents of x."], [(a + c) / p * q + d, `The ${up(c)} stays inside, so take ${c} away from ${a}.`]], `Look at x: ${nb(`${p}n + ${c} = ${a}`)}, so n = ${n}. Then look at y: ${nb(`b = ${q} ${X} ${n} + ${d} = ${b}`)}.`, { below: false });
});
/** 5.3.1: a quadratic under the root */
const dr = mk((r) => {
  const h = z(r, 1, 6), R = int(r, 2, 9), k = z(r, 1, 9), s = sg(r), c = R * R - h * h, lo = s > 0 ? k : k - R, hi = s > 0 ? k + R : k, t = (a: number, b: number, v: number, w: number, o = false) => `Domain ${iv(a, o, b, o)}, range ${iv(v, o, w, o)}`, e = T([-1, 2 * h, c]); if (!c) return undefined;
  return P(r, `${nb(`f(x) = ${s < 0 ? M : ""}√(${e})${tq(k)}`)}. ${form(r, "What are the domain and the range of f?", "Find the domain and the range of f.")}`, t(h - R, h + R, lo, hi), [[`Domain ${iv(h - R, false, h + R, false)}, range ${s > 0 ? iv(k, false, INF, true) : iv(-INF, true, k, false)}`, `The number under the root has a greatest value, ${R * R}. So the values of f end, too.`], [t(-h - R, -h + R, lo, hi), "Look at the signs when you factor."], [t(h - R, h + R, s > 0 ? k : k - R * R, s > 0 ? k + R * R : k), `The greatest value under the root is ${R * R}, and its root is ${R}.`], [t(h - R, h + R, s > 0 ? k - R : k, s > 0 ? k : k + R), `The sign in front of the root is ${s > 0 ? "plus" : "minus"}.`], [t(h - R, h + R, lo, hi, true), `The end points belong to both. ${BR}`]], `${nb(`${e} = ${M}(${T([1, -(h - R)])})(${T([1, -(h + R)])})`.replace(/\(x\)/, "x"))} is not negative from ${sZ(h - R)} to ${sZ(h + R)}. In the middle, at x = ${sZ(h)}, it has its greatest value, ${R * R}. So the root goes from 0 to ${R}.`);
});
/** 5.4.1: two roots, so you square two times */
const se = mk((r) => {
  const s = sg(r), v = int(r, 1, 7), u = int(r, v + 1, 9), x = z(r, 1, 20), a = u * u - x, b = v * v - x, c = u + s * v, sw = s > 0 && half(r), [A, B] = sw ? [b, a] : [a, b]; if (!a || !b || c === 0 || abs(a) > 60 || abs(b) > 60) return undefined; const q = (n: number) => `√(${T([1, n])})`;
  const e = nb(`${q(A)} ${s < 0 ? M : "+"} ${q(B)} = ${c}`);
  return N(r, form(r, `Solve ${e}.`, `Which number solves ${e}?`), x, [[v, `That is the value of ${q(b)}. Square it, and find x.`], [v * v, `That is ${T([1, b])}. Now find x.`], [u * u, `That is ${T([1, a])}. Now find x.`], [-x, WR], [c * c - A, `The square of ${nb(`${q(A)} ${s < 0 ? M : "+"} ${q(B)}`)} has three terms. First leave one root alone.`]], `Leave one root alone, and square: ${nb(`${T([1, a])} = (${c} ${s < 0 ? "+" : M} ${q(b)})²`)}. This gives ${nb(`${q(b)} = ${v}`)}. Square again: ${nb(`${T([1, b])} = ${v * v}`)}, so x = ${sZ(x)}. Check: ${nb(`√${u * u} ${s < 0 ? M : "+"} √${v * v} = ${c}`)}.`);
});
/** 5.4.2: a quadratic equation in x^(1/n) */
const ep = mk((r) => {
  const n = pick(r, [3, 3, 5]), m = n === 3 ? 5 : 2, p = z(r, 1, m), q = z(r, 1, m), s = p + q, [a, b] = [p ** n, q ** n], e = (c: string) => `^(${c}/${n})`, f = (w: number) => (abs(w) === 1 ? "" : abs(w)); if (p === q || !s) return undefined; const E = nb(`x${e("2")} ${s > 0 ? M : "+"} ${f(s)}x${e("1")} ${pm(p * q)} = 0`);
  return P(r, form(r, `Solve ${E}.`, `What are the solutions of ${E}?`), sol(a, b), [[sol(p, q), `Those are the values of x${e("1")}. Take the ${n === 3 ? "cube" : "fifth power"}.`], [sol(-a, -b), "Look at the signs when you factor."], [sol(a), `There are two values of x${e("1")}: ${li([p, q])}.`], [sol(b), `There are two values of x${e("1")}: ${li([p, q])}.`], [sol(-p, -q), `Look at the signs, and take the ${n === 3 ? "cube" : "fifth power"} at the end.`]], `Write u for x${e("1")}: ${nb(`u² ${s > 0 ? M : "+"} ${f(s)}u ${pm(p * q)} = 0`)}, so ${nb(`(${T([1, -p], "u")})(${T([1, -q], "u")}) = 0`)}. So u is ${sZ(p)} or ${sZ(q)}, and ${nb(`x = u${exq(n)}`)} is ${sZ(a)} or ${sZ(b)}.`);
});
/** 5.5.1: the domain of a quotient with two zeros below the line */
const fo = mk((r) => {
  const h = z(r, 1, 8), both = r() < 0.4, p = h + int(r, 1, 7), q = both ? p + int(r, 1, 6) : h - int(r, 1, 7); if (!p || !q || p === -q) return undefined; const g = mu([1, -p], [1, -q]), D = (o: boolean, ...c: number[]) => { const l = [h, ...c, INF]; return l.slice(1).map((b, i) => iv(l[i], i > 0 || o, b, true)).join(" or "); }, zs = [p, q].sort((a, b) => a - b), A = both ? D(false, ...zs) : D(false, p);
  return P(r, `${nb(`f(x) = √(${T([1, -h])})`)} and ${fn("g", g)}. ${form(r, "What is the domain of f/g?", "Find the domain of f/g.")}`, A, [[D(false), `g(x) is 0 at x = ${sZ(p)}${both ? ` and at x = ${sZ(q)}` : ""}. You cannot divide by 0.`], [both ? D(false, zs[0]) : D(true, p), both ? `g(x) is 0 at x = ${sZ(zs[1])}, too.` : `f(x) may be 0. Only g(x) stands in the denominator.`], [both ? D(true, ...zs) : `${iv(-INF, true, q, true)} or ${iv(q, true, p, true)} or ${iv(p, true, INF, true)}`, both ? "f(x) may be 0. Only g(x) stands in the denominator." : "The number under the root cannot be negative."], [both ? D(false, zs[1]) : D(false, abs(p) === p && -p > h ? -p : p + 1), both ? `g(x) is 0 at x = ${sZ(zs[0])}, too.` : `Find the zeros of g once more.`]], `The root needs ${nb(`x ≥ ${sZ(h)}`)}. ${nb(`g(x) = (${T([1, -p])})(${T([1, -q])})`)} is 0 at ${sZ(p)} and at ${sZ(q)}. ${both ? "Both numbers are left out." : `So ${sZ(p)} is left out. ${sZ(q)} is not in the domain of the root, anyway.`}`);
});
/** 5.5.2: the outer function from f(g(x)) */
const c1 = mk((r) => {
  const a = pick(r, [1, 1, 2, -1]), f: Pl = [a, z(r, 0, 7), z(r, 1, 9)], g: Pl = [pick(r, [1, 1, 2, 3, -1]), z(r, 1, 5)], F = comp(f, g); if (F.length < 3 || F.some((c) => abs(c) > 90)) return undefined;
  return Q(r, `${fn("g", g)} and ${nb(`f(g(x)) = ${T(F)}`)}. ${form(r, "What is f(x)?", "Which function is f?")}`, T(f), [[T(comp(F, g)), "That puts g(x) in once more. Here you must take the step of g back."], [T([...f.slice(0, 2), -f[2]]), "Look at the sign of the last number."], [T([f[0], F[1], f[2]]), "The term with x changes, too."], [T(sub(F, g)), "f(g(x)) is not a sum. Do not subtract g(x)."], [T([f[0], -f[1] || 2, f[2]]), "Look at the sign of the term with x."]], `The term with x² must come from ${nb(`${put([a, 0, 0], T(g))} = ${T(mu([a], g, g))}`)}. Then ${nb(T(sub(F, mu([a], g, g))))} is left. ${f[1] ? `The term with x in it comes from ${f[1] === 1 ? T(g) : nb(`${put([f[1], 0], T(g))} = ${T(mu([f[1]], g))}`)}, and ${sZ(f[2])} is left at the end.` : "That is the number at the end of f."}`, near(f, r));
});
/** 5.5.3: f from f(f(x)) */
const c2 = mk((r) => {
  const a = int(r, 2, 7), b = z(r, 1, 9), R = b * (a + 1);
  return Q(r, `f is a linear function with a positive slope, and ${nb(`f(f(x)) = ${T([a * a, R])}`)}. ${form(r, "What is f(x)?", "Find f(x).")}`, T([a, b]), [[T([a, R]), `The number at the end is ${nb(`${a} ${X} b + b`)}, not b.`], isI(R / 2) ? [T([a, R / 2]), `The number at the end is ${nb(`${a} ${X} b + b`)}, so divide by ${a + 1}.`] : ["", ""], isI(R / a) ? [T([a, R / a]), `The number at the end is ${nb(`${a} ${X} b + b`)}, so divide by ${a + 1}.`] : ["", ""], [T([a, -b]), "Look at the sign of the last number."], [isI((a * a) / 2) ? T([(a * a) / 2, b]) : "", `The slope is multiplied by itself: it is ${a}, because ${nb(`${a}² = ${a * a}`)}.`]], `Write ${nb("f(x) = ax + b")}. Then ${nb("f(f(x)) = a(ax + b) + b = a²x + ab + b")}. So ${nb(`a² = ${a * a}`)} and a = ${a}. Then ${nb(`${a}b + b = ${sZ(R)}`)}, so b = ${sZ(b)}.`, near([a, b], r));
});
/** 5.5.4: a missing slope from one value, then another value */
const c3 = mk((r) => {
  const a = z(r, 2, 6), b = z(r, 1, 9), g: Pl = [z(r, 2, 5), z(r, 1, 9)], v = z(r, 0, 5), w = z(r, 0, 5), i = ev(g, v), R = a * i + b, sw = half(r), j = sw ? a * w + b : ev(g, w), A = sw ? ev(g, j) : a * j + b, e = sw ? `g(f(${sZ(w)}))` : `f(g(${sZ(w)}))`; if (v === w || !i || abs(i) < 2 || !j || abs(A) > 200 || R === A) return undefined;
  return N(r, `${nb(`f(x) = ax ${pm(b)}`)}, ${fn("g", g)}, and ${nb(`f(g(${sZ(v)})) = ${sZ(R)}`)}. ${wh(r, e)}`, A, [[a, "That is a. Now work out the value that is asked for."], [sw ? a * ev(g, w) + b : ev(g, a * w + b), `Look at the order in ${e}. ${ORDER}`], [j, `That is only ${sw ? "f" : "g"}(${sZ(w)}).`], [-A, WR], [R, `That is the value for x = ${sZ(v)}.`]], `${nb(`g(${sZ(v)}) = ${sZ(i)}`)}, so ${nb(`${sZ(i)}a ${pm(b)} = ${sZ(R)}`)}, and a = ${sZ(a)}. Then ${nb(`${sw ? "f" : "g"}(${sZ(w)}) = ${sZ(j)}`)}, and ${nb(`${e} = ${sZ(A)}`)}.`);
});
/** 5.5.5: where the two orders give the same value */
const c4 = mk((r) => {
  const one = r() < 0.4, f: Pl = one ? [1, z(r, 1, 6), z(r, 1, 9)] : [1, 0, z(r, 1, 12)], g: Pl = [one ? 1 : pick(r, [2, 3, -1, -2]), z(r, 1, 8)], a = comp(f, g), b = comp(g, f), d = sub(a, b); let x: number[];
  if (d.length === 2) x = [-d[1] / d[0]]; else if (d.length === 3) { const D = d[1] ** 2 - 4 * d[0] * d[2]; if (D <= 0) return undefined; x = [(-d[1] + Math.sqrt(D)) / (2 * d[0]), (-d[1] - Math.sqrt(D)) / (2 * d[0])]; } else return undefined; if (!x.every((v) => isI(v) && v)) return undefined;
  const A = sol(...x), k = d.reduce((p, c) => gcd(p, abs(c)), 0) * (d[0] < 0 ? -1 : 1), e = d.map((c) => c / k);
  return P(r, `${fg(f, g)}. ${form(r, "For which x is f(g(x)) = g(f(x))?", "Find every x with f(g(x)) = g(f(x)).")}`, A, [[sol(...x.map((v) => -v)), "Look at the signs at the end."], ["Every x", "The order matters: the two functions are not the same."], ["No solution", "Work out both functions, and put them equal."], ...(x.length > 1 ? ([[sol(x[0]), "The equation is quadratic. It has a second solution."], [sol(x[1]), "The equation is quadratic. It has a second solution."]] as TC) : ([[sol(x[0] + 1), "Solve the linear equation once more."], [sol(x[0] - 1), "Solve the linear equation once more."]] as TC))], `${nb(`f(g(x)) = ${T(a)}`)} and ${nb(`g(f(x)) = ${T(b)}`)}. Put them equal, and bring all terms to one side: ${nb(`${T(e)} = 0`)}. So x is ${x.length > 1 ? [...x].sort((p, q) => p - q).map(sZ).join(" or ") : sZ(x[0])}.`);
});
/** 5.6.1: a function that takes its own steps back */
const ii = mk((r) => {
  const c = int(r, 1, 6), d = z(r, 1, 9), b = z(r, 1, 12), A = -d; if (b * c === A * d || gcd(gcd(abs(b), c), abs(d)) > 1) return undefined;
  return N(r, `${nb(`f(x) = ${fr(`ax ${pm(b)}`, T([c, d]))}`)} is its own inverse: f(f(x)) = x. ${form(r, "What is a?", "Find a.")}`, A, [[d, `Look at the sign. a and ${sZ(d)} must be opposite numbers.`], [-c, `Switch x and y, and solve for y. The ${c} stays in the denominator.`], [b, `${sZ(b)} stays in the numerator. Switch x and y, and solve for y.`], [c, `${c} stays in the denominator. Switch x and y, and solve for y.`], [-b, `${sZ(b)} stays in the numerator. Switch x and y, and solve for y.`]], `Switch x and y: ${nb(`x(${T([c, d], "y")}) = ay ${pm(b)}`)}. Solve for y: ${nb(`y = ${fr(`${T([-d, 0])} ${pm(b)}`, `${T([c, 0])} ${M} a`)}`)}. This is f(x) again when a = ${sZ(A)}.`);
});
/** 5.6.2: back through two graphs */
const ig = mk((r) => {
  const t = fgP(r); if (!t) return undefined; const { f, g, pic } = t, [v, y] = pick(r, f.p), A = bk(g, y); if (A === undefined || A === v || A === y || v === y || !g.p.some(([, b]) => b === y)) return undefined;
  return N(r, `${form(r, "You see the graphs of f and g.", "The picture shows f and g.")} ${form(r, `For which x is ${nb(`f⁻¹(g(x)) = ${sZ(v)}`)}?`, `${nb(`f⁻¹(g(x)) = ${sZ(v)}`)}. What is x?`)}`, A, [[y, `That is g(x). Now look for this height on the graph of g.`], ...wr([[bk(f, v) === undefined ? undefined : bk(g, bk(f, v)!), `g(x) must be f(${sZ(v)}), not ${I("f", v)}.`], [at(g, y), `That is g(${sZ(y)}). But ${sZ(y)} is the height of g, not x.`], [at(g, v) === undefined ? undefined : bk(f, at(g, v)!), `That is f⁻¹(g(${sZ(v)})). Here ${sZ(v)} is the value at the end.`]]), [-A, WR]], `f⁻¹(g(x)) is ${sZ(v)}, so ${nb(`g(x) = f(${sZ(v)}) = ${sZ(y)}`)}. g has this height at x = ${sZ(A)}.`, { pic, ok: (w) => abs(w) < 6 });
});
/** 5.6.3: complete the square first */
const fi = mk((r) => {
  const h = z(r, 1, 8), k = z(r, 1, 12), right = half(r), s = right ? 1 : -1, S = (e: number, p: number, q: number) => nb(`${sZ(q)} ${e > 0 ? "+" : M} √(x${tq(-p)})`), c = h * h + k; if (abs(h) === abs(k) || !c) return undefined;
  return P(r, `${nb(`f(x) = ${T([1, -2 * h, c])}`)} for ${nb(`x ${right ? "≥" : "≤"} ${sZ(h)}`)}. ${wh(r, "f⁻¹(x)")}`, S(s, k, h), [[S(-s, k, h), `f is given for ${nb(`x ${right ? "≥" : "≤"} ${sZ(h)}`)}. So the values of the inverse are ${right ? "not less" : "not greater"} than ${sZ(h)}.`], [S(s, c, h), `Complete the square: ${nb(`${sZ(c)} ${M} ${h * h} = ${sZ(k)}`)}.`], [S(s, k, -h), "Look at the sign when you complete the square."], [S(s, -k, h), `The ${sZ(k)} at the end is taken back first: ${nb(`x${tq(-k)}`)}.`], [S(s, c, 2 * h), `Complete the square. Half of ${sZ(2 * h)} is ${sZ(h)}.`]], `${nb(`f(x) = ${xh(h)}²${tq(k)}`)}. Switch x and y: ${nb(`${xh(h, "y")}² = x${tq(-k)}`)}. Because of ${nb(`y ${right ? "≥" : "≤"} ${sZ(h)}`)}, only the ${right ? "positive" : "negative"} root counts.`);
});
/** 5.6.4: a graph and its inverse meet on the line y = x */
const gi = mk((r) => {
  const p = int(r, 2, 10), q = -int(r, 1, p - 1), a = p + q, b = -p * q;
  return P(r, `${nb(`f(x) = √(${T([a, b])})`)}. ${form(r, "At which point do the graphs of f and f⁻¹ meet?", "Where do the graphs of f and f⁻¹ meet?")}`, pt([p, p]), [[pt([q, q]), `x = ${sZ(q)} solves the squared equation, but a square root is never negative.`], [pt([p, q]), "The meeting point lies on the line y = x. So both numbers are equal."], [pt([0, 0]), `f(0) is √${b}, not 0.`], [pt([p * p, p]), `That makes the root ${p} only when ${p * p} is the number under the root. Solve f(x) = x.`], [pt([p + 1, p + 1]), "Solve f(x) = x once more."]], `The graphs are reflections over the line y = x, and f rises. So they meet on this line: ${nb(`√(${T([a, b])}) = x`)}. Square: ${nb(`${T([1, -a, -b])} = 0`)}, so x is ${p} or ${sZ(q)}. Only ${p} is right: ${nb(`√${p * p} = ${p}`)}.`);
});
/** 5.6.5: the inverse of a composition */
const it = mk((r) => {
  const t = tables(r), x = pick(r, t.xs), y = t.g.v(x)!, v = t.f.v(y); if (v === undefined || v === x || x === y || v === y) return undefined;
  return N(r, `${TB(r)} ${nb("h(x) = f(g(x))")}. ${wh(r, I("h", v))}`, x, [[y, `That is ${I("f", v)}. Take back g, too.`], ...wr([[t.f.i(t.g.i(v)), `That is ${nb(`f⁻¹(${I("g", v)})`)}. f is the last step of h, so take back f first.`], [t.f.v(t.g.v(v)), `That is h(${sZ(v)}). Look for the x with h(x) = ${sZ(v)}.`], [t.g.v(y), `The second step is ${I("g", y)}, not g(${sZ(y)}).`]])], `h(x) must be ${sZ(v)}. ${nb(`f(${sZ(y)}) = ${sZ(v)}`)}, so g(x) must be ${sZ(y)}. ${nb(`g(${sZ(x)}) = ${sZ(y)}`)}, so x = ${sZ(x)}.`, { pic: t.pic });
});
export const EXTRA05 = { ri, rq, rx, mr, qr, ar, cj, vr, dr, se, ep, fo, c1, c2, c3, c4, ii, ig, fi, gi, it };
