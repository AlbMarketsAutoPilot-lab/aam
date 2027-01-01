// Algebra 2 Topic 2: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg2/extra02.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Maker } from "./build";
import { type C2, cq, cx, E0, mul, N as N0, P as P0, pc, pic, qv, sg, ST, VT } from "./quad02";
import { abs, form, type Gen, half, imp, isI, lin, M, nb, type NC, pm, pt, pZ, re, sZ, type TC, u, usd, X, type XY, z } from "./shared";

const WR = "The number is right, but its sign is wrong.", XL = "extra" as Parameters<Gen>[1];
const N = (r: Rnd, q: string, a: number, c: NC, why: string, o: Parameters<typeof N0>[6] = {}) => N0(r, XL, q, a, c, why, o), P = (r: Rnd, q: string, a: string, c: TC, why: string, x: Parameters<typeof P0>[6] = {}) => P0(r, XL, q, a, c, why, x);
const mk = (f: (r: Rnd) => ReturnType<typeof N>): Maker => (r) => re(() => f(r));
/** a fraction or whole number in a calculation, in parentheses when it is negative */
const pF = (v: number) => (v < 0 ? `(${imp(v)})` : imp(v));
const F = (e: string, f = "f") => nb(`${f}(x) = ${e}`), me = () => u("meters", "feet"), LG = (a: number) => (a > 0 ? "least" : "greatest");

/** 2.1.1: a reflection over a line that is not the x-axis */
const tp = mk((r) => {
  const a = pick(r, [2, 3, -2, -3]), h = z(r, 1, 7), k = z(r, 1, 9), c = z(r, 1, 9), d = z(r, 1, 3), t = h + d, v = qv(a, h, k, t), A = 2 * c - v; if (!t || !A || c === k || abs(A) > 60) return undefined;
  return N(r, `The graph of ${F(VT(a, h, k))} is reflected over the line y = ${sZ(c)}. The new graph belongs to g. ${form(r, `What is g(${sZ(t)})?`, `Find g(${sZ(t)}).`)}`, A, [
    [v, `That is f(${sZ(t)}). Now reflect this height.`], [-v, `That is the reflection over the x-axis. Here the line is y = ${sZ(c)}.`], [c - v, `That is the distance from f(${sZ(t)}) to the line. Go the same way once more.`], [2 * c + v, "Look at the sign of the height before you reflect it."], [2 * k - v, `That is the reflection over y = ${sZ(k)}, a line through the vertex.`], [-A, WR],
  ], `f(${sZ(t)}) = ${nb(`${sZ(a)} ${X} ${d * d} ${pm(k)} = ${sZ(v)}`)}. The line is in the middle between both heights, so they add up to ${nb(`2 ${X} ${pZ(c)} = ${sZ(2 * c)}`)}. g(${sZ(t)}) = ${nb(`${sZ(2 * c)} ${M} ${pZ(v)} = ${sZ(A)}`)}.`);
});
/** 2.1.2: for which height are the two points a given distance apart? */
const qg = mk((r) => {
  const a = pick(r, [1, -1, 2, -2, 1 / 2, -1 / 2]), h = z(r, 1, 3), k = z(r, 1, 4), w = int(r, 3, 9) * (isI(a) ? 1 : 2), A = k + a * w * w, d = isI(a) ? 1 : 2, p: XY = [h + d, qv(a, h, k, h + d)], g = pic(a, h, k, [[h, k], p]); if (!g || !A || abs(A) > 200) return undefined;
  return N(r, `The graph shows a quadratic function f. For a number c, the equation f(x) = c has two solutions that are ${2 * w} apart. ${form(r, "What is c?", "Find c.")}`, A, [
    [k + a * 4 * w * w, `The two solutions are ${2 * w} apart, so each is only ${w} away from the axis.`], [a * w * w, `Then add the height of the vertex, ${sZ(k)}.`], [k + Math.sign(a) * w * w, `The number in front of the square is not ${sZ(Math.sign(a))}. Look at the second point.`], [k + a * 2 * w, `Square the distance ${w}, do not double it.`], [k - a * w * w, `The parabola opens ${a > 0 ? "up" : "down"}.`], [-A, WR],
  ], `The solutions lie ${w} left and ${w} right of the axis x = ${sZ(h)}. The vertex is ${pt([h, k])}, and ${d} beside it the height changes by ${imp(a * d * d)}, so a = ${imp(a)}. c = ${nb(`${pF(a)} ${X} ${w * w} ${pm(k)} = ${sZ(A)}`)}.`, { int: true, pic: g.pic });
});
/** 2.1.3: how high can a load of a given width be? */
const vp = mk((r) => {
  const us = half(r), s = us ? int(r, 4, 20) : int(r, 2, 10), n = int(r, 2, 5), m = int(r, 1, n - 1), H = int(r, 1, 9) * n * n, S = s * n, w = s * m, A = H * (1 - (m * m) / (n * n)), L = u([4, 30], [10, 90]), [lo, hi] = L as number[], [what, one] = pick(r, [["boat", "under a bridge"], ["truck", "through a tunnel"], ["parade float", "through a stone arch"]]); if (S > hi / 2 || 2 * w < lo / 2 || H > 1.6 * S || H < S / 3 || H > u(20, 60)) return undefined; const T = (v: number) => `${v} ${u("m", "ft")}`;
  return N(r, `A ${what} goes ${one}, exactly in the middle. The opening is a parabola: ${2 * S} ${me()} wide at the bottom and ${H} ${me()} high in the middle. The ${what} has the shape of a box and is ${2 * w} ${me()} wide. ${form(r, "How high can it be at most?", "What is its greatest possible height?")}`, A, [
    [H - A, `That is how far the arch has come down there. Take it away from ${H}.`], [H * (1 - m / n), "The arch is no triangle. The distance from the middle is squared."], [n > 2 * m ? H * (1 - (4 * m * m) / (n * n)) : NaN, `Half of the ${what} is on each side of the middle: ${w} ${me()}.`], [H, `That is the height in the middle. The corners of the ${what} are lower under the arch.`], [H * (1 - (m * m) / (4 * n * n)), `From the middle to the end of the opening, it is ${S} ${me()}, not ${2 * S}.`],
  ], `Put the vertex at (0, ${H}). The ends are at x = ${S} and x = ${M}${S}, so ${nb(`a = ${M}${H}/${S * S}`)}${H > 1 && S * S % H === 0 ? ` = ${nb(`${M}1/${(S * S) / H}`)}` : ""}. The corners of the ${what} are at x = ${w} and x = ${M}${w}. There the arch has the height ${nb(`${H} ${M} ${H} ${X} ${w * w}/${S * S} = ${A}`)}.`, { f: (v) => `${imp(v)} ${v === 1 ? u("meter", "foot") : me()}`, int: true, below: false, pic: { kind: "arch", w: T(2 * S), h: T(H), load: T(2 * w) } });
});
/** 2.2.1: the income when the price goes up */
const qe = mk((r) => {
  const n = int(r, 2, 10), p = int(r, 4, 30), x = int(r, 2, 12), m = p + 2 * x, n0 = n * m, A = n * (p + x) ** 2, [w, s] = pick(r, [["theater", "tickets"], ["bakery", "cakes"], ["sports club", "T-shirts"], ["garden shop", "roses in pots"]]); if (n0 > 500) return undefined;
  return N(r, `A ${w} sells ${n0} ${s} a week at a price of ${usd(p)}. For every ${usd(1)} that the price goes up, it sells ${n} fewer. ${form(r, "What is the greatest amount that it can take in per week?", "How much can it take in per week at the best price?")}`, A, [
    [n0 * p, "That is the amount at the old price."], [n0 * (p + x), `At the higher price, it sells fewer ${s}.`], [A + n * x, "Work out both parts again: the new price and the new number."], [x, "That is how much the price goes up. Now work out the amount."], [n * (p + x), `That is the number of ${s}. Multiply it by the price.`], [n * (m ** 2) / 4, `The price starts at ${usd(p)}, not at 0.`],
  ], `After x price steps, the amount is ${nb(`(${p} + x)(${n0} ${M} ${n}x)`)}. Its zeros are ${M}${p} and ${m}, so the vertex is in the middle, at x = ${x}. The best price is ${usd(p + x)}, for ${n * (p + x)} ${s}: ${usd(A)}.`, { f: usd, int: true });
});
/** 2.2.2: a line through the vertex and another point of the parabola */
const gv = mk((r) => {
  const a = pick(r, [1, 2, 3, -1, -2, -3]), h = z(r, 1, 6), k = z(r, 1, 15), d = z(r, 1, 5), t = h + d, y = qv(a, h, k, t), m = a * d, A = k - m * h; if (!t || !A || abs(d) === 1 && half(r) || A === k || abs(y) > 60) return undefined;
  return N(r, `A line goes through the vertex of the graph of ${F(VT(a, h, k))} and through its point with x = ${sZ(t)}. ${form(r, "At which height does the line meet the y-axis?", "What is the y-intercept of the line?")}`, A, [
    [a * h * h + k, "That is where the parabola meets the y-axis, not the line."], [k + m * h, `From the vertex to the y-axis, x changes by ${sZ(-h)}. Look at the sign.`], [m, "That is the slope of the line."], [y, `That is the height at x = ${sZ(t)}.`], [k - a * d * d * h, `Divide the change of the height, ${sZ(y - k)}, by the change of x, ${sZ(d)}.`], [-A, WR],
  ], `The vertex is ${pt([h, k])}, and the other point is ${pt([t, y])}. The slope is ${nb(`${sZ(y - k)} ÷ ${pZ(d)} = ${sZ(m)}`)}. From ${pt([h, k])}: ${nb(`b = ${sZ(k)} ${M} ${pZ(m)} ${X} ${pZ(h)} = ${sZ(A)}`)}.`);
});
/** 2.2.3: three values in a row give the vertex */
const tp3 = mk((r) => {
  const a = pick(r, [1, 2, 3, -1, -2, -3]), h = z(r, 1, 9), k = z(r, 1, 30), p = int(r, -4, 5), v = [0, 1, 2].map((i) => qv(a, h, k, p + i)); if (h >= p - 1 && h <= p + 3 || v.some((y) => abs(y) > 150 || y === 0)) return undefined; const b = -2 * a * h, c = a * h * h + k;
  return N(r, `f is a quadratic function. ${nb(`f(${sZ(p)}) = ${sZ(v[0])}`)}, ${nb(`f(${sZ(p + 1)}) = ${sZ(v[1])}`)} and ${nb(`f(${sZ(p + 2)}) = ${sZ(v[2])}`)}. ${form(r, `What is the ${LG(a)} value of f?`, `Find the ${LG(a)} value of f.`)}`, k, [
    [a > 0 ? Math.min(...v) : Math.max(...v), "The vertex is not one of these three points."], [h, "That is the x-value of the vertex. Put it into the rule."], [c, "That is f(0)."], [-k, WR], [k + a, `That is the height 1 beside the vertex.`], [k - a, `The parabola does not go beyond its vertex.`],
  ], `The three points give f(x) = ${ST(a, b, c)}: the heights change by ${sZ(v[1] - v[0])} and then by ${sZ(v[2] - v[1])}, so 2a = ${sZ(2 * a)}. The vertex is at x = ${M}b/(2a) = ${sZ(h)}, and f(${sZ(h)}) = ${sZ(k)}.`, { int: true });
});
/** 2.2.4: the vertex lies on a line */
const gq = mk((r) => {
  const t = int(r, 2, 9), m = int(r, -5, t - 1), c = z(r, 1, 30), n = c + t * (m - t); if (!m || !n || abs(n) > 99) return undefined;
  return N(r, `The vertex of the graph of ${nb(`y = x² + bx ${pm(c)}`)} lies on the line ${nb(`y = ${lin(m, n)}`)}, and b is positive. ${form(r, "What is b?", "Find b.")}`, 2 * t, [
    [t, "The vertex is at x = −b/2. So b is twice as much."], [2 * (t - m), "For this b, look at the sign: the vertex is at x = −b/2."], [t * t, "That is how far the vertex is below the height on the y-axis."], [4 * t, "The vertex is at x = −b/2, not at x = −b/4."], [-2 * t, "Here b is positive."], [abs(2 * m), `Put x = ${M}b/2 into both rules.`],
  ], `Write t for half of b. The vertex is at x = ${M}t with the height ${nb(`${sZ(c)} ${M} t²`)}. On the line, the height is ${nb(lin(-m, n, "t"))}. So ${nb(`${ST(1, -m, n - c, "t")} = 0`)}, that is t = ${t} or t = ${sZ(m - t)}. b is positive, so t = ${t} and b = ${2 * t}.`, { int: true });
});
/** 2.3.1: a quadratic expression in another one, four factors */
const fa = mk((r) => {
  const S = z(r, 1, 9), a = z(r, 1, 9), b = S - a, c = z(r, 1, 9), d = S - c, l = [a, b, c, d], p = a * b, q = c * d, g = half(r), A = g ? Math.max(...l) : Math.min(...l); if (!b || !d || new Set(l).size < 4 || p + q === 0 || abs(p * q) > 2000 || abs(b) > 12 || abs(d) > 12) return undefined; const U = nb(`x² ${pm(S, "x")}`);
  return N(r, `${nb(`(${U})² ${pm(p + q, `(${U})`)} ${pm(p * q)}`)} is the product of four factors: (x + a), (x + b), (x + c) and (x + d). ${form(r, `What is the ${g ? "greatest" : "least"} of the numbers a, b, c and d?`, `Find the ${g ? "greatest" : "least"} of the numbers a, b, c and d.`)}`, A, [
    [g ? -Math.min(...l) : -Math.max(...l), "That is a zero. In (x + a), the sign is the other way around."], [g ? Math.min(...l) : Math.max(...l), `That is the ${g ? "least" : "greatest"} one.`], [[...l].sort((x, y) => x - y)[g ? 2 : 1], "There is another factor. Factor both parts in the parentheses."], [g ? Math.max(p, q) : Math.min(p, q), `That belongs to ${nb(`${U} ${pm(g ? Math.max(p, q) : Math.min(p, q))}`)}. Factor this, too.`], [-A, WR],
  ], `Write u for ${U}: ${nb(`${ST(1, p + q, p * q, "u")} = (u ${pm(p)})(u ${pm(q)})`)}. Then ${nb(`${U} ${pm(p)} = (x ${pm(a)})(x ${pm(b)})`)} and ${nb(`${U} ${pm(q)} = (x ${pm(c)})(x ${pm(d)})`)}. The ${g ? "greatest" : "least"} number is ${sZ(A)}.`, { int: true });
});
/** 2.3.2: a product with a square that is not greater than 0 */
const zp = mk((r) => {
  const b = int(r, -9, 5), c = b + int(r, 3, 12), a = half(r) ? c + int(r, 2, 6) : b - int(r, 2, 6), A = c - b + 2; if (!a || !b || !c) return undefined; const f = (n: number) => `(x ${pm(-n)})`;
  return N(r, `How many whole numbers, positive, negative and 0, solve ${nb(`${f(a)}²${f(b)}${f(c)} ≤ 0`)}?`, A, [
    [A - 1, `x = ${sZ(a)} makes the product 0, so it is a solution, too.`], [c - b - 1, `The sign is ≤, so x = ${sZ(b)} and x = ${sZ(c)} are solutions. And x = ${sZ(a)}, too.`], [c - b, `From ${sZ(b)} to ${sZ(c)}, count both ends. And check x = ${sZ(a)}.`], [Math.max(a, c) - Math.min(a, b) + 1, `The sign does not change at x = ${sZ(a)}, because that factor is squared.`], [3, "Those are only the zeros."],
  ], `The square is never negative. So the product is less than 0 only between ${sZ(b)} and ${sZ(c)}. With both ends, those are ${c - b + 1} whole numbers. At x = ${sZ(a)}, the product is 0, too: one more.`, { int: true, below: false });
});
/** 2.3.3: two equations share a solution */
const sf = mk((r) => {
  const p = int(r, 2, 9), q = -int(r, 1, 12), s = z(r, 1, 12), B = -(p + q), C0 = p * q, B2 = -(p + s); if (!B || !B2 || s === q || s === p || p + q === 0) return undefined;
  return N(r, `The positive solution of ${E0(1, B, C0)} is also a solution of ${nb(`x² ${pm(B2, "x")} + k = 0`)}. ${form(r, "What is the other solution of the second equation?", "Find the other solution of the second equation.")}`, s, [
    [q, "That is the other solution of the first equation."], [p, "That is the solution that both equations share."], [-s, "Look at the sign when you factor."], [p * s, "That is k. Now solve the second equation."], [-(B2 - p), `The two solutions add up to ${sZ(p + s)}.`], [-p * s, `That is not k: put x = ${p} in.`],
  ], `${nb(`(x ${M} ${p})(x ${pm(-q)}) = 0`)}, so the positive solution is ${p}. Put it into the second equation: ${nb(`${p * p} ${pm(B2 * p)} + k = 0`)}, so k = ${sZ(p * s)}. Then ${nb(`${ST(1, B2, p * s)} = (x ${M} ${p})(x ${pm(-s)})`)}.`, { int: true });
});
/** 2.3.4: every zero moves */
const fz = mk((r) => {
  const b = z(r, 1, 9), c = z(r, 1, 12), D = b * b - 4 * c, d = z(r, 2, 6), B = b - 2 * d, C0 = d * d - b * d + c, W = d > 0 ? "greater" : "less", s = Math.sqrt(Math.max(0, D)); if (D <= 0 || isI(s) || !B || !C0) return undefined;
  return P(r, `${F(ST(1, b, c))} has two zeros. The function g also starts with x². Each of its zeros is ${abs(d)} ${W} than a zero of f. ${form(r, "What is g(x)?", "Which rule does g have?")}`, ST(1, B, C0), [
    [ST(1, b + 2 * d, d * d + b * d + c), `For zeros that are ${abs(d)} ${W}, the graph moves ${d > 0 ? "right" : "left"}. Look at the sign.`], [ST(1, B, c), "The product of the zeros changes, too."], [ST(1, b - d, C0), `Each of the two zeros changes by ${sZ(d)}, so their sum changes by ${sZ(2 * d)}.`], [ST(1, b, c + d), "That moves the graph up or down. The zeros do not all move in the same way."], [ST(1, B, d * d + c), `The product gets ${nb(`${sZ(d)} ${X} the sum of the zeros`)}, too.`],
  ], `The graph of g is the graph of f, moved ${abs(d)} ${d > 0 ? "right" : "left"}: ${nb(`g(x) = (x ${pm(-d)})² ${pm(b, `(x ${pm(-d)})`)} ${pm(c)}`)}. Multiplied out, that is ${ST(1, B, C0)}.`);
});
/** 2.3.5: from a graph to the rule of another function */
const mg = mk((r) => {
  const a = pick(r, [1, -1, 2, -2]), h = z(r, 1, 3), k = z(r, 1, 4), d = z(r, 1, 3), H = h - d, g = pic(a, h, k, [[h, k], [h + 1, k + a]]), R = (x: number, y: number, v: number) => ST(x, -2 * x * y, x * y * y + v); if (!g || !H) return undefined;
  return P(r, `The graph shows f. ${F(nb(`${M}f(x ${pm(d)})`), "g")}. ${form(r, "What is g(x) in standard form?", "Which standard form does g(x) have?")}`, R(-a, H, -k), [
    [R(-a, h + d, -k), `f(x ${pm(d)}) is the graph, moved ${d > 0 ? "left" : "right"}.`], [R(-a, H, k), "The minus sign stands in front of f, so the height of the vertex changes its sign, too."], [R(a, H, -k), `The number in front of x² changes its sign, too.`], [R(-a, h, -k), `The graph moves ${abs(d)} ${d > 0 ? "left" : "right"}, too.`], [R(-a, -H, -k), "Look at the sign of the axis."],
  ], `f has the vertex ${pt([h, k])} and a = ${sZ(a)}. g has the vertex ${pt([H, -k])} and ${sZ(-a)} in front: ${nb(`g(x) = ${VT(-a, H, -k)}`)}. Multiplied out, that is ${R(-a, H, -k)}.`, { pic: g.pic });
});
/** 2.4.1: one solution with i gives the vertex */
const sr = mk((r) => {
  const p = z(r, 1, 6), q = int(r, 1, 7), a = pick(r, [2, 3, 4, 5, -2, -3]), A = a * q * q, v = a * (p * p + q * q); if (abs(p) === q || abs(v) > 300) return undefined;
  return N(r, `${nb("f(x) = a(x − h)² + c")} with real numbers a, h and c. One solution of f(x) = 0 is ${cx(p, q)}, and ${nb(`f(0) = ${sZ(v)}`)}. ${form(r, `What is the ${LG(a)} value of f?`, `Find the ${LG(a)} value of f.`)}`, A, [
    [v, "That is f(0). The vertex is not on the y-axis."], [q * q, `Multiply by a = ${sZ(a)}, too.`], [-A, `${nb(`(${cx(0, q)})² = ${sZ(-q * q)}`)}, so ${nb(`a ${X} (${sZ(-q * q)}) + c = 0`)}.`], [a * p * p, `That is the difference from the vertex to f(0).`], [a * q, `Square ${cx(0, q)}: that is ${sZ(-q * q)}.`], [p, "That is the x-value of the vertex."],
  ], `The solutions of f(x) = 0 are ${nb(`h ± ${cx(0, q)}`)} with h = ${sZ(p)}. So ${nb(`a ${X} (${sZ(-q * q)}) + c = 0`)}, and c = ${q * q === 1 ? "" : q * q}a. At x = 0: ${nb(`${p * p === 1 ? "" : p * p}a + ${q * q === 1 ? "" : q * q}a = ${sZ(v)}`)}, so a = ${sZ(a)} and c = ${sZ(A)}.`);
});
/** 2.4.2: sum and difference of two complex numbers are known */
const c9 = (r: Rnd, n = 9): C2 => [z(r, 1, n), z(r, 1, n)];
const ca = mk((r) => {
  const Z = c9(r), W = c9(r), m = int(r, 2, 5), n = int(r, 2, 5), s: C2 = [Z[0] + W[0], Z[1] + W[1]], d: C2 = [Z[0] - W[0], Z[1] - W[1]], A: C2 = [m * Z[0] - n * W[0], m * Z[1] - n * W[1]]; if (m === n || ![...s, ...d, ...A].every(Boolean)) return undefined;
  return P(r, `z and w are complex numbers. ${nb(`z + w = ${cx(...s)}`)} and ${nb(`z ${M} w = ${cx(...d)}`)}. ${form(r, `What is ${nb(`${m}z ${M} ${n}w`)}?`, `Find ${nb(`${m}z ${M} ${n}w`)}.`)}`, cx(...A), [
    [cx(m * s[0] - n * d[0], m * s[1] - n * d[1]), `That is ${m} times the sum minus ${n} times the difference. First find z and w.`], [cx(m * Z[0] + n * W[0], m * Z[1] + n * W[1]), `Subtract ${n}w, do not add it.`], [cx(m * W[0] - n * Z[0], m * W[1] - n * Z[1]), "Here z and w have changed places."], [cx(A[0], m * Z[1] + n * W[1]), "The minus sign counts for the part with i, too."], [cx(2 * A[0], 2 * A[1]), "The sum of both equations is 2z, not z."],
  ], `Add both equations: ${nb(`2z = ${cx(2 * Z[0], 2 * Z[1])}`)}, so z = ${cx(...Z)}. Then w = ${cx(...W)}. ${nb(`${m}z = ${cx(m * Z[0], m * Z[1])}`)} and ${nb(`${n}w = ${cx(n * W[0], n * W[1])}`)}.`);
});
/** 2.4.3: the square of a complex number is known */
const cm = mk((r) => {
  const a = int(r, 1, 9), b = z(r, 1, 9), s = mul([a, b], [a, b]), A = a + b; if (a === abs(b)) return undefined;
  return N(r, `a and b are whole numbers, and a is positive. ${nb(`(a + bi)² = ${cx(...s)}`)}. ${form(r, "What is a + b?", "Find a + b.")}`, A, [
    [a - b, `The product ab is ${sZ(a * b)}. Look at the sign of b.`], [-A, "Here a is positive."], [a * b, "That is the product of a and b."], [s[0] + s[1], "Those are the two parts of the square."], [a * a + b * b, "That is the sum of the squares of a and b."], [a, "That is a. Add b, too."],
  ], `Multiplied out, the square is ${nb(`(a² ${M} b²) + 2abi`)}. So ab = ${sZ(a * b)} and ${nb(`a² ${M} b² = ${sZ(s[0])}`)}. Try the factors of ${abs(a * b)}: a = ${a}, b = ${sZ(b)}.`, { int: true });
});
/** 2.4.4: z stands on both sides */
const cd = mk((r) => {
  const w = c9(r, 5), b = c9(r, 4), c = c9(r, 5), e = c9(r, 9), p: C2 = [b[0] + c[0], b[1] + c[1]], t = mul(b, w), f: C2 = [e[0] + t[0], e[1] + t[1]], n = b[0] ** 2 + b[1] ** 2, k: C2 = [b[0], -b[1]]; if (!p[0] || !p[1] || !f[0] || !f[1] || !t[0] || !t[1]) return undefined; const x = mul(t, b), y = mul([f[0] + e[0], f[1] + e[1]], k);
  return P(r, form(r, `Which complex number z solves ${nb(`${pc(...p)}z ${pm(e[0])} ${pm(e[1], "i")} = ${pc(...c)}z ${pm(f[0])} ${pm(f[1], "i")}`)}?`, `${nb(`${pc(...p)}z ${pm(e[0])} ${pm(e[1], "i")} = ${pc(...c)}z ${pm(f[0])} ${pm(f[1], "i")}`)}. What is z?`), cx(...w), [
    [cx(...t), `That is ${nb(`${pc(...b)}z`)}. Divide it by ${cx(...b)}.`], [cq(x[0], x[1], n), `To divide, multiply the top by the conjugate ${cx(...k)}.`], [cq(y[0], y[1], n), `Subtract ${cx(...e)} from both sides, do not add it.`], [cx(w[0], -w[1]), "Look at the sign of the part with i."], [cx(-w[0], w[1]), "Look at the sign of the part without i."],
  ], `Bring z to one side: ${nb(`${pc(...b)}z = ${cx(...t)}`)}. Divide: the top times ${cx(...k)} is ${cx(...mul(t, k))}, and the bottom becomes ${n}. So z = ${cx(...w)}.`);
});
/** 2.4.5: a zero with i and one value give the whole function */
const cj = mk((r) => {
  const p = z(r, 1, 5), q = int(r, 1, 5), a = pick(r, [1, 2, 3, -1, -2, -3]), t = z(r, 1, 5), v = a * (p * p + q * q), f = (x: number) => a * ((x - p) ** 2 + q * q), A = f(t); if (abs(p) === q || a === 1 && half(r) || t === p && half(r)) return undefined;
  return N(r, `A quadratic function f with real numbers in its rule has the zero ${cx(p, q * sg(r))}, and ${nb(`f(0) = ${sZ(v)}`)}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
    [a === 1 ? NaN : A / a, `The number in front of x² is ${sZ(a)}. Find it with f(0).`], [f(-t), `The sum of the zeros is ${sZ(2 * p)}. Look at the sign of the part with x.`], [a * ((t - p) ** 2 - q * q), `The square of ${cx(0, q)} is ${sZ(-q * q)}, so ${q * q} is added.`], [v, "That is f(0)."], [-A, WR], [v + a * t * t, `The part with x is missing: ${nb(`${sZ(-2 * a * p)}x`)}.`],
  ], `The other zero is the conjugate. Their sum is ${sZ(2 * p)}, and their product ${p * p + q * q}: ${nb(`f(x) = a(${ST(1, -2 * p, p * p + q * q)})`)}. f(0) = ${sZ(v)} gives a = ${sZ(a)}. So f(${sZ(t)}) = ${nb(`${sZ(a)} ${X} ${(t - p) ** 2 + q * q} = ${sZ(A)}`)}.`);
});
/** 2.5.1: two squares at once */
const csq = mk((r) => {
  const h = z(r, 1, 9), k = z(r, 1, 9), A = z(r, 1, 30), e = h * h + k * k + A; if (abs(h) === abs(k)) return undefined;
  return N(r, `x and y can be any real numbers. ${form(r, "What is the least value of", "Find the least value of")} ${nb(`x² + y² ${pm(-2 * h, "x")} ${pm(-2 * k, "y")} + ${e}`)}${"?"}`.replace(/(Find[^?]*)\?$/, "$1."), A, [
    [e, "That is the value for x = 0 and y = 0. Complete both squares."], [e - h * h, "Complete the square with y, too."], [e - k * k, "Complete the square with x, too."], [e - 4 * h * h - 4 * k * k, `Take half of ${sZ(-2 * h)} and half of ${sZ(-2 * k)} before you square them.`], [e + h * h + k * k, `What you add to complete a square, you must take away again.`], [-A, WR],
  ], `${nb(`(x ${pm(-h)})² + (y ${pm(-k)})² + ${e} ${M} ${h * h} ${M} ${k * k}`)}. Both squares are at least 0, and they are 0 for x = ${sZ(h)} and y = ${sZ(k)}. So the least value is ${sZ(A)}.`, { int: true });
});
/** 2.5.2: the part with i is known */
const sc = mk((r) => {
  const p = int(r, 1, 12), q = int(r, 2, 11), c = p * p + q * q, po = half(r), A = 2 * p * (po ? 1 : -1); if (p === q) return undefined;
  return N(r, `The solutions of ${nb(`x² + bx + ${c} = 0`)} are ${nb(`p ± ${q}i`)} with a real number p, and b is ${po ? "positive" : "negative"}. ${form(r, "What is b?", "Find b.")}`, A, [
    [A / 2, "In the square stands half of b."], [-A, `b is ${po ? "positive" : "negative"}, so p has the other sign.`], [po ? p * p : -p * p, "That is the square of half of b. Take its root and double it."], [2 * (c - q) * (po ? 1 : -1), `Take away the square of ${q}, and then take the root.`], [2 * q * (po ? 1 : -1), `${q} belongs to the part with i.`], [A * 2, "b is twice p, not four times p."],
  ], `Completed: ${nb(`(x ${M} p)² = ${M}${q * q}`)}, that is ${nb(`x² ${M} 2px + p² + ${q * q} = 0`)}. So ${nb(`p² = ${c} ${M} ${q * q} = ${p * p}`)}. b = ${M}2p is ${po ? "positive" : "negative"}, so p = ${sZ(po ? -p : p)} and b = ${sZ(A)}.`, { int: true });
});
/** 2.6.1: the squares of both solutions */
const qfm = mk((r) => {
  const a = pick(r, [1, 1, 2, 3]), b = z(r, 1, 9), c = z(r, 1, 9), n = b * b - 2 * a * c, A = n / (a * a); if (!n || abs(b) === 2 && a === 1 || b * b - 4 * a * c === 0) return undefined;
  return N(r, `Square both solutions of ${E0(a, b, c)} and add the two squares. ${form(r, "What do you get?", "What is this sum?")}`, A, [
    [(b * b) / (a * a), "That is the square of the sum. It has the middle part 2pq, too."], [(b * b + 2 * a * c) / (a * a), `Take 2pq away: ${nb(`2 ${X} ${pF(c / a)}`)}.`], [(b * b - 4 * a * c) / (a * a), "Take 2pq away, not 4pq."], [(b * b - a * c) / (a * a), "Take 2pq away, not only pq."], [-b / a, "That is the sum of the solutions, without squares."], [-A, WR],
  ], `p + q = ${imp(-b / a)} and pq = ${imp(c / a)}. ${nb(`p² + q² = (p + q)² ${M} 2pq = ${imp((b * b) / (a * a))} ${M} ${pF((2 * c) / a)} = ${imp(A)}`)}. This is also true for solutions with i.`, { int: false });
});
/** 2.6.2: count the whole numbers k without a real solution */
const di = mk((r) => {
  const m = z(r, 1, 5), e = int(r, -12, 30), w2 = m * m + e, lim = 2 * Math.sqrt(Math.max(w2, 0)), sq = isI(lim / 2), K = sq ? lim - 1 : Math.floor(lim), A = 2 * K + 1; if (w2 < 2 || !e || !isI(K)) return undefined; const c = nb(lin(m, e, "k")), lo = 2 * m - lim, hi = 2 * m + lim;
  return N(r, `For how many whole numbers k, positive, negative and 0, does ${nb(`x² + kx ${pm(m, "k")} ${pm(e)} = 0`)} have no real solution?`, A, [
    [A + 2, sq ? `For k = ${sZ(lo)} and k = ${sZ(hi)}, the discriminant is 0. Then there is one real solution.` : `Check the ends: the discriminant must be less than 0.`], [A - 1, lo < 0 && hi > 0 ? "0 counts, too." : "Count both ends of the list."], [A + 1, sq ? `For k = ${sZ(lo)} and k = ${sZ(hi)}, there is one real solution.` : "Count the numbers again, from the first to the last."], [sq ? lim : 2 * K, sq ? "That is half of the length between the two ends." : "Count the numbers again, from the first to the last."], [hi > 1 ? Math.ceil(hi) - 1 : NaN, "Here k can also be 0 or negative."],
  ], `The discriminant is ${nb(`k² ${M} 4(${c}) = ${ST(1, -4 * m, -4 * e, "k")}`)}. Complete the square: ${nb(`(k ${pm(-2 * m)})² < ${4 * w2}`)}. So k goes from ${sZ(2 * m - K)} to ${sZ(2 * m + K)}. Those are ${A} whole numbers.`, { int: true, below: false });
});
/** 2.7.1: a line that touches a parabola */
const lq = mk((r) => {
  const t = int(r, 1, 6), b = int(r, 1 - 2 * t, 2 * t - 1), c = z(r, 1, 30), k = c - t * t, m = b + 2 * t, A: XY = [t, m * t + k], g = (x: number): XY => [x, m * x + k]; if (!b || !k) return undefined;
  return P(r, `The line ${nb(`y = mx ${pm(k)}`)} only touches the parabola ${nb(`y = ${ST(1, b, c)}`)}, and m is positive. ${form(r, "At which point does it touch?", "What is the touching point?")}`, pt(A), [
    [pt([-t, (b - 2 * t) * -t + k]), `That belongs to a line with the slope ${sZ(b - 2 * t)}. Here m is positive.`], [pt([-t, qv(1, -b / 2, c - (b * b) / 4, -t)]), "Here m is positive. So look at the sign of x."], [pt([t, m * t]), `Put x into the rule of the line, with ${sZ(k)}, too.`], [pt(g(2 * t)), `The double solution is x = ${t}.`], [pt([t, m]), "The slope is not the height."], [pt([m, t]), "The point needs x and y. The slope does not belong to it."],
  ], `Both sides are equal: ${nb(`x² + (${sZ(b)} ${M} m)x + ${t * t} = 0`)}. To touch, the discriminant must be 0: ${nb(`(${sZ(b)} ${M} m)² = ${4 * t * t}`)}. So m = ${m} or m = ${sZ(b - 2 * t)}, and only ${m} is positive. Then ${nb(`x² ${M} ${2 * t}x + ${t * t} = 0`)}, x = ${t}, and y = ${sZ(A[1])}.`);
});

export const EXTRA02: Record<string, Maker> = { tp, qg, vp, qe, gv, tp3, gq, fa, zp, sf, fz, mg, sr, ca, cm, cd, cj, csq, sc, qfm, di, lq };
