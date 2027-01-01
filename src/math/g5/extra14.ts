// Grade 5 Topic 14: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra14.ts works every answer out again.
import { int, pick, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import { type Maker, tt, wn } from "./build";
import { cm, D, form, re, type TCand, who, X } from "./shared";
import { calc, CX, dir, f, GX, GY, line, map, op, pq, type Pt, type Ru, rt, same, SW, t, way } from "./plane14";

const L = "extra" as const, M1 = "medium" as const, E1 = "easy" as const, H1 = "hard" as const, M = "−";

// ======================= the extra hard questions =======================
/** 14.1.1: two clues at the same time. */
const clues: Maker = (rnd) => {
  const [a, d] = [int(rnd, 2, 9), int(rnd, 2, 7)], up = rnd() < 0.5, b = a + d, sum = a + b, p: Pt = up ? [a, b] : [b, a], sw: Pt = [p[1], p[0]], [g, l] = up ? ["y", "x"] : ["x", "y"];
  const bad = (q: Pt): [Pt, string] => [q, q[0] + q[1] === sum ? `These add up to ${sum}, but one is not ${d} more than the other.` : `One is ${d} more than the other, but these add up to ${q[0] + q[1]}.`], P = (lo: number, hi: number): Pt => (up ? [lo, hi] : [hi, lo]);
  return pq(L, `The two coordinates of a point add up to ${sum}. Its ${g}-coordinate is ${d} more than its ${l}-coordinate. ${form(rnd, "Which ordered pair names the point?", "Where is the point?")}`, p, sh(rnd, [[sw, `Here the ${l}-coordinate is the greater one.`], bad(P(a + 1, b + 1)), bad(P(a - 1, b - 1)), ...(a !== 2 * d && sum - d !== b ? [bad(P(d, sum - d))] : []), ...(a > 1 ? [bad(P(a - 1, b + 1))] : []), bad(P(a + 1, b - 1))] as [Pt, string][]).filter(([q]) => q[0] !== q[1]), `${a} + ${b} = ${sum}, and ${b} is ${d} more than ${a}. The ${g}-coordinate is the greater one: ${op(p)}.`);
};
/** 14.1.2: all around and back, with the minutes for each block. */
const tour: Maker = (rnd) => {
  const m = map(rnd, [], 4, (p) => way(p[0], p[1]) + way(p[1], p[2]) + way(p[2], p[0]) < 26), [a, b, c] = m.p, k = int(rnd, 2, 6), w = [way(a, b), way(b, c), way(c, a)], n = w[0] + w[1] + w[2], P = who(rnd);
  return wn(rnd, L, `${P} walks on the grid lines from the ${m.n[0]} to the ${m.n[1]}, then to the ${m.n[2]}, and then back to the ${m.n[0]}. ${P} always takes a shortest way and needs ${k} minutes for each unit. ${form(rnd, "How many minutes does the whole walk take?", "How long is the whole walk, in minutes?")}`, n * k, [
    [n, "That is how many units it is. Each one takes some minutes."], [(w[0] + w[1]) * k, `The way back to the ${m.n[0]} is missing.`], [w[0] * k, `That is only the way to the ${m.n[1]}.`], [2 * w[0] * k, `That leaves out the ${m.n[2]}.`], [n + k, `That adds ${k}. Each unit takes ${k} minutes: multiply.`], [(n - 1) * k, `Count the units again: there are ${n}.`], [(n + 1) * k, `Count the units again: there are ${n}.`],
  ], `${w[0]} + ${w[1]} + ${w[2]} = ${n} units, and ${n} ${X} ${k} = ${n * k} minutes.`, { u: k, pic: m.ex.pic });
};
/** 14.2.1: a corner from the area or the perimeter. */
const corner: Maker = (rnd) => {
  const [x, y, w, h] = re(() => { const r = [int(rnd, 1, 12), int(rnd, 1, 12), int(rnd, 3, 12), int(rnd, 3, 12)]; return r[2] !== r[3] && r[0] + r[2] !== r[1] + r[3] && r[0] + r[2] !== r[1] ? r : undefined; }), area = rnd() < 0.5, right = rnd() < 0.5, N = area ? w * h : 2 * (w + h), c: Pt = [right ? x + w : x, y + h], at: Pt = [c[0], y];
  return pq(L, `One side of a rectangle goes from ${op([x, y])} to ${op([x + w, y])}. The rectangle lies above this side. Its ${area ? "area" : "perimeter"} is ${N} ${area ? "square units" : "units"}. ${form(rnd, `Which corner is straight above ${op(at)}?`, `At which point is the corner straight above ${op(at)}?`)}`, c, sh(rnd, [
    [[c[1], c[0]], SW], [[c[0], h], `The side is ${h} units long, but it starts at ${y}, not at 0.`], area ? [[c[0], y + N], `${N} is the area, not the length of a side.`] : [[c[0], y + N - 2 * w], `That is the length of two sides. Take half of it.`], [[c[0], y + w], `The sides are not equally long.`], area ? [[c[0], y + Math.abs(N - w)], `Divide the area by ${w}, do not subtract.`] : [[c[0], y + N / 2], `Half the perimeter is two sides. Take away ${w}.`], [[c[0] + h, y], "That goes to the right. The corner is above."],
  ] as [Pt, string][]), `One side is ${x + w} ${M} ${x} = ${w} units. The other one is ${area ? `${N} ${D} ${w}` : `${N} ${D} 2 ${M} ${w}`} = ${h} units. ${y} + ${h} = ${y + h}.`, {}, [1, 1]);
};
/** 14.3.1: a graph against a table. */
const both: Maker = (rnd) => {
  const W = pick(rnd, [["Day", t("Kilometers", "Miles"), t("kilometers", "miles"), "rides", "day", "days"], ["Day", t("Kilograms", "Pounds"), t("kilograms of apples", "pounds of apples"), "picks", "day", "days"], ["Hour", t("Liters", "Gallons"), t("liters of water", "gallons of water"), "pumps", "hour", "hours"]]), [P, Q] = sh(rnd, ["Mei", "Tao", "Ana", "Sam", "Lea", "Kai"]);
  const { s, xs, a, b, d } = re(() => { const s = pick(rnd, [2, 4, 5, 10]), xs = sh(rnd, [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4).sort((x, y) => x - y), a = xs.map(() => int(rnd, 1, s % 2 ? 6 : 12) * (s % 2 ? s : s / 2)), b = a.map((v) => v + int(rnd, -9, 6)), d = a.reduce((x, y) => x + y, 0) - b.reduce((x, y) => x + y, 0); return b.every((v) => v > 0) && new Set(a).size > 2 && new Set(b).size > 2 && d > 4 && d < 30 ? { s, xs, a, b, d } : undefined; }), A = a.reduce((x, y) => x + y, 0), B = b.reduce((x, y) => x + y, 0), i = a.map((v, j) => [v - b[j], j]).sort((x, y) => y[0] - x[0])[0];
  return wn(rnd, L, `The graph shows the ${W[2]} ${P} ${W[3]} each ${W[4]}. The table shows the ${W[2]} ${Q} ${W[3]} at the same time. How many more ${W[2].split(" ")[0]} does ${P} ${W[3].slice(0, -1)} than ${Q} ${form(rnd, `in these 4 ${W[5]}`, "in all")}?`, d, [
    [A, `That is only the sum for ${P}.`], [B, `That is only the sum for ${Q}.`], [A + B, "That adds the two. Find the difference."], [i[0], `That is the difference for ${W[4]} ${xs[i[1]]} only.`], [Math.abs(Math.round(A / s) - B), `Each space on the way up stands for ${s}.`], [d + s, `Read the graph once more: each space stands for ${s}.`], [Math.abs(d - s) || d + 2 * s, `Read the graph once more: each space stands for ${s}.`],
  ], `${P}: ${a.join(" + ")} = ${A}. ${Q}: ${b.join(" + ")} = ${B}. ${A} ${M} ${B} = ${d}.`, { u: 1, pic: { kind: "plane", x: 8, y: GY, sy: s, xl: W[0], yl: W[1], pts: xs.map((x, j): [number, number] => [x, a[j]]), tab: { head: [W[0], W[1]], rows: xs.map((x, j): Pt => [x, b[j]]) } } });
};
/** 14.3.2: first find what is added, then use the rule. */
const hidden: Maker = (rnd) => {
  const { k, c, x, z } = re(() => { const k = int(rnd, 3, 9), c = int(rnd, 4, 30), x = int(rnd, 2, 7), z = int(rnd, 8, 20); return c !== k && c !== x && c !== z ? { k, c, x, z } : undefined; }), y = k * x + c, v = k * z + c;
  return wn(rnd, L, `The point ${op([x, y])} follows the rule y = ${k} ${X} x + ___. The same number is always added. ${form(rnd, `What is y when x is ${z}?`, `Another point of this rule has x = ${z}. What is its y?`)}`, v, [
    [k * z, `That leaves out the number that is added.`], [c, `That is the number in the blank. Now use the rule for x = ${z}.`], [k * z + y, `${y} is y, not the number that is added.`], [y + z - x, `The y goes up ${k} each time x goes up 1.`], [y * 2, `The number that is added must not be doubled.`], [v - k, `That is y for x = ${z - 1}.`], [v + k, `That is y for x = ${z + 1}.`], [k * z + k * x, `That adds ${k} ${X} ${x}. Find the number in the blank first.`],
  ], `${k} ${X} ${x} = ${k * x}, so the blank is ${y} ${M} ${k * x} = ${c}. Then ${k} ${X} ${z} + ${c} = ${v}.`, { u: 1 });
};
/** 14.4.1: another one is faster than the line. */
const faster: Maker = (rnd) => {
  const o = re(() => { const l = line(rnd); return [0, 2, 3, 4].some((i) => CX()[i].xh === l.c.xh && CX()[i].yh === l.c.yh) ? l : undefined; }), { c, r, n } = o, pool = c.xh === "Minutes", k = int(rnd, 2, 9), R = r + k, m = int(rnd, 6, 14), back = rnd() < 0.5 && m !== r, v = R * m, P = pool ? "" : re(() => { const w = who(rnd); return w !== n ? w : undefined; }), b = `${c.x1}s`;
  const q = pool ? [`In another pool, ${k} ${c.y} more flow in each minute.`, `How many ${c.y} flow into the other pool in ${m} minutes?`, `How many minutes does it take until ${cm(v)} ${c.y} are in the other pool?`] : c.yh === "Dollars" ? [`${P} earns $${k} more than ${n} each hour.`, `How many dollars does ${P} earn in ${m} hours?`, `In how many hours does ${P} earn $${cm(v)}?`] : c.yh === "Pages" ? [`${P} reads ${k} pages more than ${n} each day.`, `How many pages does ${P} read in ${m} days?`, `In how many days does ${P} read ${cm(v)} pages?`] : [`${P} rides ${k} ${c.y} more than ${n} each day.`, `How many ${c.y} does ${P} ride in ${m} days?`, `In how many days does ${P} ride ${cm(v)} ${c.y}?`];
  const o1 = pool ? "the first pool" : n;
  return back ? wn(rnd, L, `${o.head} ${q[0]} ${q[2]}`, m, [
    [Math.round(v / r), `That is for ${o1}.`], [R, `That is the amount for each ${c.x1}.`], [Math.round(v / k), `${k} is only how much more it is each ${c.x1}.`], [v - R, `Divide, do not subtract.`], [m + k, `The ${k} ${c.y} do not belong to the ${b}.`],
  ], `The line goes up ${r} each ${c.x1}. ${r} + ${k} = ${R}, and ${cm(v)} ${D} ${R} = ${m}.`, { u: 1, pic: o.ex.pic }) : wn(rnd, L, `${o.head} ${q[0]} ${q[1]}`, v, [
    [r * m, `That is for ${o1}.`], [r * m + k, `The ${k} more come in each ${c.x1}, not only once.`], [k * m, `That is only how much more it is.`], [R, `That is for 1 ${c.x1}.`], [v + R, `That is for ${m + 1} ${b}.`], [v - R, `That is for ${m - 1} ${b}.`],
  ], `The line goes up ${r} each ${c.x1}. ${r} + ${k} = ${R}, and ${m} ${X} ${R} = ${cm(v)}.`, { u: R, pic: o.ex.pic });
};
export const EXTRA14 = { dc: clues, ob: tour, gp: corner, gt: both, rl: hidden, an: faster };

// ======================= the levels' own third questions =======================
/** where did the walk start? */
const from: Maker = (rnd) => {
  const m = map(rnd, [], 4), a = m.p[0], d = re(() => { const d: Pt = [int(rnd, -4, 4), int(rnd, -3, 3)], s: Pt = [a[0] - d[0], a[1] - d[1]]; return d[0] && d[1] && Math.abs(d[0]) !== Math.abs(d[1]) && s[0] >= 0 && s[0] <= GX && s[1] >= 0 && s[1] <= GY && s[0] !== s[1] && !m.p.some((q) => same(q, s)) ? d : undefined; }), s: Pt = [a[0] - d[0], a[1] - d[1]], P = who(rnd);
  return pq(M1, `${P} walks ${dir(d, " and ")}. Now ${P} is at the ${m.n[0]}. At which point did ${P} start?`, s, [[[a[0] + d[0], a[1] + d[1]], `That goes on from the ${m.n[0]}. Go back instead.`], [[s[1], s[0]], SW], [a, `That is the ${m.n[0]}, where the walk ends.`], [[a[0] - d[0], a[1] + d[1]], "Turn both steps around, not only the first one."]], `Go back from ${op(a)}: ${dir([-d[0], -d[1]], " and ")}. That is ${op(s)}.`, m.ex);
};
/** from y back to x */
const toX: Maker = (rnd) => {
  const r: Ru = rnd() < 0.6 ? { k: int(rnd, 3, 9), c: 0 } : { k: 1, c: int(rnd, 12, 48) }, x = int(rnd, 3, 12), y = f(r, x);
  return wn(rnd, E1, `The rule is ${rt(r)}. ${form(rnd, `A point of this rule has the y-coordinate ${y}. What is its x-coordinate?`, `Which x belongs to y = ${y}?`)}`, x, r.k > 1 ? [[y * r.k, "That uses the rule forward. Go backward."], [y - r.k, `Divide by ${r.k}, do not subtract.`], [x + 1, `${calc(r, x + 1)}, and that is too much.`], [x - 1, `${calc(r, x - 1)}, and that is too little.`]] : [[y + r.c, "That uses the rule forward. Go backward."], [x + 10, `${calc(r, x + 10)}, and that is too much.`], [x + 1, `${calc(r, x + 1)}, and that is too much.`], [x - 1, `${calc(r, x - 1)}, and that is too little.`]], `${calc(r, x)}.`, { u: 1 });
};
/** two rules meet */
const meet: Maker = (rnd) => {
  const { k, x, c } = re(() => { const k = int(rnd, 2, 6), x = int(rnd, 3, 12), c = (k - 1) * x; return c > 5 && c !== x ? { k, x, c } : undefined; }), a: Ru = { k, c: 0 }, b: Ru = { k: 1, c }, say = (z: number): TCand => [`x = ${z}`, `For x = ${z} the first rule gives ${f(a, z)}, and the second one gives ${f(b, z)}.`];
  return tt(rnd, H1, `There are two rules: ${rt(a)} and ${rt(b)}. For which x do both give the same y?`, `x = ${x}`, [...new Set([x + 1, x - 1, c, x + 2, x - 2, k])].filter((z) => z > 0 && z !== x).map(say), `${calc(a, x)}, and ${calc(b, x)}.`);
};
export const THIRD14: Partial<Record<keyof typeof EXTRA14, Thirds>> = { ob: { medium: from }, rl: { easy: toX, hard: meet } };
