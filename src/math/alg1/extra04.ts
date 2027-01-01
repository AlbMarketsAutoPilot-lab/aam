// Algebra 1 Topic 4: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra04.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, lin, type Maker, nb2, pm, pol, pZ, sZ, whole, xn, xq } from "./build";
import { D, gcd, half, M, NB, type R, re, u, X, z } from "./shared";
import { ln, seg } from "../g8/t02";
import { half2, q4 } from "./pics";
import { mA } from "./t02";

type XY = [number, number];
const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
const P = ([x, y]: XY) => `(${sZ(x)},${NB}${sZ(y)})`, L = (a: number, b: number, c: number) => nb2(`${pol([a, "x"], [b, "y"])} = ${sZ(c)}`), Y = (m: number, b: number) => nb2(`y = ${lin(m, b)}`);
const plu = (a: number, b: number) => `${sZ(a)} + ${pZ(b)} = ${sZ(a + b)}`, nr = (a: number, b: number): R => { const g = gcd(abs(a), abs(b)) || 1, s = b < 0 ? -g : g; return [a / s + 0, b / s + 0]; };
const sl = (m: R) => (m[1] === 1 ? sZ(m[0]) : `${m[0] < 0 ? M : ""}${abs(m[0])}/${m[1]}`), psl = (m: R) => (m[0] < 0 ? `(${sl(m)})` : sl(m)), v = (m: R) => m[0] / m[1];
const line = (m: R, b: number, X0 = 5, Y0 = 3): [XY, XY] | undefined => { const p = seg(m, b, X0, Y0) as XY[]; return p.length < 2 ? undefined : [p[0], p[p.length - 1]]; };

/** 4.1.1: one height is a multiple of the other one */
const grs: Maker = mk((r) => {
  const a = z(r, 1, 3), b = z(r, 1, 3), c = z(r, 1, 3), d = z(r, 1, 3), k = int(r, 2, 4), x = (k * d - b) / (a - k * c), A = line([a, 1], b), B = line([c, 1], d), cr = (d - b) / (a - c); if (a === c || a === k * c || !whole(x) || !x || abs(x) > 12 || !A || !B || b === d) return undefined;
  return xn(r, `A is y = f(x), and B is y = g(x). For which x is f(x) = ${k}g(x)? The lines go on past the picture.`, x, [
    [cr, "That is where the lines cross. There f(x) and g(x) are equal."], [a * x + b, "That is f(x). The question asks for x."], [c * x + d, "That is g(x). The question asks for x."], [(k * b - d) / (c - k * a), `There g(x) is ${k} times f(x), not the other way around.`], [-x, WR], [(d - b) / (a - k * c), `Multiply all of g(x) by ${k}, also the number without x.`],
  ], `From the graph, ${nb2(`f(x) = ${lin(a, b)}`)} and ${nb2(`g(x) = ${lin(c, d)}`)}. So ${nb2(`${lin(a, b)} = ${k}(${lin(c, d)}) = ${lin(k * c, k * d)}`)}. Then ${nb2(`${pol([a - k * c, "x"])} = ${sZ(k * d - b)}`)}, and x = ${sZ(x)}.`, { ...SI, pic: q4([{ p: A, n: "A" }, { p: B, n: "B" }]) });
});
/** 4.1.2: parallel to a line through two points */
const ngr: Maker = mk((r) => {
  const m = mA(r), t = pick(r, [1, 2, 3]), a = -m[0] * t, b = m[1] * t, c = z(r, 1, 20), p: XY = [z(r, 1, 7), z(r, 1, 7)], s = z(r, 1, 3), q: XY = [p[0] + s * m[1], p[1] + s * m[0]]; if (a * p[0] + b * p[1] === c || !q[0] || !q[1]) return undefined; const k = q[1], dx = q[0] - p[0];
  return xn(r, `Line A is ${L(a, b, c)}. Line B goes through ${P(p)} and (${sZ(q[0])},${NB}k). For which k does the system of A and B have no solution?`, k, [
    [p[1] - s * m[0], `The slope of A is ${sl(m)}. Look at its sign.`], [p[1] + (dx * m[1]) / m[0], `The slope of A is ${sl(m)}. It is turned upside down here.`], [s * m[0], `That is only the change of y. Add it to ${sZ(p[1])}.`], [p[1] + dx * a, `Solve A for y first: divide by ${sZ(b)}, too.`], [p[1], "Then B is horizontal, but A is not."], [-k, WR], [p[1] + s, "The change of y is the slope times the change of x."],
  ], `There is no solution if the lines are parallel. The slope of A is ${sl(m)}. From ${P(p)} to the other point, x changes by ${sZ(dx)}, so y must change by ${psl(m)} ${X} ${pZ(dx)} = ${sZ(k - p[1])}. So ${nb2(`k = ${sZ(p[1])} ${pm(k - p[1])} = ${sZ(k)}`)}. And ${P(p)} is not on A, so these are two lines.`, SI);
});
/** 4.1.3: the gap after the crossing point */
const grw: Maker = mk((r) => {
  const t = int(r, 3, 12), g = pick(r, u([5, 6, 8, 10, 12, 15], [10, 15, 20, 25, 30, 40])), D0 = t * g, e = int(r, 2, 14), E = e * g; if (e === t || D0 > u(200, 480) || E > u(200, 480)) return undefined;
  const c = pick(r, [["hot-air balloon", "minutes", u("meters", "feet"), "higher than", "at the same height"], ["drone", "minutes", u("meters", "feet"), "higher than", "at the same height"], ["cable car", "minutes", u("meters", "feet"), "higher than", "at the same height"]]);
  return xn(r, `At the start, ${c[0]} A is ${D0} ${c[2]} ${c[3]} ${c[0]} B. After ${t} ${c[1]}, they are ${c[4]}. Each of them changes its height at a steady rate. After how many ${c[1]} is B ${E} ${c[2]} ${c[3]} A?`, t + e, [
    [e, `That is the time after they are ${c[4]}. Add the first ${t} ${c[1]}.`], [abs(t - e), `The gap first gets smaller to 0, and then it grows the other way.`], [E / D0 * t + 2 * t, `Count the first ${t} ${c[1]} only once.`], [g, `That is the change of the gap in one minute, in ${c[2]}.`], [2 * t, `Then the gap is ${D0} ${c[2]} again, not ${E}.`],
  ], `In ${t} ${c[1]} the gap falls from ${D0} to 0 ${c[2]}, so it changes by ${D0} ${D} ${t} = ${g} ${c[2]} a minute. After that it grows at the same rate. ${E} ${D} ${g} = ${e}, and ${t} + ${e} = ${t + e}.`, IN);
});
/** 4.1.4: two unknown numbers, and the solution is known */
const iss: Maker = mk((r) => {
  const x = z(r, 1, 6), y = z(r, 1, 6), a = z(r, 2, 8), b = z(r, 2, 8), p = z(r, 2, 8), q = z(r, 2, 8), t = a + b; if (abs(x) === abs(y)) return undefined; const A = a * x + p * y, B = q * x + b * y;
  return xn(r, `${P([x, y])} is the solution of this system. What is a + b?\nA: ${nb2(`ax ${pm(p, "y")} = ${sZ(A)}`)}\nB: ${nb2(`${pol([q, "x"])} + by = ${sZ(B)}`)}`, t, [
    [a, "That is only a."], [b, "That is only b."], [a - b, "That is a minus b."], [(A + p * y) / x + b, `Look at the sign: ${sZ(p)} ${X} ${pZ(y)} = ${sZ(p * y)}.`], [a + (B + q * x) / y, `Look at the sign: ${sZ(q)} ${X} ${pZ(x)} = ${sZ(q * x)}.`], [(A - p * x) / y + (B - q * y) / x, "x and y are switched here."], [-t, WR], [t + 1, "Put your a and b into both equations. One of them is not true."], [t - 1, "Put your a and b into both equations. One of them is not true."],
  ], `Put the pair into A: ${nb2(`${sZ(x)}a ${pm(p * y)} = ${sZ(A)}`)}, so ${nb2(`${sZ(x)}a = ${sZ(a * x)}`)} and a = ${sZ(a)}. In B: ${nb2(`${sZ(q * x)} ${pm(b * 0 + y, "b")} = ${sZ(B)}`)}, so ${nb2(`${y === 1 ? "" : y === -1 ? M : sZ(y)}b = ${sZ(b * y)}`)} and b = ${sZ(b)}. And ${plu(a, b)}.`, SI);
});
/** 4.1.5: two lines in the form ax + by = c, each with one unknown number */
const wsg: Maker = mk((r) => {
  const x = z(r, 1, 4), y = z(r, 1, 2), m = mA(r), n = mA(r), at = (k: R) => { const p: XY[] = []; for (let i = -6; i <= 6; i++) { const q: XY = [x + i * k[1], y + i * k[0]]; if (abs(q[0]) <= 5 && abs(q[1]) <= 3) p.push(q); } return p; }, A = at(m), B = at(n); if (A.length < 2 || B.length < 2 || v(m) === v(n) || v(m) * v(n) === 0) return undefined;
  const s = int(r, 1, 3), t = int(r, 1, 3), a = -m[0] * s, p = m[1] * s, q = -n[0] * t, b = n[1] * t, c = a * x + p * y, d = q * x + b * y; if (!c || !d) return undefined; const g = a + b;
  return xn(r, `The two lines in the graph are A: ${nb2(`ax ${pm(p, "y")} = ${sZ(c)}`)} and B: ${nb2(`${pol([q, "x"])} + by = ${sZ(d)}`)}. What is a + b?`, g, [
    [a, "That is only a."], [b, "That is only b."], [a - b, "That is a minus b."], [-a + b, `Look at the sign of a. ${nb2(`${sZ(p)}y = ${sZ(p * y)}`)} at the crossing point.`], [a + d, "That number stands on the right side of B."], [-g, WR], [g + 1, "Test your numbers with the crossing point of the two lines."], [g - 1, "Test your numbers with the crossing point of the two lines."],
  ], `The lines cross at ${P([x, y])}, and this point fits both equations. In A: ${nb2(`${pol([x, "a"])} ${pm(p * y)} = ${sZ(c)}`)}, so a = ${sZ(a)}. In B: ${nb2(`${sZ(q * x)} ${pm(y, "b")} = ${sZ(d)}`)}, so b = ${sZ(b)}. And ${plu(a, b)}.`, { ...SI, pic: q4([{ p: [A[0], A[A.length - 1]], n: "A" }, { p: [B[0], B[B.length - 1]], n: "B" }]) });
});
/** 4.2.1: a condition for x and y instead of the third number */
const sub: Maker = mk((r) => {
  const x = z(r, 1, 8), e = z(r, 1, 6), y = x + e, c = z(r, 2, 6), d = z(r, 2, 6), a = z(r, 2, 6), b = y - a * x, k = c * x + d * y; if (!y || !b || a === 1) return undefined;
  return xn(r, `In the solution of this system, y is ${abs(e)} ${e > 0 ? "greater" : "less"} than x. Which number is k?\nA: ${Y(a, b)}\nB: ${nb2(`${pol([c, "x"], [d, "y"])} = k`)}`, k, [
    [x, "That is x in the solution."], [y, "That is y in the solution."], [c * y + d * x, "x and y are switched here."], [c * x - d * y, `Look at the sign in front of ${abs(d)}y.`], [c * x + d * (x - e), `y is ${abs(e)} ${e > 0 ? "greater" : "less"} than x, not ${e > 0 ? "less" : "greater"}.`], [-k, WR], [c * x + d * x, "Here y is put in as large as x."],
  ], `y is ${nb2(`x ${pm(e)}`)}. Put this into A: ${nb2(`x ${pm(e)} = ${lin(a, b)}`)}. So ${nb2(`${pol([1 - a, "x"])} = ${sZ(b - e)}`)}, then x = ${sZ(x)} and y = ${sZ(y)}. In B: ${sZ(c)} ${X} ${pZ(x)} + ${pZ(d)} ${X} ${pZ(y)} = ${sZ(k)}.`, SI);
});
/** 4.2.2: from the perimeter to the area */
const suw: Maker = mk((r) => {
  const w = u(int(r, 4, 30), int(r, 3, 20)), k = int(r, 2, 4), e = z(r, 1, 9), l = k * w + e, p = 2 * (w + l), A = w * l, U = u("centimeters", "inches"); if (l <= w || l > u(110, 60)) return undefined;
  const o = pick(r, ["A rectangular mirror", "A rectangular table top", "A rectangular tray", "A rectangular window"]);
  return xn(r, `${o} has a perimeter of ${p} ${U}. Its length is ${abs(e)} ${U} ${e > 0 ? "more" : "less"} than ${k} times its width. What is its area in square ${U}?`, A, [
    [w * w, "That is the width times the width."], [w * k * w, `The ${abs(e)} ${U} are missing in the length.`], [w * (k * w - e), `The length is ${abs(e)} ${U} ${e > 0 ? "more" : "less"} than ${k} times the width.`], [w + l, "That is the sum of length and width. Multiply them."], [l, `That is the length in ${U}.`], [w * (p - w), `Length and width together are only half of the perimeter.`], [A / 2, "A rectangle has the area length times width, without a half."],
  ], `Length and width together are half of ${p}, so ${p / 2}. With w for the width, ${nb2(`w + ${k}w ${pm(e)} = ${p / 2}`)}. So ${nb2(`${k + 1}w = ${p / 2 - e}`)} and w = ${w}. The length is ${k} ${X} ${w} ${e > 0 ? "+" : M} ${abs(e)} = ${l}, and ${w} ${X} ${l} = ${sZ(A)}.`, IN);
});
/** 4.2.3: the same letter in both equations */
const nos: Maker = mk((r) => {
  const g = int(r, 1, 3), p = int(r, 1, 4), q = int(r, 1, 5), s = half(r) ? 1 : -1, a = g * p * p, b = g * q * q, k = s * g * p * q, c = p * z(r, 1, 7), d = (c * k) / a; if (gcd(p, q) > 1 || p === q || !whole(d) || abs(d) > 99 || abs(k) < 2) return undefined;
  const e = s * 1, O = [[-k, `Then the slopes are equal, too, but the right sides do not fit: the lines are parallel.`], [a * b, `That is k times k. Find k.`], [b / a * (k > 0 ? 1 : -1) * 1, "Both factors must be the same: from a number in A to the number below it in B."], [d / c * b, `The factor is ${sl(nr(k, a))}. Multiply k by it to get ${b}.`], [(a + b) / 2, `k must be as many times ${a} as ${b} is times k.`], [k + e, "Then the slopes are different, and the lines cross once."], [k - e, "Then the slopes are different, and the lines cross once."]] as [number, string][];
  return xn(r, `For which number k does this system have infinitely many solutions?\nA: ${nb2(`${pol([a, "x"])} + ky = ${sZ(c)}`)}\nB: ${nb2(`kx + ${b}y = ${sZ(d)}`)}`, k, O,
    `B must be a multiple of A. The right sides give the factor: ${sZ(d)} ${D} ${pZ(c)} = ${sl(nr(d, c))}. So k = ${psl(nr(d, c))} ${X} ${a} = ${sZ(k)}. Check with y: ${psl(nr(d, c))} ${X} ${pZ(k)} = ${b}.`, SI);
});
/** 4.3.1: add the equations, and the sum is there at once */
const eli: Maker = mk((r) => {
  const a = int(r, 2, 9), b = int(r, 2, 9), x = z(r, 1, 9), y = z(r, 1, 9), m = half(r), s = m ? x + y : x - y, f = m ? a + b : a - b, p = a * x + b * y, q = b * x + a * y; if (a === b || abs(f) < 2 || !s || x === y) return undefined;
  return xn(r, `What is ${nb2(m ? "x + y" : `x ${M} y`)}? You do not need x and y alone.\nA: ${L(a, b, p)}\nB: ${L(b, a, q)}`, s, [
    [m ? p + q : p - q, `That is ${abs(f) === 1 ? "" : sZ(f)} times the number. Divide by ${sZ(f)}.`], [m ? x - y : x + y, m ? `That is x ${M} y. Add the equations, do not subtract them.` : `That is x + y. Subtract the equations, do not add them.`], [x, "That is x alone."], [y, "That is y alone."], [-s, WR], [(m ? p + q : p - q) / a, `${m ? "Add" : "Subtract"} the numbers in front of x, too: ${a} ${m ? "+" : M} ${b} = ${sZ(f)}.`], [s + 1, "Test it: solve the system for x and y."], [s - 1, "Test it: solve the system for x and y."],
  ], `${m ? "Add A and B" : "Subtract B from A"}: ${nb2(`${pol([f, "x"], [m ? f : -f, "y"])} = ${sZ(m ? p + q : p - q)}`)}. Both letters have the same factor, apart from the sign. Divide by ${sZ(f)}: ${nb2(`x ${m ? "+" : M} y = ${sZ(s)}`)}.`, SI);
});
/** 4.3.2: a part is taken out and replaced */
const anw: Maker = mk((r) => {
  const V = u(pick(r, [20, 30, 40, 50, 60, 80, 100, 120]), pick(r, [10, 12, 20, 24, 30, 40, 60])), p = 5 * int(r, 2, 12), q = 5 * int(r, 3, 17), x = (V * (q - p)) / (100 - p), U = u("liters", "gallons"); if (q <= p || !whole(x) || x < 2 || 2 * x === V) return undefined;
  const w = pick(r, ["orange juice", "apple juice", "grape juice"]);
  return xn(r, `A barrel holds ${V} ${U} of a drink that is ${p}% ${w}. Some of the drink is let out, and the same amount of pure ${w} is filled in. Now the drink is ${q}% ${w}. How many ${U} were replaced?`, x, [
    [(V * (q - p)) / 100, `That is how much more ${w} there is now. But some ${w} was let out, too.`], [(V * q) / 100, `That is all the ${w} at the end.`], [(V * p) / 100, `That is the ${w} at the start.`], [V - x, `That is the part of the old drink that stays.`], [q - p, "That is a number of percent points, not an amount."], [(V * (q - p)) / (100 - q), "Nothing is added to the barrel in the end: it holds as much as before."],
  ], `x ${U} go out with ${p}% ${w}, and x ${U} come in with 100%. So each of them brings ${100 - p}% more. The ${w} grows from ${p}% to ${q}% of ${V}, so by ${q - p}%: ${nb2(`${100 - p}x = ${q - p} ${X} ${V} = ${sZ((q - p) * V)}`)}, and x = ${x}.`, IN);
});
/** 4.3.3: the weight of the empty thing */
const elw: Maker = mk((r) => {
  const [a, b] = pick(r, [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5]] as [number, number][]), c = pick(r, [["jar", "honey"], ["can", "paint"], ["bottle", "oil"], ["bucket", "sand"]]), U = u("grams", "ounces"), e = u(50 * int(r, 3, 12), int(r, 4, 20)), q = u(pick(r, [300, 400, 600, 800, 900, 1200]), pick(r, [24, 32, 36, 48, 60, 64])), f = e + q, g = e + (q * a) / b; if (!whole(g) || e === q || q < e) return undefined;
  const fr = a === 1 ? ({ 2: "half", 3: "one third", 4: "one quarter", 5: "one fifth" } as Record<number, string>)[b] : b === 3 ? "two thirds" : "three quarters";
  return xn(r, `A full ${c[0]} of ${c[1]} weighs ${sZ(f)} ${U}. When it is only ${fr} full, it weighs ${sZ(g)} ${U}. How many ${U} does the empty ${c[0]} weigh?`, e, [
    [f - g, `That is the weight of the ${c[1]} that is gone.`], [q, `That is the weight of all the ${c[1]}.`], [(g * b) / a - f, `The ${c[0]} itself does not get lighter. Only the ${c[1]} does.`], [g - (f - g), `The part that is gone is ${b - a === 1 ? `1/${b}` : `${b - a}/${b}`} of the ${c[1]}, and ${a === 1 ? `1/${b}` : `${a}/${b}`} is left.`], [(f * a) / b, `The ${c[0]} itself always has the same weight.`], [f / 2, "Write one equation for each weight, and subtract them."],
  ], `The difference, ${sZ(f)} ${M} ${sZ(g)} = ${sZ(f - g)} ${U}, is ${b - a === 1 ? `1/${b}` : `${b - a}/${b}`} of the ${c[1]}. So all the ${c[1]} weighs ${sZ(q)} ${U}, and the empty ${c[0]} ${sZ(f)} ${M} ${sZ(q)} = ${sZ(e)} ${U}.`, IN);
});
/** 4.3.4: the digits of a number */
const any: Maker = mk((r) => {
  const t = int(r, 1, 9), o = int(r, 1, 9), N = 10 * t + o, W = 10 * o + t, s = t + o, d = W - N; if (t === o) return undefined;
  return xn(r, `A number has two digits, and their sum is ${s}. If you switch the two digits, the new number is ${abs(d)} ${d > 0 ? "greater" : "less"}. What is the number?`, N, [
    [W, `That is the new number. The question asks for the first one.`], [N + 9, `The two digits of this number have the sum ${s}, too, but the difference does not fit.`], [N - 9, `The difference does not fit. Write both numbers with their digits.`], [N + 10, `The digits of this number do not have the sum ${s}.`], [N + 1, `The digits of this number do not have the sum ${s}.`], [abs(d), "That is the difference of the two numbers."],
  ].filter(([v]) => (v as number) > 9 && (v as number) < 100) as [number, string][], `With the digits t and o, the number is ${nb2("10t + o")}, and the new one is ${nb2("10o + t")}. The difference is ${nb2(`9o ${M} 9t = ${sZ(d)}`)}, so ${nb2(`o ${M} t = ${sZ(d / 9)}`)}. Together with ${nb2(`t + o = ${s}`)}: o = ${o} and t = ${t}.`, IN);
});
/** 4.4.1: the boundary line from two points */
const gli: Maker = mk((r) => {
  const b = z(r, 2, 7), m = mA(r), P1: XY = [z(r, 1, 6), z(r, 1, 6)], s = z(r, 1, 2), P2: XY = [P1[0] + s * m[1], P1[1] + s * m[0]], a = (-b * m[0]) / m[1], c = a * P1[0] + b * P1[1], t = a + c; if (!whole(a) || !c || !P2[0] || !P2[1]) return undefined; const w = pick(r, ["<", ">", "≤", "≥"]);
  return xn(r, `The boundary line of ${nb2(`ax ${pm(b, "y")} ${w} c`)} goes through ${P(P1)} and ${P(P2)}. What is a + c?`, t, [
    [a, "That is only a."], [c, "That is only c."], [-a + (-a * P1[0] + b * P1[1]), "The sign of a is wrong. Test both points."], [a - c, "That is a minus c."], [a + a * P1[0] - b * P1[1], `Look at the sign of ${nb2(pol([b, "y"]))}.`], [-t, WR], [t + b, `${sZ(b)} is the number in front of y. It is not in the sum.`],
  ], `On the boundary line, both sides are equal: ${nb2(`${pol([P1[0], "a"])} ${pm(b * P1[1])} = ${nb2(`${pol([P2[0], "a"])} ${pm(b * P2[1])}`)}`)}, because both are c. So ${nb2(`${pol([P1[0] - P2[0], "a"])} = ${sZ(b * P2[1] - b * P1[1])}`)} and a = ${sZ(a)}. Then c = ${sZ(c)}, and ${plu(a, c)}.`, SI);
});
/** 4.4.2: a limit with a second condition */
const wiw: Maker = mk((r) => {
  const c = pick(r, [
    { t: (L0: number, d: number, a: number, b: number, k: number) => `An elevator can carry at most ${sZ(L0)} ${u("kilograms", "pounds")}. The operator weighs ${d} ${u("kilograms", "pounds")}. The other people weigh ${a} ${u("kilograms", "pounds")} each, and everybody of them carries ${k} boxes of ${b} ${u("kilograms", "pounds")}.`, q: "How many other people can ride at most?", L: u([6, 14], [14, 30]), d: u([65, 90], [140, 200]), a: u([60, 85], [130, 190]), b: u([5, 15], [10, 30]), h: 100 },
    { t: (L0: number, d: number, a: number, b: number, k: number) => `A truck can carry at most ${sZ(L0)} ${u("kilograms", "pounds")}. ${d} ${u("kilograms", "pounds")} are on it already. Tables weigh ${a} ${u("kilograms", "pounds")} each, and chairs weigh ${b} ${u("kilograms", "pounds")} each. For every table, ${k} chairs must come along.`, q: "How many tables can go on the truck at most?", L: u([8, 20], [18, 40]), d: u([50, 150], [100, 300]), a: u([20, 45], [45, 99]), b: u([4, 9], [9, 20]), h: 100 },
  ]), L0 = c.h * int(r, c.L[0], c.L[1]), d = int(r, c.d[0], c.d[1]), a = int(r, c.a[0], c.a[1]), b = int(r, c.b[0], c.b[1]), k = int(r, 2, 6), one = a + k * b, n = Math.floor((L0 - d) / one); if (n < 3 || n > 25 || (L0 - d) % one === 0 || one * (n + 1) + d <= L0) return undefined;
  return xn(r, `${c.t(L0, d, a, b, k)} ${c.q}`, n, [
    [n + 1, `That would be ${sZ(one * (n + 1) + d)} ${u("kilograms", "pounds")}, and this is too much.`], [Math.floor(L0 / one), `The first ${d} ${u("kilograms", "pounds")} use up a part of the limit.`], [Math.floor((L0 - d) / a), `The ${c.h && c.t(1, 1, 1, 1, 1).includes("chairs") ? "chairs" : "boxes"} count, too.`], [Math.floor((L0 - d) / (a + b)), `There are ${k} for each one, not only 1.`], [n * k, `That is the number of ${c.t(1, 1, 1, 1, 1).includes("chairs") ? "chairs" : "boxes"}.`], [n - 1, `One more fits: that would be ${sZ(one * n + d)} ${u("kilograms", "pounds")}.`],
  ], `Together with the ${k} ${c.t(1, 1, 1, 1, 1).includes("chairs") ? "chairs" : "boxes"}, each one has ${a} + ${k} ${X} ${b} = ${one} ${u("kilograms", "pounds")}. So ${nb2(`${one}x + ${d} ≤ ${sZ(L0)}`)}, and ${nb2(`${one}x ≤ ${sZ(L0 - d)}`)}. ${n} ${X} ${one} = ${sZ(n * one)} fits, and ${n + 1} ${X} ${one} = ${sZ((n + 1) * one)} does not.`, IN);
});
/** 4.4.3: read the graph, then move it */
const wig: Maker = mk((r) => {
  const m = mA(r), b = z(r, 1, 2), p = line(m, b), up = half(r), d = half(r), w = d ? (up ? ">" : "<") : up ? "≥" : "≤", h = z(r, 1, 3), n: R = nr(b * m[1] - h * m[0], m[1]); if (!p) return undefined;
  const E = (k: R, c: R, s: string) => ln(k, c).replace("=", s), F = (s: string) => ({ "<": ">", ">": "<", "≤": "≥", "≥": "≤" })[s]!, S = (s: string) => ({ "<": "≤", ">": "≥", "≤": "<", "≥": ">" })[s]!, side = h > 0 ? "right" : "left";
  return xq(r, `The graph shows the solutions of an inequality. The whole graph is moved ${abs(h)} to the ${side}. Which inequality does it show then?`, E(m, n, w), [
    [E(m, nr(b * m[1] + h * m[0], m[1]), w), `That graph is moved to the ${h > 0 ? "left" : "right"}. Move one point of the line to test it.`], [E(m, n, S(w)), `The line is ${d ? "dashed, so its points are not solutions" : "solid, so its points are solutions, too"}.`], [E(m, n, F(w)), `The part ${up ? "above" : "below"} the line is shaded.`], [E(m, [b + h, 1], w), "A move to the side changes the y-intercept by the slope times the move."], [E(m, [b, 1], w), "That is the graph before the move."],
  ], `The line goes through (0,${NB}${sZ(b)}) with the slope ${sl(m)}. It is ${d ? "dashed" : "solid"}, and the part ${up ? "above" : "below"} is shaded: ${E(m, [b, 1], w)}. The point (0,${NB}${sZ(b)}) moves to ${P([h, b])}. ${nb2(`${sZ(b)} = ${psl(m)} ${X} ${pZ(h)} + b`)} gives the new y-intercept ${sl(n)}.`, { pic: half2([{ p, s: up ? 1 : -1, ...(d ? { d: 1 as const } : {}) }]) });
});
/** 4.4.4: both coordinates have the letter */
const sat: Maker = mk((r) => {
  const a = z(r, 2, 7), b = z(r, 2, 7), p = z(r, 1, 3), q = z(r, 1, 6), c = z(r, 3, 40), w = pick(r, ["<", ">", "≤", "≥"]), A = a + b * p, B = b * q, lim = (c - B) / A, up = (w === ">" || w === "≥") === A > 0, st = w === "<" || w === ">"; if (abs(A) < 2 || abs(lim) > 20 || whole(lim) && half(r)) return undefined;
  const k = (up ? (whole(lim) ? lim + (st ? 1 : 0) : Math.ceil(lim)) : whole(lim) ? lim - (st ? 1 : 0) : Math.floor(lim)) + 0, W = A < 0 ? ({ "<": ">", ">": "<", "≤": "≥", "≥": "≤" } as Record<string, string>)[w] : w, T = up ? "least" : "greatest"; if (!k) return undefined;
  return xn(r, `The point (k,${NB}${lin(p, q, "k")}) satisfies ${nb2(`${pol([a, "x"], [b, "y"])} ${w} ${sZ(c)}`)}. What is the ${T} integer that k can be?`, k, [
    [up ? k - 1 : k + 1, `For k = ${sZ(up ? k - 1 : k + 1)} the left side is ${sZ(A * (up ? k - 1 : k + 1) + B)}, and that is not ${w} ${sZ(c)}.`], [up ? k + 1 : k - 1, `That works, but k = ${sZ(k)} works, too.`], [-k, WR], [up ? Math.ceil((c + B) / A) : Math.floor((c + B) / A), `Look at the sign of ${sZ(B)} when you bring it to the right side.`], [up ? Math.ceil((c - q) / A) : Math.floor((c - q) / A), `Multiply both parts of the y-coordinate by ${sZ(b)}.`], [p * k + q, "That is the y-coordinate of the point."],
  ], `Put the point in: ${nb2(`${pol([a, "k"])} ${b < 0 ? M : "+"} ${abs(b)}(${lin(p, q, "k")}) ${w} ${sZ(c)}`)}. So ${nb2(`${pol([A, "k"])} ${w} ${sZ(c - B)}`)}${A < 0 ? `. Divide by ${sZ(A)} and turn the sign around` : ""}. For k = ${sZ(k)}, ${nb2(pol([A, "k"]))} is ${sZ(A * k)}, and that fits. ${A * (up ? k - 1 : k + 1) === 0 ? "0" : sZ(A * (up ? k - 1 : k + 1))} for k = ${sZ(up ? k - 1 : k + 1)} does not fit${W ? "" : ""}.`, SI);
});
/** 4.4.5: two forms of one inequality */
const sfy: Maker = mk((r) => {
  const d = z(r, 2, 7), m = z(r, 2, 6), b = z(r, 1, 9), a = -m * d, c = b * d, w = pick(r, ["<", ">", "≤", "≥"]), F = ({ "<": ">", ">": "<", "≤": "≥", "≥": "≤" } as Record<string, string>)[w], s = d < 0 ? F : w, t = a + c;
  return xn(r, `${nb2(`kx ${pm(d, "y")} ${w} c`)} and ${nb2(`y ${s} ${lin(m, b)}`)} have the same solutions. What is k + c?`, t, [
    [a, "That is only k."], [c, "That is only c."], [-a + c, `k has the wrong sign. Bring ${nb2(pol([-a, "x"]))} to the left side.`], [a - c, `c has the wrong sign. Multiply ${sZ(b)} by ${sZ(d)}.`], [m + b, `Multiply the whole inequality by ${sZ(d)} first.`], [-m + b, `Multiply the whole inequality by ${sZ(d)} first.`], [-t, WR],
  ], `Multiply ${nb2(`y ${s} ${lin(m, b)}`)} by ${sZ(d)}${d < 0 ? ", and turn the sign around" : ""}: ${nb2(`${pol([d, "y"])} ${w} ${lin(m * d, c)}`)}. Bring x to the left: ${nb2(`${pol([a, "x"], [d, "y"])} ${w} ${sZ(c)}`)}. So k = ${sZ(a)} and c = ${sZ(c)}, and ${plu(a, c)}.`, SI);
});
/** 4.5.1: a triangle with two slanted sides */
const sig: Maker = mk((r) => {
  const m = int(r, 1, 4), n = -int(r, 1, 4), x = int(r, -5, 5), y = int(r, 0, 9), h = m * -n * int(r, 1, 4), e = y - h, b = y - m * x, c = y - n * x, l = x - h / m, t = x - h / n, A = ((t - l) * h) / 2; if (!whole(l) || !whole(t) || !b || !c || h > 24 || A > 250 || !e || !whole(A)) return undefined;
  return xn(r, `Three inequalities make a triangle. How large is its area?\nA: ${nb2(`y ≤ ${lin(m, b)}`)}\nB: ${nb2(`y ≤ ${lin(n, c)}`)}\nC: ${nb2(`y ≥ ${sZ(e)}`)}`, A, [
    [2 * A, "A triangle has half the area of a rectangle with the same base and height."], [(t - l + h), "Multiply base and height, and take half of it. Do not add them."], [((t - l) * abs(y)) / 2, `The height goes from y = ${sZ(e)} up to the corner, not from 0.`], [(abs(b - c) * h) / 2, `The base lies on y = ${sZ(e)}. Find the two corners there.`], [h * h / 2, `The base goes from x = ${sZ(l)} to x = ${sZ(t)}.`], [t - l, "That is only the base."], [h, "That is only the height."],
  ], `A and B cross at ${P([x, y])}. On y = ${sZ(e)}, A has the corner ${P([l, e])} and B has the corner ${P([t, e])}. So the base is ${sZ(t)} ${M} ${pZ(l)} = ${t - l}, and the height is ${sZ(y)} ${M} ${pZ(e)} = ${h}. And ${t - l} ${X} ${h} ${D} 2 = ${A}.`, IN);
});
/** 4.5.2: count the points of a region */
const is2: Maker = mk((r) => {
  const a = int(r, -5, 3), b = int(r, -5, 3), s1 = half(r), s2 = half(r), n = int(r, 3, 6), x0 = s1 ? a + 1 : a, y0 = s2 ? b + 1 : b, s3 = half(r), top = x0 + y0 + n - 1, c = s3 ? top + 1 : top, v0 = (n * (n + 1)) / 2;
  return xn(r, `How many points with two integer coordinates are solutions of this system?\nA: ${nb2(`x ${s1 ? ">" : "≥"} ${sZ(a)}`)}\nB: ${nb2(`y ${s2 ? ">" : "≥"} ${sZ(b)}`)}\nC: ${nb2(`x + y ${s3 ? "<" : "≤"} ${sZ(c)}`)}`, v0, [
    [((n + 1) * (n + 2)) / 2, "Look at the signs: with < and >, the line itself does not count."], [(n * (n - 1)) / 2, "Look at the signs: with ≤ and ≥, the line itself counts, too."], [n * n, "That is a square. But for greater x, there are fewer y-values."], [n, `That is only the number of points with x = ${sZ(x0)}.`], [(n * n) / 2, "That is an area. Count the points themselves."], [v0 - 1, "Count again: go through x, one number after the other."], [v0 + 1, "Count again: go through x, one number after the other."],
  ], `The least x is ${sZ(x0)}, and the least y is ${sZ(y0)}. The sum can be ${sZ(top)} at most. For x = ${sZ(x0)}, y goes from ${sZ(y0)} to ${sZ(top - x0)}: ${n} points. For each greater x, there is one point less: ${Array.from({ length: n }, (_, i) => n - i).join(" + ")} = ${v0}.`, IN);
});
export const EXTRA4 = { grs, ngr, grw, iss, wsg, sub, suw, nos, eli, anw, elw, any, gli, wiw, wig, sat, sfy, sig, is2 };
