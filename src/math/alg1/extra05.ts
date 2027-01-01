// Algebra 1 Topic 5: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra05.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, lin, type Maker, nb2, pm, pZ, sZ, whole, xn } from "./build";
import { D, half, M, NB, re, u, X, z } from "./shared";
import { pieces, tab } from "./pics";

type XY = [number, number];
const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
const P = ([x, y]: XY) => `(${sZ(x)},${NB}${sZ(y)})`, cf = (a: number) => (a === 1 ? "" : a === -1 ? M : sZ(a)), bar = (h: number) => (h ? `|x ${pm(-h)}|` : "|x|"), V = (a: number, h: number, k: number) => nb2(`${cf(a)}${bar(h)}${k ? ` ${pm(k)}` : ""}`);

/** 5.1.1: two points give the rule, and the rule gives a third point */
const gsa: Maker = mk((r) => {
  const a = z(r, 2, 9), b = z(r, 1, 30), p = int(r, 1, 6), q = int(r, 1, 9), t = int(r, 1, 12), s = half(r) ? 1 : -1, e = half(r) ? 1 : -1, f = (x: number) => a * abs(x) + b; if (new Set([p, q, t]).size < 3 || q < p) return undefined; const A: XY = [s * p, f(p)], B: XY = [-s * q, f(q)], w = f(t);
  return xn(r, `The graph of ${nb2("f(x) = a|x| + b")} goes through ${P(A)} and ${P(B)}. What is f(${sZ(e * t)})?`, w, [
    [f(-t) - 2 * b, "Look at the sign of b."], [a * t, `That is a ${X} ${t}. Add b, too.`], [-a * t + b, `The bars make ${sZ(-t)} positive, and a is ${sZ(a)}.`], [a, "That is a."], [b, "That is b, the value for x = 0."], [A[1] + ((B[1] - A[1]) / (B[0] - A[0])) * (e * t - A[0]), "The two points lie on different arms of the V. Use |x|, not x."], [-w, WR],
  ], `${nb2(`|${sZ(A[0])}| = ${p}`)} and ${nb2(`|${sZ(B[0])}| = ${q}`)}. So from ${p} to ${q}, the value changes by ${sZ(B[1])} ${M} ${pZ(A[1])} = ${sZ(B[1] - A[1])}, and ${nb2(`a = ${sZ(a)}`)}. Then ${nb2(`b = ${sZ(A[1])} ${M} ${pZ(a * p)} = ${sZ(b)}`)}. So f(${sZ(e * t)}) = ${sZ(a)} ${X} ${t} ${pm(b)} = ${sZ(w)}.`, SI);
});
/** 5.1.2: two equal values tell where the corner is */
const tba: Maker = mk((r) => {
  const a = z(r, 2, 9), h = z(r, 1, 9), d = int(r, 2, 8), k = z(r, 1, 30), n = int(r, 1, 15), x = h + (half(r) ? n : -n), e = a * d + k, w = a * n + k; if (n === d || !e || !x || h === d || h === -d) return undefined;
  const col = [[h - d, e], [h + d, e], [x, w]].sort((p, q) => p[0] - q[0]);
  return xn(r, `The table belongs to ${nb2(`f(x) = ${sZ(a)}|x ${M} h| + k`)}. Which number is missing?`, w, [
    [k, "That is k, the value at the corner."], [a * n, "That is not the end yet. Add k."], [-a * n + k, "The part between the bars is never negative."], [e + a * (n + d), `Count the steps from the corner, x = ${sZ(h)}, not from one of the two equal values.`], [e, "That is the value of the other two x, but this x is not as far from the corner."], [a * abs(x) + k, `The corner is at x = ${sZ(h)}, not at 0.`], [-w, WR], [w + a, `That is one step too ${a > 0 ? "many" : "far up"}.`],
  ], `Equal values are equally far from the corner. So h is in the middle of ${sZ(h - d)} and ${sZ(h + d)}: h = ${sZ(h)}. There, ${nb2(`${sZ(a)} ${X} ${d} + k = ${sZ(e)}`)}, so k = ${sZ(k)}. For x = ${sZ(x)}, the distance is ${n}: ${sZ(a)} ${X} ${n} ${pm(k)} = ${sZ(w)}.`, { ...SI, pic: tab(col.map(([x]) => sZ(x)), col.map(([x, y]) => (x === h - d || x === h + d ? sZ(y) : "?")), ["x", "f(x)"]) });
});
/** 5.1.3: horizontal lines and the ends of a V */
const drg: Maker = mk((r) => {
  const s = half(r) ? 1 : -1, h = int(r, -2, 2), k = -s * int(r, 1, 4), p = int(r, 2, 6), q = int(r, 2, 6), X0 = 5, Y0 = 4, A: XY = [h - p, k + s * p], B: XY = [h + q, k + s * q], oa = half(r), ob = half(r); if (p === q || !h && !k || [A, B].some(([x, y]) => abs(x) > X0 || abs(y) > Y0)) return undefined;
  const lo = Math.min(p, q), op = p < q ? oa : ob, w = op ? lo - 1 : lo, far = Math.max(p, q); if (w < 1) return undefined; const cl = [A, B].filter((_, i) => ![oa, ob][i]), on = [A, B].filter((_, i) => [oa, ob][i]);
  return xn(r, `For how many integers k does the line y = k meet this graph exactly twice?`, w, [
    [w + 1, `At the corner, the line y = ${sZ(k)} meets the graph only once.`], [w - 1, "That is one line too few. Look at each height between the corner and the end of the shorter arm."], [far, "Some of these lines meet only one of the two arms, because the arms have different lengths."], [far - lo, "Those lines meet only the longer arm. So they meet the graph once."], [op ? lo : lo - 1, `Look at the end of the shorter arm: ${op ? "an open circle does not belong to the graph" : "the dot belongs to the graph"}.`], [far + 1, "These are all the lines that meet the graph, also the ones that meet it once."], [p + q, "Count the heights, not the steps to the side."], [w + 2, "Go through the heights one after the other, from the corner to the end of the shorter arm."],
  ], `The corner has the height ${sZ(k)}: there, the line meets the graph once. The shorter arm ends at the height ${sZ(k + s * lo)}, with ${op ? "an open circle, so this height does not count" : "a dot, so this height counts"}. The lines from ${w === 1 ? `y = ${sZ(k + s)} only` : `y = ${sZ(k + s)} to y = ${sZ(k + s * w)}`} meet both arms: ${w}.`, { ...IN, pic: pieces([[A, [h, k], B]], cl, on, X0, Y0) });
});
/** 5.1.4: the range ends at the corner and at the farther end */
const dre: Maker = mk((r) => {
  const s = half(r) ? 1 : -1, a = s * int(r, 2, 9), h = z(r, 1, 9), k = z(r, 1, 30), p = int(r, 2, 9), q = int(r, 2, 9), E = k + a * Math.max(p, q), w = k + a * Math.min(p, q), nr = p < q ? h - p : h + q, fr = p < q ? h + q : h - p; if (p === q || !w || !nr || !fr || !E) return undefined;
  const R = s > 0 ? [k, E] : [E, k];
  return xn(r, `${nb2(`f(x) = a|x ${pm(-h)}| + k`)} opens ${s > 0 ? "up" : "down"}. Its domain is ${nb2(`${sZ(h - p)} ≤ x ≤ ${sZ(h + q)}`)}, and its range is ${nb2(`${sZ(R[0])} ≤ y ≤ ${sZ(R[1])}`)}. What is f(${sZ(nr)})?`, w, [
    [E, `That is the value at the end farther away from the corner, x = ${sZ(fr)}.`], [k, `That is the value at the corner, x = ${sZ(h)}.`], [a, "That is a."], [a * Math.min(p, q), `That is a ${X} ${Math.min(p, q)}. Add k, too.`], [k - a * Math.min(p, q), `The V opens ${s > 0 ? "up" : "down"}, so a is ${s > 0 ? "positive" : "negative"}.`], [-w, WR], [E - a * Math.min(p, q), `Start at the corner, where the value is ${sZ(k)}.`],
  ], `The V opens ${s > 0 ? "up" : "down"}, so k = ${sZ(k)}. The end x = ${sZ(fr)} is farther from the corner (${Math.max(p, q)} steps) and has the value ${sZ(E)}. So ${nb2(`${Math.max(p, q)}a = ${sZ(E - k)}`)} and a = ${sZ(a)}. x = ${sZ(nr)} is ${Math.min(p, q)} steps away: ${sZ(a)} ${X} ${Math.min(p, q)} ${pm(k)} = ${sZ(w)}.`, SI);
});
/** 5.1.5: the average speed of two unequal parts */
const rcl: Maker = mk((r) => {
  const c = pick(r, [["truck", u(40, 25), u(100, 65), 5], ["bus", u(30, 20), u(100, 65), 5], ["car", u(50, 30), u(120, 75), 5], ["cyclist", u(12, 8), u(28, 18), 1]] as [string, number, number, number][]), v = () => c[3] * int(r, Math.ceil(c[1] / c[3]), Math.floor(c[2] / c[3])), a = v(), b = v(), s = int(r, 1, 4), t = int(r, 1, 4), d = a * s, e = b * t, w = (d + e) / (s + t), U = u("kilometers", "miles"); if (a === b || s === t || !whole(w) || w === (a + b) / 2) return undefined;
  return xn(r, `A ${c[0]} goes ${d} ${U} at ${a} ${U} an hour, and then ${e} ${U} at ${b} ${U} an hour. What is the average speed for the whole way, in ${U} an hour?`, w, [
    [(a + b) / 2, "The two parts take different times, so the middle of the two speeds is not the average."], [d + e, `That is the whole way. Divide it by the time.`], [s + t, "That is the time in hours."], [(d + e) / 2, `The whole way takes ${s + t} hours, not 2.`], [a + b, "Speeds of two parts are not added."], [s > t ? b : a, "That is the speed of one part only."], [(a * t + b * s) / (s + t), "The times are switched here."],
  ], `Find the times: ${d} ${D} ${a} = ${s} and ${e} ${D} ${b} = ${t}, together ${s + t} hours. The whole way is ${d + e} ${U}. And ${d + e} ${D} ${s + t} = ${w}.`, IN);
});
/** 5.2.1: two places without a jump */
const gpw: Maker = mk((r) => {
  const p = int(r, -6, 4), q = p + int(r, 2, 7), m = z(r, 2, 6), n = z(r, 1, 5), c = z(r, 1, 12), b = z(r, 2, 6), a = n * p + c - m * p, d = n * q + c - b * q, w = a + b; if (!p || !q || m === n || b === n || !a || !d || abs(d) > 60 || !w) return undefined;
  return xn(r, `The graph of f has no jump. What is a + b?\n${nb2(`f(x) = ${lin(m, 0)} + a for x < ${sZ(p)}`)}\n${nb2(`f(x) = ${lin(n, c)} for ${sZ(p)} ≤ x ≤ ${sZ(q)}`)}\n${nb2(`f(x) = bx ${pm(d)} for x > ${sZ(q)}`)}`, w, [
    [a, "That is only a."], [b, "That is only b."], [a - b, "That is a minus b."], [c + b, `The pieces must meet at x = ${sZ(p)}, not at x = 0.`], [n * p + c + m * p + b, `Look at the sign of ${sZ(m)} ${X} ${pZ(p)} = ${sZ(m * p)}.`], [a + (n * q + c + d) / q, `Look at the sign of ${sZ(d)} when you solve for b.`], [-w, WR],
  ], `At x = ${sZ(p)}, the middle rule gives ${sZ(n * p + c)}. So ${nb2(`${sZ(m * p)} + a = ${sZ(n * p + c)}`)} and a = ${sZ(a)}. At x = ${sZ(q)}, it gives ${sZ(n * q + c)}. So ${nb2(`${q === 1 ? "" : q === -1 ? M : sZ(q)}b ${pm(d)} = ${sZ(n * q + c)}`)} and b = ${sZ(b)}. And ${sZ(a)} + ${pZ(b)} = ${sZ(w)}.`, SI);
});
/** 5.2.2: a price in two parts against a fixed price */
const epw: Maker = mk((r) => {
  const c = pick(r, [["posters", 6, 20], ["T-shirts", 9, 25], ["plants", 5, 18], ["mugs", 6, 18]] as [string, number, number][]), p = int(r, c[1] + 3, c[2]), q = int(r, c[1] - 2, p - 3), s = int(r, q + 1, p - 1), n = int(r, 4, 20), x = ((p - q) * n) / (s - q); if (!whole(x) || x > 120) return undefined;
  return xn(r, `Shop A sells ${c[0]} for $${p} each up to ${n} ${c[0]}, and for $${q} for each one past ${n}. Shop B always takes $${s} for each. For how many ${c[0]} do both shops ask for the same price?`, x, [
    [x - n, `Those are only the ${c[0]} past ${n}.`], [(p * n) / (s - q), `The cheaper price counts only past ${n}: x ${M} ${n}, not x.`], [n, `For ${n} ${c[0]}, shop A takes ${sZ(p * n)} dollars, and shop B ${sZ(s * n)}.`], [s * x, "That is the price in dollars."], [2 * n, `Test it: shop A takes ${sZ(p * n + q * n)} dollars, and shop B ${sZ(2 * s * n)}.`], [x + 1, "Test it: the two prices are not the same."], [x - 1, "Test it: the two prices are not the same."],
  ].filter(([v]) => v !== x) as [number, string][], `Up to ${n}, shop A is always more expensive. Past ${n}, it takes ${nb2(`${sZ(p * n)} + ${q}(x ${M} ${n}) = ${q}x + ${sZ(p * n - q * n)}`)}. Shop B takes ${nb2(`${s}x`)}. So ${s === q + 1 ? "" : `${nb2(`${s - q}x = ${sZ((p - q) * n)}`)}, and `}x = ${x}. Both prices are ${sZ(s * x)} dollars.`, IN);
});
/** 5.3.1: every started group costs a whole trip */
const stf: Maker = mk((r) => {
  const c = pick(r, [["A ferry", "cars", "car", [6, 20], [12, 30]], ["A small bus", "guests", "guest", [12, 20], [4, 9]], ["A boat", "guests", "guest", [8, 24], [6, 15]]] as [string, string, string, XY, XY][]), m = int(r, ...c[3]), p = int(r, ...c[4]), T = 5 * int(r, 6, 20), N = int(r, 2 * m + 1, 9 * m), t = Math.ceil(N / m), w = N * p - t * T; if (N % m === 0 || w < 10 || T > 0.8 * m * p) return undefined;
  return xn(r, `${c[0]} takes at most ${m} ${c[1]} on each trip. Each trip costs the owner $${T}, and each ${c[2]} pays $${p}. ${N} ${c[1]} want to go, and the owner makes as few trips as possible. How many dollars are left for the owner?`, w, [
    [N * p - (t - 1) * T, `${t - 1} trips are not enough for ${N} ${c[1]}. The rest need one more trip.`], [N * p, `That is what the ${c[1]} pay. Subtract the costs of the trips.`], [t * T, "Those are the costs of the trips."], [N * p - T, `The owner makes ${t} trips, not only one.`], [t * m * p - t * T, `The last trip is not full. Only ${N} ${c[1]} pay.`], [m * p - T, "That is for one full trip only."], [N * p - (t + 1) * T, "That is one trip too many."],
  ], `${N} ${D} ${m} is more than ${t - 1}, and a started trip counts in full: ceiling(${N}/${m}) = ${t} trips. They cost ${t} ${X} $${T} = $${sZ(t * T)}. The ${c[1]} pay ${N} ${X} $${p} = $${sZ(N * p)}. And ${sZ(N * p)} ${M} ${sZ(t * T)} = ${sZ(w)}.`, IN);
});
/** 5.4.1: the order of the steps counts */
const taf: Maker = mk((r) => {
  const h = z(r, 1, 9), k = z(r, 1, 9), a = int(r, 2, 6), f = half(r), t = z(r, 1, 12), d = abs(t - h), s = f ? -a : a, w = s * (d + k); if (!d || !w || d + k === 0) return undefined;
  return xn(r, `The graph of ${nb2("f(x) = |x|")} is first moved ${abs(h)} ${h > 0 ? "right" : "left"} and ${abs(k)} ${k > 0 ? "up" : "down"}. Then it is stretched vertically by the factor ${a}${f ? ", and at the end it is reflected over the x-axis" : ""}. This is the graph of g. What is g(${sZ(t)})?`, w, [
    [s * d + k, `The move comes first. So the ${a} multiplies the ${abs(k)}, too.`], [s * d + (f ? -1 : 1) * k, `The move comes first. So the ${a} multiplies the ${abs(k)}, too.`], [s * (abs(t + h) + k), `A move to the ${h > 0 ? "right is x − " : "left is x + "}${abs(h)} between the bars.`], [-w, f ? "The reflection at the end turns the sign of every height around." : WR], [s * (d - k), `${k > 0 ? "Up" : "Down"} means ${k > 0 ? "adding" : "subtracting"} after the bars.`], [d + k, `That is the height before the ${f ? "stretch and the reflection" : "stretch"}.`], [s * (t - h + k), "The bars make the number positive."],
  ], `After the move, the rule is ${V(1, h, k)}. For x = ${sZ(t)}, this is ${d} ${pm(k)} = ${sZ(d + k)}. The stretch multiplies the whole height: ${a} ${X} ${pZ(d + k)} = ${sZ(a * (d + k))}.${f ? ` The reflection changes the sign: ${sZ(w)}.` : ""}`, SI);
});
/** 5.4.2: from the x-intercepts to the vertex */
const gaf: Maker = mk((r) => {
  const a = z(r, 1, 8), h = z(r, 1, 9), d = int(r, 1, 9), n = int(r, 1, 14), x = h + (half(r) ? n : -n), y = a * (n - d), k = -a * d; if (n === d || h === d || h === -d || !x || abs(k) < 3) return undefined;
  return xn(r, `The graph of ${nb2(`f(x) = a|x ${M} h| + k`)} crosses the x-axis at ${sZ(h - d)} and ${sZ(h + d)}, and it goes through ${P([x, y])}. What is the height k of the vertex?`, k, [
    [-k, `The V opens ${a > 0 ? "up, so its vertex is below" : "down, so its vertex is above"} the x-axis.`], [h, "That is h, the x-coordinate of the vertex."], [a, "That is a. The height is 0 at the two crossing points."], [-a * 2 * d, `From the vertex to a crossing point, there are ${d} steps, not ${2 * d}.`], [y - a * d, `From the vertex to x = ${sZ(x)}, there are ${n} steps, not ${d}.`], [y, "That is the height of the given point."], [k + a, "That is the height one step away from the vertex."],
  ], `The vertex is in the middle of ${sZ(h - d)} and ${sZ(h + d)}: h = ${sZ(h)}. From the crossing point ${P([x > h ? h + d : h - d, 0])} to ${P([x, y])}, there ${abs(n - d) === 1 ? "is 1 step" : `are ${abs(n - d)} steps`}, and the height changes by ${sZ(y)}. ${n > d ? "This is away from" : "This is toward"} the vertex, so a = ${sZ(a)}. From the vertex to a crossing point, there ${d === 1 ? "is 1 step" : `are ${d} steps`}: ${nb2(`${d === 1 ? "" : d + " " + X + " "}${d === 1 ? sZ(a) : pZ(a)} + k = 0`)}, so k = ${sZ(k)}.`, SI);
});
export const EXTRA5 = { gsa, tba, drg, dre, rcl, gpw, epw, stf, taf, gaf };
