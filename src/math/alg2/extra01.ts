// Algebra 2 Topic 1: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg2/extra01.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Maker } from "./build";
import { AB, det3, dot, eq, type In, inT, rs, vf } from "./t01b";
import { abs, an, BR, D, dec, form, type Gen, half, imp, INF, inq, isI, iv, lin, M, mat, N as N0, nb, type NC, P as P0, pm, pol, pt, pZ, quad, re, run, sZ, type TC, u, usd, X, type XY, z } from "./shared";

const WR = "The number is right, but its sign is wrong.", XL = "extra" as Parameters<Gen>[1];
const N = (r: Rnd, q: string, a: number, c: NC, why: string, o: Parameters<typeof N0>[6] = {}) => N0(r, XL, q, a, c, why, o), P = (r: Rnd, q: string, a: string, c: TC, why: string) => P0(r, XL, q, a, c, why);
const mk = (f: (r: Rnd) => ReturnType<typeof N>): Maker => (r) => re(() => f(r));
const xh = (h: number) => (h ? `x ${pm(-h)}` : "x"), nth = (n: number) => `${n}${["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10 < 4 ? n % 10 : 0]}`;

/** 1.1.1: two conditions for one domain, and the whole numbers in it */
const dr = mk((r) => {
  const m = int(r, 2, 5), b = z(r, 1, 25), n = int(r, 2, 5), c = z(r, 1, 45), p = -b / m, q = c / n, lo = Math.ceil(p), hi = Math.ceil(q) - 1, A = hi - lo + 1; if (A < 4 || A > 25 || isI(p) && isI(q) === false && half(r)) return undefined;
  return N(r, `${nb(`f(x) = √(${lin(m, b)}) + 1/√(${pol([c, ""], [-n, "x"])})`)}. ${form(r, "How many whole numbers, positive, negative and 0, are in the domain of f?", "Count the whole numbers in the domain of f: positive, negative and 0. How many are there?")}`, A, [
    [A + 1, isI(q) ? `x = ${sZ(q)} would give a 0 in the denominator.` : "Count both ends again."], [A - 1, isI(p) ? `x = ${sZ(p)} gives √0 = 0. That is fine.` : "Count both ends again."], [hi - (lo < 0 ? 0 : lo) + (lo < 0 ? 1 : 0), "Negative whole numbers count, too."], [Math.ceil(q - p), "Count the whole numbers, not the length of the interval."], [lo < 0 && hi > 0 ? A - 1 : NaN, "0 counts, too."],
  ], `The first root needs ${nb(`${lin(m, b)} ≥ 0`)}, so x ≥ ${imp(p)}. The second one stands in a denominator, so ${nb(`${pol([c, ""], [-n, "x"])} > 0`)} and x < ${imp(q)}. The whole numbers go from ${sZ(lo)} to ${sZ(hi)}.`, { int: true, below: false });
});
/** 1.1.2: the sum of two values is twice the value between them */
const lu = mk((r) => {
  const c = int(r, 2, 9), d = int(r, 1, 4), t = c + d + int(r, 2, 7), m = z(r, 2, 9), v = z(r, 1, 30), S = 2 * v, B = v + m * (t - c), q = half(r) ? 0 : t + int(r, 2, 9), A = v + m * (q - c); if (!A || !B || c - d < 1) return undefined;
  return N(r, `f is linear. ${nb(`f(${c - d}) + f(${c + d}) = ${sZ(S)}`)}, and f(${t}) = ${sZ(B)}. ${form(r, `What is f(${q})?`, `Find f(${q}).`)}`, A, [
    [v, `That is f(${c}), the value in the middle.`], [m, "That is the change for 1 unit."], [S + m * (q - c), `${sZ(S)} is the sum of two values. f(${c}) is half of it.`], [v - m * (q - c), `From x = ${c} to x = ${q}, go the other way.`], [B + m * (q - c), `${sZ(B)} belongs to x = ${t}, not to x = ${c}.`], [A + m, `Count the steps again, from x = ${c} to x = ${q}.`], [A - m, `Count the steps again, from x = ${c} to x = ${q}.`],
  ], `x = ${c} is in the middle of ${c - d} and ${c + d}. So f(${c}) is half of the sum: ${sZ(v)}. From x = ${c} to x = ${t}, f changes by ${sZ(B - v)} in ${t - c} steps, so each step is ${sZ(m)}. Then f(${q}) = ${nb(`${sZ(v)} ${pm(m * (q - c))} = ${sZ(A)}`)}.`);
});
/** 1.1.3: domain and range give the missing numbers of a V */
const da = mk((r) => {
  const s = half(r) ? 1 : -1, a = s * int(r, 2, 6), h = z(r, 1, 6), k = z(r, 1, 15), p = h - int(r, 1, 6), q = h + int(r, 1, 6), d = Math.max(h - p, q - h), e = k + a * d, t = pick(r, run(p, q).filter((x) => x !== h && abs(x - h) !== d)) ?? NaN, A = k + a * abs(t - h); if (h - p === q - h || !e || !A || Number.isNaN(t) || !t) return undefined;
  return N(r, `${nb(`f(x) = a|${xh(h)}| + k`)}, and a is ${s > 0 ? "positive" : "negative"}. f has the domain ${iv(p, false, q, false)} and the range ${iv(Math.min(k, e), false, Math.max(k, e), false)}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
    [a * abs(t - h), `Then add k: it is ${sZ(k)}.`], [e + a * abs(t - h), `The corner has the ${s > 0 ? "least" : "greatest"} height, ${sZ(k)}.`], [k + s * abs(t - h), `The arms do not change by 1, but by ${abs(a)}.`], [k + ((e - k) / Math.min(h - p, q - h)) * abs(t - h), `The height ${sZ(e)} belongs to the end that is farther from x = ${sZ(h)}.`], [k - a * abs(t - h), `a is ${s > 0 ? "positive" : "negative"}.`], [A + a, `The distance from x = ${sZ(h)} to x = ${sZ(t)} is ${abs(t - h)}.`], [A - a, `The distance from x = ${sZ(h)} to x = ${sZ(t)} is ${abs(t - h)}.`],
  ], `The corner x = ${sZ(h)} is in the domain. There f has its ${s > 0 ? "least" : "greatest"} value, so k = ${sZ(k)}. The end that is farther away, x = ${sZ(h - p > q - h ? p : q)}, gives ${sZ(e)}: a changes the height by ${sZ(e - k)} on ${d} units, so a = ${sZ(a)}. f(${sZ(t)}) = ${nb(`${sZ(a)} ${X} ${abs(t - h)} ${pm(k)} = ${sZ(A)}`)}.`);
});
/** 1.1.4: f(f(x)) gives the slope */
const sl = mk((r) => {
  const m = -int(r, 2, 6), b = z(r, 1, 9), C = b * (m + 1), t = z(r, 1, 9), A = m * t + b; if (!C || !A) return undefined;
  return N(r, `f is linear with a negative slope, and ${nb(`f(f(x)) = ${lin(m * m, C)}`)} for every x. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
    [-m * t + C / (1 - m), "The slope must be negative."], [m * t + C, `${sZ(C)} is not the b of f(x). It is ${nb(`${sZ(m)}b + b`)}.`], [m * m * t + C, `That is f(f(${sZ(t)})).`], [m * t, "Then add b, too."], [m * t - b, `Look at the sign of b: ${nb(`${pol([m + 1, "b"])} = ${sZ(C)}`)}.`], [(m * m * t + C) / 2, "Half of f(f(x)) is not f(x)."], [-A, WR],
  ], `Write f(x) = mx + b. Then f(f(x)) = m(mx + b) + b, so the slope is m × m = ${m * m}. m is negative, so m = ${sZ(m)}. For the number without x: ${nb(`${sZ(m)}b + b = ${sZ(C)}`)}, so b = ${sZ(b)}. f(${sZ(t)}) = ${nb(`${sZ(m * t)} ${pm(b)} = ${sZ(A)}`)}.`);
});
/** 1.1.5: the end of an interval from its rate */
const ar = mk((r) => {
  const g = u(5, 16), v = u(int(r, 6, 12) * 5, int(r, 6, 12) * 16), c = int(r, 1, 9), p = int(r, 0, 2), k = p + int(r, 2, 5), R = v - g * (p + k), me = u("meters", "feet"); if (!R || v * k - g * k * k + c < 0) return undefined;
  return N(r, `A ball flies up. After t seconds, its height is ${nb(`h(t) = ${M}${g}t² + ${v}t + ${c}`)} ${me}. From t = ${p} to t = k, the average rate of change is ${sZ(R)} ${me} per second. ${form(r, "What is k?", "Find k.")}`, k, [
    [k + p, `That is the sum of both times. Subtract ${p}.`], [k - p, `That is how long the interval is. It starts at t = ${p}.`], [(v - R) / (2 * g), "The average rate uses both ends of the interval."], [(v + R) / g - p, `Look at the signs: ${nb(`${v} ${M} ${g}(${p} + k) = ${sZ(R)}`)}.`], [k + 1, "Put your k in, and work out the rate."], [k - 1, "Put your k in, and work out the rate."], [v / g, "At that time, the ball has the same height as at the start."],
  ], `Work out the rate with k. The change of ${nb(`${v}t + ${c}`)} gives ${v} per second. The change of ${nb(`${M}${g}t²`)} gives ${nb(`${M}${g}(${p} + k)`)}, because ${nb(`k² ${M} ${p}²`)} divided by ${nb(`k ${M} ${p}`)} is ${nb(`k + ${p}`)}. So ${nb(`${v} ${M} ${g}(${p} + k) = ${sZ(R)}`)}, and k = ${k}.`, { int: true, below: false });
});
/** 1.2.1: back from the moved function */
const tr = mk((r) => {
  const a = pick(r, [1, 1, 2, -1]), b = z(r, 1, 7), c = z(r, 1, 12), h = z(r, 1, 6), k = z(r, 1, 12), n = z(r, 1, 6), x = n + h, g = (t: number) => a * t * t + b * t + c, A = g(x) - k; if (!A || !x) return undefined;
  return N(r, `${nb(`g(x) = f(${xh(h)}) ${pm(k)}`)}, and ${nb(`g(x) = ${quad(a, b, c)}`)}. ${form(r, `What is f(${sZ(n)})?`, `Find f(${sZ(n)}).`)}`, A, [
    [g(n), `That is g(${sZ(n)}), not f(${sZ(n)}).`], [g(x), `That is g(${sZ(x)}). Then undo the ${sZ(k)}, too.`], [g(x) + k, `g is f ${pm(k)}. So to get f, ${k > 0 ? "subtract" : "add"} ${abs(k)}.`], [g(n - h) - k, `${nb(xh(h))} must be ${sZ(n)}. So x = ${sZ(x)}.`], [g(n) - k, `Inside f stands ${nb(xh(h))}. It must be ${sZ(n)}.`], [g(n - h) + k, "Both moves go the wrong way."], [-A, WR],
  ], `${nb(`${xh(h)} = ${sZ(n)}`)} for x = ${sZ(x)}. There, g(${sZ(x)}) = ${sZ(g(x))}. So ${nb(`f(${sZ(n)}) ${pm(k)} = ${sZ(g(x))}`)}, and f(${sZ(n)}) = ${sZ(A)}.`);
});
/** 1.2.2: back to the point at the start */
const re2 = mk((r) => {
  const h = z(r, 1, 9), k = z(r, 1, 9), p = z(r, 1, 12), q = z(r, 1, 12), A: XY = [-p - h, -q - k], first = half(r), B: XY = first ? A : [-(p - h), -(q - k)], w: [XY, string][] = [[[p - h, q - k], "The two reflections are missing."], [first ? [-(p - h), -(q - k)] : A, `The order counts: first the ${first ? "move" : "reflections"}. So undo the ${first ? "reflections" : "move"} first.`], [[-p + h, -q + k], `Undo the move: go ${h > 0 ? "left" : "right"}, not ${h > 0 ? "right" : "left"}.`], [[-p, -q], "The move must be undone, too."], [[B[0], -B[1]], "Both axes: the height changes its sign, too."], [[-B[0], B[1]], "Both axes: the x-value changes its sign, too."]]; if (B.includes(0) || abs(B[0]) === abs(B[1])) return undefined;
  const mv = `moved ${abs(h)} to the ${h > 0 ? "right" : "left"} and ${abs(k)} ${k > 0 ? "up" : "down"}`, rf = "reflected over both axes";
  return P(r, `The graph of f is first ${first ? mv : rf} and then ${first ? rf : mv}. ${form(r, `A point of f goes to ${pt([p, q])}. Which point was it?`, `Which point of f ends at ${pt([p, q])}?`)}`, pt(B), w.map(([t, x]): [string, string] => [pt(t), x]).filter(([t]) => t !== pt(B)), `Go back from the end. ${first ? `Undo the reflections: ${pt([-p, -q])}. Undo the move: ${pt(B)}.` : `Undo the move: ${pt([p - h, q - k])}. Undo the reflections: ${pt(B)}.`}`);
});
/** 1.2.3: two different stretches with the same graph */
const di = mk((r) => {
  const k = pick(r, [2, 3, 4, 5, 6, 10, 1 / 2, 1 / 3]), a = int(r, 2, 9), b = int(r, 2, 9), up = half(r), A = up ? k ** 3 : k ** 2, B = up ? k ** 2 : k ** 3; if (a === b) return undefined; const [f, p] = up ? [`${a}x²`, `${b}x³`] : [`${a}x³`, `${b}x²`];
  return N(r, `f(x) = ${f}, and p(x) = ${p}. For a positive number k, the graph of f(kx) is the same as the graph of ${nb(`${isI(B) ? sZ(B) : `(${imp(B)})`}f(x)`)}. ${form(r, `For which number m is the graph of p(kx) the same as the graph of m × p(x)?`, "Then the graph of p(kx) is the same as the graph of m × p(x). What is m?")}`, A, [
    [B, `p has x${up ? "³" : "²"}, not x${up ? "²" : "³"}. So the number is another one.`], [k, "That is k. Now put kx into p."], [up ? k * 3 : k * 2, `(kx)${up ? "³" : "²"} is k${up ? "³" : "²"}x${up ? "³" : "²"}. Multiply k by itself.`], [A * b, `${b} stands in front in p(kx) and in p(x). So it does not count.`], [B * k * k, "Find k first."], [(B * b) / a, "The numbers in front do not change m."],
  ], `f(kx) = ${f.replace(/x./, (t) => `(kx)${t[1]}`)}, which is k${up ? "²" : "³"} times f(x). So k${up ? "²" : "³"} = ${imp(B)}, and k = ${imp(k)}. In the same way, p(kx) is k${up ? "³" : "²"} times p(x): m = ${imp(A)}.`, { int: isI(A), below: false });
});
/** 1.2.4: the corner is in the middle of two points of the same height */
const av = mk((r) => {
  const h = z(r, 1, 9), d = int(r, 2, 8), a = z(r, 2, 6), k = z(r, 1, 15), y = k + a * d, t = h + z(r, 1, 12), A = k + a * abs(t - h); if (!y || !A || !t || abs(t - h) === d) return undefined;
  return N(r, `The graph of ${nb(`f(x) = a|x ${M} h| + k`)} goes through ${pt([h - d, y])} and ${pt([h + d, y])}. Its corner has the height ${sZ(k)}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
    [k + ((y - k) / (2 * d)) * abs(t - h), `From the corner to one of the points, x changes by ${d}, not by ${2 * d}.`], [a * abs(t - h), `Then add the height of the corner, ${sZ(k)}.`], [k - a * abs(t - h), `From the corner, the graph goes ${a > 0 ? "up" : "down"}.`], [k + a * abs(t), `The corner is at x = ${sZ(h)}, in the middle of the two points.`], [k + abs(t - h), `The arms do not change by 1, but by ${sZ(a)}.`], [A + a, `The distance from x = ${sZ(h)} to x = ${sZ(t)} is ${abs(t - h)}.`], [A - a, `The distance from x = ${sZ(h)} to x = ${sZ(t)} is ${abs(t - h)}.`],
  ], `Both points have the same height, so the corner is in the middle: x = ${sZ(h)}. From there, the height changes by ${sZ(y - k)} on ${d} units: a = ${sZ(a)}. x = ${sZ(t)} is ${abs(t - h)} away from the corner: ${nb(`${sZ(a)} ${X} ${abs(t - h)} ${pm(k)} = ${sZ(A)}`)}.`);
});
/** 1.2.5: a rule used twice, backward */
const ru = mk((r) => {
  const a = pick(r, [2, 3, -1, -2]), b = pick(r, [2, -1, -2, 3]), h = z(r, 1, 7), k = z(r, 1, 7), S: XY = [z(r, 1, 6), z(r, 1, 6)], f = ([x, y]: XY): XY => [a * x + h, b * y + k], m = f(S), E = f(m), T = (t: XY) => `(${sZ(t[0])}, ${sZ(t[1])})`; if (a === -1 && b === -1 || S[0] === S[1] || E.join() === S.join()) return undefined; const v = (n: number, w: string) => pol([n, w]), R = nb(`(x, y) → (${v(a, "x")} ${pm(h)}, ${v(b, "y")} ${pm(k)})`);
  const c: [XY, string][] = [[m, "That is the point after the first use of the rule. Go back one more time."], [f(E), "That goes forward. Go back from the end."], [[S[0], -S[1]], `Put it into the rule twice: the height would be ${sZ(f(f([S[0], -S[1]]))[1])}.`], [[-S[0], S[1]], `Put it into the rule twice: the x-value would be ${sZ(f(f([-S[0], S[1]]))[0])}.`], [[S[1], S[0]], "x and y are switched."], [[E[0] - 2 * h, E[1] - 2 * k], "The numbers in front of x and y must be undone, too."]];
  return P(r, `The rule ${R} is used twice. ${form(r, `A point ends at ${T(E)}. Where did it start?`, `Which point ends at ${T(E)}?`)}`, nb(T(S)), c.filter(([t]) => t.join() !== S.join()).map(([t, w]): [string, string] => [nb(T(t)), w]), `Go back from ${T(E)}. ${nb(`${v(a, "x")} ${pm(h)} = ${sZ(E[0])}`)} and ${nb(`${v(b, "y")} ${pm(k)} = ${sZ(E[1])}`)} give ${T(m)}. Do it once more: ${T(S)}.`);
});
/** 1.2.6: the order of two steps */
const tf = mk((r) => {
  const a = int(r, 2, 6), k = z(r, 1, 9), v = z(r, 1, 12), d = k * (a - 1), A = a * (v + k); if (!A || v === k) return undefined;
  return N(r, `One copy of the graph of f is first stretched vertically by the factor ${a} and then moved ${k > 0 ? "up" : "down"} by k units. Another copy is first moved ${k > 0 ? "up" : "down"} by k units and then stretched vertically by the factor ${a}. At every x, the second graph is ${abs(d)} ${d > 0 ? "higher" : "lower"} than the first one. f(0) = ${sZ(v)}. ${form(r, "Which height does the second graph have at x = 0?", "What is the height of the second graph at x = 0?")}`, A, [
    [a * v + k, "That is the height of the first graph."], [a * (v + d), `${abs(d)} is the distance of the two graphs. It is not k.`], [a * v, "The move is missing."], [v + k, `Then the stretch by ${a} is missing.`], [a * v + d, `${sZ(d)} is counted from the first graph, and not from ${nb(`${a}f(x)`)}.`], [a * (v - k), `The graph moves ${k > 0 ? "up" : "down"}.`], [abs(k), "That is k."],
  ], `The first graph is ${nb(`${a}f(x) ${k > 0 ? "+" : M} k`)}, and the second one ${nb(`${a}(f(x) ${k > 0 ? "+" : M} k) = ${a}f(x) ${k > 0 ? "+" : M} ${a}k`)}. They differ by ${a === 2 ? "k" : nb(`${a - 1}k = ${abs(d)}`)}, so k = ${abs(k)}. At x = 0: ${nb(`${a} ${X} (${sZ(v)} ${pm(k)}) = ${sZ(A)}`)}.`);
});
/** 1.2.7: from one changed function to another */
const de = mk((r) => {
  const m = pick(r, [2, 3, 4, 5, -2]), c = z(r, 1, 9), t = pick(r, [2, 3, 4, -1, -2, -3]), e = z(r, 1, 15), p = m * t, k = e - t * c; if (!k || k === e - c) return undefined; const F = (x: number, y: number) => nb(`${sZ(x)}f(x) ${pm(y)}`);
  return N(r, `${nb("g(x) = ")}${F(m, c)}, and ${nb("h(x) = ")}${F(p, e)}. ${form(r, "To get the graph of h from the graph of g, all heights are multiplied by a number, and then the graph moves up by k. What is k? (A negative k means down.)", `${nb("h(x) = a × g(x) + k")} for every x. What is k?`)}`, k, [
    [e - c, `The ${sZ(c)} in g(x) is multiplied by ${sZ(t)}, too.`], [e, `${nb(`a × g(x)`)} already has a number without f(x): ${sZ(t * c)}.`], [e + t * c, `${nb(`a × g(x)`)} ends with ${sZ(t * c)}. How far is it from there to ${sZ(e)}?`], [t, "That is a, the number in front of g(x)."], [-k, `From ${sZ(t * c)} to ${sZ(e)}, the graph moves ${k > 0 ? "up" : "down"}.`], [t * c, `That is the number at the end of ${nb("a × g(x)")}. How far is it to ${sZ(e)}?`],
  ], `f(x) is multiplied by ${sZ(m)} in g and by ${sZ(p)} in h. So a = ${sZ(t)}. ${nb(`${sZ(t)}(${F(m, c)}) = ${F(p, t * c)}`)}. To get ${sZ(e)} at the end, k = ${nb(`${sZ(e)} ${pm(-t * c)} = ${sZ(k)}`)}.`);
});
/** 1.3.1: two missing numbers, so that nothing jumps */
const pw = mk((r) => {
  const p = z(r, 1, 4), q = p + int(r, 3, 6), c = z(r, 1, 9), a = z(r, 1, 6), L = p * p + c, b = L - a * p, Q = a * q + b, n = z(r, 1, 5), e = Q - n * q, t = int(r, p + 1, q - 1), A = a * t + b; if (!b || !e || !A || !t || !Q || abs(e) > 60) return undefined;
  return N(r, `f(x) is\n${nb(quad(1, 0, c))} for ${nb(`x < ${sZ(p)}`)}\nax + b for ${inq("x", p, false, q, false)}\n${nb(lin(n, e))} for ${nb(`x > ${sZ(q)}`)}\nThe graph has no jump. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
    [t * t + c, `The first piece counts only for x < ${sZ(p)}.`], [n * t + e, `The last piece counts only for x > ${sZ(q)}.`], [a, "That is a, the slope of the middle piece."], [b, "That is b."], [(L + Q) / 2, `x = ${sZ(t)} ${2 * t === p + q ? "is" : "is not"} in the middle of the two borders.`], [a * t, "Then add b, too."], [A + a, `Count the steps from x = ${sZ(p)}: there are ${t - p}.`], [A - a, `Count the steps from x = ${sZ(p)}: there are ${t - p}.`],
  ], `The middle piece must meet the others. At x = ${sZ(p)}, the height is ${sZ(L)}, and at x = ${sZ(q)} it is ${sZ(Q)}. So the slope is ${nb(`${sZ(Q - L)} ${D} ${q - p} = ${sZ(a)}`)}. From x = ${sZ(p)} to x = ${sZ(t)}: ${nb(`${sZ(L)} ${pm(a * (t - p))} = ${sZ(A)}`)}.`);
});
/** 1.4.1: the first term past a number */
const at = mk((r) => {
  const p = int(r, 2, 6), q = p + int(r, 2, 6), d = z(r, 3, 9), a = z(r, 1, 40), v = a + (p - 1) * d, w = a + (q - 1) * d, n = int(r, 15, 50), T = a + (n - 1) * d, L = T - Math.sign(d) * int(r, 1, abs(d)); if (!v || !w || Math.sign(L) !== Math.sign(d) || abs(L) < 20) return undefined;
  return N(r, `In an arithmetic sequence, ${an(p)} = ${sZ(v)} and ${an(q)} = ${sZ(w)}. ${form(r, `Which term is the first one that is ${d > 0 ? "greater" : "less"} than ${sZ(L)}? Write its place n.`, `For which n is ${nb("aₙ")} ${d > 0 ? "greater" : "less"} than ${sZ(L)} for the first time?`)}`, n, [
    [n - 1, `${an(n - 1)} is ${sZ(T - d)}. That is not ${d > 0 ? "greater" : "less"} than ${sZ(L)}.`], [n + 1, `${an(n)} is ${sZ(T)}. So there is an earlier one.`], [n - p + 1, `The steps are counted from ${an(p)}, not from ${an(1)}.`], [n - p, `That is the number of steps from ${an(p)}. Add ${p}.`], [T, `That is the term. The question asks for its place.`], [Math.ceil(abs(L / d)), `The sequence does not start at 0.`], [n + p, `The steps from ${an(p)} on are ${n - p}.`],
  ], `From ${an(p)} to ${an(q)}, there are ${q - p} steps, so d = ${sZ(d)} and ${an(1)} = ${sZ(a)}. ${nb(`aₙ = ${pol([d, "n"], [a - d, ""])}`)}. n = ${n - 1} gives ${sZ(T - d)}, and n = ${n} gives ${sZ(T)}. So n = ${n} is the first one.`, { int: true, below: false });
});
/** 1.4.2: every third term is a sequence, too */
const af = mk((r) => {
  const d = z(r, 2, 7), c = z(r, 1, 15), k = int(r, 3, 5), s = int(r, 1, k - 1), B = (m: number, n: number) => nb(`bₙ = ${pol([m, "n"], [n, ""])}`), e = c + d * (s - k), v = (n: number) => d * n + c; if (!e || !v(s) || e === c || e === v(s)) return undefined;
  return P(r, `${nb(`aₙ = ${pol([d, "n"], [c, ""])}`)}. Take only the ${nth(s)}, ${nth(s + k)}, ${nth(s + 2 * k)}, ${nth(s + 3 * k)} term, and so on. These are the terms of a new sequence bₙ. ${form(r, "Which formula does it have?", "What is the formula for bₙ?")}`, B(k * d, e), [
    [B(k * d, c), `b₁ must be ${an(s)} = ${sZ(v(s))}. This formula gives ${sZ(k * d + c)}.`], [B(k * d, v(s)), `b₁ must be ${an(s)} = ${sZ(v(s))}. This formula gives ${sZ(k * d + v(s))}.`], [B(d, v(s) - d || c + 1), `From ${an(s)} to ${an(s + k)}, there are ${k} steps of ${sZ(d)}.`], [B(k * d, k * c), "Not every number is multiplied. Work out b₁ and b₂ first."], [B(d + k, v(s) - d - k || c + 1), `The step is ${k} times ${sZ(d)}, not ${sZ(d)} plus ${k}.`],
  ], `b₁ = ${an(s)} = ${sZ(v(s))}, and b₂ = ${an(s + k)} = ${sZ(v(s + k))}. So each step of the new sequence is ${sZ(k * d)}. For n = 1, ${nb(pol([k * d, "n"]))} is ${sZ(k * d)}, and ${sZ(v(s))} is needed: ${nb(pol([k * d, "n"], [e, ""]))}.`);
});
/** 1.4.3: from the sum to the number of terms to the step */
const su = mk((r) => {
  const n = int(r, 6, 30), d = z(r, 2, 9), a = z(r, 1, 25), b = a + (n - 1) * d, S = (n * (a + b)) / 2; if (!b || !(a + b) || abs(S) > 6000) return undefined;
  return N(r, `An arithmetic series has the first term ${sZ(a)}, the last term ${sZ(b)} and the sum ${sZ(S)}. ${form(r, "What is the common difference?", "By how much does each term change to the next one?")}`, d, [
    [n, "That is the number of terms. Now find the step."], [(b - a) / n, `${n} terms have only ${n - 1} steps.`], [(b - a) / (n + 1), `${n} terms have ${n - 1} steps.`], [-d, `From ${sZ(a)} to ${sZ(b)}, the terms ${d > 0 ? "grow" : "fall"}.`], [(b - a) / (n / 2 - 1), "The number of terms is twice as great: each pair has two terms."], [n - 1, "That is the number of steps."], [d + 1, `Then the last term would be ${sZ(a + (n - 1) * (d + 1))}.`], [d - 1, `Then the last term would be ${sZ(a + (n - 1) * (d - 1))}.`],
  ], `The middle of the terms is half of ${nb(`${sZ(a)} ${pm(b)}`)}, which is ${dec((a + b) / 2)}. The sum is the number of terms times this: ${nb(`${sZ(S)} ${D} ${pZ((a + b) / 2)} = ${n}`)} terms. They have ${n - 1} steps: ${nb(`(${sZ(b)} ${pm(-a)}) ${D} ${n - 1} = ${sZ(d)}`)}.`, { int: true, ok: (v) => v !== 0 });
});
/** 1.5.1: a V and a line with one common point */
const sg = mk((r) => {
  const a = z(r, 2, 6), h = z(r, 1, 9), m = pick(r, run(-abs(a) + 1, abs(a) - 1).filter((v) => v)), b = z(r, 1, 20), k = m * h + b; if (!k) return undefined;
  return N(r, `${nb(`f(x) = ${vf({ a, h, k: 0 })} + k`)} and ${nb(`g(x) = ${lin(m, b)}`)}. ${form(r, "For which k does f(x) = g(x) have exactly one solution?", "The two graphs have exactly one point in common. What is k?")}`, k, [
    [b, `The corner is at x = ${sZ(h)}, not at x = 0. There the line has another height.`], [-m * h + b, `Put x = ${sZ(h)} into g(x). Look at the signs.`], [m * h, `Then add ${sZ(b)}, too.`], [-k, WR], [h, "That is the x-value of the corner."], [k + Math.sign(a), `Then the corner would be ${a > 0 ? "above" : "below"} the line, and there would be no solution.`], [k - Math.sign(a), `Then the corner would be ${a > 0 ? "below" : "above"} the line, and there would be two solutions.`],
  ], `The arms of the V are steeper than the line. So the line meets both arms or none, and only at the corner there is one solution. The corner is (${sZ(h)}, k). The line has the height ${nb(`${sZ(m * h)} ${pm(b)} = ${sZ(k)}`)} there. So k = ${sZ(k)}.`);
});
/** 1.5.2: the area of a region */
const si = mk((r) => {
  const m = pick(r, [1, 2, 3, 1 / 2]), n = -pick(r, [1, 2, 3, 1 / 2]), x = int(r, 2, 10), b = z(r, 1, 9), y = m * x + b, c = y - n * x, c0 = half(r) ? 0 : int(r, 1, 4), x1 = x + 0, W = x1 + c0, lo = m * -c0 + b, hi = n * -c0 + c, A = ((hi - lo) * W) / 2; if (![y, c, lo, hi, A].every(isI) || !c || A > 300) return undefined; const S: In[] = [{ m, b, s: 1 }, { m: n, b: c, s: -1 }, { c: -c0, s: 1 }];
  return N(r, `${S.map((i, j) => `${"ABC"[j]}: ${inT(i)}`).join("\n")}\n${form(r, "What is the area of the region where all three are true?", "All three must be true. Find the area of this region.")}`, A, [
    [2 * A, "The region is a triangle, so divide by 2."], [((c - b) * x) / 2, c0 ? `The region starts at x = ${sZ(-c0)}, not at x = 0.` : ""], [hi - lo, `That is the side on the line x = ${sZ(-c0)} only.`], [(hi * W) / 2, `The side on the line x = ${sZ(-c0)} goes from ${sZ(lo)} to ${sZ(hi)}.`], [((hi - lo) * y) / 2, `Use how far the third corner is from the line x = ${sZ(-c0)}: that is ${W}.`], [A + W, "Work out the three corners again."], [A - W, "Work out the three corners again."],
  ].filter(([, t]) => t) as NC, `The corners are ${pt([-c0, lo])}, ${pt([-c0, hi])} and ${pt([x, y])}, where the borders of A and B meet. One side of the triangle is on the line x = ${sZ(-c0)} and has the length ${hi - lo}. The third corner is ${W} away from it. ${nb(`${hi - lo} ${X} ${W} ${D} 2 = ${A}`)}.`, { int: true, below: false });
});
/** 1.5.3: the whole-number points of a region */
const va = mk((r) => {
  const a = pick(r, [1, 1, 2, 3]), h = z(r, 1, 9), k = z(r, 1, 9), H = int(r, 3, a === 1 ? 6 : 10), up = half(r), o = half(r), c = up ? k + H : k - H, t = o ? H - 1 : H, cn = (T: number) => run(-20, 20).reduce((s, d) => s + Math.max(0, T - a * abs(d) + 1), 0), A = cn(t); if (!c) return undefined; const V: In = { a: up ? a : -a, h, k, s: up ? 1 : -1 }, L: In = { m: 0, b: c, s: up ? -1 : 1, o }, w = Math.floor(t / a), rows = run(0, w).map((d) => t - a * d + 1);
  return N(r, `A: ${inT(V)}\nB: ${inT(L)}\n${form(r, "How many points with whole numbers for x and y solve both?", "x and y are whole numbers. How many points (x, y) solve both?")}`, A, [
    [cn(o ? H : H - 1), o ? `B has the sign ${up ? "<" : ">"}. So the points at the height ${sZ(c)} do not count.` : `B has the sign ${up ? "≤" : "≥"}. So the points at the height ${sZ(c)} count, too.`], [A - rows[0], `The points straight above or below the corner, at x = ${sZ(h)}, count, too.`], [A - (2 * w + 1) + 2 * (t / a === w ? 0 : 0), "The points on the border of the V count, too."], [(A + rows[0]) / 2, "The V has two arms. Count the points on both sides."], [2 * w + 1, "That is only the number of different x-values."], [A + rows[0], `The points at x = ${sZ(h)} count only once.`],
  ], `At x = ${sZ(h)}, y can be ${rows[0]} whole numbers. 1 to the left or to the right, it can be ${rows[1] ?? 0}${rows.length > 2 ? `, then ${rows.slice(2).join(", ")}` : ""}. So there are ${nb(`${rows[0]} + 2 ${X} (${rows.slice(1).join(" + ")}) = ${A}`)} points.`, { int: true, below: false });
});
/** 1.6.1: two numbers make the lines parallel, and one of them makes them the same line */
const sa = mk((r) => {
  const s = pick(r, [2, 3, 4, 5, 6, 8, 10, 12]), ds = run(1, s * s).filter((v) => s * s % v === 0 && v !== s), b = pick(r, ds), a = (s * s) / b, g = half(r) ? 1 : -1, t = z(r, 1, 5), q = b * t, p = g * s * t; if (b > 50 || a > 50) return undefined;
  return N(r, `${AB(`kx + ${a === 1 ? "" : a}y = ${sZ(p)}`, `${b === 1 ? "" : b}x + ky = ${sZ(q)}`)}\n${form(r, "For which k does this system have no solution?", "With one number k, no pair (x, y) solves both. Which number is k?")}`, -g * s, [
    [g * s, "With this k, both equations are the same line. So there are infinitely many solutions."], [s * s, `k × k must be ${s * s}.`], [(s * s) / 2, `k × k must be ${s * s}. Half of it is not the root.`], [a, `Put it in: the numbers ${a} and ${a} against ${b} and ${a} do not have the same ratio.`], [b, `Put it in: the numbers of x and y must have the same ratio in both equations.`], [0, "Then both equations can be solved: one gives x, and the other one gives y."], [p, "That is the right side of A."],
  ], `For no solution, the numbers of x and y have the same ratio in A and B: ${nb(`k × k = ${a} ${X} ${b} = ${s * s}`)}. So k = ${s} or k = ${sZ(-s)}. For k = ${sZ(g * s)}, A is ${imp((g * s) / b)} times B, with the right side, too: infinitely many solutions. So k = ${sZ(-g * s)}.`, { int: true });
});
/** 1.6.2: every equation has to be rearranged */
const s3 = mk((r) => {
  const v = [z(r, 1, 7), z(r, 1, 7), z(r, 1, 7)], rows = [0, 1, 2].map(() => [z(r, 1, 4), z(r, 1, 4), z(r, 1, 4)]), A = v[0] + v[1] + v[2]; rows[0][0] = 1; rows[1][1] = pick(r, [1, 1, 2]); if (abs(det3(rows)) < 2 || new Set(v.map(abs)).size < 3 || !A) return undefined; const W = ["x", "y", "z"], ks = rows.map((c) => dot(c, v)), side = (c: number[], k: number, j: number) => `${pol([c[j], W[j]])} = ${pol(...[0, 1, 2].filter((i) => i !== j).map((i): [number, string] => [-c[i], W[i]]), [k, ""])}`;
  return N(r, `${AB(...rows.map((c, i) => side(c, ks[i], i)))}\n${form(r, `What is ${nb("x + y + z")}?`, `Find ${nb("x + y + z")}.`)}`, A, [
    [v[0], "That is x only."], [v[1], "That is y only."], [v[2], "That is z only."], [v[0] + v[1], "z belongs to the sum, too."], [v[0] + v[1] - v[2], "Look at the sign of z."], [-A, WR], [v[0] * v[1] * v[2], "Add the three numbers. Do not multiply them."],
  ], `Bring the letters to one side: ${rows.map((c, i) => eq(c, ks[i])).join(", ")}. Put x from A into B and C, and solve. The solution is x = ${sZ(v[0])}, y = ${sZ(v[1])}, z = ${sZ(v[2])}, and the sum is ${sZ(A)}.`);
});
/** 1.6.3: a parabola through three points */
const e3 = mk((r) => {
  const a = pick(r, [1, 2, 3, -1, -2, -3]), b = z(r, 1, 6), c = z(r, 1, 9), xs = pick(r, [[-1, 1, 2], [-2, 1, 2], [-1, 1, 3], [-1, 2, 3], [-2, -1, 1], [1, 2, 3]]), t = pick(r, [4, 5, -3, -4]), f = (x: number) => a * x * x + b * x + c, A = f(t), y = xs.map(f); if (!A || y.includes(0)) return undefined; const m = (y[2] - y[1]) / (xs[2] - xs[1]);
  return N(r, `The graph of ${nb("f(x) = ax² + bx + c")} goes through ${xs.map((x, i) => pt([x, y[i]])).join(", ").replace(/, (\([^(]*)$/, " and $1")}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
    [y[2] + m * (t - xs[2]), "The graph is a parabola, not a straight line."], [A - c, "Then add c, too."], [a * t * t - b * t + c, `Look at the sign of b: it is ${sZ(b)}.`], [-a * t * t + b * t + c, `Look at the sign of a: it is ${sZ(a)}.`], [a + b + c, "That is f(1)."], [A + a, "Put your a, b and c into all three equations, and check."], [A - a, "Put your a, b and c into all three equations, and check."], [a * t * t + b * t - c, `Look at the sign of c: it is ${sZ(c)}.`],
  ], `Each point gives an equation: ${xs.map((x, i) => nb(`${pol([x * x, "a"], [x, "b"], [1, "c"])} = ${sZ(y[i])}`)).join(", ")}. Subtract two of them, so that c disappears. The solution is a = ${sZ(a)}, b = ${sZ(b)}, c = ${sZ(c)}. f(${sZ(t)}) = ${nb(`${sZ(a * t * t)} ${pm(b * t)} ${pm(c)} = ${sZ(A)}`)}.`);
});
/** 1.6.4: the third equation is hidden in a mean */
const w2 = mk((r) => {
  const a = int(r, 3, 30), b = int(r, 3, 30), d = int(r, 2, 15), c = a + d, T = a + b + c, m = T / 3, i = int(r, 0, 2), v = [a, b, c], w = u("kilograms", "pounds"), n = ["A", "B", "C"]; if (!isI(m) || new Set([a, b, c, m]).size < 4) return undefined;
  return N(r, `The mean weight of three packages A, B and C is ${m} ${w}. A and B together weigh ${a + b} ${w}. C weighs ${d} ${w} more than A. ${form(r, `How much does ${n[i]} weigh?`, `What is the weight of ${n[i]}?`)}`, v[i], [
    ...v.flatMap((t, j): NC => (j === i ? [] : [[t, `That is the weight of ${n[j]}.`]])), [m, "That is the mean. The packages do not have the same weight."], [T, "That is the weight of all three."], [(a + b) / 2, "A and B do not have the same weight."], [i === 2 ? abs(m - a - b) : v[i] + d, i === 2 ? `The mean is not the whole weight. All three weigh ${nb(`3 ${X} ${m} = ${T}`)}.` : `Look at the sentence with ${d} again: C is the heavier one.`],
  ], `The mean is ${m}, so all three weigh ${nb(`3 ${X} ${m} = ${T}`)}. C = ${nb(`${T} ${M} ${a + b} = ${c}`)}. A = ${nb(`${c} ${M} ${d} = ${a}`)}. B = ${nb(`${a + b} ${M} ${a} = ${b}`)}.`, { f: (x) => `${imp(x)} ${x === 1 ? w.slice(0, -1) : w}`, int: true, below: false });
});
/** 1.6.5: all k for which a point solves a system */
const is = mk((r) => {
  const a = int(r, 1, 4), h = z(r, 1, 7), b = z(r, 1, 9), R = int(r, 2, 8), y = b + a * R, m = pick(r, [1, 2, 3, -1, -2, -3]), t = h + int(r, -R + 1, R - 1), c = y - m * t, o = half(r), o2 = half(r), less = m > 0, A = less ? iv(h - R, o, t, o2) : iv(t, o2, h + R, o); if (!y || !c || !t || !(h - R) || !(h + R)) return undefined; const V: In = { a, h, k: b, s: 1, o }, L: In = { m, b: c, s: 1, o: o2 };
  return P(r, `A: ${inT(V)}\nB: ${inT(L)}\n${form(r, `For which k does (k, ${sZ(y)}) solve both?`, `(k, ${sZ(y)}) solves both. Which numbers k are possible?`)}`, A, [
    [iv(h - R, o, h + R, o), "That comes from A only. B gives a limit, too."], [less ? iv(t, o2, h + R, o) : iv(h - R, o, t, o2), `Look at B: k must be ${less ? "less" : "greater"} than ${sZ(t)}${o2 ? "" : " or equal to it"}.`], [less ? iv(h - R, !o, t, !o2) : iv(t, !o2, h + R, !o), BR], [less ? iv(-INF, true, t, o2) : iv(t, o2, INF, true), "That comes from B only. A gives a limit, too."], [less ? iv(h, o, t > h ? t : t + R, o2) : iv(t < h ? t : t - R, o2, h, o), "The V has two arms. Both of them give a limit."],
  ], `Put y = ${sZ(y)} in. A says ${nb(`${a === 1 ? "" : a}|k ${pm(-h)}| ${o ? "<" : "≤"} ${y - b}`)}, so k is in ${iv(h - R, o, h + R, o)}. B says ${nb(`${pol([m, "k"])} ${o2 ? "<" : "≤"} ${sZ(y - c)}`)}, so ${inq("k", less ? -INF : t, less || o2, less ? t : INF, less ? o2 : true)}. Both together give ${A}.`);
});
/** 1.7.1: the first wrong row step */
const mx = mk((r) => {
  const x = z(r, 1, 7), y = z(r, 1, 7), a = z(r, 2, 5), b = z(r, 2, 5), g = pick(r, [2, 3, -2, -3, 4]), c = g + a * b, k1 = x + a * y, k2 = b * x + c * y, w = int(r, 0, 3), sh = z(r, 1, 3); if (!c || !k1 || !k2) return undefined;
  let p = g, q = k2 - b * k1; if (w === 1) q = half(r) ? k2 + b * k1 : q + g * sh; if (w === 1 && half(r)) { p = c; q = k2 - b * k1; } const y2 = w === 2 ? q / p + sh : q / p, x3 = w === 3 ? (half(r) ? k1 + a * y2 : k1 - a * y2 + sh) : k1 - a * y2; if (!isI(y2) || !y2 || !x3 || abs(p) < 2 || w === 1 && p === g && q === k2 - b * k1 || w === 3 && x3 === k1 - a * y2 || abs(x3) > 99) return undefined;
  const S = [rs(2, -b, 1), nb(`R₂ ${D} ${pZ(p)}`), rs(1, -a, 2)], m = [mat([[1, a, k1], [0, p, q]]), mat([[1, a, k1], [0, 1, y2]]), mat([[1, 0, x3], [0, 1, y2]])], O = ["Every step is right", "Step 1", "Step 2", "Step 3"], fx = ["", `Row 2 should be ${nb(`0, ${sZ(g)} | ${sZ(k2 - b * k1)}`)}.`, `Row 2 should be ${nb(`0, 1 | ${sZ(q / p)}`)}.`, `Row 1 should be ${nb(`1, 0 | ${sZ(k1 - a * y2)}`)}.`];
  return P(r, `Start: ${mat([[1, a, k1], [b, c, k2]])}\nStep 1, ${S[0]}: ${m[0]}\nStep 2, ${S[1]}: ${m[1]}\nStep 3, ${S[2]}: ${m[2]}\n${form(r, "Which step is the first wrong one?", "Is there a mistake? In which step does it happen first?")}`, O[w], O.flatMap((t, i): TC => (i === w ? [] : [[t, i === 0 ? `There is a mistake. ${fx[w]}` : w && i > w ? `The mistake happens earlier. This step is right with the numbers it gets.` : `The numbers of this step are right.`]])), w ? `Work out every step again, also behind the bar. In step ${w}, there is a mistake. ${fx[w]}` : `Work out every step again, also behind the bar. All numbers are right, and the solution is x = ${sZ(x3)}, y = ${sZ(y2)}.`);
});
/** 1.7.2: from a matrix with three rows to one more step */
const mw = mk((r) => {
  const v = [int(r, 2, 12), int(r, 2, 12), int(r, 2, 12)], [x, y, w] = v, a = int(r, 1, 4), b = int(r, 1, 4), c = int(r, 1, 4), g = int(r, 2, 5), R = [[1, a, b, x + a * y + b * w], [0, 1, c, y + c * w], [0, 0, g, g * w]], k = half(r), p = int(r, 2, 6), q = int(r, 2, 6), A = p * x + q * w, un = u("kilograms", "pounds"), n = k ? ["hat", "scarf", "coat"] : ["small box", "middle box", "big box"], pl = (t: string) => (t.endsWith("x") ? `${t}es` : `${t}s`), f = (t: number) => (k ? usd(t) : `${imp(t)} ${t === 1 ? un.slice(0, -1) : un}`); if (new Set(v).size < 3) return undefined;
  return N(r, `x, y and z are the ${k ? "prices" : "weights"} of a ${n[0]}, a ${n[1]} and a ${n[2]} in ${k ? "dollars" : un}. After some row steps, the matrix is:\n${mat(R)}\n${form(r, `How much do ${p} ${pl(n[0])} and ${q} ${pl(n[2])} ${k ? "cost" : "weigh"} together?`, `What is the ${k ? "price" : "weight"} of ${p} ${pl(n[0])} and ${q} ${pl(n[2])} together?`)}`, A, [
    [x + w, `That is one ${n[0]} and one ${n[2]}.`], [p * x + q * y, `That is with the ${n[1]}, not with the ${n[2]}.`], [q * x + p * w, "The two numbers are switched."], [p * x, `The ${q} ${pl(n[2])} are missing.`], [p * x + q * g * w, `Row 3 says ${nb(`${g}z = ${g * w}`)}. Divide by ${g}.`], [p * R[0][3] + q * w, `Row 1 has y and z, too. It does not say x = ${R[0][3]}.`], [x, `That is one ${n[0]} only.`],
  ], `Row 3: ${nb(`${g}z = ${g * w}`)}, so z = ${w}. Row 2: ${nb(`y ${pm(c, "z")} = ${R[1][3]}`)}, so y = ${y}. Row 1: ${nb(`x ${pm(a, "y")} ${pm(b, "z")} = ${R[0][3]}`)}, so x = ${x}. Together: ${nb(`${p} ${X} ${x} + ${q} ${X} ${w} = ${A}`)}.`, { f, int: true, below: false });
});

export const EXTRA01 = { dr, lu, da, sl, ar, tr, re2, di, av, ru, tf, de, pw, at, af, su, sg, si, va, sa, s3, e3, w2, is, mx, mw };
