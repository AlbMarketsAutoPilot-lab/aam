// Grade 8 Topic 3: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra03.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { int, pick, shuffled } from "../gk";
import { clean, type Cn, type Maker, su, sys, xn, xt } from "./build";
import { cm, D, gcd, half, M, nb, type R, re, X } from "./shared";
import { DNT, l4, ln, num, pg, pt, rf, tab, uneven, UPT, z } from "./t02";
import { bW, diff, fn5, hill, P, says, skP, two } from "./t03";

type XY = [number, number];
const INT = { int: true } as const, SI = { int: true, below: true } as const;
const Z = (n: number) => num([n, 1]), abs = Math.abs, W = (v: number) => Number.isInteger(clean(v));
/** "+ 5" or "− 5", and "" for 0 */
const pm = (n: number) => (n ? `${n < 0 ? M : "+"} ${cm(abs(n))}` : "");
const TIMES = ["", "", "twice", "three times", "four times", "five times"];
const S1 = "The number is right, but its sign is wrong.";

/** 3.1.1: inputs with a letter; two of them must be equal. */
const idf: Maker = (r) => {
  const { a, p, q, c, n } = re(() => { const n = int(r, 2, 14), a = int(r, 2, 6), p = z(r, 1, 12), q = (a - 1) * n + p, c = int(r, -9, 30), i1 = (c - p) / a, i2 = c - q; return q && q !== p && abs(q) < 60 && !(W(i1) && i1 > 0) && i2 <= 0 && a * n + p !== 0 ? { a, p, q, c, n } : undefined; }), [u, v, w] = diff(r, 3, -9, 20), x = nb(`${a}n ${pm(p)}`), y = nb(`n ${pm(q)}`);
  return xn(r, `n is a positive integer. For which n is this relation not a function? ${shuffled(r, [`(${x}, ${Z(u)})`, `(${y}, ${Z(v)})`, `(${Z(c)}, ${Z(w)})`]).join(", ")}`, n, [
    [a * n, `Subtract n from both sides, then divide by ${a - 1}.`], [a * n + p, "That is the input that is there twice. The question asks for n."], [(q + p) / (a - 1), `Watch the signs when you solve ${x} = ${y}.`], [(q - p) / (a + 1), `Subtract the n of the other side, do not add it: ${a}n ${M} n = ${a === 2 ? "" : a - 1}n.`], [abs(u - v), "Look at the first numbers. The outputs do not matter here."], [q - p, a > 2 ? `That is ${a - 1}n. Divide by ${a - 1}, too.` : "Two inputs must be equal, not two outputs."],
  ], `Two inputs must be equal: ${x} = ${y} gives ${a === 2 ? "" : `${a - 1}n = ${Z(q - p)} and `}n = ${n}. Then the input ${Z(a * n + p)} has two outputs, ${Z(u)} and ${Z(v)}. No other n is a positive integer.`, INT);
};
/** 3.2.1: how many points must go. */
const ifg: Maker = (r) => {
  const { pts, k, by } = re(() => { const xs = diff(r, int(r, 4, 6), -5, 5), pts: XY[] = xs.flatMap((x) => diff(r, pick(r, [1, 1, 2, 2, 3]), -3, 3).map((y): XY => [x, y])), by = xs.map((x) => pts.filter((p) => p[0] === x).length), k = pts.length - xs.length; return k >= 2 && k <= 6 && pts.length <= 12 ? { pts, k, by } : undefined; }), m = by.filter((n) => n > 1).length, ys = new Set(pts.map((p) => p[1])).size;
  return xn(r, pick(r, ["At least how many of these points must you take away, so that a function is left?", "This is not a function. What is the smallest number of points you must take away to make it one?"]), k, [
    [m, "That is how many x-values have more than one point. Above some of them, more than one point must go."], [pts.length - ys, "Compare the points above the same x, not the points at the same height."], [by.length, "That is how many points may stay."], [by.filter((n) => n > 1).reduce((s, n) => s + n, 0), "One of the points above each x may stay."], [pts.length, "You need not take all of them away."], [k + 1, `One less is enough: then each x has one point.`], [k - 1, "Then one x still has two points."],
  ], `There are ${pts.length} points above ${by.length} different x-values. Above each x, only one point may stay: ${pts.length} ${M} ${by.length} = ${k}.`, { int: true, pic: { kind: "quad4", x: 5, y: 3, pts: pts.map(([x, y]) => [x, y, ""]) } as CountPic });
};
/** 3.2.2: one pair of the table is complete; it gives the slope, the slope gives the other y. */
const tln: Maker = (r) => {
  const { k, b, x, X2 } = re(() => { const k = z(r, 2, 12), b = z(r, 2, 20), x = z(r, 2, 9), X2 = z(r, 2, 15); return abs(x) !== abs(X2) && X2 % x && k * X2 + b && k !== b && k * x + b ? { k, b, x, X2 } : undefined; }), y = k * x + b, v = k * X2 + b, xs = x < X2 ? [x, X2] : [X2, x];
  return xn(r, `This table shows the function ${nb(`y = kx ${pm(b)}`)}. What is missing?`, v, [
    [(y / x) * X2, `Here y is not proportional to x: take the ${cm(abs(b))} into account first.`], [k * X2, `The ${abs(b)} is missing.`], [k * X2 - b, `Watch the sign of the ${abs(b)}.`], [y + X2 - x, "Here x and y do not change by the same number. Find k first."], [k, "That is k. Use it to find y."], [-v, S1], [-k * X2 + b, `Watch the signs: k is ${Z(k)}.`],
  ], `The pair ${pt([x, y])} gives ${Z(x)}k ${pm(b)} = ${Z(y)}, so ${Z(x)}k = ${Z(y - b)} and k = ${Z(k)}. For x = ${Z(X2)}: ${Z(k)} ${X} ${P(X2)} ${pm(b)} = ${Z(k * X2)} ${pm(b)} = ${Z(v)}.`, { ...SI, pic: tab(xs, xs.map((t) => (t === x ? y : "?"))) });
};
/** 3.2.3: the point with y = kx. */
const tgr: Maker = (r) => {
  const { m, b, k, x } = re(() => { const m = z(r, 2, 9), k = int(r, 1, 5), x = z(r, 2, 9), b = (k - m) * x; return m !== k && abs(b) <= 60 && abs(b) > 1 ? { m, b, k, x } : undefined; }), y = k * x, e = ln([m, 1], b), ty = (t: number) => pt([t, m * t + b]);
  return xt(r, k === 1 ? `Which point of the graph of ${e} has the same number for x and for y?` : `Which point of the graph of ${e} has a y-value that is ${TIMES[k]} its x-value?`, pt([x, y]), ([
    [pt([-x, -y]), `Check it: for x = ${Z(-x)}, y is ${Z(-m * x + b)}, so this point is not on the graph.`], ...(k > 1 ? [[pt([y, x]), "The two numbers are switched. The first one is x."]] : []), [ty(x + 1), "This point is on the graph, but its y-value does not fit the question."], [ty(x - 1), "This point is on the graph, but its y-value does not fit the question."], [pt([x + 1, k * (x + 1)]), `Here the two numbers fit, but the point is not on the graph: for x = ${Z(x + 1)}, y is ${Z(m * (x + 1) + b)}.`], [pt([0, b]), "That is where the graph crosses the y-axis."],
  ] as [string, string][]).filter(([o]) => o !== pt([x, y])), `y must be ${k === 1 ? "x" : `${k}x`}: ${k === 1 ? "" : k}x = ${Z(m)}x ${pm(b)}. ${abs(k - m) === 1 ? "" : `So ${Z(k - m)}x = ${Z(b)}, and `}${abs(k - m) === 1 ? "So " : ""}x = ${Z(x)}. ${k === 1 ? "y is the same number." : `Then y = ${k} ${X} ${P(x)} = ${Z(y)}.`}`);
};
/** 3.2.4: for how many integers is the curve above or below a height. */
const fvg: Maker = (r) => {
  const { f, h, s, n } = re(() => { const f = fn5(r), h = int(r, -2, 2), s = half(r) ? 1 : -1, Y = [...f.v.values()], n = Y.filter((y) => s * (y - h) > 0).length; return n >= 2 && n <= 9 && Y.some((y) => y === h) ? { f, h, s, n } : undefined; }), V = [...f.v.entries()], on = V.filter(([, y]) => y === h).length, L = V.filter(([, y]) => s * (y - h) > 0).map(([x]) => Z(x)), w = s > 0 ? "greater" : "less", up = s > 0 ? "above" : "below";
  return xn(r, pick(r, [`For how many integers x in this graph is y ${w} than ${Z(h)}?`, `Look at the integers x from −5 to 5. For how many of them is y ${w} than ${Z(h)}?`]), n, [
    [n + on, `Where y is equal to ${Z(h)}, it is not ${w} than ${Z(h)}.`], [11 - n, `That is how often y is not ${w} than ${Z(h)}.`], [11 - n - on, `That is how often y is ${s > 0 ? "less" : "greater"} than ${Z(h)}.`], [on, `That is how often y is equal to ${Z(h)}.`], [n - 1, `Count again: for these x, the graph is ${up} ${Z(h)}: ${L.join(", ")}.`], [n + 1, `Count again: for these x, the graph is ${up} ${Z(h)}: ${L.join(", ")}.`],
  ], `The graph is ${up} the height ${Z(h)} for x = ${L.length > 1 ? `${L.slice(0, -1).join(", ")} and ${L[L.length - 1]}` : L[0]}.`, { int: true, pic: q4cu(f.crv) });
};
const q4cu = (crv: XY[][]): CountPic => ({ kind: "quad4", x: 5, y: 3, pts: [], crv });
/** 3.2.5: a y far outside the picture; find its x. */
const tfg: Maker = (r) => {
  const { sx, sy, b, dx, dy, k, p } = re(() => { const sx = pick(r, [1, 2, 5, 10]), sy = pick(r, [1, 2, 5, 10, 20]), b = int(r, 1, 4), [dx, dy] = pick(r, [[1, 1], [2, 1], [1, 2], [3, 1], [3, 2], [2, 3]] as XY[]), k = int(r, 7, 30), p: XY[] = []; for (let i = 0; i * dx <= 6 && b + i * dy <= 6; i++) p.push([i * dx * sx, (b + i * dy) * sy]); return p.length > 1 && dx * sx !== dy * sy ? { sx, sy, b, dx, dy, k, p } : undefined; }), a = dx * sx, c = dy * sy, B = b * sy, y = B + k * c, x = k * a;
  return xn(r, pick(r, [`The line goes on beyond the picture. For which x is y = ${cm(y)}?`, `This line goes on. Which x belongs to y = ${cm(y)}?`]), x, [
    [(y * a) / c, `The line starts at y = ${B}, not at 0.`], [((y + B) * a) / c, `Take the start, ${B}, away from ${cm(y)}, do not add it.`], [k, a === 1 ? "Count the steps again." : `That is the number of steps. Each step is ${a} in x.`], [((y - B) * c) / a, `${c} is the step of y, and ${a} the step of x. Do not switch them.`], [y - B, `That is how much y grows. Divide it by ${c} to count the steps.`], [k * dx * (sx === 1 ? sy : 1), "Read the numbers at the axes, do not only count the spaces."], [x + a, "That is one step too many."], [x - a, "That is one step too few."],
  ], `The line starts at y = ${B}. For ${a} more in x, y grows by ${c}. ${cm(y)} ${M} ${B} = ${cm(k * c)}, and ${cm(k * c)} ${D} ${c} = ${k} steps. ${k} ${X} ${a} = ${cm(x)}.`, { int: true, pic: pg([{ p }], sx, sy) });
};
/** 3.2.6: one solution gives k, k gives the other one. */
const slq: Maker = (r) => {
  const { A, k, a, b, c, n, C } = re(() => { const A = int(r, 2, 7), k = z(r, 2, 8), a = z(r, 1, 9), b = z(r, 1, 9), c = z(r, 1, 9), C = A * a + k * b, n = (C - A * c) / k; return W(n) && n && c !== a && abs(n) < 30 && C && abs(C) < 90 && gcd(A, abs(k)) === 1 && abs(n) !== abs(k) && n !== b ? { A, k, a, b, c, n, C } : undefined; });
  return xn(r, `${pt([a, b])} and ${nb(`(${Z(c)}, n)`)} are solutions of ${nb(`${A}x + ky = ${Z(C)}`)}. What is n?`, n, [
    [k, "That is k. Now put the second pair into the equation."], [-n, S1], [(C + A * c) / k, `Take ${Z(A * c)} away from ${Z(C)}, do not add it.`], [C - A * c, `That is ${Z(k)}n. Divide by ${Z(k)}, too.`], [b + c - a, "From one solution to another, x and y do not change by the same number."], [(C - A * c) / -k, `Watch the sign of k: it is ${Z(k)}.`], [C / k, "The part with x is missing."],
  ], `The first pair gives ${Z(A * a)} ${b < 0 ? M : "+"} ${abs(b) === 1 ? "" : abs(b)}k = ${Z(C)}, so ${abs(b) === 1 && b > 0 ? "" : `${b === -1 ? M : Z(b)}k = ${Z(C - A * a)} and `}k = ${Z(k)}. The second one: ${Z(A * c)} ${k < 0 ? M : "+"} ${abs(k)}n = ${Z(C)}, so ${Z(k)}n = ${Z(C - A * c)} and n = ${Z(n)}.`, SI);
};
/** 3.2.7: a point gives the number before the power; then another y. */
const snq: Maker = (r) => {
  const { k, b, x, X2, e } = re(() => { const e = half(r) ? 2 : 3, k = z(r, 2, e === 3 ? 4 : 6), b = z(r, 1, 15), x = z(r, 2, e === 3 ? 3 : 6), X2 = z(r, 2, e === 3 ? 5 : 9); return abs(x) !== abs(X2) ? { k, b, x, X2, e } : undefined; }), y = k * x ** e + b, v = k * X2 ** e + b, E = e === 2 ? "²" : "³", Q = (t: number) => `${P(t)}${E} = ${cmz(t ** e)}`;
  return xn(r, `${pt([x, y])} is a solution of ${nb(`y = kx${E} ${pm(b)}`)}. What is y for x = ${Z(X2)}?`, v, [
    [k * X2 ** e, `The ${b} is missing.`.replace("-", M)], [k * X2 * e + b, `${P(X2)}${E} means ${e === 2 ? "x times x" : "x times x times x"}, not ${e} times x.`], [(k * X2) ** e + b, `Only x is ${e === 2 ? "squared" : "cubed"}, not k.`], [k * X2 ** e - b, `Watch the sign of the ${abs(b)}.`], [-k * X2 ** e + b, `Watch the signs: ${Q(X2)}, and k is ${Z(k)}.`], [(y * X2) / x, "This is no proportional relationship. Find k first."], [k, "That is k. Use it to find y."], [(y * X2 ** e) / x ** e, `Take the ${abs(b)} into account before you find k.`],
  ], `${Q(x)}, so ${cmz(x ** e)}k ${pm(b)} = ${cmz(y)} and k = ${Z(k)}. For x = ${Z(X2)}: ${Z(k)} ${X} ${X2 ** e < 0 ? `(${cmz(X2 ** e)})` : cm(X2 ** e)} ${pm(b)} = ${cmz(v)}.`, SI);
};
/** a whole number with its comma and a real minus sign */
const cmz = (n: number) => `${n < 0 ? M : ""}${cm(abs(n))}`;
/** 3.3.1: a table and two points; the difference far away. */
const clf: Maker = (r) => {
  const { m, b, k, c, xs, p, q, t, d } = re(() => { const m = z(r, 2, 9), b = z(r, 2, 20), k = z(r, 2, 9), c = z(r, 2, 20), xs = uneven(r, 4, 1, 9), p = int(r, 1, 4), q = p + int(r, 2, 5), t = 10 * int(r, 2, 6), d = (m - k) * t + b - c; return m !== k && b !== c && d > 5 && xs[0] > 0 ? { m, b, k, c, xs, p, q, t, d } : undefined; }), A = m * t + b, B = k * t + c;
  return xn(r, `A is the table. B is a linear function through ${pt([p, k * p + c])} and ${pt([q, k * q + c])}. For x = ${t}, how much greater is y of A than y of B?`, d, [
    [(m - k) * t, "That compares only the slopes. The y-intercepts are different, too."], [abs(A), "That is y of A only. Compare it with y of B."], [abs(B), "That is y of B only. Compare it with y of A."], [(m - k) * t - b + c, "Watch the signs of the two y-intercepts."], [abs(A + B), "Subtract the two values, do not add them."], [abs(m - k), `That is the difference for 1 more in x, not for x = ${t}.`], [d + abs(m - k), `That is the difference for x = ${m > k ? t + 1 : t - 1}.`], [d - abs(m - k), `That is the difference for x = ${m > k ? t - 1 : t + 1}.`],
  ], `A is ${ln([m, 1], b)}, and B is ${ln([k, 1], c)}. For x = ${t}, A is ${Z(A)} and B is ${Z(B)}. ${Z(A)} ${M} ${P(B)} = ${cm(d)}.`, { int: true, pic: tab(xs, xs.map((x) => m * x + b)) });
};
/** 3.3.2: the number k that makes it linear also is in the slope. */
const iln: Maker = (r) => {
  const { k, j, h, c, b } = re(() => { const k = z(r, 2, 12), j = int(r, 2, 6), h = int(r, 1, 3), c = half(r) ? 0 : z(r, 1, 9), b = z(r, 1, 20); return j * k + c ? { k, j, h, c, b } : undefined; }), v = j * k + c, sq2 = h === 1 ? `(k ${pm(-k)})x²` : `(${h}k ${pm(-h * k)})x²`, lx = c ? `(${j}k ${pm(c)})x` : `${j}kx`;
  return xn(r, `${nb(`y = ${sq2} + ${lx} ${pm(b)}`)} is linear for only one number k. What is the slope of this line?`, v, [
    [k, "That is k. Put it in to find the slope."], [-k, `Then the term with x² does not go away. k must be ${Z(k)}.`], [-j * k + c, `Watch the sign: k must be ${Z(k)}.`], [j, `Before the x, there is ${nb(c ? `${j}k ${pm(c)}` : `${j}k`)}, and k is not 1.`], [b, "That is the y-intercept."], [j + c, `Put in k = ${Z(k)}, not 1.`], ...(c ? [[j * k, `The ${abs(c)} in the parentheses is missing.`] as Cn, [j * (k + c), `Only k is multiplied by ${j}, not the ${abs(c)}.`] as Cn] : [[j * k + b, `The ${abs(b)} stands alone. It is no part of the slope.`] as Cn]),
  ], `The term with x² must go: ${h === 1 ? "" : h}k ${pm(-h * k)} = 0, so k = ${Z(k)}. Then the slope is ${j} ${X} ${P(k)}${c ? ` ${pm(c)} = ${Z(j * k)} ${pm(c)}` : ""} = ${Z(v)}.`, SI);
};
/** 3.3.3: two functions in a row, backward. */
const elf: Maker = (r) => {
  const { m, b, s, t, x, y, w } = re(() => { const m = z(r, 2, 7), b = z(r, 1, 15), s = z(r, 2, 7), t = z(r, 1, 20), x = z(r, 2, 9), y = m * x + b, w = s * y + t; return y && w && abs(y) > 1 && abs(w) < 250 && y !== x ? { m, b, s, t, x, y, w } : undefined; });
  return xn(r, pick(r, [`First ${ln([m, 1], b)}, then ${ln([s, 1], t, "y", "z")}. For which x is z = ${Z(w)}?`, `${ln([m, 1], b)} and ${ln([s, 1], t, "y", "z")}. Which x gives z = ${Z(w)}?`]), x, [
    [y, "That is y. Go on, and find x."], [-x, S1], [(w - b) / m, "You used only the first function. Find y first."], [(w - t) / s / m, `The ${abs(b)} of the first function is missing.`], [(y + b) / m, `First ${b < 0 ? "add" : "subtract"} the ${abs(b)}, then divide.`], [((w + t) / s - b) / m, `First ${t < 0 ? "add" : "subtract"} the ${abs(t)}, then divide.`], [y - b, `That is ${Z(m)}x. Divide by ${Z(m)}, too.`],
  ], `Go backward. ${Z(s)}y ${pm(t)} = ${Z(w)}, so ${Z(s)}y = ${Z(w - t)} and y = ${Z(y)}. Then ${Z(m)}x ${pm(b)} = ${Z(y)}, so ${Z(m)}x = ${Z(y - b)} and x = ${Z(x)}.`, SI);
};
/** 3.3.4: the rate of the picture, then a greater one. */
const rcg: Maker = (r) => {
  const g = pick(r, [
    { n: (t: number, k: string) => `The line shows the water in a pool. After ${t} minutes, a second hose helps, and the rate is ${k} as great.`, q: (t: number) => `How many ${su("{liters|gallons}")} are in the pool after ${t} minutes?`, xl: "minutes", yl: su("{liters|gallons}"), sx: [1, 2, 5], sy: sys.us ? [10, 20, 40] : [20, 50, 100], top: 1e9, u: 1 },
    { n: (t: number, k: string) => `The line shows a snowy evening. It goes on like this for ${t} hours. Then the height of the snow grows ${k} as fast.`, q: (t: number) => `How many ${su("{centimeters|inches}")} high is the snow after ${t} hours?`, xl: "hours", yl: su("{centimeters|inches}"), sx: [1, 2], sy: [1, 2], top: su("{2|1}") === "2" ? 2 : 1, u: 0 },
    { n: (t: number, k: string) => `The line shows money for a job. After ${t} hours, the pay for each hour is ${k} as much.`, q: (t: number) => `How many dollars are there after ${t} hours?`, xl: "hours", yl: "dollars", sx: [1, 2], sy: [10, 20], top: 25, u: 0 },
  ]);
  const { sx, sy, b, p, m, k, t1, t2 } = re(() => { const sx = pick(r, g.sx), sy = pick(r, g.sy), b = int(r, 1, 3), [dx, dy] = pick(r, [[1, 1], [2, 1], [1, 2], [3, 1]] as XY[]), p: XY[] = []; for (let i = 0; i * dx <= 6 && b + i * dy <= 6; i++) p.push([i * dx * sx, (b + i * dy) * sy]); const m = (dy * sy) / (dx * sx), k = pick(r, [2, 2, 3]), t1 = int(r, 7, 15), t2 = t1 + int(r, 3, 10); return p.length > 1 && W(m) && m <= g.top && sx !== sy && t1 > 6 * sx - 3 * sx ? { sx, sy, b: b * sy, p, m, k, t1, t2 } : undefined; }), d = t2 - t1, v = b + m * t1 + k * m * d;
  return xn(r, `${g.n(t1, TIMES[k])} ${g.q(t2)}`, v, [
    [v - b, `The start, ${b}, is missing.`], [b + m * t2, "That is the value without the change of the rate."], [b + k * m * t2, `The rate is greater only after the first ${t1} ${g.xl}.`], [b + m * t1, `That is the value after ${t1} ${g.xl}. Go on to ${t2}.`], [b + m * t1 + k * m * t2, `The new rate holds only for ${t2} ${M} ${t1} = ${d} ${g.xl}.`], [b + m * t1 + (m + k) * d, `${TIMES[k][0].toUpperCase()}${TIMES[k].slice(1)} as great means ${k} ${X} ${m}, not ${m} + ${k}.`], [k * (b + m * t1), "The rate changes, not the whole amount."],
  ], `The start is ${b}, and the rate is ${m}. In ${t1} ${g.xl}: ${t1} ${X} ${m} = ${cm(t1 * m)}. Then the rate is ${k * m}, for ${d} ${g.xl}: ${d} ${X} ${k * m} = ${cm(d * k * m)}. ${b} + ${cm(t1 * m)} + ${cm(d * k * m)} = ${cm(v)}.`, { int: true, u: g.u ? 10 : 1, pic: pg([{ p }], sx, sy, { xl: g.xl, yl: g.yl }) });
};
/** 3.4.1: two points, then where y is 0. */
const w2p: Maker = (r) => {
  const { m, b, x, p, q } = re(() => { const m = z(r, 2, 9), x = z(r, 1, 12), b = -m * x, p = int(r, -9, 9), q = p + int(r, 2, 6), Y = [m * p + b, m * q + b]; return p && q && p !== x && q !== x && Y.every((y) => abs(y) < 99) && p !== Y[0] ? { m, b, x, p, q } : undefined; }), y = m * p + b, v = m * q + b;
  return xn(r, `A line goes through ${pt([p, y])} and ${pt([q, v])}. At which x does it cross the x-axis?`, x, [
    [b, "That is where it crosses the y-axis."], [-x, S1], [m, "That is the slope of the line."], [-b, `That is ${abs(m) === 1 ? "" : Z(m)}x. Divide by ${Z(m)}, too.`], [-y / m, `That is only the run from x = ${Z(p)}.`], [(p + q) / 2, "The middle of the two points is not on the x-axis."], [-(y + m * p) / m, `The y-intercept is ${Z(y)} ${M} ${P(m * p)}: watch the sign.`],
  ], `The slope is ${Z(v - y)} ${D} ${q - p} = ${Z(m)}. The y-intercept is ${Z(y)} ${M} ${P(m * p)} = ${Z(b)}. So 0 = ${Z(m)}x ${pm(b)}, ${Z(m)}x = ${Z(-b)} and x = ${Z(x)}.`, SI);
};
/** 3.4.2: a second line from the one in the table. */
const wft: Maker = (r) => {
  const op = half(r), { m, b, xs, t, k } = re(() => { const m = z(r, 2, 8), b = z(r, 2, 15), xs = uneven(r, 4, 1, 9), t = int(r, 10, 20), k = op ? -1 : int(r, 2, 3); return k * m * t + b ? { m, b, xs, t, k } : undefined; }), v = k * m * t + b, A = m * t + b;
  return xn(r, `The table shows line A. Line B has the same y-intercept, ${op ? "but the opposite slope" : `but its slope is ${TIMES[k]} as great`}. What is y on line B for x = ${t}?`, v, [
    [A, "That is y on line A."], [k * A, op ? "Only the slope gets the opposite sign, not y." : `Only the slope is ${TIMES[k]} as great, not y.`], [k * m * t - b, "The y-intercept stays the same, with its sign."], [k * m * t, `The y-intercept ${Z(b)} is missing.`], [k * m, "That is the slope of line B. Use it to find y."], [(m + k) * t + b, op ? `The opposite of ${Z(m)} is ${Z(-m)}.` : `${TIMES[k][0].toUpperCase()}${TIMES[k].slice(1)} as great means ${k} ${X} ${P(m)}.`],
  ], `The slope of line A is ${Z(m * (xs[1] - xs[0]))} ${D} ${xs[1] - xs[0]} = ${Z(m)}, and its y-intercept is ${Z(m * xs[0] + b)} ${M} ${P(m * xs[0])} = ${Z(b)}. So line B is ${ln([k * m, 1], b)}. For x = ${t}: ${Z(k * m * t)} ${pm(b)} = ${Z(v)}.`, { ...SI, pic: tab(xs, xs.map((x) => m * x + b)) });
};
/** 3.4.3: two moments of a story, then the time of a third one. */
const wsw: Maker = (r) => {
  const S = pick(r, [
    { s: -1, t: (x: number, y: string, q: number, v: string) => `After ${x} minutes, a cable car is ${y} high. After ${q} minutes, it is ${v} high.`, q: (y: string) => `After how many minutes is it ${y} high?`, un: su("{meters|feet}"), m: sys.us ? [80, 170] : [25, 60], x: "minutes" },
    { s: 1, t: (x: number, y: string, q: number, v: string) => `With ${x} crates, a truck weighs ${y}. With ${q} crates, it weighs ${v}.`, q: (y: string) => `All crates are equally heavy. With how many crates does the truck weigh ${y}?`, un: su("{kilograms|pounds}"), m: sys.us ? [55, 190] : [25, 90], x: "crates" },
    { s: -1, t: (x: number, y: string, q: number, v: string) => `After ${x} posters, a roll still has ${y} of paper. After ${q} posters, it has ${v}.`, q: (y: string) => `Every poster is equally long. After how many posters does the roll have ${y}?`, un: su("{meters|feet}"), m: sys.us ? [6, 12] : [2, 4], x: "posters" },
  ]);
  const { m, x, q, n, y } = re(() => { const m = int(r, S.m[0], S.m[1]), x = int(r, 2, 6), q = x + int(r, 2, 5), n = q + int(r, 3, 12), y = S.s > 0 ? int(r, sys.us ? 2600 : 1200, sys.us ? 7800 : 3500) + x * m : m * (n - x) + int(r, 2, 9) * m; return { m, x, q, n, y }; }), at = (i: number) => y + S.s * m * (i - x), U = (v: number) => `${cm(v)} ${S.un}`, d = abs(at(n) - at(q));
  return xn(r, `${S.t(x, U(y), q, U(at(q)))} The change is steady. ${S.q(U(at(n)))}`.replace("The change is steady. All", "All").replace("The change is steady. Every", "Every"), n, [
    [n - q, `That is how many more ${S.x}. Add the ${q}.`], [n - q + x, `Count on from ${q}, not from ${x}.`], [q + d / (m * (q - x)), `${cm(m * (q - x))} is the change for ${q - x} ${S.x}, not for one.`], [n + 1, `That is one step too many.`], [n - 1, "That is one step too few."], [n + q - x, "Count the steps only once."],
  ], `The change is ${cm(m * (q - x))} for ${q - x} ${S.x}, so ${m} for one. From ${cm(at(q))} to ${cm(at(n))}, it is ${cm(d)}: ${cm(d)} ${D} ${m} = ${n - q} more ${S.x}. ${q} + ${n - q} = ${n}.`, INT);
};
/** 3.4.4: the line of the picture is moved. */
const wlf: Maker = (r) => {
  const { g, h, v, c } = re(() => { const g = l4(r, { m: [[1, 1], [2, 1], [1, 2], [3, 1], [3, 2], [1, 3], [2, 3]] }), h = g.m[1] * int(r, 1, 4) * (half(r) ? 1 : -1), v = z(r, 1, 6), c = g.b + v - (h * g.m[0]) / g.m[1]; return abs(h) <= 6 && c && c !== g.b + v && c !== v + (h * g.m[0]) / g.m[1] + g.b ? { g, h, v, c } : undefined; }), { m, b, p } = g, k = (h * m[0]) / m[1], E = (q: R, n: number) => ln(q, n), A = E(m, c), un = (n: number) => `${abs(n)} ${abs(n) === 1 ? "unit" : "units"}`, a = p[0], n: XY = [a[0] + h, a[1] + v];
  return xt(r, `Every point of this line moves ${un(h)} to the ${h > 0 ? "right" : "left"} and ${un(v)} ${v > 0 ? "up" : "down"}. Which equation does the new line have?`, A, ([
    [E(m, b + v), `That is the line after the way ${v > 0 ? "up" : "down"} only. It also moves to the ${h > 0 ? "right" : "left"}.`], [E(m, b + v + k), `Check it with a point: ${pt(a)} moves to ${pt(n)}, and that is not on this line.`], [E(m, b - v - k), `The line moves ${v > 0 ? "up" : "down"}, so y gets ${v > 0 ? "greater" : "less"}.`], [E([-m[0], m[1]], c), m[0] > 0 ? UPT : DNT], [E(m, b), "That is the line in the picture, before it moves."], [E(m, h + v), "Take a point of the line, move it, and put it into y = mx + b."],
  ] as [string, string][]).filter(([o]) => o !== A && !o.includes("+ 0")), `The slope stays ${rf(m)}. The point ${pt(a)} moves to ${pt(n)}. ${bW(m, n)}`, { pic: { kind: "quad4", x: 5, y: 3, pts: [], lns: [{ p: [a, p[p.length - 1]] }] } as CountPic });
};
/** 3.4.5: the slope is hidden in another form. */
const wsp: Maker = (r) => {
  const { A, B, C, m, x, y, b } = re(() => { const B = pick(r, [-5, -4, -3, -2, 2, 3, 4, 5]), m0 = z(r, 1, 5), A = -m0 * B, C = B * z(r, 1, 9), x = z(r, 1, 6), y = z(r, 1, 12), b = y - m0 * x; return A > 0 && abs(A) !== abs(B) && b && b !== C / B && A !== m0 ? { A, B, C, m: m0, x, y, b } : undefined; }), a = ln([m, 1], b), e = two(A, B, C), E = (q: number, n: number) => ln([q, 1], n);
  return xt(r, `A line is parallel to ${e} and goes through ${pt([x, y])}. Which one is it?`, a, ([
    [E(-m, y + m * x), `Solve ${e} for y first: the slope is ${Z(m)}.`], [E(A, y - A * x), `${Z(A)} is not the slope of ${e}. Solve it for y first.`], [E(m, C / B), `That is ${e} itself, and it misses ${pt([x, y])}.`], [E(m, y), `${Z(y)} is y for x = ${Z(x)}, not for x = 0.`], [E(m, y + m * x), "Subtract the slope times x, do not add it."], [E(m, -b), "The y-intercept has the wrong sign."],
  ] as [string, string][]).filter(([o]) => o !== a && !/[+−] 0|= 0x/.test(o)), `Solved for y, ${e} is ${ln([m, 1], C / B)}. So the slope is ${Z(m)}. ${bW([m, 1], [x, y])}`);
};
/** 3.4.6: the meaning of the point on the horizontal axis, from the equation. */
const ipg: Maker = (r) => {
  const g = pick(r, [
    { n: (e: string) => `${e} is the height of a drone in ${su("{meters|feet}")} after t seconds.`, v: ["t", "h"], t: "second", un: su("{meters|feet}"), at0: "the drone is on the ground", s0: "The drone starts at", ms: sys.us ? [4, 16] : [2, 5] },
    { n: (e: string) => `${e} is the water in a tank in ${su("{liters|gallons}")} after t minutes.`, v: ["t", "V"], t: "minute", un: su("{liters|gallons}"), at0: "the tank is empty", s0: "The tank starts with", ms: sys.us ? [3, 9] : [6, 25] },
    { n: (e: string) => `${e} is the way left on a trip in ${su("{kilometers|miles}")} after t hours.`, v: ["t", "d"], t: "hour", un: su("{kilometers|miles}"), at0: "the trip is over", s0: "The trip starts with", ms: sys.us ? [45, 65] : [65, 95] },
  ]), { m, n } = re(() => { const m = int(r, g.ms[0], g.ms[1]), n = g.t === "hour" ? int(r, 3, 9) : int(r, 11, 40); return m !== n && n !== 1 ? { m, n } : undefined; }), b = m * n, e = nb(`${g.v[1]} = ${M}${m}t + ${cm(b)}`), S = (k: number) => `${cm(k)} ${g.t}s`, aft = (k: number) => `After ${S(k)}, ${g.at0}`;
  return xt(r, `${g.n(e)} What does the point where its graph meets the ${half(r) ? "horizontal axis" : "t-axis"} tell you?`, aft(n), ([
    [aft(b), `${cm(b)} is the value at the start. Put in 0 for ${g.v[1]} and solve for t.`], [aft(m), `${m} is the change in each ${g.t}. Put in 0 for ${g.v[1]} and solve for t.`], [`${g.s0} ${cm(b)} ${g.un}`, "That is true, but it belongs to the point on the vertical axis."], [`${g.s0} ${n} ${g.un}`, `On this axis, you read ${g.t}s. The start is ${cm(b)} ${g.un}.`], [aft(b - m), `Divide ${cm(b)} by ${m}, do not subtract.`],
  ] as [string, string][]), `On the t-axis, ${g.v[1]} is 0: 0 = ${M}${m}t + ${cm(b)}. So ${m}t = ${cm(b)}, and t = ${n}.`);
};
/** 3.5.1: compare how long it rises and falls. */
const iid: Maker = (r) => {
  const { h, c, up, dn, lv, yl, un } = re(() => { const d = pick(r, ["ULUD", "DLDU", "UDLD", "DULU", "UDLU", "LUDU", "LDUD", "DUDL", "UDUL", "UDU", "DUD"]), yl = pick(r, ["temperature", "water level", "price", "height"]), un = yl === "price" ? "days" : "hours", h = hill(r, d, 9, un, yl), len = (c: string) => [...d].reduce((s, k, i) => s + (k === c ? h.x[i + 1] - h.x[i] : 0), 0), up = len("U"), dn = len("D"), lv = len("L"), c = up > dn ? 1 : -1; return abs(up - dn) >= 2 ? { h, c, up, dn, lv, yl, un } : undefined; });
  const [a, b] = c > 0 ? [up, dn] : [dn, up], [A, B] = c > 0 ? ["rise", "fall"] : ["fall", "rise"], g = (w: string) => (w === "rise" ? "rising" : "falling"), ps = (k: string) => [...h.d].flatMap((q, i) => (q === k ? [`${h.x[i]} to ${h.x[i + 1]}`] : [])).join(" and "), [pa, pb] = c > 0 ? [ps("U"), ps("D")] : [ps("D"), ps("U")];
  return xn(r, `How many ${un} longer does the ${yl} ${A} than ${B}?`, a - b, [
    [a, `That is how long it is ${g(A)}. Compare it with the time when it is ${g(B)}.`], [b, `That is how long it is ${g(B)}. Compare it with the time when it is ${g(A)}.`], [a + b, "Subtract the two times, do not add them."], ...(lv ? [[a - b + lv, `A level part is not ${g(A)}.`] as Cn, [abs(a - b - lv), `A level part is not ${g(B)}.`] as Cn, [lv, "That is how long it stays level."] as Cn] : []), [9, "That is the whole time."], [a - b + 1, `It is ${g(A)} from ${pa}, and ${g(B)} from ${pb}.`], [a - b - 1, `It is ${g(A)} from ${pa}, and ${g(B)} from ${pb}.`],
  ], `It is ${g(A)} from ${pa}: ${a} ${un}. It is ${g(B)} from ${pb}: ${b} ${un}. ${a} ${M} ${b} = ${a - b}.`, { int: true, pic: h.pic });
};
/** 3.6.1: the form of a container, and how the height of the water changes. */
const sgw: Maker = (r) => {
  const [n, wd] = pick(r, [["vase", 0], ["tank", 1], ["glass bottle", 0], ["fountain basin", 1], ["bucket", 0], ["pool", 1]] as [string, number][]), sh = pick(r, ["nw", "wn", "nwn", "wnw"]), fill = half(r), from = fill ? sh : [...sh].reverse().join(""), w = (s: string, up: boolean) => [...s].map((c) => (c === "n" ? (up ? "U" : "D") : up ? "u" : "d")).join(""), inv = (s: string) => [...s].map((c) => (c === "n" ? "w" : "n")).join("");
  const N = ["narrow", wd ? "wide" : "wide"], W2 = (c: string) => (c === "n" ? N[0] : N[1]), desc = sh.length === 2 ? `${W2(sh[0])} at the bottom and ${W2(sh[1])} at the top` : `${W2(sh[0])} at the bottom, ${W2(sh[1])} in the middle and ${W2(sh[2])} at the top`, ok = w(from, fill), pc = (t: string) => skP(t, 1, "time", "height", true, { sm: true });
  const c: [string, string][] = [[w(inv(from), fill), "In a narrow part, the height changes fast, because there is little room. In a wide part, it changes slowly."], [w(from, !fill), `The water runs ${fill ? "in, so the height rises" : "out, so the height falls"}.`], [w(inv(from), !fill), `The water runs ${fill ? "in, so the height rises" : "out, so the height falls"}.`]];
  const q = xt(r, `A ${n} is ${desc}. Water runs steadily ${fill ? "into it until it is full" : "out of it until it is empty"}. Which graph shows the height of the water?`, says(ok, 1), c.map(([o, t]): [string, string] => [says(o, 1), t]), `${fill ? "The bottom is filled first" : "The top gets empty first"}. In a narrow part, the height changes fast, in a wide part slowly.`);
  return { ...q, optionPics: Object.fromEntries([ok, ...c.map(([o]) => o)].map((o) => [says(o, 1), pc(o)])) };
};

export const EXTRA3 = { idf, ifg, tln, tgr, fvg, tfg, slq, snq, clf, iln, elf, rcg, w2p, wft, wsw, wlf, wsp, ipg, iid, sgw };
