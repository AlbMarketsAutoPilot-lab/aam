// Grade 5 Topic 15: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra15.ts works every answer out again.
import { int, pick, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import type { CountPic } from "../../render/art-count";
import { type Maker, tt, wn } from "./build";
import { cm, D, form, re, type TCand, X } from "./shared";
import { NB, op, pq, type Pt,  } from "./plane14";
import { bare, eqTab, type F, ft, grows, line, list, low, run, say, some, type St, twoStep, xy } from "./line15";

const L = "extra" as const, E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const, M = "−";
const pic = (p: ReturnType<typeof bare>) => p.pic as CountPic;

// ======================= the extra hard questions =======================
/** 15.1.1: a number of the rule is missing. */
const gap: Maker = (rnd) => {
  const { r, l } = re(() => { const r: St = { m: int(rnd, 2, 5), c: int(rnd, 2, 9), s: rnd() < 0.6 ? 1 : -1, mf: true }, l = run(r, int(rnd, 3, 12), 4); return grows(l) && l[3] < 1500 && r.c !== r.m ? { r, l } : undefined; }), a = r.s > 0 ? "add" : "subtract", sg = r.s > 0 ? "+" : M;
  return wn(rnd, L, `Rule: multiply by ___, then ${a} ${r.c}. The pattern starts with ${l[0]}, ${l[1]}. ${form(rnd, "What is the 4th number?", "Which number is in the 4th place?")}`, l[3], [
    [l[2], "That is the 3rd number. Go one step on."], [r.m, "That is the number in the blank."], [l[2] * r.m, `That leaves out "${a} ${r.c}" in the last step.`], [l[2] + l[1] - l[0], `The steps are not equally big. Use the rule each time.`], [(l[2] + r.s * r.c) * r.m, "That does the two steps in the wrong order."], [l[3] * r.m + r.s * r.c, "That is one step too far."],
  ], `${l[1]} ${r.s > 0 ? M : "+"} ${r.c} = ${l[1] - r.s * r.c}, and ${l[1] - r.s * r.c} ${D} ${l[0]} = ${r.m}. So: ${l[1]} ${X} ${r.m} ${sg} ${r.c} = ${cm(l[2])}, and ${cm(l[2])} ${X} ${r.m} ${sg} ${r.c} = ${cm(l[3])}.`, { u: 1 });
};
/** 15.2.1: find a number of the rule from one row, then use it. */
const factor: Maker = (rnd) => {
  const { k, c, p, x, z } = re(() => { const k = int(rnd, 3, 12), c = int(rnd, 2, 9), p = rnd() < 0.5, x = int(rnd, 3, 12), z = int(rnd, 13, 25); return p || x > c + 1 ? { k, c, p, x, z } : undefined; }), g = (v: number) => (p ? v + c : v - c), s = p ? "+" : M, y = k * g(x), v = k * g(z);
  return wn(rnd, L, `The rule is y = ___ ${X} (x ${s} ${c}). One row of the table is complete. ${form(rnd, "Which y is missing?", `What is y for x = ${z}?`)}`, v, [
    [k, "That is the number in the blank. Now use the whole rule."], [k * z, `That leaves out ${s} ${c}.`], [p ? k * z + c : Math.abs(k * z - c), `Work inside the parentheses first. Then multiply by ${k}.`], [y + z - x, "The y does not go up 1 when x goes up 1."], [g(z), `Now multiply by ${k}.`], [v + k, `That is y for x = ${z + 1}.`], [v - k, `That is y for x = ${z - 1}.`],
  ], `${x} ${s} ${c} = ${g(x)}, and ${y} ${D} ${g(x)} = ${k}. Then ${z} ${s} ${c} = ${g(z)}, and ${k} ${X} ${g(z)} = ${v}.`, { u: k, pic: pic(bare(xy, [[x, y], [z, v]], [1, 1])) });
};
/** 15.2.2: the sum of two numbers in the same place. */
const sum: Maker = (rnd) => {
  const { a, b, n } = re(() => { const a = int(rnd, 3, 12), b = int(rnd, 3, 15), n = int(rnd, 4, 14); return a !== b && n !== a && n !== b ? { a, b, n } : undefined; }), N = (a + b) * n, B = rnd() < 0.6, r = (B ? b : a) * n, o = N - r, [me, you] = B ? ["B", "A"] : ["A", "B"];
  return wn(rnd, L, `Pattern A: start at 0, add ${a}. Pattern B: start at 0, add ${b}. In one place, the two numbers add up to ${N}. ${form(rnd, `Which number does Pattern ${me} have there?`, `What is the number of Pattern ${me} in this place?`)}`, r, [
    [o, `That is the number of Pattern ${you}.`], [n, "That is how many steps it takes."], [Math.round(N / 2), `The two numbers are not equal: one pattern adds ${a}, and the other one adds ${b}.`], [r + (B ? b : a), "That is one step too far. Check the sum."], [r - (B ? b : a), "That is one step too early. Check the sum."], [Math.round(N / (B ? b : a)), `Both patterns grow. Divide by ${a} + ${b}.`],
  ], `Together they grow by ${a + b} each time. ${N} ${D} ${a + b} = ${n} steps. ${n} ${X} ${B ? b : a} = ${r}, and ${n} ${X} ${B ? a : b} = ${o}.`, { u: B ? b : a });
};
/** 15.3.1: the point with two equal coordinates. */
const equal: Maker = (rnd) => {
  const { p, q, n, a, b } = re(() => { const p = int(rnd, 1, 8), q = p + int(rnd, 2, 8), n = int(rnd, 3, 10), b = rnd() < 0.5 ? 0 : int(rnd, 1, 9), a = b + n * (q - p); return n !== p && n !== q && a + n * p < 130 ? { p, q, n, a, b } : undefined; }), v = a + n * p, sw = rnd() < 0.5;
  const [A, B] = [`start at ${a}, add ${p}`, `start at ${b}, add ${q}`];
  return wn(rnd, L, `Pattern x: ${sw ? B : A}. Pattern y: ${sw ? A : B}. The two patterns make points. One of these points has two equal coordinates. ${form(rnd, "Which number is both its x and its y?", "What is its x-coordinate?")}`, v, [
    [n, "That is how many steps it takes."], [a - b, "That is how far apart the patterns are at the start."], [v + p, `There the numbers are ${v + p} and ${v + q}.`], [v + q, `There the numbers are ${v + p} and ${v + q}.`], [v - p, `There the numbers are ${v - p} and ${v - q}.`], [v - q, `There the numbers are ${v - p} and ${v - q}.`], [a + b, "Do not add the two starts."],
  ], `At the start they are ${a - b} apart. Each step brings them ${q} ${M} ${p} = ${q - p} closer, so it takes ${n} steps. ${a} + ${n} ${X} ${p} = ${v}, and ${b ? `${b} + ` : ""}${n} ${X} ${q} = ${v}.`, { u: 1 });
};
/** 15.3.2: when one is finished, how much does the other one have left? */
const ahead: Maker = (rnd) => {
  const { a, p, q, n } = re(() => { const q = int(rnd, 12, 30), p = int(rnd, 8, q - 2), n = int(rnd, 6, 20), a = q * n; return a >= 120 && a <= 480 && p !== n ? { a, p, q, n } : undefined; }), [P, Q] = sh(rnd, ["Mei", "Tao", "Ana", "Sam", "Lea", "Kai"]), r = a - p * n;
  const k = int(rnd, 0, 2), text = [`${P} and ${Q} read the same book with ${a} pages. They start on the same day. ${P} reads ${p} pages each day, and ${Q} reads ${q}. When ${Q} has read the whole book, how many pages does ${P} have left?`, `${P} and ${Q} each have $${a}. ${P} spends $${p} each week, and ${Q} spends $${q}. When ${Q} has no money left, how many dollars does ${P} still have?`, `Two boxes hold ${a} beads each. ${P} takes ${p} beads each day from one box, and ${Q} takes ${q} each day from the other one. When the box of ${Q} is empty, how many beads are left in the other box?`][k], d = k === 1 ? "weeks" : "days";
  return wn(rnd, L, text, r, [
    [p * n, k === 0 ? `That is how many pages ${P} has read.` : `That is what ${P} has ${k === 1 ? "spent" : "taken"}.`], [n, `That is the number of ${d}.`], [a - p, `That is after only 1 ${d.slice(0, -1)}.`], [q - p, `That is the difference after 1 ${d.slice(0, -1)} only.`], [r + p, `That is one ${d.slice(0, -1)} too early.`], [Math.abs(r - p) || r + 2 * p, `That is one ${d.slice(0, -1)} too late.`],
  ], `${Q} needs ${a} ${D} ${q} = ${n} ${d}. In ${n} ${d} it is ${n} ${X} ${p} = ${p * n} for ${P}, and ${a} ${M} ${p * n} = ${r}.`, { u: 1 });
};
/** 15.4.1: a hidden fee, and back from the price. */
const fee: Maker = (rnd) => {
  const [s, h] = pick(rnd, [["A bike shop takes a fee once and the same price for each hour.", "Hours"], ["A pool takes a fee once and the same price for each visit.", "Visits"], ["A hall takes a fee once and the same price for each guest.", "Guests"]]), w = low(h), { d, e, x, n } = re(() => { const d = int(rnd, 4, 16), e = int(rnd, 12, 45), x = int(rnd, 2, 6), n = int(rnd, 10, 24); return e % d && e !== n ? { d, e, x, n } : undefined; }), y = (v: number) => e + d * v, N = y(n), m = Math.round(N / d);
  return wn(rnd, L, `${s} ${form(rnd, `How many ${w} cost $${N} in all?`, `Somebody pays $${N} in all. For how many ${w} is that?`)}`, n, [
    [m, `The fee is in the $${N}, too. Take it away first.`], [e, "That is the fee, in dollars."], [d, `That is the price for each of the ${w}.`], [Math.round((N * (x + 1)) / y(x + 1)), `The fee is paid only once. So do not divide the amounts in a row.`], [n + 1, `For ${n + 1} it would be $${y(n + 1)}.`], [n - 1, `For ${n - 1} it would be $${y(n - 1)}.`], [N - y(x + 1), `That is in dollars. Divide it by the price for 1.`],
  ], `From ${x} to ${x + 1} it is $${d} more. The fee is ${y(x)} ${M} ${x} ${X} ${d} = ${e}. So ${N} ${M} ${e} = ${d * n}, and ${d * n} ${D} ${d} = ${n}.`, { u: 1, pic: pic(bare([h, "Dollars"], [x, x + 1, x + 2].map((v) => [v, y(v)]))) });
};
/** 15.4.2: one from the graph, one from the table. */
const two: Maker = (rnd) => {
  const { f, e, n } = re(() => { const f: F = line(rnd); if (!/Hours|Boxes/.test(f.c.xh)) return undefined; const s = f.d * f.h, e = s + pick(rnd, [-1, 1]) * int(rnd, 2, 15), n = int(rnd, 9, 20); return e > 3 && e <= 90 ? { f, e, n } : undefined; }), s = f.d * f.h, r = Math.abs(s - e) * n, U = low(f.c.yh), truck = f.c.xh === "Hours", xs = some(rnd, 2, 9, 3);
  return wn(rnd, L, truck ? `The graph shows how far a red truck drives. The table shows a blue truck. They start together on the same road and go on in the same way. ${form(rnd, `How many ${U} apart are they after ${n} hours?`, `After ${n} hours, how many ${U} are between them?`)}` : `The graph shows the weight of equal red boxes. The table shows equal blue boxes. What is the difference between ${n} red boxes and ${n} blue boxes${rnd() < 0.5 ? " in weight" : ""}, in ${U}?`, r, [
    [Math.abs(s - e), `That is for 1 ${truck ? "hour" : "box"} only.`], [s * n, `That is only for the red ${truck ? "truck" : "boxes"}.`], [e * n, `That is only for the blue ${truck ? "truck" : "boxes"}.`], [(s + e) * n, "That adds the two. Find the difference."], [r + Math.abs(s - e), `That is for ${n + 1} ${truck ? "hours" : "boxes"}.`], [r - Math.abs(s - e), `That is for ${n - 1} ${truck ? "hours" : "boxes"}.`],
  ], `Red: ${s} for each ${truck ? "hour" : "box"}. Blue: ${xs[0] * e} ${D} ${xs[0]} = ${e}. The difference for 1 is ${Math.abs(s - e)}, and ${n} ${X} ${Math.abs(s - e)} = ${r}.`, { u: Math.abs(s - e), pic: pic(ft(f, xs.map((x): Pt => [x, x * e]))) });
};
export const EXTRA15 = { np: gap, ct: factor, cp: sum, gr: equal, gv: ahead, fr: fee, tg: two };

// ======================= the levels' own third questions =======================
/** which pattern follows the rule? */
const follows: Maker = (rnd) => {
  const [r, l] = twoStep(rnd, 3, 4), o: St = { ...r, mf: !r.mf }, n: St = { ...r, s: r.s > 0 ? -1 : 1 }, w: TCand[] = [[list(run(o, l[0], 3)), "That does the two steps in the wrong order."], [list(run(n, l[0], 3)), `The rule says ${r.s > 0 ? "add, not subtract" : "subtract, not add"}.`], [list([l[0], l[1], 2 * l[1] - l[0]]), "Only the first step follows the rule."], [list([l[0], l[1], l[2] + r.m]), "The last number does not follow the rule."]];
  return tt(rnd, E1, `The rule is: ${say(r)}. ${form(rnd, "Which pattern follows it?", "Which numbers make a pattern with this rule?")}`, list(l), w.filter(([x]) => x !== list(l) && !x.includes(M) && !x.includes("-")), `Start with ${l[0]} and use the whole rule each time: ${list(l)}.`);
};
/** which row belongs to the rule? */
const rowOf: Maker = (rnd) => {
  const k = int(rnd, 0, 3), c = k > 1 ? int(rnd, 3, 9) : int(rnd, 12, 48), f = [(x: number) => x + c, (x: number) => x - c, (x: number) => c * x, (x: number) => x / c][k], g = [(x: number) => x - c, (x: number) => x + c, (x: number) => x + c, (x: number) => x - c][k], o = ["+", M, X, D][k], rule = `y = x ${o} ${c}`.replace(/ /g, NB);
  const xs = some(rnd, k > 1 ? 4 : c + 3, k > 1 ? 15 : c + 40, 4).map((x) => (k === 3 ? x * c : x)), [a, b, d, e] = sh(rnd, xs), row = (x: number, y: number) => `x = ${x}, y = ${y}`, bad = (x: number, y: number): TCand => [row(x, y), `For x = ${x}, y must be ${f(x)}, not ${y}.`];
  return tt(rnd, E1, form(rnd, `Which row belongs in a table for the rule ${rule}?`, `A table follows the rule ${rule}. Which row is right?`), row(a, f(a)), [[row(f(b), b), "Here x and y are switched."], g(d) > 0 ? bad(d, g(d)) : bad(d, f(d) + 1), bad(e, f(e) + pick(rnd, [1, 2, 10])), bad(d, f(d) + 3), [row(f(e), e), "Here x and y are switched."]], `${a} ${o} ${c} = ${f(a)}.`);
};
/** which rule fits the table? */
const ruleOf: Maker = (rnd) => {
  const { k, c, xs, f } = re(() => { const k = int(rnd, 2, 9), c = int(rnd, 2, 9), xs = some(rnd, 1, 9, 3), f = (x: number) => k * (x + c); return k !== c ? { k, c, xs, f } : undefined; }), n = (s: string) => s.replace(/ /g, NB), x0 = xs[0];
  const w = ([[n(`y = ${k} ${X} x + ${c}`), (x) => k * x + c], [n(`y = ${c} ${X} (x + ${k})`), (x) => c * (x + k)], [n(`y = x + ${f(x0) - x0}`), (x) => x + f(x0) - x0], [n(`y = ${k + 1} ${X} (x + ${c})`), (x) => (k + 1) * (x + c)], [n(`y = ${k} ${X} (x + ${c + 1})`), (x) => k * (x + c + 1)]] as [string, (x: number) => number][]).map(([s, g]): TCand => { const x = xs.find((v) => g(v) !== f(v))!; return [s, `For x = ${x} it gives ${g(x)}, not ${f(x)}.`]; });
  return tt(rnd, M1, form(rnd, "Which rule fits every row of the table?", "Which rule makes this table?"), n(`y = ${k} ${X} (x + ${c})`), w, `${xs.map((x) => `${k} ${X} ${x + c} = ${f(x)}`).join(", ")}.`, bare(xy, xs.map((x): Pt => [x, f(x)])));
};
/** the way from point to point */
const way: Maker = (rnd) => {
  const [a, p, b, q] = re(() => { const l = [int(rnd, 0, 20), int(rnd, 2, 12), int(rnd, 0, 20), int(rnd, 2, 15)]; return l[1] !== l[3] && l[0] !== l[1] && l[0] !== l[2] && (l[0] !== l[3] || l[2] !== l[1]) ? l : undefined; }), g = (x: number, y: number) => `${x} right and ${y} up`;
  return tt(rnd, E1, `Pattern x: start at ${a}, add ${p}. Pattern y: start at ${b}, add ${q}. ${form(rnd, "How do you get from each point to the next one?", "Which way goes from one point to the next?")}`, g(p, q), ([[g(q, p), "The two numbers are switched: pattern x goes right, and pattern y goes up."], ...(a && b ? [[g(a, b), "These are the starts of the patterns, not the steps."]] : []), [g(p, b + q), `Pattern y adds ${q} each time.`], [g(a + p, q), `Pattern x adds ${p} each time.`], [g(p, q + 1), `Pattern y adds ${q}, not ${q + 1}.`], [g(p + 1, q), `Pattern x adds ${p}, not ${p + 1}.`]] as TCand[]).filter(([o]) => o !== g(p, q)), `Pattern x adds ${p}: go ${p} right. Pattern y adds ${q}: go ${q} up.`);
};
/** where the line meets the y-axis */
const axis: Maker = (rnd) => {
  const k = int(rnd, 1, 9), c = re(() => { const c = int(rnd, 3, 40); return c !== k ? c : undefined; }), r = `y = ${k > 1 ? `${k} ${X} ` : ""}x + ${c}`.replace(/ /g, NB), x = int(rnd, 1, 5);
  return pq(E1, form(rnd, `At which point does the line of ${r} start on the y-axis?`, `You graph ${r}. Which point of the line is on the y-axis?`), [0, c], sh(rnd, [[[c, 0], "This point is on the x-axis."], [[0, 0], `For x = 0, y is ${c}, not 0.`], [[x, k * x + c], "This point is on the line, but not on the y-axis."], [[0, k + c], `For x = 0, only ${c} is left.`]] as [Pt, string][]), `On the y-axis, x is 0. ${k > 1 ? `${k} ${X} ` : ""}0 + ${c} = ${c}: the point ${op([0, c])}.`);
};
/** one number of the table is wrong: what should it be? */
const mend: Maker = (rnd) => {
  const { s, k, xs, i, z } = re(() => { const { s, k, xs } = eqTab(rnd, 4), i = int(rnd, 0, 3), z = xs[i] * k + pick(rnd, [k, -k, 10, -10, xs[i], -xs[i]]); return z > 0 && !xs.some((x) => x * k === z) ? { s, k, xs, i, z } : undefined; }), r = xs[i] * k;
  return wn(rnd, H1, `${s[2]} One number of ${low(s[1])} in the table is wrong. ${form(rnd, "What should it be?", "Which number is right there?")}`, r, [
    [z, "That is the wrong number that is in the table now."], ...xs.filter((_, j) => j !== i).map((x): [number, string] => [x * k, `That number is right. It goes with ${x} ${low(s[0])}.`]), [k, `That is for 1 ${s[3]}.`], [r + k, `There are ${k} for 1 ${s[3]}. Multiply again.`], [r - k, `There are ${k} for 1 ${s[3]}. Multiply again.`],
  ], `The other rows all have ${k} for 1 ${s[3]}. ${xs[i]} ${X} ${k} = ${r}, not ${z}.`, { u: k, pic: pic(bare([s[0], s[1]], xs.map((x, j): Pt => [x, j === i ? z : x * k]))) });
};
const unit = (f: F, x: number) => `${x} ${x === 1 ? (f.c.xh === "Boxes" ? "box" : low(f.c.xh).slice(0, -1)) : low(f.c.xh)}`;
/** a row for the table of the graph */
const read: Maker = (rnd) => {
  const { f, l } = re(() => { const f = line(rnd); return f.K >= 4 ? { f, l: some(rnd, 1, f.K, 4) } : undefined; }), [a, b, c, d] = sh(rnd, l), U = (y: number) => `${y} ${low(f.c.yh)}`, o = (x: number, y: number) => `${unit(f, x)}: ${U(y)}`, bad = (x: number, y: number): TCand => [o(x, y), `At ${x} the line is at ${f.y(x)}, not at ${y}.`];
  return tt(rnd, E1, `${f.head} ${form(rnd, "Which row belongs in the table?", "Which of these rows is right?")}`, o(a, f.y(a)), [bad(b, f.y(b) + 2 * f.h), bad(c, f.y(c) + f.h), bad(d, f.y(d - 1) || f.y(d) + f.h)], `Go right to ${a}, then up to the line: it is at ${f.y(a)}.`, { pic: { kind: "plane", ...f.ax } });
};
/** how much it grows between two points */
const grow: Maker = (rnd) => {
  const { f, a, b } = re(() => { const f = line(rnd), a = int(rnd, 1, f.K - 2), b = int(rnd, a + 2, f.K); return f.K >= 4 ? { f, a, b } : undefined; }), r = f.y(b) - f.y(a), i = f.c.xh === "Boxes", U = low(f.c.yh);
  return wn(rnd, M1, `${f.head} ${i ? `How many ${U} heavier are ${unit(f, b)} than ${unit(f, a)}?` : form(rnd, `How many ${U} are added from ${unit(f, a)} to ${unit(f, b)}?`, `By how many ${U} does it go up between ${unit(f, a)} and ${unit(f, b)}?`)}`, r, [
    [f.y(b), `That is the number at ${b}. Take away the number at ${a}.`], [f.y(a), `That is the number at ${a}.`], [f.y(a) + f.y(b), "Subtract the two numbers, do not add them."], [b - a, `That is how far you go right. Look at the other axis.`], [f.d * f.h, "That is for one step only."], [r + f.d * f.h, "That is one step too many."], [r - f.d * f.h, "That is one step too few."],
  ], `At ${b} the line is at ${f.y(b)}, and at ${a} it is at ${f.y(a)}. ${f.y(b)} ${M} ${f.y(a)} = ${r}.`, { u: f.h, pic: { kind: "plane", ...f.ax } });
};
/** back from a number that is past the graph */
const past: Maker = (rnd) => {
  const { f, n } = re(() => { const f = line(rnd), n = int(rnd, 10, 24); return f.y(n) < 2000 ? { f, n } : undefined; }), s = f.d * f.h, a = f.a * f.h, N = f.y(n), U = low(f.c.yh), xh = low(f.c.xh);
  return wn(rnd, H1, `${f.head} It goes on in the same way. ${f.c.xh === "Boxes" ? form(rnd, `How many boxes weigh ${cm(N)} ${U}?`, `All the boxes weigh ${cm(N)} ${U}. How many boxes is that?`) : form(rnd, `After how many ${xh} is it ${cm(N)} ${U}?`, `How many ${xh} does it take to get to ${cm(N)} ${U}?`)}`, n, [
    ...(a ? [[Math.round(N / s), `Take away the ${a} at the start first.`] as [number, string], [Math.round((N + a) / s), `The ${a} at the start must be taken away, not added.`] as [number, string]] : [[N - s, "Divide, do not subtract."] as [number, string]]), [f.K, `That is where the graph ends. There it is only ${f.y(f.K)}.`], [Math.round(N / (2 * f.h)), `It does not go up one whole space each time. It goes up ${s}.`], [s, "That is how much it goes up each time."], [n + 1, `At ${n + 1} it is already ${f.y(n + 1)}.`], [n - 1, `At ${n - 1} it is only ${f.y(n - 1)}.`],
  ], `It goes up ${s} each time. ${a ? `${cm(N)} ${M} ${a} = ${cm(N - a)}, and ` : ""}${cm(N - a)} ${D} ${s} = ${n}.`, { u: 1, pic: { kind: "plane", ...f.ax } });
};
export const THIRD15: Partial<Record<keyof typeof EXTRA15, Thirds>> = { np: { easy: follows }, ct: { easy: rowOf, medium: ruleOf }, gr: { easy: way }, gv: { easy: axis }, fr: { hard: mend }, tg: { easy: read, medium: grow, hard: past } };
