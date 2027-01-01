// Grade 6 Topic 7: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra07.ts works every answer out again.
import type { AFig, Dim } from "../../render/art-area";
import type { CountPic } from "../../render/art-count";
import { int, pick, type Rnd } from "../gk";
import { clean, dec as N, fra, type Maker, pct, usd, xn, xt } from "./build";
import { D, NB, re, u, who, X } from "./shared";

const M = "−", I1 = { int: true, u: 1 } as const;
type XY = [number, number];
const isI = (v: number) => Number.isInteger(clean(v));
const ck = (...l: number[]) => l.every((v) => v > 0 && isI(v * 2));
/** centimeters or meters, inches or feet */
const len = (rnd: Rnd): string => pick(rnd, u(["centimeters", "meters"], ["inches", "feet"]));
const ON: Record<string, string> = { centimeters: "centimeter", meters: "meter", inches: "inch", feet: "foot" };
const F = (v: number) => fra(v).replace(" ", NB);
const AGAIN = "Calculate once more, step by step.";
const L = (a: XY, b: XY, t: string, at: Dim["at"], dash = false): Dim => ({ a, b, t, at, ...(dash ? { dash: true as const } : {}) });
const fig = (polys: AFig["polys"], dims: Dim[], more: Partial<AFig> = {}): CountPic => ({ kind: "afig", polys, dims, ...more });
/** right triangles with whole sides */
const TR: [number, number, number][] = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [20, 21, 29], [15, 20, 25]];
const NM: Record<number, string> = { 3: "triangular", 4: "rectangular", 5: "pentagonal", 6: "hexagonal", 7: "heptagonal", 8: "octagonal", 9: "nonagonal", 10: "decagonal" };
const an = (w: string) => `${/^[aeiou]/.test(w) ? "an" : "a"} ${w}`, Cap = (t: string) => t[0].toUpperCase() + t.slice(1);

/** 7.1.1: the frame leans, the area gets smaller. */
const ua: Maker = (rnd) => {
  const p = who(rnd), { b, h, k } = re(() => { const b = int(rnd, 12, 45), h = int(rnd, 9, 30), k = int(rnd, Math.ceil(h / 2), h - 2); return b !== h && b > k && h - k !== b ? { b, h, k } : undefined; }), r = b * (h - k);
  return xn(rnd, `Four sticks make a rectangle that is ${b} units long and ${h} units high. ${p} pushes the top stick to the side until the frame is only ${k} units high. By how many square units does the area get smaller?`, r, [
    [b * k, "That is the area of the frame that leans."], [b * h, "That is the area of the rectangle."], [h * (b - k), `The base is still ${b}. Only the height changes.`], [h - k, "That is how much the height gets smaller."], [2 * (h - k), "That is no area."], [(b * (h - k)) / 2, "A parallelogram is base times height, without dividing by 2."], [0, "The perimeter stays the same, but the area does not."], [b * (h - k + 1), `${h} ${M} ${k} = ${h - k}.`], [b * (h - k - 1), `${h} ${M} ${k} = ${h - k}.`],
  ], `Before: ${b} ${X} ${h} = ${N(b * h)}. After: ${b} ${X} ${k} = ${N(b * k)}. ${N(b * h)} ${M} ${N(b * k)} = ${N(r)}.`, { int: true, u: b });
};
/** 7.1.2: a rhombus and a rectangle with the same area. */
const ap: Maker = (rnd) => {
  const w = len(rnd), { s, h, l } = re(() => { const s = int(rnd, 10, 40), h = int(rnd, 6, s - 1), l = int(rnd, 8, 48); return l !== s && l !== h && ck((s * h) / l) && (s * h) / l > 3 && (s * h) / l !== s ? { s, h, l } : undefined; }), r = (s * h) / l, P = 4 * s;
  return xn(rnd, `A rhombus has a perimeter of ${P} ${w} and a height of ${h} ${w}. A rectangle with the same area is ${l} ${w} long. How many ${w} wide is the rectangle?`, r, [
    [(P * h) / l, `${P} is the perimeter. One side is ${P} ${D} 4.`], [s, "That is one side of the rhombus."], [(s * h) / 2 / l, "A rhombus is base times height. Do not divide by 2."], [P / 2 - l, "The two figures have the same area, not the same perimeter."], [s * h, "That is the area."], [(P / 2) * h / l, `A rhombus has 4 equal sides, so divide ${P} by 4.`], [h, "That is the height of the rhombus."], [r + 2, AGAIN], [r - 2, AGAIN], [(s * l) / h, `Divide the area by ${l}.`],
  ], `One side: ${P} ${D} 4 = ${s}. The area: ${s} ${X} ${h} = ${N(s * h)}. The width: ${N(s * h)} ${D} ${l} = ${N(r)}.`, { u: isI(r) ? 1 : 0.5 });
};
/** 7.2.1: from a small part to the parallelogram. */
const ut: Maker = (rnd) => {
  const { n, a } = re(() => { const n = int(rnd, 3, 6), a = int(rnd, 6, 48); return a !== 2 * n && a !== n ? { n, a } : undefined; }), b = 12, k = 3, h = 7, r = 2 * n * a, cuts: [XY, XY][] = Array.from({ length: n - 1 }, (_, i): [XY, XY] => [[((i + 1) * b) / n, 0], [b + k, h]]);
  return xn(rnd, `The long diagonal cuts a parallelogram into two triangles. The blue one is cut into ${n} parts with equal bases. One part has an area of ${a} square units. What is the area of the parallelogram, in square units?`, r, [
    [n * a, "That is only the blue triangle."], [a * n * n, `The orange triangle is as large as the blue one.`], [(2 * n - 1) * a, "Both triangles have the same area."], [2 * a, `The blue triangle has ${n} such parts.`], [(n + 1) * a, `The orange triangle is as large as ${n} parts.`], [(2 * n + 1) * a, "Count the parts once more."], [4 * n * a, "The parallelogram is two triangles."], [2 * (n + a), `${n} equal parts: multiply.`],
  ], `All ${n} parts have the same base and the same height, so the same area: ${n} ${X} ${a} = ${n * a}. The parallelogram is twice as large: 2 ${X} ${n * a} = ${r}.`, { int: true, u: a, pic: fig([[[[0, 0], [b, 0], [b + k, h]], 0], [[[0, 0], [b + k, h], [k, h]], 1]], [], { cuts }) });
};
/** 7.2.2: the same base, another height. */
const at: Maker = (rnd) => {
  const w = len(rnd), { b, h, k, up } = re(() => { const b = int(rnd, 4, 25) * 2, h = int(rnd, 6, 30), k = int(rnd, 2, 9), up = rnd() < 0.6; return (up || h - k > 3) && k !== h && b !== h ? { b, h, k, up } : undefined; }), A = (b * h) / 2, g = up ? h + k : h - k, r = (b * g) / 2;
  return xn(rnd, `A triangle has an area of ${A} square ${w} and a base of ${b} ${w}. Another triangle has the same base, but it is ${k} ${w} ${up ? "higher" : "lower"}. What is its area, in square ${w}?`, r, [
    [up ? A + b * k : A - b * k, `The area of a triangle is only half of base times height.`], [up ? A + k : A - k, `The height changes by ${k}, not the area.`], [b * g, "Divide by 2, too."], [(b * k) / 2, "That is only the difference of the two areas."], [up ? A - (b * k) / 2 : A + (b * k) / 2, `The second triangle is ${up ? "higher, so its area is greater" : "lower, so its area is smaller"}.`], [(b * (up ? A / b + k : A / b - k)) / 2, "Double the area first to find the height."], [g, "That is the height of the second triangle."], [A, "The area changes when the height changes."], [r + b / 2, AGAIN], [r - b / 2, AGAIN],
  ], `The first height: 2 ${X} ${A} ${D} ${b} = ${h}. The second height: ${h} ${up ? "+" : M} ${k} = ${g}. The area: ${b} ${X} ${g} ${D} 2 = ${N(r)}.`, { int: true, u: b / 2 });
};
/** 7.2.3: cans and their price. */
const wq: Maker = (rnd) => {
  const t3 = rnd() < 0.5, [B, one] = u(["meters", "square meters"], ["feet", "square feet"]), { b, h, c, p } = re(() => { const b = u(int(rnd, 6, 30), int(rnd, 20, 60)), h = u(int(rnd, 3, 12), int(rnd, 9, 30)), c = u(pick(rnd, [20, 25, 30, 40, 50]), pick(rnd, [200, 250, 300, 350, 400])), p = int(rnd, 18, 55), A = (b * h) / (t3 ? 2 : 1), q = A / c; return isI(A) && !isI(q) && q > 1.1 && q < 9 && b > h && (b * h) % c ? { b, h, c, p } : undefined; }), A = (b * h) / (t3 ? 2 : 1), n = Math.ceil(A / c), r = n * p, f = t3 ? "triangle" : "parallelogram";
  return xn(rnd, `A wall is a ${f} with a base of ${b} ${B} and a height of ${h} ${B}. One can of paint covers ${c} ${one} and costs ${usd(p)}. How much does the paint for the wall cost?`, r, [
    [(n - 1) * p, `${n - 1} can${n === 2 ? "" : "s"} cover only ${N((n - 1) * c)} ${one}.`], [Math.ceil((t3 ? 2 * A : A / 2) / c) * p, t3 ? "The area of a triangle is base times height, divided by 2." : "A parallelogram is base times height, without dividing by 2."], [n, "That is the number of cans."], [p, "That is only one can."], [(n + 1) * p, `${n} cans are enough: they cover ${N(n * c)} ${one}.`], [(A / c) * p, "You cannot buy a part of a can."], [Math.ceil((2 * (b + h)) / c) * p, "Use the area, not the perimeter."], [(n + 2) * p, `${n} cans are enough: they cover ${N(n * c)} ${one}.`],
  ], `The area: ${b} ${X} ${h}${t3 ? ` ${D} 2` : ""} = ${N(A)}. ${n - 1} ${X} ${c} = ${N((n - 1) * c)} is too little, and ${n} ${X} ${c} = ${N(n * c)} is enough. ${n} cans cost ${n} ${X} ${usd(p)} = ${usd(r)}.`, { f: usd, u: p });
};
/** 7.3.1: one triangle of a trapezoid is known. */
const uz: Maker = (rnd) => {
  const { a, c, h } = re(() => { const a = int(rnd, 6, 26), c = int(rnd, 6, 26), h = int(rnd, 5, 18); return Math.abs(a - c) >= 3 && isI((a * h) / 2) && isI((c * h) / 2) && (a + c) / 2 / h < 2.8 && (a + c) / 2 / h > 1 ? { a, c, h } : undefined; }), A = (a * h) / 2, C = (c * h) / 2, r = A + C, x = (a - c) / 2, P: XY[] = [[0, 0], [a, 0], [x + c, h], [x, h]];
  return xn(rnd, `A diagonal cuts a trapezoid into two triangles. The blue one has an area of ${A} square units. What is the area of the whole trapezoid, in square units?`, r, [
    [C, "That is only the orange triangle."], [2 * A, "The two triangles are not equal: their parallel sides have different lengths."], [A + c * h, "The orange part is a triangle, too, so divide by 2."], [(a + c) * h, "Divide by 2, too."], [A + (c * h) / 4, `The height is 2 ${X} ${A} ${D} ${a}. Do not forget to double the area.`], [A + c, `${c} is a length, not an area.`], [h, "That is the height."], [r + c, AGAIN], [r - c, AGAIN], [(a + c) * 2, "That is no area."],
  ], `The height: 2 ${X} ${A} ${D} ${a} = ${h}. The orange triangle has the same height: ${c} ${X} ${h} ${D} 2 = ${C}. Together: ${A} + ${C} = ${r}.`, { int: true, u: 2, pic: fig([[[P[0], P[1], P[3]], 0], [[P[1], P[2], P[3]], 1]], [L(P[0], P[1], `${a}`, "s"), L(P[3], P[2], `${c}`, "n")]) });
};
/** 7.3.2: one side is longer by a known length. */
const tz: Maker = (rnd) => {
  const w = len(rnd), { a, k, h, ask } = re(() => { const a = int(rnd, 5, 30), k = int(rnd, 2, 16), h = int(rnd, 4, 24); return isI(((2 * a + k) * h) / 2) && k !== a && k !== h ? { a, k, h, ask: rnd() < 0.6 } : undefined; }), T = 2 * a + k, A = (T * h) / 2, r = ask ? a + k : a;
  return xn(rnd, `A trapezoid has an area of ${N(A)} square ${w} and a height of ${h} ${w}. One of its parallel sides is ${k} ${w} longer than the other one. How many ${w} long is the ${ask ? "longer" : "shorter"} one?`, r, [
    [ask ? a : a + k, `That is the ${ask ? "shorter" : "longer"} one.`], [T, "Those are both parallel sides together."], [T / 2, "The two parallel sides are not equal."], [T - k, `Take ${k} away, and then divide by 2.`], [ask ? T / 2 + k : T / 2 - k, `The two sides are ${k} apart, so each is only ${N(k / 2)} away from the middle.`], [A / h, "Double the area first. And the sides are not equal."], [(A / h - k) / 2 + (ask ? k : 0), "Double the area before you divide by the height."], [r + 1, AGAIN], [r - 1, AGAIN],
  ], `Both sides together: 2 ${X} ${N(A)} ${D} ${h} = ${T}. ${T} ${M} ${k} = ${2 * a}, and ${2 * a} ${D} 2 = ${a} is the shorter one. ${ask ? `The longer one: ${a} + ${k} = ${a + k}.` : `The longer one is ${a + k}.`}`, I1);
};
/** 7.3.3: two areas give the height of the tip. */
const ca: Maker = (rnd) => {
  const [w] = [u("meters", "feet")], { b, h, t } = re(() => { const b = u(int(rnd, 5, 20), int(rnd, 15, 60)), h = u(int(rnd, 3, 18), int(rnd, 10, 40)), t = u(int(rnd, 2, 9), int(rnd, 5, 24)); return h !== t && t < b && isI((b * t) / 2) && h !== b ? { b, h, t } : undefined; }), R = b * h, T = (b * t) / 2, r = h + t;
  return xn(rnd, `The front of a house is a rectangle with a triangle on top. Both are ${b} ${w} wide. The rectangle has an area of ${N(R)} square ${w}, and the triangle has ${N(T)}. How many ${w} high is the house at its highest point?`, r, [
    [h + t / 2, "Double the area of the triangle before you divide by the base."], [h, "That is only the rectangle."], [t, "That is only the triangle."], [h - t, "The triangle stands on top of the rectangle, so add."], [2 * h + t, "Only the area of the triangle is doubled."], [h + 2 * t, "Double the area of the triangle only once."], [(R + T) / b, `The triangle is not ${N(T)} ${D} ${b} high.`], [(2 * (R + T)) / b, "The rectangle is not a triangle."], [r + 1, AGAIN], [r - 1, AGAIN],
  ], `Rectangle: ${N(R)} ${D} ${b} = ${h} high. Triangle: 2 ${X} ${N(T)} ${D} ${b} = ${t} high. Together: ${h} + ${t} = ${r}.`, I1);
};
/** 7.4.1: which percent of the sheet is left? */
const cb: Maker = (rnd) => {
  const w = u("centimeters", "inches"), { a, b, n, p, q, v } = re(() => { const a = int(rnd, 4, 25) * 2, b = int(rnd, 4, 20) * 2, n = int(rnd, 2, 8), p = int(rnd, 2, 16), q = int(rnd, 2, 16), v = (100 * n * p * q) / 2 / (a * b); return a > b && p !== q && p < a / 2 && q < b / 2 && isI((p * q) / 2) && isI(v) && v >= 4 && v <= 60 && v !== 50 ? { a, b, n, p, q, v } : undefined; }), t = (p * q) / 2, S = a * b, r = 100 - v;
  return xn(rnd, `From a sheet of paper, ${a} by ${b} ${w}, ${n} equal right triangles are cut off. Their two short sides are ${p} and ${q} ${w} long. What percent of the sheet is left?`, r, [
    [v, "That is the part that is cut off."], [100 - 2 * v, "A triangle is only half of a rectangle, so divide by 2."], [100 - v / n, `${n} triangles are cut off, not one.`], [2 * v, "That is no triangle. And the question asks for what is left."], [100 - v / 2, "Divide by 2 only once."], [S - n * t, "That is an area, not a percent."], [r + 5, AGAIN], [r - 5, AGAIN], [r + v / n, `Count the triangles once more: there are ${n}.`],
  ], `One triangle: ${p} ${X} ${q} ${D} 2 = ${t}, and all ${n}: ${n * t}. The sheet: ${a} ${X} ${b} = ${N(S)}. Left: ${N(S)} ${M} ${n * t} = ${N(S - n * t)}. ${N(S - n * t)} ${D} ${N(S)} = ${N(r / 100)}, and that is ${r}%.`, { f: pct, u: 1, ok: (x) => x > 0 && x < 100 });
};
/** 7.4.2: the corners of a trapezoid. */
const cp: Maker = (rnd) => {
  const P = (x: number, y: number) => `(${N(x)},${NB}${N(y)})`, { x1, x2, x3, x4, y1, y2 } = re(() => { const x1 = -int(rnd, 2, 12), x2 = int(rnd, 2, 12), x4 = -int(rnd, 1, 9), x3 = int(rnd, 1, 9), y1 = -int(rnd, 1, 9), y2 = int(rnd, 1, 9), a = x2 - x1, c = x3 - x4, h = y2 - y1; return Math.abs(a - c) > 1 && isI(((a + c) * h) / 2) && h > 3 && a !== h && c !== h ? { x1, x2, x3, x4, y1, y2 } : undefined; }), a = x2 - x1, c = x3 - x4, h = y2 - y1, r = ((a + c) * h) / 2;
  return xn(rnd, `The corners of a trapezoid are ${P(x1, y1)}, ${P(x2, y1)}, ${P(x3, y2)}, and ${P(x4, y2)}. How many square units is its area?`, r, [
    [(a + c) * h, "Divide by 2, too."], [a * h, `The other parallel side is ${c} units long, not ${a}.`], [c * h, `The other parallel side is ${a} units long, not ${c}.`], [(Math.abs(Math.abs(x2) - Math.abs(x1)) + Math.abs(Math.abs(x3) - Math.abs(x4))) * h / 2, "The numbers lie on different sides of 0, so add the distances from 0."], [((a + c) * Math.abs(y2 + y1)) / 2, `From ${N(y1)} to ${y2} there are ${h} units.`], [a + c + h, "Multiply by the height, do not add it."], [r + h, AGAIN], [r - h, AGAIN], [(a * h) / 2, "That is only one of its two triangles."],
  ], `The parallel sides: ${-x1} + ${x2} = ${a} and ${-x4} + ${x3} = ${c}. The height: ${-y1} + ${y2} = ${h}. (${a} + ${c}) ${X} ${h} ${D} 2 = ${N(r)}.`, { int: true, u: h / 2 });
};
/** 7.4.3: tiles for the path. */
const wc: Maker = (rnd) => {
  const [B, S1, k] = u(["meters", "centimeters", 100], ["feet", "inches", 12]) as [string, string, number], { a, b, w, t } = re(() => { const a = u(int(rnd, 6, 25), int(rnd, 15, 50)), b = u(int(rnd, 4, 15), int(rnd, 10, 30)), w = u(int(rnd, 1, 3), int(rnd, 2, 6)), t = pick(rnd, u([20, 25, 50], [4, 6, 12])); return a > b && t !== 12 ? { a, b, w, t } : undefined; }), e = k / t, A = (a + 2 * w) * (b + 2 * w), P = A - a * b, r = P * e * e;
  return xn(rnd, `A pool is ${a} ${B} long and ${b} ${B} wide. A path, ${w} ${ON[B] && w === 1 ? ON[B] : B} wide, goes all around it. It gets square tiles with sides of ${t} ${S1}. How many tiles does the path need?`, r, [
    [P * e, `For 1 square ${ON[B]}, ${e} ${X} ${e} = ${e * e} tiles are needed.`], [((a + w) * (b + w) - a * b) * e * e, "The path goes along both sides, so each length grows by two widths."], [A * e * e, "The pool itself gets no tiles."], [P, `That is the area of the path in square ${B}.`], [2 * (a + b) * w * e * e, "The four corners of the path are missing."], [a * b * e * e, "That is the pool, not the path."], [(P * 100) / t, `One tile covers ${t} ${X} ${t} square ${S1}.`], [r + 4 * e * e, AGAIN], [r - 4 * e * e, AGAIN],
  ], `With the path: ${a + 2 * w} ${X} ${b + 2 * w} = ${N(A)}. The path: ${N(A)} ${M} ${N(a * b)} = ${N(P)} square ${B}. Along 1 ${ON[B]} there are ${k} ${D} ${t} = ${e} tiles, so ${e} ${X} ${e} = ${e * e} for 1 square ${ON[B]}. ${N(P)} ${X} ${e * e} = ${N(r)}.`, { int: true, u: e * e });
};
/** 7.5.1: all edges of the box. */
const ne: Maker = (rnd) => {
  const { a, b, c } = re(() => { const a = int(rnd, 4, 20), b = int(rnd, 2, 15), c = int(rnd, 2, 18); return new Set([a, b, c]).size === 3 && a > b ? { a, b, c } : undefined; }), s = a + b + c, r = 4 * s;
  return xn(rnd, `A net has 2 rectangles of ${a} by ${b} units, 2 rectangles of ${a} by ${c}, and 2 rectangles of ${b} by ${c}. It is folded into a box. How long are all edges of the box together, in units?`, r, [
    [s, "Each length comes 4 times at a box."], [2 * s, "Each length comes 4 times at a box, not 2 times."], [8 * s, "Every edge belongs to two rectangles, so count it only once."], [a * b * c, "That is the volume of the box."], [2 * (a * b + a * c + b * c), "That is the area of the net."], [3 * s, "Each length comes 4 times at a box, not 3 times."], [12 * a, "The 12 edges do not all have the same length."], [6 * s, "A box has 12 edges: 4 of each length."], [r + 4, AGAIN], [r - 4, AGAIN],
  ], `The box is ${a} long, ${b} wide, and ${c} high. ${a} + ${b} + ${c} = ${s}. Each of these lengths comes 4 times: 4 ${X} ${s} = ${r}.`, { int: true, u: 4 });
};
/** 7.5.2: a prism and a pyramid with equal bases. */
const vf: Maker = (rnd) => {
  const n = int(rnd, 5, 30), W = { e: [5, 0, "edges", "3 edges for each side of the base", "2"], v: [3, 1, "vertices", "2 vertices for each side of the base", "1 and its tip"], f: [2, 3, "faces", "1 face for each side of the base and 2 more", "1 and 1 more"] } as const, [g, k] = pick(rnd, [["e", "v"], ["e", "f"], ["v", "e"], ["v", "f"], ["f", "e"], ["f", "v"]] as ["e" | "v" | "f", "e" | "v" | "f"][]), G = W[g], K = W[k], T = G[0] * n + G[1], r = K[0] * n + K[1], part = { e: [3 * n, 2 * n], v: [2 * n, n + 1], f: [n + 2, n + 1] }[k];
  return xn(rnd, `A prism and a pyramid have equal bases. Together they have ${T} ${G[2]}. How many ${K[2]} do they have together?`, r, [
    [n, "That is the number of sides of one base."], [part[0], "That is only the prism."], [part[1], "That is only the pyramid."], [K[0] * (n + 1) + K[1], "Count the sides of the base once more."], [K[0] * (n - 1) + K[1], "Count the sides of the base once more."], [K[1] ? K[0] * n : K[0] * n + 1, K[1] ? `Do not forget the ${k === "v" ? "tip of the pyramid" : "bases"}.` : "A tip is not an edge."], [T, `That is the number of ${G[2]}.`], [T + 2, "The rule with 2 is for one solid, and it needs three numbers."], [K[0] * n + K[1] + 2, AGAIN],
  ], `For a base with n sides, the prism has ${{ e: "3n", v: "2n", f: "n + 2" }[g]} ${G[2]} and the pyramid has ${{ e: "2n", v: "n + 1", f: "n + 1" }[g]}. Together: ${G[0]}n${G[1] ? ` + ${G[1]}` : ""} = ${T}, so n = ${n}. The prism has ${part[0]} ${K[2]} and the pyramid ${part[1]}: ${part[0]} + ${part[1]} = ${r}.`, I1);
};
/** 7.5.3: one solid is described with the other one. */
const RID: [string, number, string, number, string, string][] = (() => {
  const o: [string, number, string, number, string, string][] = [], cnt = (s: string, n: number) => (s === "prism" ? { faces: n + 2, edges: 3 * n, vertices: 2 * n } : { faces: n + 1, edges: 2 * n, vertices: n + 1 });
  for (const [s, t] of [["prism", "pyramid"], ["pyramid", "prism"]]) for (let n = 3; n <= 10; n++) for (let m = 3; m <= 10; m++) for (const w of ["faces", "edges", "vertices"] as const) if (cnt(s, n)[w] === cnt(t, m)[w] && n !== 9 && m !== 9) o.push([s, n, t, m, w, String(cnt(s, n)[w])]);
  return o;
})();
const wf: Maker = (rnd) => {
  const [s, n, t, m, w, c] = pick(rnd, RID), q = (x: string, k: number) => Cap(`${NM[k]} ${x}`), cn = (x: string, k: number) => (x === "prism" ? { faces: k + 2, edges: 3 * k, vertices: 2 * k } : { faces: k + 1, edges: 2 * k, vertices: k + 1 })[w as "faces"], near = [n - 1, n + 1, n + 2, n - 2, n + 3].filter((k) => k >= 3 && k <= 10 && k !== 9);
  return xt(rnd, pick(rnd, [`I am a ${s}. I have as many ${w} as ${an(NM[m])} ${t}. Which solid am I?`, `Which ${s} has the same number of ${w} as ${an(NM[m])} ${t}?`]), q(s, n), [
    [q(s, m), `${Cap(an(NM[m]))} ${s} has ${cn(s, m)} ${w}, but ${an(NM[m])} ${t} has ${c}.`], ...near.filter((k) => k !== m).map((k): [string, string] => [q(s, k), `${Cap(an(NM[k]))} ${s} has ${cn(s, k)} ${w}, not ${c}.`]), [q(t, n), `The solid must be a ${s}.`],
  ], `${Cap(an(NM[m]))} ${t} has ${c} ${w}. ${Cap(an(NM[n]))} ${s} has ${cn(s, n)}, too.`);
};
/** 7.6.1: paint for a room. */
const sc: Maker = (rnd) => {
  const B = u("meters", "feet"), { a, b, h, c } = re(() => { const a = u(int(rnd, 4, 12), int(rnd, 12, 36)), b = u(int(rnd, 3, 9), int(rnd, 10, 28)), h = u(int(rnd, 3, 4), int(rnd, 8, 11)), c = pick(rnd, u([20, 25, 30, 35, 40], [250, 300, 350, 400])), T = a * b + 2 * h * (a + b); return a > b && !isI(T / c) && T / c > 2.2 ? { a, b, h, c } : undefined; }), W = 2 * h * (a + b), T = a * b + W, r = Math.ceil(T / c), sq = `square ${B}`;
  return xn(rnd, `A room is ${a} ${B} long, ${b} ${B} wide, and ${h} ${B} high. The ceiling and all four walls get painted. One can of paint covers ${c} ${sq}. How many cans are needed?`, r, [
    [Math.ceil(W / c), "The ceiling is painted, too."], [Math.ceil((T + a * b) / c), "The floor is not painted."], [Math.ceil((a * b + h * (a + b)) / c), "There are four walls, and each size comes twice."], [r - 1, `${r - 1} cans cover only ${N((r - 1) * c)} ${sq}.`], [r + 1, `${r} cans are enough: they cover ${N(r * c)} ${sq}.`], [Math.ceil((a * b * h) / c), "That uses the volume of the room."], [r + 2, `${r} cans are enough: they cover ${N(r * c)} ${sq}.`], [r - 2, `${r - 2} can${r === 3 ? " covers" : "s cover"} only ${N((r - 2) * c)} ${sq}.`],
  ], `Ceiling: ${a} ${X} ${b} = ${a * b}. Walls: 2 ${X} ${a} ${X} ${h} = ${2 * a * h} and 2 ${X} ${b} ${X} ${h} = ${2 * b * h}. Together: ${N(T)}. ${r - 1} ${X} ${c} = ${N((r - 1) * c)} is too little, and ${r} ${X} ${c} = ${N(r * c)} is enough.`, I1);
};
/** 7.6.2: a box is cut in two; how much less surface has one prism? */
const st: Maker = (rnd) => {
  const w = u("centimeters", "inches"), [a, b, c] = pick(rnd, TR), l = re(() => { const l = int(rnd, 5, 40); return l !== a && l !== b && l !== c ? l : undefined; }), Bx = 2 * (a * b + a * l + b * l), P = a * b + (a + b + c) * l, r = Bx - P;
  return xn(rnd, `A wooden box is ${l} ${w} long. Its front is ${a} by ${b} ${w}, and the diagonal of the front is ${c} ${w}. It is cut along this diagonal into two equal triangular prisms. By how many square ${w} is the surface of one prism smaller than the surface of the box?`, r, [
    [P, "That is the surface of one prism."], [Bx / 2, `One prism is not half of the surface: the cut makes a new face of ${c} by ${l}.`], [(a + b) * l, "One prism has only half of the front and half of the back, too."], [(a + b) * l + a * b, `The cut makes a new face of ${c} by ${l}. Do not forget it.`], [(a + b - c) * l, "The front and the back are only half as large, too."], [Bx, "That is the surface of the box."], [c * l, "That is only the new face."], [r + l, AGAIN], [r - l, AGAIN], [r + a * b, "The two triangles together are as large as the front."],
  ], `The box: 2 ${X} (${a * b} + ${a * l} + ${b * l}) = ${N(Bx)}. One prism: two triangles, ${a * b} together, and (${a} + ${b} + ${c}) ${X} ${l} = ${N((a + b + c) * l)}, so ${N(P)}. ${N(Bx)} ${M} ${N(P)} = ${N(r)}.`, { int: true, u: l });
};
/** 7.7.1: two pyramids base to base. */
const py: Maker = (rnd) => {
  const w = len(rnd), { b, h } = re(() => { const b = int(rnd, 4, 20), h = int(rnd, Math.ceil(b * 0.6), b * 2 + 4); return h !== b ? { b, h } : undefined; }), T = 2 * b * h, S0 = T + b * b, r = 2 * T;
  return xn(rnd, `Two equal square pyramids are glued together at their squares. Each pyramid had a surface area of ${N(S0)} square ${w}, and the edges of the squares are ${b} ${w} long. What is the surface area of the new solid, in square ${w}?`, r, [
    [2 * S0, "The two squares are glued together, so they are hidden."], [2 * S0 - b * b, "Both squares are hidden, not only one."], [T, "That is only one pyramid without its square."], [S0, "That is one pyramid."], [2 * S0 - 4 * b, `The squares have an area of ${b} ${X} ${b}.`], [r + b * b * 4, "Subtract the squares, do not add them."], [S0 - b * b + S0, "Take away the square of both pyramids."], [r + 2 * b, AGAIN], [r - 2 * b, AGAIN],
  ], `One square: ${b} ${X} ${b} = ${b * b}. The triangles of one pyramid: ${N(S0)} ${M} ${b * b} = ${N(T)}. Only the triangles are outside: 2 ${X} ${N(T)} = ${N(r)}.`, { int: true, u: 2 * b });
};
/** 7.8.1: other cubes for the same box. */
const vr: Maker = (rnd) => {
  const w = u("centimeter", "inch"), back = rnd() < 0.35, { d, e, n } = re(() => { const [d, e] = pick(rnd, [[2, 4], [3, 6], [2, 6], [4, 8], [5, 10], [3, 9], [4, 12]]), k = e / d, n = int(rnd, 2, 9) * int(rnd, 2, 8) * int(rnd, 1, 6); return n >= 12 && n <= (k === 3 ? 120 : 250) ? { d, e, n } : undefined; }), k = e / d, [from, to, g, r] = back ? [e, d, n * k ** 3, n] : [d, e, n, n * k ** 3];
  return xn(rnd, `A box is filled exactly with ${N(g)} cubes. Each of them has an edge of 1/${from} ${w}. How many cubes with an edge of 1/${to} ${w} fill the same box?`, r, [
    [back ? g / k : g * k, `That counts only one direction. A cube has length, width, and height.`], [back ? g / k ** 2 : g * k ** 2, "A cube has three directions, not two."], [g, "Cubes of another size need another number."], [back ? g * k ** 3 : g / k ** 3, `The new cubes are ${back ? "larger, so there are fewer" : "smaller, so there are more"}.`], [back ? g / (3 * k) : g * 3 * k, `${k} ${X} ${k} ${X} ${k} is not 3 ${X} ${k}.`], [back ? r + k : r + k ** 3, AGAIN], [back ? r - k : r - k ** 3, AGAIN],
  ], `1/${d} ${D} 1/${e} = ${k}: along the edge of a large cube there are ${k} small ones. So ${k} ${X} ${k} ${X} ${k} = ${k ** 3} small cubes fill a large one. ${N(g)} ${back ? D : X} ${k ** 3} = ${N(r)}.`, { int: true, u: back ? 2 : k ** 3 });
};
/** 7.8.2: a stone in the water. */
const vw: Maker = (rnd) => {
  const p = who(rnd), w = u("centimeters", "inches"), { a, b, x, y } = re(() => { const a = u(int(rnd, 12, 40), int(rnd, 8, 24)), b = u(int(rnd, 10, 30), int(rnd, 6, 16)), x = int(rnd, u(8, 4), u(20, 9)) + pick(rnd, [0, 0.25, 0.5, 0.75]), y = x + int(rnd, 0, u(3, 1)) + pick(rnd, [0.25, 0.5, 0.75, 1]); return a > b && (x % 1 || y % 1) && y - x !== 1 && isI(a * b * (y - x) * 4) ? { a, b, x, y } : undefined; }), k = y - x, r = a * b * k;
  return xn(rnd, `The bottom of a fish tank is ${a} by ${b} ${w}. The water stands ${F(x)} ${w} high. ${p} puts a stone into it. Now the stone is under water, and the water stands ${F(y)} ${w} high. What is the volume of the stone, in cubic ${w}?`, r, [
    [a * b * y, "That is the water and the stone together."], [a * b * x, "That is the water without the stone."], [a * b, "That is the area of the bottom."], [(a + b) * k, `Multiply ${a} and ${b}, do not add them.`], [a * b * (x + y), "Subtract the two heights, do not add them."], [a * b * Math.ceil(k + 0.1), `${F(y)} ${M} ${F(x)} = ${F(k)}: subtract again.`], [r / 2, "The stone has the full volume of the water that it lifts."], [r + 10, AGAIN], [r - 10, AGAIN],
  ], `The water rises by ${F(y)} ${M} ${F(x)} = ${F(k)}. The bottom has ${a} ${X} ${b} = ${N(a * b)}. The stone: ${N(a * b)} ${X} ${F(k)} = ${F(r)}.`, { f: F, u: 10 });
};
/** 7.8.3: water is poured into another tank. */
const vc: Maker = (rnd) => {
  const w = u("centimeters", "inches"), { a, b, c, d, e } = re(() => { const a = int(rnd, 5, u(40, 24)), b = int(rnd, 4, u(30, 16)), c = int(rnd, 4, u(30, 16)), d = int(rnd, 6, u(50, 30)), e = int(rnd, 5, u(40, 24)), h = (a * b * c) / (d * e); return a > b && d > e && d * e !== a * b && ck(h) && h >= 2 && h <= 30 && h !== c ? { a, b, c, d, e } : undefined; }), V = a * b * c, r = V / (d * e);
  return xn(rnd, `A box is ${a} ${w} long, ${b} ${w} wide, and ${c} ${w} high. It is full of water. All the water is poured into an empty tank with a bottom of ${d} by ${e} ${w}. How many ${w} high does the water stand there?`, r, [
    [c, `The water stood ${c} ${w} high in the box. The tank has another bottom.`], [V / (d + e), `The bottom is ${d} ${X} ${e}, not ${d} + ${e}.`], [(c * d * e) / (a * b), "Divide the volume by the new bottom, not the other way around."], [V / d, `Divide by ${e}, too.`], [V / e, `Divide by ${d}, too.`], [V / (a * b) + (d - a), "Calculate the volume of the water first. Then divide by the new bottom."], [r + 1, AGAIN], [r - 1, AGAIN], [r + 2, AGAIN], [(2 * V) / (d * e), "The water keeps its volume. It does not double."],
  ], `The water: ${a} ${X} ${b} ${X} ${c} = ${N(V)} cubic ${w}. The bottom of the tank: ${d} ${X} ${e} = ${N(d * e)}. ${N(V)} ${D} ${N(d * e)} = ${N(r)}.`, { u: isI(r) ? 1 : 0.5 });
};
export const EXTRA7 = { ua, ap, ut, at, wq, uz, tz, ca, cb, cp, wc, ne, vf, wf, sc, st, py, vr, vw, vc };
