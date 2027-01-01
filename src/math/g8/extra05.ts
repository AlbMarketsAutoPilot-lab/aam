// Grade 8 Topic 5: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra05.ts works every answer out again.
import { int, pick, shuffled } from "../gk";
import { clean, type Cn, type Maker, xn, xt } from "./build";
import { cm, D, half, M, nb, NB, re, u, X } from "./shared";
import { ln, z } from "./t02";
import { AB, type Cx, CX, type El, pQ, pt, slo, std, twoL, Z, Zp } from "./t05";

type XY = [number, number];
const INT = { int: true } as const, SI = { int: true, below: true } as const, abs = Math.abs, W = (v: number) => Number.isInteger(clean(v));
/** the right side of y = mx + b */
const rhs = (m: number, b: number) => ln([m, 1], b).replace(/^y\s=\s/, "");
const sgn = (n: number) => `${n < 0 ? M : "+"} ${cm(abs(n))}`, L = (m: number, b: number) => ln([m, 1], b);

/** 5.1.1: two missing numbers from one line. */
const nos: Maker = (r) => {
  const { a, b, c, t } = re(() => { const a = int(r, 2, 9), b = z(r, 2, 9), c = z(r, 2, 12), t = pick(r, [2, 3, 4, 5, 6, -2, -3]); return a !== abs(b) && abs(a + b) > 1 && t * c !== a + b ? { a, b, c, t } : undefined; }), v = t * (a + b), d = t * c;
  return xn(r, `The system of A and B has infinitely many solutions. What is a + b?\nA:${NB}${std(a, b, c).t}\nB:${NB}${nb(`ax + by = ${Z(d)}`)}`, v, [
    [a + b, `That is the sum for A. Every number of B is ${Z(t)} times as large.`], [t, `That is the number you multiply by: ${Z(d)} ${D} ${Zp(c)}. Multiply both ${a} and ${Z(b)} by it.`], [t * a - t * b, `The number of y in A is ${Z(b)}. Keep its sign.`], [t * a + b, `The number of y is multiplied by ${Zp(t)}, too.`], [t * a, "That is only a. Add b."], [t * b, "That is only b. Add a."], [a + b + d - c, "Adding the same number to every part gives another line. Multiply!"], [-v, `${Z(d)} ${D} ${Zp(c)} is ${Z(t)}, with this sign.`],
  ], `B is the same line as A. ${Z(d)} ${D} ${Zp(c)} = ${Z(t)}, so every number of A is multiplied by ${Zp(t)}: a = ${Z(t * a)} and b = ${Z(t * b)}. a + b = ${Z(v)}.`, SI);
};
/** 5.1.2: the pair and one equation have the same missing number. */
const iss: Maker = (r) => {
  const { m, n, p, k, b, c } = re(() => { const m = z(r, 2, 5), n = z(r, 1, 15), p = z(r, 2, 7), k = m * p + n, b = z(r, 2, 8), c = k * p + b * k; return abs(k) > 1 && abs(k) < 13 && k !== p && b !== k && c && abs(c) < 200 ? { m, n, p, k, b, c } : undefined; });
  return xn(r, `The pair (${Z(p)},${NB}k) solves this system. What is b?\nA:${NB}${L(m, n)}\nB:${NB}${nb(`kx + by = ${Z(c)}`)}`, b, [
    [k, "That is k. Put it into B, and solve for b."], [b * k, `That is b ${X} ${Zp(k)}. Divide it by ${Zp(k)}.`], [(c - k * p) / p, `In B, b is multiplied by y = ${Z(k)}, not by x = ${Z(p)}.`], [(c + k * p) / k, `Subtract ${Z(k * p)}, do not add it.`], [(c - k) / k, `The k in B is multiplied by x = ${Z(p)}.`], [c / k, `The term kx is missing: ${Z(k)} ${X} ${Zp(p)} = ${Z(k * p)}.`], [-b, "The number is right, but its sign is wrong."],
  ], `Put x = ${Z(p)} into A: k = ${Z(m)} ${X} ${Zp(p)} ${sgn(n)} = ${Z(k)}. In B, ${Z(k)} ${X} ${Zp(p)} + b ${X} ${Zp(k)} = ${Z(c)}, so b ${X} ${Zp(k)} = ${Z(c - k * p)} and b = ${Z(b)}.`, SI);
};
/** 5.2.1: both lines are given by points only. */
const grs: Maker = (r) => re(() => {
  const s: XY = [z(r, 1, 7), z(r, 1, 9)], [m, n] = [z(r, 1, 4), z(r, 1, 4)], b = s[1] - m * s[0], c = s[1] - n * s[0]; if (m === n || abs(b) > 20 || abs(c) > 20 || !b || !c) return undefined;
  const two = (k: number, q: number) => shuffled(r, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]).filter((x) => x !== s[0] && abs(k * x + q) < 20).slice(0, 2).sort((x, y) => x - y).map((x): XY => [x, k * x + q]), P = two(m, b), Q = two(n, c); if (P.some(([x, y]) => Q.some(([v, w]) => x === v && y === w)) || [...P, ...Q].some(([x, y]) => x === s[1] && y === s[0])) return undefined;
  return pQ(r, "extra", `Line A goes through ${pt(P[0])} and ${pt(P[1])}. Line B goes through ${pt(Q[0])} and ${pt(Q[1])}. Where do the lines cross?`, slo([m, 1], b), slo([n, 1], c), s, [[[0, b], `That is where A crosses the y-axis. On B, y is ${Z(c)} there.`], [[0, c], `That is where B crosses the y-axis. On A, y is ${Z(b)} there.`]], `A is ${L(m, b)}, and B is ${L(n, c)}. Set both equal: ${rhs(m, b)} = ${rhs(n, c)}, so x = ${Z(s[0])}. Then y = ${Z(m)} ${X} ${Zp(s[0])} ${sgn(b)} = ${Z(s[1])}.`);
});
const MORE: Record<string, (g: string, l: string, d: string) => string> = {
  "hours dollars": (g, l, d) => `For how many hours does rental ${g} cost $${d} more than rental ${l}?`, "posters dollars": (g, l, d) => `For how many posters does shop ${g} cost $${d} more than shop ${l}?`, "weeks dollars": (g, l, d) => `After how many weeks does account ${g} hold $${d} more than account ${l}?`,
  hours: (g, l, d) => `After how many hours does car ${g} lead car ${l} by ${d} ${u("kilometers", "miles")}?`,
};
/** 5.2.2: when is the difference a certain number, past the picture? */
const grw: Maker = (r) => {
  const c = pick(r, CX.filter((o) => !o.fall)) as Cx, { g, n, e, d } = re(() => { const g = twoL(r, c), n = int(r, 4, 9), e = abs(g.ka - g.kb) * g.sx, d = clean(e * n), t = g.ka > g.kb ? g.a0 - g.b0 : g.b0 - g.a0; return W(e) && g.x / g.sx + n > 6 && W(g.ka) && W(g.kb) && d !== t && (c.yl() === "dollars" || Math.max(g.ka, g.kb) <= u(120, 75)) ? { g, n, e, d } : undefined; });
  const low = Math.min(g.ka, g.kb) > 0, v = g.x + n * g.sx, [G, l] = g.ka > g.kb ? ["A", "B"] : ["B", "A"], yl = c.yl(), f = MORE[yl === "dollars" ? `${c.xl} dollars` : c.xl], am = (k: number) => (yl === "dollars" ? `$${cm(k)}` : `${cm(k)} ${yl}`);
  return xn(r, `The lines go on in the same way. ${f(G, l, cm(d))}`, v, [
    [n * g.sx, `That is counted from the crossing point. It is at ${g.x} ${c.xl}, not at 0.`], [g.x, "There both amounts are equal."], [g.x + n, `One space across stands for ${g.sx} ${c.xl}.`], [d / Math.max(g.ka, g.kb), low ? `Line ${l} rises, too. Use the difference of the two lines.` : "The lines do not start at the same height. Count from the point where they cross."], [(d + abs(g.a0 - g.b0)) / (e / g.sx) - 2 * g.x, "Count from the crossing point on, not from the start."], [(d + g.y) / Math.max(g.ka, g.kb), low ? `Line ${l} rises, too. Use the difference of the two lines.` : "The lines do not start at the same height. Count from the point where they cross."], [v + g.sx, `That is one space too many: count ${n} spaces from ${g.x}.`], [v - g.sx, `That is one space too few: count ${n} spaces from ${g.x}.`],
  ], `The lines cross at ${g.x} ${c.xl}. After that, the difference grows by ${am(e)} with each space across. ${cm(d)} ${D} ${cm(e)} = ${n} spaces, and ${n} ${X} ${g.sx} = ${n * g.sx}. ${g.x} + ${n * g.sx} = ${v}.`, { int: true, u: g.sx, pic: g.pic });
};
const PTS = ["None", "1 point", "2 points", "3 points"];
/** 5.2.3: three lines, and how many crossing points. */
const ngr: Maker = (r) => {
  const k = pick(r, [0, 1, 1, 2, 2, 3, 3]), g = re(() => {
    const m = z(r, 1, 5), n = z(r, 1, 5), q = z(r, 1, 5), b = z(r, 1, 9), c = z(r, 1, 9), d = z(r, 1, 9); if (m === n || m === q || n === q) return undefined;
    if (k === 0) return new Set([b, c, d]).size === 3 ? [[m, b], [m, c], [m, d]] : undefined; if (k === 2) return b !== c ? [[m, b], [m, c], [n, d]] : undefined;
    const x = (c - b) / (m - n), on = abs(q * x + d - m * x - b) < 1e-9; return b !== c && W(x) && (k === 1 ? on : !on && W((d - b) / (m - q))) ? [[m, b], [n, c], [q, d]] : undefined; }) as XY[];
  const o = shuffled(r, g), N = "ABC", E = o.map(([m, b], i): string => { const t = i === 0 ? 1 : pick(r, [1, 2, 3, -1]); return i === 2 ? std(-m * t, t, b * t).t : t === 1 || t === -1 ? L(m, b) : nb(`${t}y = ${rhs(t * m, t * b)}`); });
  const at = (i: number, j: number): XY => { const x = (o[j][1] - o[i][1]) / (o[i][0] - o[j][0]); return [x, o[i][0] * x + o[i][1]]; }, pa = [[0, 1], [0, 2], [1, 2]].filter(([i, j]) => o[i][0] === o[j][0]), nm = ([i, j]: number[]) => `${N[i]} and ${N[j]}`, t = [0, 1, 2].find((i) => !pa[0]?.includes(i)) ?? 0, sl = `The slopes are ${o.map(([m]) => Z(m)).join(", ")}.`;
  const w: Record<number, string> = k === 0 ? { 1: "Lines with equal slopes never meet, not even at one point.", 2: "For this, one of the lines needs another slope.", 3: "All three slopes are equal, so no two of these lines cross." }
    : k === 1 ? { 0: "The slopes are different, so the lines do cross.", 2: "For this, two of the lines must be parallel, but all three slopes are different.", 3: `Look where they cross: each two of the lines meet at ${pt(at(0, 1))}.` }
    : k === 2 ? { 0: `Only ${nm(pa[0])} are parallel. ${N[t]} has another slope.`, 1: `${N[t]} crosses ${N[pa[0][0]]} and also ${N[pa[0][1]]}, and these two have no common point.`, 3: `${nm(pa[0])} have the same slope, so they never cross.` }
    : { 0: "The slopes are different, so the lines do cross.", 1: `The lines do not all go through one point: ${nm([0, 1])} cross at ${pt(at(0, 1).map((v) => Math.round(v * 10) / 10) as XY)}, and C is not there.`, 2: "For this, two of the lines must be parallel, but all three slopes are different." };
  return xt(r, `Draw the three lines A, B and C. ${half(r) ? "How many points lie on at least two of them?" : "At how many points do two or more of them cross?"}\nA:${NB}${E[0]}\nB:${NB}${E[1]}\nC:${NB}${E[2]}`, PTS[k], [0, 1, 2, 3].filter((i) => i !== k).map((i): [string, string] => [PTS[i], w[i]]), `${sl} ${k === 0 ? "They are equal, and the y-intercepts are different. So all three are parallel." : k === 1 ? `But all three lines go through ${pt(at(0, 1))}.` : k === 2 ? `${nm(pa[0])} are parallel, and ${N[t]} crosses each of them once.` : "All are different, and the three crossing points are different, too."}`);
};
/** 5.3.1: three letters. */
const sub: Maker = (r) => {
  const { m, n, k, q, x, y, v, s } = re(() => { const m = int(r, 2, 4), n = z(r, 1, 9), k = pick(r, [1, 2, 2, 3]), q = z(r, 1, 9), x = z(r, 2, 8), y = m * x + n, v = k * y + q, s = x + y + v; return y && v && abs(v) > 2 && new Set([x, y, v, s]).size === 4 ? { m, n, k, q, x, y, v, s } : undefined; }), C = 1 + m + k * m, R = n + k * n + q, one = k === 1 ? "" : k, kn = (a: number) => `${a === 1 ? "" : a}x`;
  return xn(r, `Three equations belong together. What is z?\nA:${NB}${L(m, n)}\nB:${NB}${nb(`z = ${one}y ${sgn(q)}`)}\nC:${NB}${nb(`x + y + z = ${Z(s)}`)}`, v, [
    [x, "That is x. Go on to y, and then to z."], [y, "That is y. Put it into B to find z."], [k * y, `The ${sgn(q).replace("+ ", "")} of B is missing.`], [s - x, `That is y + z. Subtract y, too: ${Z(y)}.`], [x + y, `That is x + y. C says: z is ${Z(s)} ${M} (x + y).`], [k * x + q, "In B, z is made from y, not from x."], [m * k * x + n + q, k > 1 ? `Use parentheses: the ${k} multiplies all of ${nb(`${kn(m)} ${sgn(n)}`)}.` : `Check the sum of ${Z(n)} and ${Z(q)}.`], [-v, "The number is right, but its sign is wrong."],
  ], `Write all with x: z = ${k > 1 ? `${k}(${nb(`${m}x ${sgn(n)}`)})` : nb(`${m}x ${sgn(n)}`)} ${sgn(q)} = ${nb(`${k * m}x${k * n + q ? ` ${sgn(k * n + q)}` : ""}`)}. Then C is ${nb(`${C}x${R ? ` ${sgn(R)}` : ""} = ${Z(s)}`)}, so x = ${Z(x)}, y = ${Z(y)} and z = ${Z(v)}.`, SI);
};
type S3 = { t: (T: string, k: string, d: string) => string; a: string; n: () => string; x: () => XY; d: () => XY; k: number[] };
const S3S: S3[] = [
  { t: (T, k, d) => `A rope of ${T} ${u("meters", "feet")} is cut into three pieces. The second piece is ${k} as long as the first one. The third piece is ${d} than the second one.`, a: "long is the third piece", n: () => u("meters", "feet"), x: () => u([5, 20], [12, 45]), d: () => u([2, 9], [4, 15]), k: [2, 3, 4] },
  { t: (T, k, d) => `A bike trip of ${T} ${u("kilometers", "miles")} takes three days. On the second day, it is ${k} as far as on the first day. On the third day, it is ${d} than on the second day.`, a: "far is it on the third day", n: () => u("kilometers", "miles"), x: () => u([12, 30], [8, 19]), d: () => u([2, 9], [2, 7]), k: [2] },
  { t: (T, k, d) => `Three boxes weigh ${T} ${u("kilograms", "pounds")} together. The second box is ${k} as heavy as the first one. The third box is ${d} than the second one.`, a: "heavy is the third box", n: () => u("kilograms", "pounds"), x: () => u([2, 8], [5, 18]), d: () => u([1, 5], [2, 9]), k: [2, 3] },
];
/** 5.3.2: three parts, each told by the one before. */
const suw: Maker = (r) => {
  const i = int(r, 0, 2), s = S3S[i], { x, k, d, w } = re(() => { const x = int(r, ...s.x()), k = pick(r, s.k), d = z(r, ...s.d()), w = k * x + d; return w > x && w !== 2 * d ? { x, k, d, w } : undefined; }), T = x + k * x + w, U = s.n(), KT = ["", "", "twice", "3 times", "4 times"][k], dt = `${abs(d)} ${abs(d) === 1 ? U.replace("feet", "foot").replace(/s$/, "") : U} ${[["longer", "shorter"], ["farther", "less"], ["heavier", "lighter"]][i][d > 0 ? 0 : 1]}`, C = 1 + 2 * k;
  return xn(r, `${s.t(cm(T), KT, dt)} How ${s.a}, in ${U}?`, w, [
    [x, "That is the first part. The question is about the third one."], [k * x, "That is the second part. The question is about the third one."], [k * x - d, `The third part is ${d > 0 ? "more" : "less"} than the second one: ${d > 0 ? "add" : "subtract"} ${abs(d)}.`], [T / 3, "The three parts are not equal."], [(k * T) / C, `First ${d > 0 ? "subtract" : "add"} the ${abs(d)}, then divide by ${C}.`], [T / 3 + d, "The three parts are not equal. Use x for the first part."], [x + d, "The third part is compared with the second one, not with the first one."], [T - w, "That is the sum of the other two parts."],
  ], `With x for the first part: x + ${k}x + ${k}x ${sgn(d)} = ${cm(T)}. This gives ${C}x = ${cm(T - d)}, so x = ${x}. The third part is ${k} ${X} ${x} ${sgn(d)} = ${w}.`, INT);
};
/** 5.4.1: the numbers in front are missing. */
const eli: Maker = (r) => {
  const { a, b, p, q, c, d } = re(() => { const a = z(r, 2, 9), b = z(r, 2, 9), p = z(r, 2, 7), q = z(r, 2, 7), c = a * p + b * q, d = a * p - b * q; return c && d && abs(a) !== abs(b) && abs(p) !== abs(q) ? { a, b, p, q, c, d } : undefined; }), O = (x: number, y: number) => `a = ${Z(x)}, b = ${Z(y)}`, sw = half(r), E = [nb(`ax + by = ${Z(c)}`), nb(`ax ${M} by = ${Z(d)}`)];
  return xt(r, `The solution of this system is ${pt([p, q])}. What are a and b?\nA:${NB}${E[sw ? 1 : 0]}\nB:${NB}${E[sw ? 0 : 1]}`, O(a, b), ([
    [b, a, "The two numbers are switched. a belongs to x, and b to y."], [a, -b, `Test it in ${sw ? "B" : "A"}: ${Z(a)} ${X} ${Zp(p)} + ${Zp(-b)} ${X} ${Zp(q)} = ${Z(d)}, not ${Z(c)}.`], [2 * a, 2 * b, `Adding gives 2ax = ${Z(c + d)}. Divide by 2, too.`], [-a, b, `Test it in ${sw ? "B" : "A"}: ${Z(-a)} ${X} ${Zp(p)} + ${Zp(b)} ${X} ${Zp(q)} = ${Z(b * q - a * p)}, not ${Z(c)}.`], [a * p, b * q, "These are ax and by. Divide them by x and y."],
  ] as [number, number, string][]).filter(([x, y]) => x * p + y * q !== c || x * p - y * q !== d).map(([x, y, t]): [string, string] => [O(x, y), t]), `Add both equations: 2ax = ${Z(c + d)}, so ax = ${Z(a * p)}. With x = ${Z(p)}, a = ${Z(a)}. Then by = ${Z(c)} ${M} ${Zp(a * p)} = ${Z(b * q)}. With y = ${Z(q)}, b = ${Z(b)}.`);
};
/** 5.4.2: with and against the current, then on a lake. */
const elw: Maker = (r) => {
  const b = pick(r, ["A ferry", "A tour boat", "A motorboat"]), U = u("kilometers", "miles"), { v, c, s, h, d, l, n } = re(() => { const v = int(r, ...(u([14, 32], [9, 22]) as XY)), c = int(r, 2, u(7, 5)), s = int(r, 1, 6), h = int(r, 2, 9), d = (v + c) * s, n = int(r, 2, 7), l = v * n; return d === (v - c) * h && d <= 130 && l !== d && n !== s && n !== h ? { v, c, s, h, d, l, n } : undefined; }), bo = b.slice(2);
  return xn(r, `${b} needs ${s} ${s === 1 ? "hour" : "hours"} for ${d} ${U} down a river with the current, and ${h} hours for the same way back. How many hours does it need for ${l} ${U} on a lake without a current?`, n, [
    [l / (v + c), `That is with the help of the current. The ${bo} alone is slower.`], [l / (v - c), `That is against the current. The ${bo} alone is faster.`], [(s + h) / 2, `That is the mean time on the river. The way on the lake is ${l} ${U}.`], [v, `That is the speed of the ${bo} alone. Divide ${l} by it.`], [l / (2 * v), `${v + c} + ${v - c} is twice the speed of the ${bo}. Divide by 2.`], [c, "That is the speed of the current."], [s + h, `That is the time for both ways on the river.`], [n + 1, `Divide again: ${l} ${D} ${v}.`], [n - 1, `Divide again: ${l} ${D} ${v}.`],
  ], `With the current: ${d} ${D} ${s} = ${v + c} ${U} an hour. Against it: ${d} ${D} ${h} = ${v - c}. The ${bo} alone: (${v + c} + ${v - c}) ${D} 2 = ${v}. On the lake: ${l} ${D} ${v} = ${n} hours.`, INT);
};
/** 5.4.3: the triangle of two lines and the y-axis. */
const any: Maker = (r) => {
  const { m, b, n, c, x } = re(() => { const m = z(r, 1, 6), n = z(r, 1, 6), x = z(r, 2, 9), y = z(r, 1, 15), b = y - m * x, c = y - n * x; return m !== n && b && c && abs(b) < 31 && abs(c) < 31 && (b - c) * x % 2 === 0 && abs(b - c) > 2 && abs(b - c) < 41 ? { m, b, n, c, x } : undefined; }), y = m * x + b, s = abs(b - c), v = (s * abs(x)) / 2, B: El = std(-n, 1, c);
  return xn(r, `The lines A and B and the y-axis make a triangle. How many square units is its area?${AB(slo([m, 1], b), B)}`, v, [
    [s * abs(x), "That is the area of a rectangle. A triangle has half of it."], [(s * abs(y)) / 2, `The height is the distance from the y-axis. That is ${abs(x)}, the number of x.`], [(abs(b + c) * abs(x)) / 2, `The side on the y-axis goes from ${Z(Math.min(b, c))} to ${Z(Math.max(b, c))}: it is ${s} long.`], [s, "That is only the side on the y-axis."], [(abs(b) * abs(x)) / 2, `The side on the y-axis does not start at 0, but at ${Z(c)}.`], [(abs(c) * abs(x)) / 2, `The side on the y-axis does not start at 0, but at ${Z(b)}.`], [(s * (abs(x) + 1)) / 2, `Solve the system again: the lines cross at x = ${Z(x)}.`], [(s * (abs(x) - 1)) / 2, `Solve the system again: the lines cross at x = ${Z(x)}.`],
  ], `A crosses the y-axis at ${Z(b)}, and B at ${Z(c)}: this side is ${s} long. The lines cross at ${pt([x, y])}, so the height is ${abs(x)}. ${s} ${X} ${abs(x)} ${D} 2 = ${v}.`, INT);
};
/** 5.4.4: toward each other, with a sum and a difference of speeds. */
const anw: Maker = (r) => {
  const U = u("kilometers", "miles"), c = pick(r, [["trains", "train", u([70, 180], [45, 110]), u([10, 50], [6, 30])], ["cyclists", "cyclist", u([14, 28], [9, 18]), u([2, 8], [1, 5])], ["trucks", "truck", u([55, 85], [35, 60]), u([5, 20], [3, 14])]] as [string, string, XY, XY][]), { q, d, t } = re(() => { const q = int(r, ...c[2]), d = int(r, ...c[3]), t = int(r, 2, 5); return q + d <= c[2][1] && (c[1] !== "cyclist" || t < 4) ? { q, d, t } : undefined; }), p = q + d, S = (p + q) * t, v = p * t;
  return xn(r, `Two ${c[0]} start at the same time, ${cm(S)} ${U} apart, and go toward each other. One is ${d} ${d === 1 ? U.replace(/s$/, "") : U} an hour faster than the other one. They meet after ${t} hours. How many ${U} does the faster ${c[1]} go until then?`, v, [
    [q * t, `That is the way of the slower ${c[1]}.`], [S / 2, "They do not go equally far, because one is faster."], [(S + d) / 2, `The ${d} ${d === 1 ? "is" : "are"} for each hour, and they go for ${t} hours.`], [S / 2 + d * t, `The faster one goes ${d * t} farther than the other one, not ${d * t} farther than half of the way.`], [p, `That is the way in one hour. They go for ${t} hours.`], [S / t, `That is how much closer they come in one hour.`], [S - d * t, `That is twice the way of the slower ${c[1]}.`], [S + d * t, `That is twice the way of the faster ${c[1]}.`],
  ], `Each hour, they come ${cm(S)} ${D} ${t} = ${p + q} closer. x + y = ${p + q} and x ${M} y = ${d} give 2x = ${2 * p}, so x = ${p}. In ${t} hours: ${t} ${X} ${p} = ${cm(v)}.`, INT);
};

export const EXTRA5 = { nos, iss, grs, grw, ngr, sub, suw, eli, elw, any, anw };
export type { Cn };
