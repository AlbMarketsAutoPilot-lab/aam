// Grade 5 Topic 16: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra16.ts works every answer out again.
import { int, pick, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import { bq, type Maker, tt, wn } from "./build";
import { D, D3, form, re, type TCand, who, X } from "./shared";
import { NB, op, pq, type Pt, SW,  } from "./plane14";
import { add, type AK, allEq, and, card, type Cat, CATS, dots, kindA, len, letters, mv, nPar, nRt, onlyL, type P, seg, times, un } from "./geo16";

const L = "extra" as const, E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const, M = "−";

// ======================= the extra hard questions =======================
/** 16.1.1: two unknown angles, and how much larger one is. */
const gap: Maker = (rnd) => {
  const { a, d, s, b } = re(() => { const a = int(rnd, 24, 118), d = 2 * int(rnd, 3, 24) + (a % 2), s = 180 - a, b = (s - d) / 2; return b >= 15 && b !== a && b + d !== a ? { a, d, s, b } : undefined; }), big = rnd() < 0.5, r = big ? b + d : b;
  return wn(rnd, L, `One angle of a triangle is ${a}°. The other two are not equal: one of them is ${d}° larger than the other one. How many degrees is the ${big ? "larger" : "smaller"} one of these two?`, r, [
    [big ? b : b + d, `That is the ${big ? "smaller" : "larger"} one of the two.`], [s, "That is both of them together."], [s / 2, `That would be right if the two were equal.`], [s - d, `Take away ${d}, and then share what is left between two angles.`], [big ? s / 2 + d : Math.abs(s / 2 - d), `Start at half of ${s}. From there it is only half of ${d} to each of the two angles.`], [Math.abs(a - d), `The ${d}° do not tell about the angle of ${a}°.`],
  ], `180 ${M} ${a} = ${s} degrees are left for two angles. ${s} ${M} ${d} = ${s - d}, and ${s - d} ${D} 2 = ${b}. The larger one is ${b} + ${d} = ${b + d}.`, { u: 1 });
};
/** 16.1.2: the equal sides are longer than the third one. */
const sides: Maker = (rnd) => {
  const us = un() === "inches", { c, d, N } = re(() => { const c = us ? int(rnd, 9, 60) : int(rnd, 21, 128), d = us ? int(rnd, 2, 18) : int(rnd, 6, 65), N = 3 * c + 2 * d; return c !== d && d !== (us ? 4 : 10) && N % (us ? 4 : 10) && c % (us ? 4 : 10) ? { c, d, N } : undefined; }), eq = rnd() < 0.5, r = eq ? c + d : c, one = us ? 4 : 10;
  const near = (k: number): [number, string] => [r + k * one, `That is ${Math.abs(k)} too ${k > 0 ? "much" : "little"}: check your work.`];
  return bq(rnd, L, `An isosceles triangle has a perimeter of ${len(N)} ${un()}. Each of its two equal sides is ${len(d)} ${un()} longer than the third side. How many ${un()} long is ${eq ? "each of the equal sides" : "the third side"}?`, r, len, ([
    [eq ? c : c + d, `That is ${eq ? "the third side" : "each of the equal sides"}.`], [N / 3, "That would be right if all 3 sides were equal."], [(N - d) / 3 + (eq ? d : 0), `Two sides are longer, not only one. Take away ${len(d)} twice.`], [N - 2 * d, "That is 3 times the third side. Divide by 3."], [2 * (c + d), "That is the two equal sides together."],
  ] as [number, string][]).filter(([v]) => Number.isInteger(v)), `Without the two longer parts: ${len(N)} ${M} 2 ${X} ${len(d)} = ${len(3 * c)}. That is 3 equal parts, so the third side is ${len(3 * c)} ${D} 3 = ${len(c)}, and the equal sides are ${len(c)} + ${len(d)} = ${len(c + d)}.`, near);
};
/** 16.1.3: equal angles, and how the third one compares. */
const iso: Maker = (rnd) => {
  const k3 = int(rnd, 0, 2), { a, b, t } = re(() => {
    if (k3 === 0) { const k = pick(rnd, [3, 4, 7, 8, 10, 13, 16]); return { a: 180 / (k + 2), b: (180 * k) / (k + 2), t: `${k} times as large as` }; }
    if (k3 === 1) { const d = 3 * int(rnd, 4, 45); return d > 5 ? { a: (180 - d) / 3, b: (180 - d) / 3 + d, t: `${d}° larger than` } : undefined; }
    const d = 3 * int(rnd, 3, 24); return { a: (180 + d) / 3, b: (180 + d) / 3 - d, t: `${d}° smaller than` };
  }), top = rnd() < 0.6, r = top ? b : a, n = Number(/\d+/.exec(t)![0]);
  const c: [number, string][] = [[top ? a : b, top ? "That is one of the two equal angles." : "That is the third angle, not one of the equal ones."], [60, "Then all 3 angles would be equal."], [180 - r, "That is all the rest. Share it in the right way."], [2 * a, "That is the two equal angles together."]];
  if (k3 === 0) c.push([Math.round(180 / (n + 1)), "There are two equal angles, not only one."], [Math.round(180 / n), `Count all the equal parts: 1 + 1 + ${n}.`]); else c.push([Math.round((180 - n) / 2), "There are 3 equal parts after that, not 2."], [Math.abs(180 - n) / 3 === r ? (180 + n) / 3 : (180 - n) / 3, k3 === 1 ? `Take away ${n} from 180 first.` : `Add ${n} to 180 first.`]);
  return wn(rnd, L, `An isosceles triangle has two equal angles. Its third angle is ${t} each of them. How many degrees is ${top ? "the third angle" : "each of the equal angles"}?`, r, c.filter(([v]) => v > 0), k3 === 0 ? `1 + 1 + ${n} = ${n + 2} equal parts make 180°. One part is 180 ${D} ${n + 2} = ${a}, and ${n} ${X} ${a} = ${b}.` : k3 === 1 ? `180 ${M} ${n} = ${3 * a}, and ${3 * a} ${D} 3 = ${a} for each equal angle. The third one is ${a} + ${n} = ${b}.` : `180 + ${n} = ${3 * a}, and ${3 * a} ${D} 3 = ${a} for each equal angle. The third one is ${a} ${M} ${n} = ${b}.`, { u: 1 });
};
/** 16.2.1: two angles next to each other in a parallelogram. */
const para: Maker = (rnd) => {
  const byK = rnd() < 0.4, { a, b, t, n } = re(() => { if (byK) { const k = pick(rnd, [2, 3, 4, 5, 8, 9, 11, 14]); return { a: 180 / (k + 1), b: (180 * k) / (k + 1), t: `${k} times as large as`, n: k }; } const d = 2 * int(rnd, 5, 65); return { a: (180 - d) / 2, b: (180 + d) / 2, t: `${d}° larger than`, n: d }; }), big = rnd() < 0.5, r = big ? b : a, nm = pick(rnd, ["parallelogram", "rhombus"]);
  return wn(rnd, L, `In a ${nm}, angle B is ${t} angle A. The two angles are next to each other. How many degrees is angle ${big ? "B" : "A"}?`, r, ([
    [big ? a : b, `That is angle ${big ? "A" : "B"}.`], [90, "Then the two angles would be equal."], [byK ? 180 / n : 180 - n, byK ? `There are ${n} + 1 equal parts, not ${n}.` : `Take away ${n}, and then share what is left between two angles.`], [byK ? 360 / (n + 1) : Math.abs(360 - n) / 2, "Two angles next to each other make 180°, not 360°."], [byK ? (90 * n) / (n + 1) : Math.abs(90 - n), "Two angles next to each other make 180°, not 90°."], [2 * a, "That is angle A twice."],
  ] as [number, string][]).filter(([v]) => Number.isInteger(v) && v > 0 && v < 180), byK ? `Together they make 180°. These are ${n + 1} equal parts: 180 ${D} ${n + 1} = ${a} for angle A, and ${n} ${X} ${a} = ${b} for angle B.` : `Together they make 180°. 180 ${M} ${n} = ${2 * a}, and ${2 * a} ${D} 2 = ${a} for angle A. Angle B is ${a} + ${n} = ${b}.`, { u: 1 });
};
/** 16.2.2: two rules at once. */
const RULES: [string, (p: P) => boolean, string, [(p: P) => boolean, string][]][] = [
  ["2 pairs of parallel sides, but not 4 right angles", (p) => nPar(p) === 2 && nRt(p) !== 4, "These are the rhombuses and the other slanted parallelograms.", [[(p) => nPar(p) === 2, "Leave out the shapes with 4 right angles."], [(p) => nRt(p) !== 4, "Each shape needs 2 pairs of parallel sides, too."], [(p) => nPar(p) === 2 && nRt(p) !== 4 && !allEq(p), "A rhombus has 2 pairs of parallel sides, too."]]],
  ["2 pairs of parallel sides, but not 4 equal sides", (p) => nPar(p) === 2 && !allEq(p), "These are the parallelograms with two different lengths, with or without right angles.", [[(p) => nPar(p) === 2, "Leave out the shapes with 4 equal sides."], [(p) => !allEq(p), "Each shape needs 2 pairs of parallel sides, too."], [(p) => nRt(p) === 4 && !allEq(p), "They do not need right angles."]]],
  ["4 right angles or 4 equal sides, but not both", (p) => (nRt(p) === 4) !== allEq(p), "These are the rectangles and the rhombuses that are not squares.", [[(p) => nRt(p) === 4 || allEq(p), "A square has both, so leave it out."], [(p) => nRt(p) === 4, "The shapes with 4 equal sides count, too."], [(p) => allEq(p), "The shapes with 4 right angles count, too."]]],
  ["parallel sides, but not 4 right angles and not 4 equal sides", (p) => nPar(p) > 0 && nRt(p) !== 4 && !allEq(p), "These are the trapezoids and the slanted parallelograms with two different lengths.", [[(p) => nPar(p) === 2 && nRt(p) !== 4 && !allEq(p), "A trapezoid has parallel sides, too."], [(p) => nPar(p) > 0, "Leave out the shapes with 4 right angles or 4 equal sides."], [(p) => nPar(p) === 1, "A slanted parallelogram has parallel sides, too."]]],
];
const filter: Maker = (rnd) => re(() => {
  const [t, f, why, bad] = pick(rnd, RULES), cs = sh(rnd, [...CATS, pick(rnd, ["square", "rectangle", "rhombus", "parallelogram", "trapezoid", "quadrilateral"] as Cat[])]), ps = cs.map((c) => dots(rnd, c)), ok = letters(ps, f); if (ok.length < 2 || ok.length > 4) return undefined;
  const a = and(ok), w = [...bad.map(([g, s]): TCand => [onlyL(letters(ps, g)) , s]), [onlyL(letters(ps, (p) => !f(p))), "These are the shapes that do not fit."] as TCand, [onlyL(ok.slice(1)), `${ok[0]} fits both rules, too.`] as TCand].filter(([o], i, l) => o && o !== "only undefined" && o !== a && l.findIndex(([z]) => z === o) === i);
  return w.length < 3 ? undefined : tt(rnd, L, `Which of these shapes have ${t}?`, a, w, why, { pic: card(rnd, ps) });
});
/** 16.2.3: count all the names. */
const names: Maker = (rnd) => {
  const NO: [string, number, string][] = [["squares", 5, "A square has 5 names"], ["rectangles that are not squares", 3, "such a rectangle has 3 names"], ["rhombuses that are not squares", 3, "such a rhombus has 3 names"], ["trapezoids", 2, "a trapezoid has 2 names"]], sq = int(rnd, 2, 9), o = sh(rnd, [1, 2, 3]).slice(0, 2).sort((a, b) => a - b), n = re(() => { const l = [int(rnd, 2, 12), int(rnd, 2, 12)]; return l[0] !== l[1] && l[0] !== sq ? l : undefined; }), P = who(rnd), r = 5 * sq + n[0] * NO[o[0]][1] + n[1] * NO[o[1]][1], all = sq + n[0] + n[1];
  return wn(rnd, L, `${P} has ${sq} squares, ${n[0]} ${NO[o[0]][0]}, and ${n[1]} ${NO[o[1]][0]}. On each shape, ${P} writes every name that fits it: quadrilateral, parallelogram, rectangle, rhombus, square, or trapezoid. How many names does ${P} write in all?`, r, [
    [all, "That is one name for each shape. Most of them have more."], [r - all, `The name "quadrilateral" fits every shape, too.`], [r - sq, "A square has 5 names: it is a rectangle and a rhombus, too."], [r - 2 * sq, "A square has 5 names: it is a rectangle and a rhombus, too."], [5 * all, "Only the squares have 5 names."], [5 * sq, "These are only the names on the squares."], [r + n[1], `Count again: ${NO[o[1]][2]}.`],
  ], `A square has 5 names: ${sq} ${X} 5 = ${5 * sq}. ${o.map((i, j) => `${NO[i][2][0].toUpperCase()}${NO[i][2].slice(1)}: ${n[j]} ${X} ${NO[i][1]} = ${n[j] * NO[i][1]}.`).join(" ")} Together: ${5 * sq} + ${n[0] * NO[o[0]][1]} + ${n[1] * NO[o[1]][1]} = ${r}.`, { u: 1 });
};
/** 16.2.4: a longer parallel side. */
const longer: Maker = (rnd) => {
  const { a, u, k, c } = re(() => { const a: Pt = [int(rnd, 1, 9), int(rnd, 1, 9)], u: Pt = [int(rnd, 1, 6), int(rnd, 1, 6)], k = int(rnd, 2, 4), c: Pt = [int(rnd, 1, 14), int(rnd, 1, 14)]; return u[0] !== u[1] && (c[0] - a[0]) * u[1] !== (c[1] - a[1]) * u[0] ? { a, u, k, c } : undefined; }), b = add(a, u), d = add(c, times(u, k)), T = ["twice", "3 times", "4 times"][k - 2];
  return pq(L, `Side AB goes from A${op(a)} to B${op(b)}. Side CD is parallel to AB. It goes the same way, but it is ${T} as long. C is at ${op(c)}. ${form(rnd, "Where is D?", "Which ordered pair names D?")}`, d, sh(rnd, [
    [add(c, u), `Then CD would be as long as AB, not ${T} as long.`], [add(c, [k * u[1], k * u[0]]), "The way right and the way up are switched."], [[k * b[0], k * b[1]], `Do not multiply the point B. Multiply the way from A to B.`], [[d[1], d[0]], SW], [add(c, [u[0] + k, u[1] + k]), `${T[0].toUpperCase()}${T.slice(1)} as long means multiply by ${k}, not add.`], [times(u, k), "That is the way from C to D. But C is not at the origin."],
  ] as [Pt, string][]), `From A to B it is ${mv(u)}. From C to D it is ${mv(times(u, k))}. So D is at ${op(d)}.`);
};
/** 16.2.5: find the corner, then move the shape. */
const moved: Maker = (rnd) => {
  const { a, b, c, d, m } = re(() => { const a: Pt = [int(rnd, 3, 12), int(rnd, 3, 12)], u: Pt = [int(rnd, 2, 8), int(rnd, -2, 5)], v: Pt = [int(rnd, -2, 5), int(rnd, 2, 8)], b = add(a, u), c = add(b, v), d = add(a, v), m: Pt = [int(rnd, 2, 9) * pick(rnd, [1, -1]), int(rnd, 2, 9) * pick(rnd, [1, -1])]; return u[0] * v[1] - u[1] * v[0] > 7 && [a, b, c, d].every((p) => p[0] + m[0] > 0 && p[1] + m[1] > 0 && p[1] > 0 && p[0] > 0) ? { a, b, c, d, m } : undefined; }), r = add(d, m), w = add(c, [b[0] - a[0], b[1] - a[1]]);
  return pq(L, `Three corners of parallelogram ABCD are A${op(a)}, B${op(b)}, and C${op(c)}. The whole shape moves ${mv(m).replace(", ", " and ").replace(/(\w+) (\d+)/g, "$2 $1")}. Where is corner D now?`, r, sh(rnd, [
    [d, "That is corner D before the shape moves."], [add(c, m), "That is where corner C goes."], [add(a, m), "That is where corner A goes."], [[d[0] - m[0], d[1] - m[1]], "That moves the shape the other way."], [[r[1], r[0]], SW], [add(w, m), "From B to C and from A to D it must be the same way."], [[d[0] + m[0], d[1]], "The corner moves up or down, too."],
  ] as [Pt, string][]), `From B to C it is ${mv([c[0] - b[0], c[1] - b[1]])}. The same way from A comes to D${op(d)}. After the move, D is at ${op(r)}.`);
};
/** 16.3.1: back from the whole number of shapes. */
const overlap: Maker = (rnd) => {
  const { R, H, s } = re(() => { const s = int(rnd, 6, 30), R = s + int(rnd, 8, 45), H = s + int(rnd, 8, 45); return R !== H && H - s !== s ? { R, H, s } : undefined; }), N = R + H - s, flip = rnd() < 0.5, [A, B, a, b] = flip ? ["rhombuses", "rectangles", H, R] : ["rectangles", "rhombuses", R, H], P = who(rnd);
  return wn(rnd, L, `${P} cuts out ${N} shapes. Each one is a rectangle or a rhombus. ${a} of the shapes are ${A}, and ${s} are squares. ${form(rnd, `How many of the shapes are ${B}?`, `On how many shapes can ${P} write the name ${flip ? "rectangle" : "rhombus"}?`)}`, b, [
    [N - a, `These are the ${B} that are not squares. The squares are ${B}, too.`], [N - a - s > 0 ? N - a - s : a - s, `The squares were taken away. But they are ${B}, too.`], [a - s, `These are the ${A} that are not squares.`], [N - s, "These are all the shapes that are not squares."], [a + s, `The squares are in the ${a} ${A} already.`], [s, `The squares are not the only ${B}.`],
  ], `${N} ${M} ${a} = ${N - a} shapes are not ${A}. They are ${B}. The ${s} squares are ${B}, too: ${N - a} + ${s} = ${b}.`, { u: 1 });
};
/** 16.4.1: first prove what it is, then find the area. */
const prove: Maker = (rnd) => {
  const sq = rnd() < 0.5;
  if (sq) {
    const s = re(() => { const s = 5 * int(rnd, 5, 25); return s % 10 ? s : undefined; }), d = (v: number) => D3(v * 1000), a = s / 10;
    return bq(rnd, L, `A rhombus has one right angle and a perimeter of ${d(4 * a)} units. ${form(rnd, "What is its area, in square units?", "How many square units is its area?")}`, a * a, d, [[4 * a, "That is the perimeter."], [a, "That is the length of one side."], [2 * a, "Multiply the side by itself; do not double it."], [(4 * a) / 2, "That is half of the perimeter."], [a * a * 2, "That is two of these shapes."], [a * a + 1, "Check the product of the two sides."]], `One right angle makes all 4 angles right, so it is a square. Its side is ${d(4 * a)} ${D} 4 = ${d(a)}, and ${d(a)} ${X} ${d(a)} = ${d(a * a)}.`, (k) => [a * a + 2 * k, `That is ${2 * Math.abs(k)} too ${k > 0 ? "much" : "little"}: check your work.`]);
  }
  const [a, b] = re(() => { const l = [int(rnd, 5, 24), int(rnd, 6, 30)]; return l[0] !== l[1] ? l : undefined; }), N = 2 * (a + b);
  return wn(rnd, L, `A parallelogram has one right angle and a perimeter of ${N} units. One side is ${a} units long. ${form(rnd, "What is its area, in square units?", "How many square units is its area?")}`, a * b, [
    [b, "That is the length of the other side."], [a + b, "That is two sides together. Multiply them instead."], [a * (N - a), `There are 4 sides. The other side is not ${N} ${M} ${a}.`], [a * (a + b), `Half of the perimeter is both sides together. Take away ${a}.`], [a * a, "The two sides are not equally long."], [Math.round((a * b) / 2), "That is half of it."],
  ], `One right angle makes all 4 angles right, so it is a rectangle. ${N} ${D} 2 = ${a + b}, the other side is ${a + b} ${M} ${a} = ${b}, and ${a} ${X} ${b} = ${a * b}.`, { u: a });
};
export const EXTRA16 = { aa: gap, ss: sides, ct: iso, nq: para, cq: filter, an: names, ps: longer, dq: moved, rl: overlap, ra: prove };

// ======================= the levels' own third questions =======================
/** three angles for two names */
const three: Maker = (rnd) => {
  const mk = (k: AK, s: boolean): number[] => re(() => { const a = int(rnd, 21, 80), b = s ? a : int(rnd, 21, 80), c = 180 - a - b, l = [a, b, c]; if (k === "right" ? c !== 90 : kindA(l) !== k) return undefined; return (s ? c !== a : new Set(l).size === 3 && Math.abs(a - b) > 3) && c > 15 && (c < 86 || c === 90 || c > 94) ? l : undefined; }), say = (l: number[]) => sh(rnd, l).map((x) => `${x}°`).join(`,${NB}`);
  const k = pick(rnd, ["acute", "obtuse", "acute", "obtuse", "right"] as AK[]), s = k === "right" ? false : rnd() < 0.6, o = pick(rnd, (["acute", "right", "obtuse"] as AK[]).filter((x) => x !== k)), ok = mk(k, s), same = mk(k, k === "right" ? false : !s), other = mk(o, o === "right" ? false : s), bad = re(() => { const l = mk(k, s), d = pick(rnd, [10, -10, 20]), m = [l[0] + d, l[1] + d, l[2]]; return m.every((x) => x > 10) && kindA(m) === k ? m : undefined; });
  const N = `${k} ${s ? "isosceles" : "scalene"}`;
  return tt(rnd, E1, form(rnd, `Which angles make an ${N} triangle?`, `An ${N} triangle can have which 3 angles?`).replace(/\b([Aa])n right/, "$1 right"), say(ok), [...(k === "right" ? [] : [[say(same), s ? "No two of these angles are equal, so no two sides are equal." : "Two of these angles are equal, so two sides are equal."] as TCand]), [say(other), `The largest angle is ${Math.max(...other)}°, so this triangle is ${o}.`], [say(bad), `These angles add up to ${bad[0] + bad[1] + bad[2]}°, not 180°.`], ...(k === "right" ? [[say(mk("obtuse", false)), "An angle larger than 90° makes the triangle obtuse."] as TCand] : [])], `They add up to 180°, the largest angle is ${Math.max(...ok)}°, and ${s ? "two angles are equal" : "no two angles are equal"}.`);
};
/** the perimeter from a name */
const around: Maker = (rnd) => {
  const eq = rnd() < 0.5, d = (v: number) => D3(v * 100), [a, b] = re(() => { const l = [int(rnd, 24, 189), int(rnd, 24, 189)]; return l[0] % 10 && l[1] % 10 && Math.abs(l[0] - l[1]) > 9 ? l : undefined; }), near = (r: number) => (k: number): [number, string] => [r + 10 * k, `That is ${Math.abs(k)} too ${k > 0 ? "much" : "little"}: check your work.`];
  if (eq) { const n = pick(rnd, ["square", "rhombus"]); return bq(rnd, E1, `One side of a ${n} is ${d(a)} units long. ${form(rnd, "What is its perimeter, in units?", "How many units is it all the way around?")}`, 4 * a, d, [[2 * a, "That is only 2 of the 4 sides."], [3 * a, `A ${n} has 4 sides, not 3.`], [a, "That is only one side."], [5 * a, `A ${n} has 4 sides, not 5.`]], `All 4 sides of a ${n} are equal: 4 ${X} ${d(a)} = ${d(4 * a)}.`, near(4 * a)); }
  const n = pick(rnd, ["parallelogram", "rectangle"]), r = 2 * (a + b);
  return bq(rnd, E1, `Two sides that meet in a ${n} are ${d(a)} units and ${d(b)} units long. ${form(rnd, "What is its perimeter, in units?", "How many units is it all the way around?")}`, r, d, [[a + b, "That is only 2 of the 4 sides."], [4 * a, "The 4 sides are not all equal."], [2 * a + b, "One of the sides is missing."], [4 * b, "The 4 sides are not all equal."]], `Opposite sides are equal: 2 ${X} ${d(a)} + 2 ${X} ${d(b)} = ${d(r)}.`, near(r));
};
/** which description belongs to the name? */
const described: Maker = (rnd) => {
  const C4: string[] = ["square", "rectangle", "rhombus", "parallelogram"], c = pick(rnd, C4), say = (k: string) => { const [a, b] = re(() => { const l = [int(rnd, 3, 24), int(rnd, 3, 24)]; return l[0] !== l[1] ? l : undefined; }), eq = k === "square" || k === "rhombus", g = k === "square" || k === "rectangle" ? 90 : re(() => { const v = int(rnd, 36, 144); return Math.abs(v - 90) > 8 ? v : undefined; }); return `sides ${[a, eq ? a : b, a, eq ? a : b].join(", ")}; angle ${g}°`; };
  const W: Record<string, string> = { square: "It has 4 equal sides and 4 right angles, so it is a square.", rectangle: "It has 4 right angles, but two different lengths: a rectangle that is not a square.", rhombus: "It has 4 equal sides, but no right angles: a rhombus that is not a square.", parallelogram: "It has two different lengths and no right angles: only a parallelogram." };
  const Q: Record<string, string> = { square: "a square", rectangle: "a rectangle, but not a square", rhombus: "a rhombus, but not a square", parallelogram: "neither a rectangle nor a rhombus" };
  return tt(rnd, H1, `Here are 4 parallelograms, with their sides in order and one of their angles. Which one is ${Q[c]}?`, say(c), C4.filter((k) => k !== c).map((k): TCand => [say(k), W[k]]), W[c]);
};
/** how many of the shapes have this name? */
const count: Maker = (rnd) => re(() => {
  const n = pick(rnd, ["parallelogram", "rectangle", "rhombus"] as Cat[]), f = (p: P) => (n === "parallelogram" ? nPar(p) === 2 : n === "rectangle" ? nRt(p) === 4 : allEq(p)), cs = Array.from({ length: 6 }, () => pick(rnd, [...CATS, "square"] as Cat[])), ps = cs.map((c) => dots(rnd, c)), r = ps.filter(f).length, sq = ps.filter((p) => allEq(p) && nRt(p) === 4).length, only = cs.filter((c) => c === n).length;
  if (r < 1 || r > 5 || !sq || new Set(cs).size < 4) return undefined;
  const c: [number, string][] = [[r - sq, `Every square is a ${n}, too.`], [only, `Other shapes can have the name ${n}, too.`], [6 - r, "These are the shapes that do not have this name."], [6, `Not every shape here is a ${n}.`], [r + 1, "One of them does not have what the name needs."], [r - 1, "One shape is missing. Look at each one."], [r + 2, "Two of them do not have what the name needs."]];
  const say = (v: number): TCand => [String(v), c.find(([x]) => x === v)?.[1] ?? (v < r ? "More shapes than that have what the name needs." : "Some of them do not have what the name needs.")], lo = sh(rnd, Array.from({ length: r }, (_, i) => i)), hi = sh(rnd, Array.from({ length: 6 - r }, (_, i) => r + 1 + i)), m = re(() => { const m = int(rnd, 0, 3); return m <= lo.length && 3 - m <= hi.length ? m : undefined; });
  return tt(rnd, M1, form(rnd, `How many of these shapes can be called a ${n}?`, `To how many of these shapes does the name ${n} belong?`), String(r), [...lo.slice(0, m), ...hi.slice(0, 3 - m)].map(say), `These are ${and(letters(ps, f))}. ${n === "parallelogram" ? "They have 2 pairs of parallel sides." : n === "rectangle" ? "They have 4 right angles." : "They have 4 equal sides."}`, { pic: card(rnd, ps) });
});
/** which side is parallel, from the points */
const sideOf: Maker = (rnd) => {
  const [a, b] = seg(rnd), u: Pt = [b[0] - a[0], b[1] - a[1]], at = (): Pt => [int(rnd, 6, 14), int(rnd, 5, 14)], S = (p: Pt, q: Pt) => `from ${op(p)} to ${op(q)}`, k = pick(rnd, [1, 1, 2]), c = re(() => { const c = at(), d = add(c, times(u, k)); return d[0] >= 0 && d[1] >= 0 && (c[0] - a[0]) * u[1] !== (c[1] - a[1]) * u[0] ? c : undefined; });
  const bad = ([[-u[0], u[1]], [u[1], u[0]], [u[0], u[1] > 0 ? u[1] + 1 : u[1] - 1], [u[0] > 0 ? u[0] + 2 : u[0] - 2, u[1]]] as Pt[]).filter((v) => v[0] * u[1] !== v[1] * u[0]).map((v): TCand => { const p = at(); return [S(p, add(p, v)), `This side goes ${mv(v)}. AB goes ${mv(u)}.`]; }).filter(([o]) => !o.includes("-"));
  return tt(rnd, E1, `Side AB goes ${S(a, b)}. Which side is parallel to it?`, S(c, add(c, times(u, k))), bad, `AB goes ${mv(u)}, and this side goes ${mv(times(u, k))}: both lean in the same way.`);
};
/** the last side closes the shape */
const close: Maker = (rnd) => {
  const { m, z } = re(() => { const m = [[int(rnd, 3, 8), int(rnd, -2, 2)], [int(rnd, -2, 3), int(rnd, 3, 7)], [-int(rnd, 2, 7), int(rnd, -2, 3)]] as Pt[], z: Pt = [-(m[0][0] + m[1][0] + m[2][0]), -(m[0][1] + m[1][1] + m[2][1])]; return m.every((v) => v[0] && v[1]) && z[0] && z[1] && z[1] < -1 && m[2][0] * m[0][1] !== m[2][1] * m[0][0] ? { m, z } : undefined; }), w = (v: Pt) => mv(v).replace(", ", " and ");
  return tt(rnd, H1, `In quadrilateral ABCD, AB goes ${w(m[0])}, BC goes ${w(m[1])}, and CD goes ${w(m[2])}. ${form(rnd, "How does side DA go?", "Which way takes you from D back to A?")}`, mv(z), ([[[-z[0], -z[1]], "That is the way from A to D. Go back instead."], [[-m[1][0], -m[1][1]], "That is right only for a parallelogram. Look at all 3 sides."], [[z[0], -z[1]], "Look at up and down again. You must come back to A."], [[z[1], z[0]], "The way across and the way up or down are switched."]] as [Pt, string][]).filter(([v]) => v[0] !== z[0] || v[1] !== z[1]).map(([v, s]): TCand => [mv(v), s]), `From A to D you go ${w([-z[0], -z[1]])} in all. So from D back to A it is the opposite way.`);
};
export const THIRD16: Partial<Record<keyof typeof EXTRA16, Thirds>> = { ct: { easy: three }, nq: { easy: around }, cq: { hard: described }, an: { medium: count }, ps: { easy: sideOf, hard: close } };
