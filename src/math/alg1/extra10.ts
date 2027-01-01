// Algebra 1 Topic 10: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra10.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, lin, type Maker, nb2, pm, pol, pZ, quad, sZ, whole, xn } from "./build";
import { D, half, M, re, X, z } from "./shared";
import { curves } from "./pics";

const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
type W = [number, string][];
const cf = (a: number) => (a === 1 ? "" : a === -1 ? M : sZ(a)), tms = (a: number) => (abs(a) === 1 ? cf(a) : `${sZ(a)} ${X} `), xh = (h: number) => `x ${h < 0 ? "+" : M} ${abs(h)}`;

/** 10.1.1: the start and a point give the rule, the rule gives another point */
const gsr: Maker = mk((r) => {
  const a = z(r, 1, 5), h = z(r, 1, 12), k = z(r, 1, 15), d = int(r, 2, 5), t = int(r, 1, 9), p = h + d * d, q = k + a * d, v = k + a * t, w = h + t * t; if (t === d || !w || !q) return undefined;
  return xn(r, `The graph of a square root function f starts at (${sZ(h)}, ${sZ(k)}) and goes through (${sZ(p)}, ${sZ(q)}). At which x is ${nb2(`f(x) = ${sZ(v)}`)}?`, w, [
    [t * t, `That is the number under the root. Solve ${xh(h)} = ${t * t}.`], [h + t, `Square ${t}: under the root stands ${t * t}.`], [t * t - h, `Solve ${xh(h)} = ${t * t}. Watch the sign.`], [h + (a * t) ** 2, `Divide by ${sZ(a)} before you square.`], [h + d * d * (t / d), "The graph is not a straight line."], [t, "That is the value of the root. Now find x."], [w + 1, `Test it: under the root stands ${t * t + 1}.`], [w - 1, `Test it: under the root stands ${t * t - 1}.`],
  ].filter(([v]) => whole(v as number)) as W, `From the start, x changes by ${d * d}, so the root is ${d}. The height changes by ${sZ(a * d)}, so the number in front is ${sZ(a)}. For the height ${sZ(v)}, the change is ${sZ(a * t)}, so the root is ${t}. Under it stands ${t * t}: x = ${sZ(h)} + ${t * t} = ${sZ(w)}.`, SI);
});
/** 10.1.2: domain and range give the two missing numbers */
const dre: Maker = mk((r) => {
  const a = z(r, 2, 6), m = pick(r, [2, 3, 4, 5, -2, -3, -4, -5]), p = z(r, 1, 9), c = z(r, 1, 20), t = int(r, 1, 10), b = -m * p, n = (t * t - b) / m, w = a * t + c; if (!whole(n) || !n || n === p || !w || abs(n) > 40) return undefined;
  return xn(r, `The function ${nb2(`f(x) = ${sZ(a)}√(${sZ(m)}x + b) + c`)} has the domain ${nb2(`x ${m > 0 ? "≥" : "≤"} ${sZ(p)}`)} and the range ${nb2(`y ${a > 0 ? "≥" : "≤"} ${sZ(c)}`)}. What is f(${sZ(n)})?`, w, [
    [a * t, `Then add c, too: it is ${sZ(c)}.`], [a * t * t + c, `The square root of ${t * t} is ${t}.`], [a * t - c, `The border of the range is c: ${sZ(c)}. Look at its sign.`], [a + t + c, `The ${sZ(a)} in front is a factor.`], [-w, WR], [t + c, `Multiply the root by ${sZ(a)}, too.`], [c, `That is the value at the border x = ${sZ(p)}, where the root is 0.`], [w + a, "Work out the number under the root again."], [w - a, "Work out the number under the root again."],
  ], `The root is 0 at the border x = ${sZ(p)}: ${nb2(`${sZ(m * p)} + b = 0`)}, so b = ${sZ(b)}. There the value is c, so c = ${sZ(c)}. For x = ${sZ(n)}, the number under the root is ${sZ(m * n)} + ${pZ(b)} = ${t * t}, and the root is ${t}. So f(${sZ(n)}) = ${sZ(a)} ${X} ${t} ${pm(c)} = ${sZ(w)}.`, SI);
});
/** 10.1.3: from the picture to the range of another function */
const drg: Maker = mk((r) => {
  const s = half(r) ? 1 : -1, g = half(r) ? 1 : -1, h = z(r, 1, 3), k = z(r, 1, 3), a = pick(r, [2, 3, 4, -2, -3, -4]), c = z(r, 1, 15), B = a * k + c, up = a * s > 0; if (!B) return undefined;
  return xn(r, `This graph of f goes on without end. The function ${nb2(`g(x) = ${sZ(a)}f(x) + c`)} has the range ${nb2(`y ${up ? "≥" : "≤"} ${sZ(B)}`)}. What is c?`, c, [
    [B - k, `The heights of f are multiplied by ${sZ(a)} first.`], [B - a * h, `${sZ(h)} is the x-value of the start. Use its height.`], [B + a * k, `The start has the height ${sZ(k)}. Look at the signs.`], [a * k, `That is ${sZ(a)} times the height of the start. How far is it to ${sZ(B)}?`], [-c, WR], [B, `That is the border of the range of g. The start of f is not at the height 0.`], [c + 1, "Then the border of the range is 1 too high."], [c - 1, "Then the border of the range is 1 too low."],
  ], `The graph of f starts at (${sZ(h)}, ${sZ(k)}). In g, this height becomes ${nb2(`${sZ(a)} ${X} ${pZ(k)} + c = ${sZ(a * k)} + c`)}. It is the border of the range. So ${nb2(`${sZ(a * k)} + c = ${sZ(B)}`)}, and c = ${sZ(c)}.`, { ...SI, pic: curves([(x) => k + s * Math.sqrt(g * (x - h))], [-5, 5], [-5, 5], { pts: [[h, k]] }) });
});
/** 10.1.4: two average rates give a third one */
const arc: Maker = mk((r) => {
  const a = z(r, 1, 9), b = z(r, 1, 9), d = int(r, 2, 8), e = int(r, 2, 9), p = int(r, 0, 6), w = (a * d + b * e) / (d + e), q = p + d, s = q + e; if (!whole(w) || !w || a === b || d === e || w === (a + b) / 2) return undefined;
  return xn(r, `From x = ${p} to x = ${q}, the average rate of change of f is ${sZ(a)}. From x = ${q} to x = ${s}, it is ${sZ(b)}. What is it from x = ${p} to x = ${s}?`, w, [
    [(a + b) / 2, "The two parts are not equally wide. So do not take the middle of the two rates."], [a + b, "Rates of two parts are not added."], [a * d + b * e, `That is the whole change of f. Divide it by ${d + e}.`], [(a * e + b * d) / (d + e), "Each rate belongs to its own part. Here the two widths are switched."], [(a * d + b * e) / 2, `Divide by the whole change of x, ${d + e}.`], [-w, WR], [w + 1, "Add the two changes of f again."], [w - 1, "Add the two changes of f again."],
  ].filter(([v]) => whole(v as number)) as W, `From x = ${p} to x = ${q}, f changes by ${d} ${X} ${pZ(a)} = ${sZ(a * d)}. From x = ${q} to x = ${s}, it changes by ${e} ${X} ${pZ(b)} = ${sZ(b * e)}. Together: ${sZ(a * d + b * e)}. x changes by ${d + e}. So the rate is ${sZ(a * d + b * e)} ${D} ${d + e} = ${sZ(w)}.`, SI);
});
/** 10.2.1: a sum of two cube roots as one cube root */
const cbr: Maker = mk((r) => {
  const m = pick(r, [2, 3, 4, 5, 6, 7]), a = int(r, 1, 6), b = int(r, 1, 5), s = half(r) ? 1 : -1, t = a + s * b, w = t ** 3 * m, A = a ** 3 * m, B = b ** 3 * m, rt = (k: number) => `${k === 1 ? "" : k}∛${m}`; if (a === b || t < 2 || a + b < 3 || t > 8) return undefined;
  return xn(r, `${nb2(`∛${sZ(A)} ${s > 0 ? "+" : M} ∛${sZ(B)} = ∛n`)}. What is n?`, w, [
    [A + s * B, "The numbers under two roots cannot be added or subtracted. Simplify each root first."], [t * m, `${t} must be raised to the power 3 before it goes under the root.`], [t * t * m, `${t} is the cube root of ${sZ(t ** 3)}, not of ${t * t}.`], [(a - s * b) ** 3 * m, "Look at the sign between the two roots."], [t ** 3, `${m} stays under the root, too.`], [t, `That is the number in front of ∛${m}.`], [w + m, `Take ${t} three times as a factor, and then multiply by ${m}.`], [w - m, `Take ${t} three times as a factor, and then multiply by ${m}.`],
  ].filter(([v]) => v as number > 0 && v !== w) as W, `${[[A, a], [B, b]].filter(([, k]) => k > 1).map(([N, k]) => `∛${sZ(N)} = ${rt(k)}`).join(" and ")}. ${s > 0 ? "Together they are" : "The difference is"} ${rt(t)}. And ${t} is the cube root of ${sZ(t ** 3)}, so n = ${sZ(t ** 3)} ${X} ${m} = ${sZ(w)}.`, { ...IN, f: sZ });
});
/** 10.2.2: middle and point, then the x-axis */
const gcr: Maker = mk((r) => {
  const a = z(r, 1, 6), t = z(r, 1, 5), k = -a * t, h = z(r, 1, 15), d = z(r, 1, 4), p = h + d ** 3, q = k + a * d, w = h + t ** 3; if (d === t || !q || !p || !w) return undefined;
  return xn(r, `The graph of a cube root function f has its middle at (${sZ(h)}, ${sZ(k)}) and goes through (${sZ(p)}, ${sZ(q)}). At which x does it cross the x-axis?`, w, [
    [h - t ** 3, `The root must be ${sZ(t)}. Look at its sign.`], [h + t, `The root is ${sZ(t)}. Raise it to the power 3.`], [t ** 3, `That is the number under the root. Solve ${xh(h)} = ${sZ(t ** 3)}.`], [h + Math.sign(t) * t * t, `${sZ(t)} must be raised to the power 3, not squared.`], [t ** 3 - h, `Solve ${xh(h)} = ${sZ(t ** 3)}. Watch the sign.`], [h + k ** 3, `Divide by ${sZ(a)} before you take the power.`], [-w, WR], [w + 1, `Test it: then the number under the root is ${sZ(t ** 3 + 1)}.`], [w - 1, `Test it: then the number under the root is ${sZ(t ** 3 - 1)}.`],
  ].filter(([v]) => abs(v as number) < 1000) as W, `From the middle, x changes by ${sZ(d ** 3)}, so the root is ${sZ(d)}. The height changes by ${sZ(a * d)}, so the number in front is ${sZ(a)}. On the x-axis: ${nb2(`${cf(a)}∛(${xh(h)}) ${pm(k)} = 0`)}, so the root is ${sZ(t)}, and ${nb2(`${xh(h)} = ${sZ(t ** 3)}`)}. So x = ${sZ(w)}.`, SI);
});
/** 10.3.1: the range gives the level of an exponential function */
const drx: Maker = mk((r) => {
  const b = pick(r, [2, 3, 4, 5]), a = z(r, 1, 9), k = z(r, 1, 20), n = int(r, 2, b > 3 ? 3 : 5), w = a * b ** n + k, y0 = a + k, y1 = a * b + k; if (!y0 || !y1 || !w || abs(w) > 2000) return undefined;
  return xn(r, `The function ${nb2(`f(x) = a ${X} b^(x) + k`)} has the range ${nb2(`y ${a > 0 ? ">" : "<"} ${sZ(k)}`)}. ${nb2(`f(0) = ${sZ(y0)}`)} and ${nb2(`f(1) = ${sZ(y1)}`)}. What is f(${n})?`, w, [
    [a * b ** n, `Then add k, too: it is ${sZ(k)}.`], [y0 + n * (y1 - y0), "That would be a linear function. Here a power grows by a factor."], [y0 * b ** n, `f(0) is a + k, not a. Subtract ${sZ(k)} first.`], [a * b ** (n - 1) + k, `The factor ${b} stands there ${n} times.`], [a * b * n + k, `b^(${n}) means ${n} equal factors. Do not multiply by ${n}.`], [a * b ** n - k, `k is ${sZ(k)}. Look at its sign.`], [-w, WR], [a * b ** (n + 1) + k, `The factor ${b} stands there only ${n} times.`],
  ].filter(([v]) => whole(v as number)) as W, `The border of the range is k, so k = ${sZ(k)}. f(0) = a + k, so a = ${sZ(y0)} ${M} ${pZ(k)} = ${sZ(a)}. f(1) = ab + k, so ab = ${sZ(y1)} ${M} ${pZ(k)} = ${sZ(a * b)}, and b = ${b}. Then f(${n}) = ${tms(a)}${b ** n} ${pm(k)} = ${sZ(w)}.`, { ...SI, f: sZ });
});
/** 10.4.1: compare the vertices, not the last numbers */
const trf: Maker = mk((r) => {
  const a = pick(r, [1, 1, 2, -1]), h = z(r, 1, 7), k = z(r, 1, 12), H = z(r, 1, 7), K = z(r, 1, 12), c = a * h * h + k, C = a * H * H + K, v = half(r), w = abs(v ? K - k : H - h); if (h === H || k === K || !c || !C || w < 1) return undefined;
  const dir = v ? (K > k ? "up" : "down") : H > h ? "right" : "left";
  return xn(r, `The graph of ${nb2(`f(x) = ${quad(a, -2 * a * h, c)}`)} moves to the graph of ${nb2(`g(x) = ${quad(a, -2 * a * H, C)}`)}. How many units does it move ${dir}?`, w, ([
    [abs(C - c), v ? "Those are the heights at x = 0. Compare the vertices." : "That is the difference of the two last numbers. Compare the vertices."], [abs(v ? H - h : K - k), `That is how far it moves ${v ? "to the side" : "up or down"}.`], [abs(2 * a * (H - h)), "That is the difference of the numbers in front of x. Find the axis of each graph first."], [abs(v ? K + k : H + h), `Look at the signs: it goes from ${sZ(v ? k : h)} to ${sZ(v ? K : H)}.`], [w + 1, "Work out the two vertices again."], [w - 1, "Work out the two vertices again."], [w + 2, "Work out the two vertices again."],
  ] as W).filter(([v2]) => v2 > 0 && v2 !== w), `The axes are x = ${sZ(h)} and x = ${sZ(H)}. Put them in: the vertices are (${sZ(h)}, ${sZ(k)}) and (${sZ(H)}, ${sZ(K)}). So the graph moves ${abs(H - h)} ${H > h ? "right" : "left"} and ${abs(K - k)} ${K > k ? "up" : "down"}.`, IN);
});
/** 10.5.1: what stays and what cancels */
const rfl: Maker = mk((r) => {
  const a = z(r, 1, 4), b = z(r, 1, 6), c = z(r, 1, 8), d = z(r, 1, 12), n = int(r, 1, 4), pl = half(r), odd = a * n ** 3 + c * n, ev = b * n * n + d, w = 2 * (pl ? odd : ev), f = odd + ev, g = odd - ev; if (!w || !f || !g || !odd || !ev || abs(w) > 400) return undefined;
  return xn(r, `${nb2(`f(x) = ${pol([a, "x³"], [b, "x²"], [c, "x"], [d, ""])}`)}, and ${nb2(`g(x) = ${M}f(${M}x)`)}. What is ${nb2(`f(${n}) ${pl ? "+" : M} g(${n})`)}?`, w, [
    [pl ? f - g : f + g, pl ? `That is f(${n}) ${M} g(${n}).` : `That is f(${n}) + g(${n}).`], [f, `That is only f(${n}).`], [g, `That is only g(${n}).`], [pl ? 0 : 2 * f, `${M}f(${M}x) is not ${M}f(x). Put ${M}${n} in first.`], [w / 2, pl ? "Two terms are in both values. So they count two times." : "Two terms have opposite signs in the two values. So they count two times."], [-w, WR], [w + 2, "Work out both values again, term by term."], [w - 2, "Work out both values again, term by term."],
  ], `f(${n}) = ${sZ(f)}. f(${M}${n}) = ${sZ(-g)}, so g(${n}) = ${sZ(g)}. Then ${sZ(f)} ${pl ? "+" : M} ${pZ(g)} = ${sZ(w)}. It is also quick with the rule: g(x) = ${pol([a, "x³"], [-b, "x²"], [c, "x"], [-d, ""])}.`, SI);
});
/** 10.5.2: what a stretch does to an area */
const dil: Maker = mk((r) => {
  const a = pick(r, [2, 3, 4, 5, 6, 8, 10, 12]), b = pick(r, [2, 3, 4, 5]), dv = half(r), T = int(r, 2, 30), w = dv ? T * a * b : (T * a) / b; if (!whole(w) || w > 1500 || a === b && !dv) return undefined;
  return xn(r, `Three points of the graph of f are the corners of a triangle with the area ${T}. Its base is horizontal. What is the area of the triangle that these points make on the graph of ${nb2(dv ? `g(x) = ${a}f(x/${b})` : `g(x) = ${a}f(${b}x)`)}?`, w, ([
    [T * a, `The number next to x changes the base, too.`], [dv ? T * b : T / b, `The ${a} in front of f changes the height, too.`], [dv ? (T * a) / b : T * a * b, dv ? `x/${b} makes the graph ${b} times as wide, not narrower.` : `${b}x makes the graph narrower, not wider.`], [dv ? T * (a + b) : T + a + b, "The two changes are factors. Do not add them."], [T * a * a, `The height is multiplied by ${a}, and the base by another number.`], [T, "The area stays the same only when the graph is moved or reflected."], [w + T, "Multiply the height and the base by their factors again."], [w * 2, "Take half of base times height for both triangles."],
  ] as W).filter(([v]) => whole(v) && v !== w), `The ${a} in front multiplies every height by ${a}. ${dv ? `x/${b} makes every distance to the side ${b} times as long` : `${b}x divides every distance to the side by ${b}`}. So the area is ${T} ${X} ${a} ${dv ? X : D} ${b} = ${sZ(w)}.`, { ...IN, f: sZ });
});
/** 10.5.3: back through all steps */
const tfn: Maker = mk((r) => {
  const q = z(r, 1, 9), c = z(r, 1, 12), a = int(r, 2, 6), e = z(r, 1, 15), rf = half(r), s = rf ? -1 : 1, v = s * a * (q + c) + e, p = z(r, 1, 9), UD = (n: number) => `${abs(n)} up`.replace("up", n > 0 ? "up" : "down"); if (!v || q + c === 0) return undefined;
  return xn(r, `The graph of f is moved ${UD(c)}, then stretched vertically by the factor ${a}${rf ? ", then reflected over the x-axis" : ""} and at last moved ${UD(e)}. Now it goes through (${sZ(p)}, ${sZ(v)}). What is f(${sZ(p)})?`, q, ([
    [s * a * (v + c) + e, "Those are the steps once more. Here you go back, from the new graph to f."], [q + c, `Undo the first move, too: ${UD(c)}.`], [q + 2 * c, `To undo "${UD(c)}", go the other way.`], [rf ? -(q + c) - c : q - c, rf ? "Undo the reflection, too: change the sign." : `To undo the moves, go the other way.`], [(v - c) / a, "Undo the last step first."], [(v + e) / (s * a) - c, `To undo "${UD(e)}", go the other way.`], [-q, WR], [q + 1, `Test it: do all steps with ${sZ(q + 1)}.`], [q - 1, `Test it: do all steps with ${sZ(q - 1)}.`],
  ] as W).filter(([x]) => whole(x)), `Go back, the last step first: ${sZ(v)} ${e > 0 ? M : "+"} ${abs(e)} = ${sZ(v - e)}.${rf ? ` Reflect: ${sZ(e - v)}.` : ""} Divide by ${a}: ${sZ(q + c)}. And ${sZ(q + c)} ${c > 0 ? M : "+"} ${abs(c)} = ${sZ(q)}.`, SI);
});
/** 10.6.1: the sum and the difference of two functions */
const asf: Maker = mk((r) => {
  const a = z(r, 1, 6), b = z(r, 1, 12), c = z(r, 1, 6), d = z(r, 1, 12), n = int(r, 2, 9), F = a * n + b, G = c * n + d, f = half(r), w = f ? F : G; if (a + c === 0 || a === c || b + d === 0 || b === d || !F || !G || F === G) return undefined;
  const P = F + G, Q = F - G;
  return xn(r, `${nb2(`(f + g)(x) = ${lin(a + c, b + d)}`)} and ${nb2(`(f ${M} g)(x) = ${lin(a - c, b - d)}`)}. What is ${f ? "f" : "g"}(${n})?`, w, [
    [f ? G : F, `That is ${f ? "g" : "f"}(${n}).`], [2 * w, `That is two times ${f ? "f" : "g"}(${n}). Take half of it.`], [P, `That is f(${n}) + g(${n}).`], [Q, `That is f(${n}) ${M} g(${n}).`], [-w, WR], [w + 1, `Test it: the sum of both values must be ${sZ(P)}.`], [w - 1, `Test it: the sum of both values must be ${sZ(P)}.`],
  ], `At x = ${n}, the sum is ${sZ(P)}, and the difference is ${sZ(Q)}. ${f ? `Add them: g(${n}) cancels` : `Subtract them: f(${n}) cancels`}, and two times ${f ? "f" : "g"}(${n}) is ${sZ(P)} ${f ? "+" : M} ${pZ(Q)} = ${sZ(2 * w)}. So ${f ? "f" : "g"}(${n}) = ${sZ(w)}.`, SI);
});
/** 10.6.2: a value of the product gives the missing number */
const mlf: Maker = mk((r) => {
  const a = int(r, 1, 6), k = z(r, 1, 12), c = int(r, 1, 4), d = z(r, 1, 9), m = int(r, 1, 7), n = half(r) ? 0 : z(r, 1, 7), f = (x: number) => a * x + k, g = (x: number) => c * x + d, V = f(m) * g(m), w = f(n) * g(n); if (m === n || !V || !w || abs(g(m)) < 2 || abs(V) > 400 || abs(w) > 400) return undefined; const sn = n ? sZ(n) : "0";
  return xn(r, `${nb2(`f(x) = ${pol([a, "x"])} + k`)} and ${nb2(`g(x) = ${lin(c, d)}`)}, and ${nb2(`(f · g)(${m}) = ${sZ(V)}`)}. What is ${nb2(`(f · g)(${sn})`)}?`, w, [
    [k, `That is k. Now put x = ${sn} into both functions.`], [f(n), `That is only f(${sn}).`], [g(n), `That is only g(${sn}).`], [f(n) + g(n), "Multiply the two values. Do not add them."], [(a * n + V - g(m) - a * m) * g(n), `Divide ${sZ(V)} by g(${m}). Do not subtract.`], [(a * n + V - a * m) * g(n), `f(${m}) is ${sZ(V)} divided by g(${m}).`], [-w, WR], [(a * n - k) * g(n), "Look at the sign of k."], [w + g(n), `Then f(${sn}) is 1 too much.`],
  ].filter(([v]) => abs(v as number) < 3000) as W, `g(${m}) = ${sZ(g(m))}, so f(${m}) = ${sZ(V)} ${D} ${pZ(g(m))} = ${sZ(f(m))}. Then ${nb2(`${a * m} + k = ${sZ(f(m))}`)}, and k = ${sZ(k)}. At x = ${sn}: f(${sn}) = ${sZ(f(n))} and g(${sn}) = ${sZ(g(n))}. The product is ${sZ(w)}.`, { ...SI, f: sZ });
});
/** 10.7.1: two values of the inverse, and on along the line */
const ivt: Maker = mk((r) => {
  const a = z(r, 2, 7), p = int(r, 1, 6), q = p + int(r, 1, 4), b = z(r, 1, 20), f = (x: number) => a * x + b, w = half(r) ? q + int(r, 2, 9) : -int(r, 1, 9); if (!f(p) || !f(q) || !f(w)) return undefined;
  return xn(r, `f is a linear function. ${nb2(`f⁻¹(${sZ(f(p))}) = ${p}`)} and ${nb2(`f⁻¹(${sZ(f(q))}) = ${q}`)}. What is ${nb2(`f⁻¹(${sZ(f(w))})`)}?`, w, [
    [f(f(w)), "That is a value of f. The inverse goes back from a value to its x."], [(f(w) - b) / -a, "Look at the sign of the slope."], [q + (f(w) - f(q)), `In f⁻¹, ${abs(a)} more in the value change x by only 1.`], [f(w) - b, `Divide by ${sZ(a)}, too.`], [w - p, `Start at x = ${p}.`], [-w, WR], [w + 1, `Test it: f(${sZ(w + 1)}) is ${sZ(f(w + 1))}.`], [w - 1, `Test it: f(${sZ(w - 1)}) is ${sZ(f(w - 1))}.`],
  ].filter(([v]) => abs(v as number) < 400 && v !== w) as W, `So f(${p}) = ${sZ(f(p))} and f(${q}) = ${sZ(f(q))}. ${q - p > 1 ? `The slope of f is ${sZ(f(q) - f(p))} ${D} ${q - p} = ${sZ(a)}` : `The slope of f is ${sZ(a)}`}, and the rule is f(x) = ${lin(a, b)}. Now solve ${nb2(`${lin(a, b)} = ${sZ(f(w))}`)}: ${nb2(`${pol([a, "x"])} = ${sZ(a * w)}`)}, so x = ${sZ(w)}.`, SI);
});
/** 10.7.2: one value of the inverse gives the missing number */
const ivl: Maker = mk((r) => {
  const k = z(r, 2, 9), b = z(r, 1, 25), p = z(r, 1, 9), w = z(r, 1, 12), f = (x: number) => k * x + b; if (p === w || !f(p) || !f(w)) return undefined;
  return xn(r, `${nb2(`f(x) = kx ${pm(b)}`)} and ${nb2(`f⁻¹(${sZ(f(p))}) = ${sZ(p)}`)}. What is ${nb2(`f⁻¹(${sZ(f(w))})`)}?`, w, [
    [k, `That is k. Now solve ${nb2(`f(x) = ${sZ(f(w))}`)}.`], [f(f(w)), `That is f(${sZ(f(w))}), not f⁻¹(${sZ(f(w))}).`], [(f(w) + b) / k, `Undo the ${sZ(b)}: take its opposite.`], [f(w) - b, `Divide by k = ${sZ(k)}, too.`], [-w, WR], [f(w) - f(p) + p, "The inverse does not change by the same amount as the value."], [w + 1, `Test it: f(${sZ(w + 1)}) is ${sZ(f(w + 1))}.`], [w - 1, `Test it: f(${sZ(w - 1)}) is ${sZ(f(w - 1))}.`],
  ].filter(([v]) => whole(v as number) && abs(v as number) < 400) as W, `f⁻¹(${sZ(f(p))}) = ${sZ(p)} means f(${sZ(p)}) = ${sZ(f(p))}. So ${nb2(`${cf(p)}k ${pm(b)} = ${sZ(f(p))}`)}, and k = ${sZ(k)}. Now solve ${nb2(`${lin(k, b)} = ${sZ(f(w))}`)}: ${nb2(`${sZ(k)}x = ${sZ(f(w) - b)}`)}, so x = ${sZ(w)}.`, SI);
});
/** 10.7.3: half a parabola, and a height above the picture */
const ivg: Maker = mk((r) => {
  const s = half(r) ? 1 : -1, g = half(r) ? 1 : -1, h = z(r, 1, 3), k = z(r, 1, 3), d = int(r, 3, 12), y = k + s * d * d, w = h + g * d; if (!w || abs(y) < 6) return undefined;
  return xn(r, `f is this half of a parabola, and its graph goes on without end. What is ${nb2(`f⁻¹(${sZ(y)})`)}?`, w, [
    [h - g * d, `That is on the other half of the parabola. It does not belong to f.`], [d, `That is the distance from x = ${sZ(h)}.`], [w - 2 * h, `The turning point is at x = ${sZ(h)}, not at x = ${sZ(-h)}.`], [h + g * d * d, `Take the square root of ${d * d}.`], [d * d, `That is the square of the distance from x = ${sZ(h)}.`], [-w, WR], [w + 1, `Test it: work out the height there.`], [w - 1, `Test it: work out the height there.`],
  ].filter(([v]) => v !== w) as W, `The graph starts at (${sZ(h)}, ${sZ(k)}), and 1 to the ${g > 0 ? "right" : "left"} the height is 1 ${s > 0 ? "more" : "less"}. So f(x) = ${s < 0 ? M : ""}(${xh(h)})² ${pm(k)} for x ${g > 0 ? "≥" : "≤"} ${sZ(h)}. f(x) = ${sZ(y)} gives ${nb2(`(${xh(h)})² = ${d * d}`)}. The graph goes to the ${g > 0 ? "right" : "left"}, so ${nb2(`${xh(h)} = ${sZ(g * d)}`)} and x = ${sZ(w)}.`, { ...SI, pic: curves([(x) => (g * (x - h) < 0 ? NaN : k + s * (x - h) ** 2)], [-5, 5], [-5, 5], { pts: [[h, k], [h + g, k + s]] }) });
});
export const EXTRA10 = { gsr, dre, drg, arc, cbr, gcr, drx, trf, rfl, dil, tfn, asf, mlf, ivt, ivl, ivg };
