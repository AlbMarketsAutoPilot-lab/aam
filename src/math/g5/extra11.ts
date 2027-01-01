// Grade 5 Topic 11: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra11.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import { type Maker, sys, tt, wn } from "./build";
import { cm, D, form, re, type TCand, who, X } from "./shared";
import { any, build, byLayer, cp, CUB, dims, fig, full, hi, kBox, large, lay, mid, NU, one, prod, pv, shows, small, step, type T3, tank, tot, type U, vol } from "./vol11";

const L = "extra" as const, E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const;
/** two times from the same list of numbers that fit */
const unitOf = (v: number) => (v >= 1000 ? 100 : v >= 200 ? 10 : 1);

// ======================= the extra hard questions =======================
/** 11.1.1: a few cubes out of every layer, then a full layer on top. */
const pc: Maker = (rnd) => {
  const c = int(rnd, 12, 30), n = int(rnd, 4, 9), k = int(rnd, 2, 5), j = int(rnd, 1, 2), r = n * (c - k) + j * c;
  return wn(rnd, L, `A prism has ${n} layers with ${c} unit cubes each. ${form(rnd, `You take ${k} cubes out of every layer. Then you put ${j === 1 ? "1 new full layer" : `${j} new full layers`} of ${c} cubes on top. What is the volume now, in ${CUB}?`, `${who(rnd)} takes ${k} cubes out of every layer and then puts ${j === 1 ? "1 more full layer" : `${j} more full layers`} of ${c} cubes on top. How many cubes are there now?`)}`, r, [
    [n * (c - k), `The new ${j === 1 ? "layer is" : "layers are"} missing.`], [(n + j) * (c - k), `Nothing is taken out of the new ${j === 1 ? "layer" : "layers"}.`], [(n + j) * c - k, `${k} cubes are taken out of each of the ${n} layers, not only once.`], [(n + j) * c, `The ${n} ${X} ${k} cubes that are taken out must be subtracted.`], [n * c, "That is the prism at the start."], [n * (c - k) + j, `A new layer has ${c} cubes, not one.`],
  ], `The ${n} layers now have ${c} − ${k} = ${c - k} cubes each: ${n} ${X} ${c - k} = ${n * (c - k)}. With the new cubes it is ${n * (c - k)} + ${j * c} = ${r}.`, { u: 1 });
};
/** 11.1.2: more cubes on top of every column. */
const ir: Maker = (rnd) => {
  const hm = fig(rnd, [3, 4], [2, 3], [2, 3], (hm) => tot(hm) >= 9 && lay(hm, 0) < hm.length * hm[0].length), k = int(rnd, 1, 3), a = lay(hm, 0), V = tot(hm), all = hm.length * hm[0].length, r = V + k * a, ks = k === 1 ? "1 more cube" : `${k} more cubes`;
  return wn(rnd, L, `${NU} ${form(rnd, `Now ${ks} ${k === 1 ? "is" : "are"} put on top of every column. What is the new volume, in ${CUB}?`, `${who(rnd)} puts ${ks} on top of every column. How many cubes does the figure have then?`)}`, r, [
    [V, "That is the figure before."], [V + k, `That puts ${ks} on one column only.`], [V + k * all, "Some places have no column. Count only the columns that are there."], [k * a, "Those are only the new cubes."], [V + a + (k === 1 ? 2 : 0), k === 1 ? "That counts 2 columns too many." : `Every column gets ${k} cubes, not one.`], [V * (k + 1), "Each column grows by the same number of cubes, not by its own height."],
  ], `${byLayer(hm)} There are ${a} columns, as many as cubes in the bottom layer. ${V} + ${a} ${X} ${k} = ${r}.`, { u: 1, pic: build(hm).pic });
};
/** 11.2.1: one slice and one layer less; they share an edge. */
const ex: Maker = (rnd) => {
  const b = re((): T3 | undefined => { const b: T3 = [int(rnd, 3, 7), int(rnd, 2, 5), int(rnd, 3, 6)]; return new Set(b).size === 3 && b[1] + b[2] <= 9 ? b : undefined; }), [l, w, h] = b, V = vol(b), v2 = (l - 1) * w * (h - 1);
  const c: TCand[] = [[`${l} ${X} ${w} ${X} ${h} − ${w} ${X} ${h} − ${l} ${X} ${w}`, "The cubes at the top right edge belong to the slice and to the layer. That takes them away two times."], [`(${l} − 1) ${X} (${w} − 1) ${X} (${h} − 1)`, "The width does not change."], [`${l} ${X} ${w} ${X} ${h} − 2`, "That takes away 2 cubes, not a slice and a layer."], [`(${l} − 1) ${X} ${w} ${X} ${h}`, "The top layer is still there."], [`${l} ${X} ${w} ${X} (${h} − 1)`, "The right slice is still there."]];
  return tt(rnd, L, form(rnd, "The right slice and the top layer of this prism are taken away. Which expression gives the number of cubes that are left?", "You take away the top layer and the whole slice on the right side. Which expression gives the volume that is left, in unit cubes?"), `(${l} − 1) ${X} ${w} ${X} (${h} − 1)`, [c[0], ...sh(rnd, c.slice(1)).slice(0, 2)], `The length and the height get 1 less, and the width stays ${w}. That is ${v2} of the ${V} cubes.`, build(full(b)));
};
/** 11.2.2: a cube and a prism with the same volume. Metric and US. */
const CUBES: [number, number, number, number][] = [4, 5, 6, 8, 9, 10, 12, 14, 15, 16].flatMap((e) => Array.from({ length: 24 }, (_, i) => i + 3).flatMap((l) => Array.from({ length: 16 }, (_, i) => i + 2).filter((w) => w < l && l !== e && w !== e && e ** 3 % (l * w) === 0).map((w): [number, number, number, number] => [e, l, w, e ** 3 / (l * w)]))).filter(([e, , , h]) => h >= 2 && h <= 30 && h !== e);
const pr: Maker = (rnd) => {
  const u = any(rnd), [e, l, w, h] = pick(rnd, CUBES.filter(([e]) => (sys.us ? e % 5 !== 0 : e % 4 !== 2))), V = e ** 3;
  return wn(rnd, L, form(rnd, `A cube has edges of ${e} ${u.w}. A prism has the same volume. It is ${l} ${u.s} long and ${w} ${u.s} wide. How tall is the prism, in ${u.w}?`, `A prism that is ${l} ${u.s} long and ${w} ${u.s} wide has the same volume as a cube with edges of ${e} ${u.w}. What is the height of the prism, in ${u.w}?`), h, [
    [e, "That is the edge of the cube. The prism has another base."], [3 * e - l - w, "That makes the sums of the edges equal, not the volumes."], [Math.round(V / l), `That divides by ${l} only. Divide by ${w}, too.`], [Math.round((3 * e) / 2), "Find the volume of the cube first."], [Math.round((e * e) / w), "That uses the area of one face, not the volume."], [l * w, "That is the area of the base of the prism."],
  ], `The cube: ${prod(e, e, e)}. The base of the prism: ${l} ${X} ${w} = ${l * w}. ${cm(V)} ${D} ${l * w} = ${h}.`, { u: 1 });
};
/** 11.2.3: a second prism from what is left. */
const wc: Maker = (rnd) => {
  const { a, N: n, l, w, h } = re(() => { const a: T3 = [int(rnd, 5, 9), int(rnd, 3, 6), int(rnd, 3, 8)], l = int(rnd, 4, 10), w = int(rnd, 2, 6), h = int(rnd, 3, 9), N = vol(a) + l * w * h; return l > w && N < 600 && l !== a[0] && h !== a[2] ? { a, N, l, w, h } : undefined; }), V = vol(a), P = who(rnd);
  return wn(rnd, L, `${P} has ${n} unit cubes and builds a solid prism ${a[0]} cubes long, ${a[1]} cubes wide and ${a[2]} cubes tall. With all the other cubes ${P} builds a second prism, ${l} cubes long and ${w} cubes wide. ${form(rnd, "How many cubes tall is it?", "What is the height of the second prism, in cubes?")}`, h, [
    [a[2], "That is the height of the first prism."], [Math.floor(n / (l * w)), `The cubes of the first prism are used already.`], [n - V, "Those are the cubes of the second prism. Divide them by its base."], [Math.floor(V / (l * w)), "That is the volume of the first prism, divided by the base of the second one."], [Math.round((n - V) / l), `That divides by ${l} only. Divide by ${w}, too.`], [l * w, "That is one layer of the second prism."],
  ], `First prism: ${prod(...a)}. Left: ${n} − ${V} = ${n - V}. One layer of the second prism: ${l} ${X} ${w} = ${l * w}. ${n - V} ${D} ${l * w} = ${h}.`, { u: 1 });
};
/** 11.3.1: the gap above the low part. Metric and US. */
const cf: Maker = (rnd) => {
  const f = step(rnd), u = any(rnd), i = f.cols[0][1] < f.cols[1][1] ? 0 : 1, [l, h] = f.cols[i], [l2, H] = f.cols[1 - i], r = l * f.w * (H - h), p = pv(f);
  return wn(rnd, L, `${form(rnd, `How many ${u.c} are missing, so that this figure becomes one full prism, ${H} ${u.s} tall everywhere?`, `The low part of this figure is filled up, until the whole figure is ${H} ${u.s} tall. How many ${u.c} are added?`)}`, r, [
    [p[0] + p[1], "That is the volume of the figure now."], [(l + l2) * f.w * H, "That is the full prism. A part of it is there already."], [l * f.w * H, `The low part is ${h} ${u.s} tall already.`], [(l + l2) * f.w * (H - h), "The gap is only above the low part, not above the whole figure."], [l * f.w * h, "That is the volume of the low part."], [l * (H - h), "That leaves out the width."], [l2 * f.w * (H - h), "That takes the length of the tall part."],
  ], `The gap is ${l} ${u.s} long, ${f.w} ${u.s} wide and ${H} − ${h} = ${H - h} ${u.s} tall: ${prod(l, f.w, H - h)}.`, { u: unitOf(r), pic: cp(f, u, { parts: true }).pic });
};
/** 11.4.1: the water stops below the top. Metric and US. */
const w1: Maker = (rnd) => {
  const u = small(), [l, w, h] = tank(rnd), k = sys.us ? int(rnd, 2, 6) : pick(rnd, [5, 10, 15]), d = h - k, r = l * w * d;
  return wn(rnd, L, `A fish tank is ${dims([l, w, h], u)}, on the inside. ${form(rnd, `The water stops ${k} ${u.s} below the top. How many ${u.c} of water are in the tank?`, `There are ${k} ${u.s} of air between the water and the top edge. What is the volume of the water, in ${u.c}?`)}`, r, [
    [l * w * h, "That is the full tank."], [l * w * k, `That is the air. The water is ${h} − ${k} ${u.s} deep.`], [l * w * (h + k), `The water does not go over the top. Subtract the ${k} ${u.s}.`], [l * w, "That is the area of the bottom."], [l * w * h - k, `That subtracts ${k} from the volume. Subtract it from the height.`], [(l + w) * d, "That adds the length and the width. Multiply them."], [(l - k) * w * h, `The ${k} ${u.s} belong to the height, not to the length.`],
  ], `The water is ${h} − ${k} = ${d} ${u.s} deep: ${prod(l, w, d)}.`, { u: 100 });
};
/** 11.4.2: some water is there already. Metric and US. */
const wm: Maker = (rnd) => {
  const u = small(), { b: [l, w, h], d, m, t } = re(() => { const b = tank(rnd), d = sys.us ? int(rnd, 3, b[2] - 4) : 5 * int(rnd, 2, b[2] / 5 - 2), V = b[0] * b[1] * (b[2] - d), t = int(rnd, 4, 20), m = V / t; return Number.isInteger(m) && (sys.us ? m >= 50 : m % 50 === 0) ? { b, d, m, t } : undefined; }), full = (l * w * h) / m, now = (l * w * d) / m;
  return wn(rnd, L, `A tank is ${dims([l, w, h], u)}, on the inside. The water in it is ${d} ${u.s} deep. ${form(rnd, `Every minute ${cm(m)} ${u.c} of water come in. After how many minutes is the tank full?`, `A hose brings ${cm(m)} ${u.c} of water each minute. How many minutes does it take to fill the rest of the tank?`)}`, t, [
    [Math.round(full), "That is the time for an empty tank. Some water is there already."], [Math.round(now), "That is the time for the water that is there already."], [h - d, `That is how many ${u.w} the water must still rise.`], [Math.round(full + now), "The water that is there already must be subtracted, not added."], [Math.round(t / 2), `Then there is water for only half of the empty part.`], [t * 2, "That is two times as much water as the empty part holds."],
  ], `The empty part is ${h} − ${d} = ${h - d} ${u.s} tall: ${prod(l, w, h - d)}. ${cm(l * w * (h - d))} ${D} ${cm(m)} = ${t}.`, { u: 1 });
};
/** 11.5.1: the same base in another form. Metric and US. */
const cv: Maker = (rnd) => {
  const u = small(), { b, k } = re(() => { const b = kBox(rnd), k = int(rnd, 2, 6); return b[1] % 2 === 0 && k !== b[2] ? { b, k } : undefined; }), [l, w, h] = b, r = l * w * k;
  return wn(rnd, L, `Box A is ${dims(b, u)}. Box B is twice as long as box A, only half as wide, and ${k} ${u.s} taller. ${form(rnd, `How many more ${u.c} does box B hold?`, `How much greater is the volume of box B, in ${u.c}?`)}`, r, [
    [l * w * (h + k), "That is the volume of box B."], [vol(b), "That is the volume of box A."], [2 * l * w * (h + k) - vol(b), "Box B is only half as wide. That was left out."], [l * 2 * w * k, "Twice as long and half as wide: the base has the same area as before."], [k, `That compares the heights only. Every ${u.w1} of height has ${l * w} ${u.c}.`], [l * 2 * k, `That leaves out the width.`], [Math.round((l * w * k) / 2), "Box B is also twice as long. That was left out."],
  ], `The base of box B is ${2 * l} ${X} ${w / 2} = ${l * w}, just like ${l} ${X} ${w}. So box B has ${k} ${u.s} more height: ${cm(l * w)} ${X} ${k} = ${cm(r)}.`, { u: unitOf(r) });
};
export const EXTRA11 = { pc, ir, ex, pr, wc, cf, w1, wm, cv };

// ======================= the levels' own third questions =======================
const irE: Maker = (rnd) => {
  const { hm, h, r } = re(() => { const hm = fig(rnd, [3, 4], [2, 3], [3, 3]), h = int(rnd, 1, 3), r = hm.flat().filter((x) => x === h).length; return r > 1 ? { hm, h, r } : undefined; }), n = (x: number) => hm.flat().filter((y) => y === x).length;
  return wn(rnd, E1, `${NU} How many columns of this figure are exactly ${h} ${h > 1 ? "cubes" : "cube"} tall?`, r, [[lay(hm, 0), "That counts all the columns."], ...[1, 2, 3].filter((x) => x !== h && n(x)).map((x): [number, string] => [n(x), `Those are the columns that are ${x} ${x > 1 ? "cubes" : "cube"} tall.`]), [lay(hm, h - 1), `That counts taller columns, too.`], [r * h, "Those are the cubes in these columns, not the columns."]], `Look at every column from the top to the ground: ${r} of them ${r > 1 ? "have" : "has"} exactly ${h}.`, { u: 1, pic: build(hm).pic });
};
const irM: Maker = (rnd) => {
  const hm = fig(rnd, [3, 4], [2, 3], [3, 4], (hm) => tot(hm) >= 12), V = tot(hm), t = lay(hm, hi(hm) - 1), a = lay(hm, 0), bot = rnd() < 0.5, x = bot ? a : t, r = V - x;
  return wn(rnd, M1, `${NU} The whole ${bot ? "bottom" : "top"} layer is taken away. What volume is left, in ${CUB}?`, r, [[x, `That is the ${bot ? "bottom" : "top"} layer itself.`], [V, "That is the figure before."], [V - (bot ? t : a), `That takes away the ${bot ? "top" : "bottom"} layer.`], [hm.length * hm[0].length * (hi(hm) - 1), "That is as if the figure were a full prism."], [shows(hm) - x > 0 ? shows(hm) - x : V - 1, "Some cubes are hidden. Count them, too."]], `${byLayer(hm)} ${V} − ${x} = ${r}.`, { u: 1, pic: build(hm).pic });
};
const irH: Maker = (rnd) => {
  const hm = fig(rnd, [3, 4], [2, 3], [3, 4], (hm) => tot(hm) - shows(hm) >= 3), V = tot(hm), s = shows(hm), r = V - s;
  return wn(rnd, H1, `${NU} ${form(rnd, "Some cubes are hidden behind others, and you cannot see any part of them. How many are they?", "How many cubes can you not see at all in this picture?")}`, r, [[s, "Those are the cubes that you can see."], [V, "That is the whole figure."], [hm.length * hm[0].length * hi(hm) - V, "Those are the cubes missing for a full prism."], [V - lay(hm, 0), "That takes away the bottom layer. Count the cubes that you see."], [lay(hm, 0), "That is the bottom layer. Some of its cubes can be seen."]], `${byLayer(hm)} You can see ${s} of them: ${V} − ${s} = ${r}.`, { u: 1, pic: build(hm).pic });
};
const exE: Maker = (rnd) => {
  const [l, w, h] = re((): T3 | undefined => { const b: T3 = [int(rnd, 3, 12), int(rnd, 2, 9), int(rnd, 2, 9)]; return new Set(b).size === 3 && vol(b) <= 400 ? b : undefined; }), r = l * w * h;
  return wn(rnd, E1, form(rnd, `The volume of a prism is (${l} ${X} ${w}) ${X} ${h} unit cubes. How many cubes is that?`, `Someone counts the cubes of a prism with the expression ${l} ${X} ${w} ${X} ${h}. How many unit cubes does it have?`), r, [[l * w, "That is only one layer."], [l * w + h, `There are ${h} layers. Multiply by ${h}.`], [(l + w) * h, `A layer has ${l} ${X} ${w} cubes, not ${l} + ${w}.`], [l + w + h, "That adds the three edges."], [l * w * (h + 1), "That is one layer too many."], [l * w * (h - 1), "That is one layer too few."]], `${l} ${X} ${w} = ${l * w}, and ${l * w} ${X} ${h} = ${r}.`, { u: 1 });
};
const exM: Maker = (rnd) => {
  const [a, b, c] = re((): T3 | undefined => { const t: T3 = [int(rnd, 3, 12), int(rnd, 2, 9), int(rnd, 2, 9)]; return new Set(t).size === 3 ? t : undefined; }), V = a * b * c, A = pick(rnd, [`${b} ${X} (${a} ${X} ${c})`, `(${c} ${X} ${b}) ${X} ${a}`, `${c} ${X} (${a} ${X} ${b})`, `(${a} ${X} ${c}) ${X} ${b}`]);
  const o = ([[`${a} ${X} (${b} + ${c})`, a * (b + c)], [`(${a} + ${c}) ${X} ${b}`, (a + c) * b], [`(${b} ${X} ${c}) + ${a}`, b * c + a], [`${a} ${X} ${b} + ${c}`, a * b + c], [`(${a} ${X} ${c}) ${X} ${c}`, a * c * c]] as [string, number][]).filter(([, v]) => v !== V);
  return tt(rnd, M1, form(rnd, `Which expression gives the same volume as (${a} ${X} ${b}) ${X} ${c}?`, `The volume of a prism is (${a} ${X} ${b}) ${X} ${c}. Which other expression gives the same number of cubes?`), A, sh(rnd, o).slice(0, 3).map(([e, v]): TCand => [e, `That is ${v}, but the volume is ${V}.`]), "The factors may change their order and their groups. All three edges are still multiplied.");
};
const exH: Maker = (rnd) => {
  const { l, w, h1, h2 } = re(() => { const l = int(rnd, 4, 12), w = int(rnd, 2, 9), h1 = int(rnd, 2, 12), h2 = int(rnd, 2, 12); return l !== w && h1 !== h2 ? { l, w, h1, h2 } : undefined; }), r = h1 + h2, b = `(${l} ${X} ${w})`;
  return wn(rnd, H1, form(rnd, `One prism stands on another with the same base. The volume of both is ${b} ${X} ${h1} + ${b} ${X} ${h2} = ${b} ${X} ___. Which number is missing?`, `Two prisms have the same base. ${b} ${X} ${h1} + ${b} ${X} ${h2} = ${b} ${X} ___. What number goes in the blank?`), r, [[h1 * h2, "The layers are added, not multiplied."], [h1, "That is only the first prism."], [h2, "That is only the second prism."], [l * w, "That is the number of cubes in one layer."], [l * w * r, "That is the whole volume."], [2 * r, `Each layer has ${l} ${X} ${w} cubes only once.`]], `${h1} layers and ${h2} layers of the same size are ${h1} + ${h2} = ${r} layers.`, { u: 1 });
};
const prM: Maker = (rnd) => {
  const u = any(rnd), b = mid(rnd), [l, w, h] = b, k = int(rnd, 2, 6), up = rnd() < 0.5, r = l * w * k;
  return wn(rnd, M1, up ? `This prism gets ${k} ${u.s} taller. By how many ${u.c} does its volume grow?` : `A prism with the same base is ${k} ${u.s} taller than this one. How many ${u.c} greater is its volume?`, r, [[l * w * (h + k), "That is the new volume, not the change."], [vol(b), "That is the volume before."], [k * k * k, `That is a small cube with edges of ${k} ${u.s}. The prism grows over its whole base.`], [l * k, "That leaves out the width."], [l * w, `That is the area of the base. Multiply it by ${k}.`], [l * h * k, "That is the change if it gets wider, not taller."]], `The new part has the same base and is ${k} ${u.s} tall: ${prod(l, w, k)}.`, { u: unitOf(r), pic: one(b, u).pic });
};
const wcM: Maker = (rnd) => {
  const [a, b] = re((): [T3, T3] | undefined => { const g = (): T3 => [int(rnd, 5, 12), int(rnd, 3, 7), int(rnd, 2, 9)], a = g(), b = g(); return vol(a) - vol(b) > 9 && vol(a) < 500 ? [a, b] : undefined; }), [P, Q] = re(() => { const p = who(rnd), q = who(rnd); return p !== q ? [p, q] : undefined; }), r = vol(a) - vol(b), t = (x: T3) => `${x[0]} by ${x[1]} by ${x[2]} cubes`;
  return wn(rnd, M1, `${P} builds a solid prism of ${t(a)}, and ${Q} builds one of ${t(b)}. ${form(rnd, `How many more cubes does ${P} use?`, `How many cubes more are in ${P}'s prism?`)}`, r, [[vol(a), `That is ${P}'s prism only.`], [vol(b), `That is ${Q}'s prism only.`], [vol(a) + vol(b), "That adds the cubes of both prisms."], [Math.abs(a[0] * a[1] - b[0] * b[1]), "That compares only the bottom layers."], [Math.abs(a[0] + a[1] + a[2] - b[0] - b[1] - b[2]), "That compares the sums of the edges."]], `${prod(...a)} and ${prod(...b)}: ${vol(a)} − ${vol(b)} = ${r}.`, { u: 1 });
};
const wcH: Maker = (rnd) => {
  const { a, n, r } = re(() => { const a: T3 = [int(rnd, 5, 12), int(rnd, 3, 7), int(rnd, 3, 9)], n = pick(rnd, [20, 24, 25, 30, 36, 50]), V = vol(a); return V % n && V > 3 * n && V < 600 ? { a, n, r: Math.ceil(V / n) } : undefined; }), V = vol(a), P = who(rnd);
  return wn(rnd, H1, `Wooden cubes come in bags of ${n}. ${P} wants to build a solid prism ${a[0]} cubes long, ${a[1]} cubes wide and ${a[2]} cubes tall. How many bags does ${P} need?`, r, [[r - 1, `${r - 1} bags have only ${(r - 1) * n} cubes.`], [V, "That is the number of cubes, not of bags."], [Math.ceil((a[0] * a[1]) / n), "That is enough for the bottom layer only."], [r + 1, `${r} bags have ${r * n} cubes already.`], [r * n - V, "That is the number of cubes left over."], [a[2], "That is one bag for each layer."]], `The prism has ${prod(...a)} cubes. ${r - 1} bags have ${(r - 1) * n}, and ${r} bags have ${r * n}.`, { u: 1 });
};
const cfE: Maker = (rnd) => {
  const { f, r } = re(() => { const f = step(rnd), p = pv(f); return Math.abs(p[0] - p[1]) > 5 ? { f, r: Math.abs(p[0] - p[1]) } : undefined; }), u = any(rnd), p = pv(f), [s, g] = [Math.min(...p), Math.max(...p)];
  return wn(rnd, E1, `The dashed line cuts this figure into two prisms. ${form(rnd, `How much greater is the one prism than the other one, in ${u.c}?`, `What is the difference between their volumes, in ${u.c}?`)}`, r, [[g, "That is the greater prism only."], [s, "That is the smaller prism only."], [s + g, "That is both prisms together."], [f.w * Math.abs(f.cols[0][1] - f.cols[1][1]), "The prisms do not have the same length. Work out both volumes."], [Math.abs(f.cols[0][0] * f.cols[0][1] - f.cols[1][0] * f.cols[1][1]), "That leaves out the width."]], `${prod(f.cols[0][0], f.w, f.cols[0][1])} and ${prod(f.cols[1][0], f.w, f.cols[1][1])}: ${cm(g)} − ${cm(s)} = ${cm(r)}.`, { u: unitOf(r), pic: cp(f, u, { parts: true }).pic });
};
const cfH: Maker = (rnd) => {
  const u = any(rnd), { l, w, h, e } = re(() => { const e = int(rnd, 2, 6), l = int(rnd, e + 2, 14), w = int(rnd, e + 1, 10), h = int(rnd, 2, 9); return l > w && h !== e ? { l, w, h, e } : undefined; }), V = l * w * h + e ** 3;
  return wn(rnd, H1, `A cube with edges of ${e} ${u.s} is glued on top of a prism that is ${l} ${u.s} long and ${w} ${u.s} wide. Together they have a volume of ${cm(V)} ${u.c}. How tall is the prism below, in ${u.w}?`, h, [[h + e, "That is the height of both together."], [e, "That is the height of the cube."], [Math.round(V / (l * w)) === h ? h + 1 : Math.round(V / (l * w)), "Take the volume of the cube away before you divide."], [Math.round((l * h * w) / l), `That divides by ${l} only. Divide by ${w}, too.`], [Math.max(1, h - 1), "Then the volume would be too small."], [l * w, "That is the area of the base."]], `The cube: ${prod(e, e, e)}. The prism: ${cm(V)} − ${e ** 3} = ${cm(V - e ** 3)}, and ${cm(V - e ** 3)} ${D} (${l} ${X} ${w}) = ${h}.`, { u: 1 });
};
type Room = { n: string; us: [T3, T3]; m: [T3, T3] };
const BOXES: Room[] = [{ n: "shoebox", m: [[28, 15, 10], [34, 20, 13]], us: [[11, 6, 4], [14, 9, 5]] }, { n: "drawer", m: [[35, 30, 10], [50, 45, 18]], us: [[14, 12, 4], [20, 18, 7]] }, { n: "suitcase", m: [[50, 35, 18], [70, 45, 28]], us: [[20, 13, 7], [28, 18, 11]] }, { n: "toy chest", m: [[60, 35, 30], [90, 45, 45]], us: [[24, 14, 12], [36, 18, 18]] }];
const thingE = (rnd: Rnd): [string, T3, U] => { const t = pick(rnd, BOXES), [lo, hi] = sys.us ? t.us : t.m; return [t.n, lo.map((a, i) => int(rnd, a, hi[i])) as T3, small()]; };
const w1E: Maker = (rnd) => {
  const [n, [l, w, h], u] = re(() => { const x = thingE(rnd); return new Set(x[1]).size === 3 ? x : undefined; });
  return tt(rnd, E1, form(rnd, `Inside, a ${n} is ${dims([l, w, h], u)}. Which calculation gives its volume in ${u.c}?`, `You want to know how many ${u.c} fit into a ${n}. It is ${dims([l, w, h], u)}, on the inside. Which calculation do you need?`), `${l} ${X} ${w} ${X} ${h}`, sh(rnd, [[`${l} + ${w} + ${h}`, "That adds the three edges. It gives a length."], [`${l} ${X} ${w}`, "That is the area of the bottom only."], [`${l} ${X} ${w} + ${h}`, `The area of the bottom must be multiplied by ${h}.`], [`(${l} + ${w}) ${X} ${h}`, "The length and the width must be multiplied, too."]] as TCand[]).slice(0, 3), "The volume is length times width times height.");
};
const w1M: Maker = (rnd) => {
  const u = large(), { l, w, h, a } = re(() => { const l = sys.us ? int(rnd, 20, 40) : int(rnd, 8, 20), w = sys.us ? int(rnd, 12, 24) : int(rnd, 5, 10), h = sys.us ? int(rnd, 8, 12) : int(rnd, 3, 5), a = int(rnd, 3, l - 3); return l > w && a * 2 !== l ? { l, w, h, a } : undefined; }), r = (l - a) * w * h;
  return wn(rnd, M1, `A hall is ${dims([l, w, h], u)}. A new wall cuts it into two rooms. The first room is ${a} ${u.s} long, and the width and the height stay. ${form(rnd, `How many ${u.c} of space does the second room have?`, `What is the volume of the second room, in ${u.c}?`)}`, r, [[a * w * h, "That is the first room."], [l * w * h, "That is the whole hall."], [l * w * h - a, `That subtracts ${a} from the volume. Subtract it from the length.`], [(l - a) * w, "That is only the area of the floor."], [Math.round((l * w * h) / 2), "The two rooms do not have the same length."], [(l + a) * w * h, `The second room is ${l} − ${a} ${u.s} long.`]], `The second room is ${l} − ${a} = ${l - a} ${u.s} long: ${prod(l - a, w, h)}.`, { u: unitOf(r) });
};
const w1H: Maker = (rnd) => {
  const u = small(), { b: [l, w, h], d } = re(() => { const b = tank(rnd), d = sys.us ? int(rnd, 3, b[2] - 2) : 5 * int(rnd, 1, b[2] / 5 - 1) + pick(rnd, [0, 1, 2]); return d * 2 !== b[2] ? { b, d } : undefined; }), V = l * w * d, r = h - d;
  return wn(rnd, H1, `${who(rnd)} pours ${cm(V)} ${u.c} of water into an empty tank. The tank is ${dims([l, w, h], u)}, on the inside. ${form(rnd, `How many ${u.w} below the top edge does the water stop?`, `How many ${u.w} are between the water and the top edge?`)}`, r, [[d, "That is the depth of the water."], [h, "That is the height of the tank."], [h + d, "Subtract the depth from the height."], [Math.abs(r - 1) || r + 2, "Divide again: the depth is the volume divided by the bottom."], [Math.round(V / l / 10), "Divide the volume by the length and by the width."]], `The bottom is ${l} ${X} ${w} = ${cm(l * w)}, and ${cm(V)} ${D} ${cm(l * w)} = ${d}. So the water is ${d} ${u.s} deep, and ${h} − ${d} = ${r}.`, { u: 1 });
};
const wmM: Maker = (rnd) => {
  const u = large(), { b, k, r } = re(() => { const b: T3 = sys.us ? [int(rnd, 20, 36), int(rnd, 15, 28), int(rnd, 8, 12)] : [int(rnd, 6, 12), int(rnd, 5, 9), int(rnd, 3, 4)], k = sys.us ? 10 * int(rnd, 18, 30) : int(rnd, 5, 9), V = vol(b); return V % k && b[0] >= b[1] ? { b, k, r: Math.floor(V / k) } : undefined; }), V = vol(b), p = pick(rnd, ["classroom", "meeting room", "gym"]);
  return wn(rnd, M1, `A ${p} is ${dims(b, u)}. Everybody in it should have at least ${k} ${u.c} of air. How many people may be in the room at most?`, r, [[r + 1, `${r + 1} people need ${cm((r + 1) * k)} ${u.c}, but the room has only ${cm(V)}.`], [Math.floor((b[0] * b[1]) / k), "That divides the area of the floor, not the volume."], [V, "That is the volume of the room, not the number of people."], [k, `That is the air for one person.`], [r - 1, "There is enough air for 1 more person."], [b[0] + b[1] + b[2], "That adds the edges."]], `The room has ${prod(...b)} ${u.c}. ${r} people need ${cm(r * k)}, and ${r + 1} people need ${cm((r + 1) * k)}.`, { u: 1 });
};
const wmH: Maker = (rnd) => {
  const u = small(), { b, s, n } = re(() => { const b: T3 = sys.us ? [int(rnd, 14, 24), int(rnd, 10, 16), int(rnd, 8, 14)] : [5 * int(rnd, 7, 12), 5 * int(rnd, 5, 8), 5 * int(rnd, 4, 7)], s: T3 = sys.us ? [int(rnd, 5, 8), int(rnd, 4, 6), int(rnd, 3, 5)] : [int(rnd, 10, 20), int(rnd, 8, 12), int(rnd, 5, 8)], n = int(rnd, 3, 9), e = vol(b) - n * vol(s); return e > vol(b) / 4 && b[0] > b[1] ? { b, s, n } : undefined; }), V = vol(b), v = vol(s), r = V - n * v, t = pick(rnd, ["tea boxes", "game boxes", "gift boxes"]);
  return wn(rnd, H1, `A carton is ${dims(b, u)}, on the inside. There are ${n} ${t} in it, each ${dims(s, u)}. ${form(rnd, `How many ${u.c} of the carton are still empty?`, `What is the volume of the empty space, in ${u.c}?`)}`, r, [[V - v, `That takes away one box only. There are ${n}.`], [V, "That is the whole carton."], [n * v, `That is the space that the ${n} boxes take.`], [V + n * v, "The boxes are in the carton. Subtract them."], [V - v - n, `That takes away ${n}, not ${n} boxes.`], [v, "That is one small box."]], `The carton: ${prod(...b)}. The boxes: ${n} ${X} ${cm(v)} = ${cm(n * v)}. ${cm(V)} − ${cm(n * v)} = ${cm(r)}.`, { u: 10 });
};
const cvE: Maker = (rnd) => {
  const u = small(), { b, k } = re(() => { const b = kBox(rnd), k = int(rnd, 2, 7); return k < b[2] ? { b, k } : undefined; }), [l, w, h] = b, r = l * w * k;
  return wn(rnd, E1, `Two boxes have the same base, ${l} ${u.s} by ${w} ${u.s}. One box is ${h} ${u.s} tall, and the other one is ${h - k} ${u.s} tall. ${form(rnd, `How many more ${u.c} does the taller box hold?`, `What is the difference between their volumes, in ${u.c}?`)}`, r, [[vol(b), "That is the volume of the taller box."], [l * w * (h - k), "That is the volume of the other box."], [k, "That is the difference between the heights only."], [l * w * (2 * h - k), "That is both boxes together."], [l * w, "That is the area of the base."], [(l + w) * k, "The length and the width must be multiplied."]], `The difference between the heights is ${k} ${u.s}: ${prod(l, w, k)}.`, { u: unitOf(r) });
};
const cvM: Maker = (rnd) => {
  const u = small(), { b, k } = re(() => { const b = sh(rnd, kBox(rnd)) as T3, k = int(rnd, 1, 3); return new Set(b).size === 3 ? { b, k } : undefined; }), m = b.indexOf(Math.min(...b)), N = ["longer", "wider", "taller"], V = vol(b), g = (i: number) => (V / b[i]) * k, o = (i: number) => `${k} ${u.s} ${N[i]}`;
  return tt(rnd, M1, `A box is ${dims(b, u)}. You may change only one edge. Which change makes the volume the greatest?`, o(m), [0, 1, 2].filter((i) => i !== m).map((i): TCand => [o(i), `The volume grows by ${cm(g(i))} ${u.c}. That is less than ${cm(g(m))}.`]).concat([["All three changes are the same", "The edge grows by the same length, but the other two edges are not the same."]]), `Then the volume grows by ${cm(g(m))} ${u.c}. The other two edges, ${b.filter((_, i) => i !== m).join(" and ")}, have the greatest product.`);
};
const cvH: Maker = (rnd) => {
  const u = small(), b = kBox(rnd), V = vol(b), r = 7 * V;
  return wn(rnd, H1, `A box is ${dims(b, u)}. In a bigger box all three edges are twice as long. ${form(rnd, `How many more ${u.c} does the bigger box hold?`, `By how many ${u.c} is its volume greater?`)}`, r, [[8 * V, "That is the volume of the bigger box, not the difference."], [V, "That is as if only one edge were twice as long."], [5 * V, `That is 2 + 2 + 2 = 6 times the volume, less one. Multiply: 2 ${X} 2 ${X} 2.`], [3 * V, "That is as if only two edges were twice as long."], [9 * V, "That adds the two volumes. Subtract them."], [10 * V, "The bigger box holds 8 times as much, not 11 times."], [6 * V, "The bigger box holds 8 times as much, not 7 times."]], `The bigger box holds 2 ${X} 2 ${X} 2 = 8 times as much. ${prod(...b)}, and ${cm(8 * V)} − ${cm(V)} = ${cm(r)}.`, { u: 100 });
};
export const THIRD11: Partial<Record<keyof typeof EXTRA11, Thirds>> = { ir: { easy: irE, medium: irM, hard: irH }, ex: { easy: exE, medium: exM, hard: exH }, pr: { medium: prM }, wc: { medium: wcM, hard: wcH }, cf: { easy: cfE, hard: cfH }, w1: { easy: w1E, medium: w1M, hard: w1H }, wm: { medium: wmM, hard: wmH }, cv: { easy: cvE, medium: cvM, hard: cvH } };
