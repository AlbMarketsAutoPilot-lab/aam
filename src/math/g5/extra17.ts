// Grade 5 Topic 17: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra17.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import { bq, type Maker, sys, tt, wn } from "./build";
import { cm, D, form, re, type TCand, who, X } from "./shared";
import { ans, F, gcd, type R, S, SF } from "./frac08";
import { NB } from "./plane14";

const L = "extra" as const, E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const, M = "−";
/** the numbers beside an integer, a percent or an amount of money */
const beside = (r: number, u = 1, f = (v: number) => `${v}`) => (k: number): [number, string] => [r + k * u, `That is ${f(Math.abs(k) * u)} too ${k > 0 ? "much" : "little"}: check your work.`];
/** an integer as the answer: below 0, too */
const iz = (rnd: Rnd, q: string, r: number, c: [number, string][], why: string, near: (k: number) => [number, string]) => bq(rnd, L, q, r, Z, c, why, near, undefined, true);
const zn = (r: number, one: string) => (k: number): [number, string] => [r + k, `That is ${Math.abs(k)} ${one}${Math.abs(k) === 1 ? "" : "s"} too ${k > 0 ? "high" : "low"}: count again.`];
const two = (rnd: Rnd): [string, string] => { const a = who(rnd); return [a, re(() => { const b = who(rnd); return b === a ? undefined : b; })]; };

// ======================= the extra hard questions =======================
/** 17.1.1: two kinds of hops on the same way. */
const hops: Maker = (rnd) => {
  const { n, a, b, W, x, y } = re(() => { const n = int(rnd, 3, 9), a = int(rnd, 2, n - 1), b = int(rnd, 2, n - 1), W = int(rnd, 2, 14), x = (W * n) / a, y = (W * n) / b; return a > b && gcd(a, n) === 1 && gcd(b, n) === 1 && Number.isInteger(x) && Number.isInteger(y) && y < 60 ? { n, a, b, W, x, y } : undefined; }), [A, B] = two(rnd);
  return wn(rnd, L, `A path is ${W} units long. ${A}'s toy frog hops ${a}/${n} of a unit each time, and ${B}'s toy frog hops ${b}/${n} of a unit each time. How many more hops does ${B}'s frog need for the whole path?`, y - x, [
    [x, `That is all the hops of ${A}'s frog.`], [y, `That is all the hops of ${B}'s frog.`], [x + y, "These are the hops of both frogs together. Subtract."], [a - b, "That compares one hop only."], [W * (a - b), `Count the hops of each frog first: ${W} ${D} ${a}/${n} and ${W} ${D} ${b}/${n}.`], [W * n, `That counts the parts of 1/${n} on the path.`],
  ], `${A}'s frog: ${W} ${D} ${a}/${n} = ${x} hops. ${B}'s frog: ${W} ${D} ${b}/${n} = ${y} hops. ${y} ${M} ${x} = ${y - x}.`, { u: 1 });
};
/** 17.1.2: what is left, how many, and how much money. */
const presents: Maker = (rnd) => {
  const { n, k, u, w, q, p } = re(() => { const n = int(rnd, 3, 8), k = int(rnd, 2, n - 1), w = int(rnd, 4, 21), u = int(rnd, 2, 9), q = (w * n) / k; return gcd(k, n) === 1 && Number.isInteger(q) && q < 40 && u !== w ? { n, k, u, w, q, p: int(rnd, 2, 6) } : undefined; }), P = who(rnd);
  return wn(rnd, L, `${P} has ${w + u} rolls of ribbon and uses ${u} of them for a banner. The rest is for presents. One present needs ${k}/${n} of a roll, and ${P} earns $${p} for each present. How many dollars does ${P} earn?`, q * p, [
    [q, `That is the number of presents. Each one earns $${p}.`], [w * p, `That would be 1 roll for each present.`], [w * n * p, `That divides by 1/${n}, not by ${k}/${n}.`], [Math.round(((w + u) * n) / k) * p, `The ${u} rolls for the banner are gone.`], [Math.round((w * k) / n) * p, `That multiplies by ${k}/${n}. Divide by it.`],
  ], `${w + u} ${M} ${u} = ${w} rolls are left. ${w} ${D} ${k}/${n} = ${w} ${X} ${n}/${k} = ${q} presents, and ${q} ${X} $${p} = $${cm(q * p)}.`, { u: p });
};
/** 17.1.3: a number beside its reciprocal. */
const both: Maker = (rnd) => {
  const [a, b] = re(() => { const a = int(rnd, 2, 9), b = int(rnd, 3, 11); return a < b && gcd(a, b) === 1 && a * b < 80 ? [a, b] : undefined; }), sum = rnd() < 0.5, d = a * b, r: R = sum ? [b * b + a * a, d] : [b * b - a * a, d];
  return ans(L, `When you multiply a number by ${a}/${b}, you get 1. ${sum ? `What do you get when you add the number and ${a}/${b}?` : `How much larger is the number than ${a}/${b}?`}${SF(rnd)}`, r, [
    [[b, a], `That is the number itself. ${sum ? "Add" : "Subtract"} ${a}/${b}.`], [[1, 1], "That is the product of the two numbers."], ...(sum ? [[[2 * b, a], `That adds the number to itself. Add ${a}/${b}.`] as [R, string]] : []), [sum ? [b * b - a * a, d] : [b * b + a * a, d], sum ? "That is the difference, not the sum." : "That is the sum, not the difference."], [sum ? [a + b, a + b + 1] : [b - a, a], "Write both fractions with the same denominator first."], [sum ? [b * b + a * a + 1, d] : [b * b - a * a + 1, d], `That is 1/${d} too much.`],
  ], `The number is the reciprocal, ${b}/${a}. With the denominator ${d}: ${b * b}/${d} ${sum ? "+" : M} ${a * a}/${d} = ${r[0]}/${d}${S(r) === `${r[0]}/${d}` ? "" : ` = ${S(r)}`}.`);
};
/** an integer with a true minus sign */
const Z = (n: number) => (n < 0 ? `−${-n}` : cm(n));
/** 17.2.1: a point nearer to one end. */
const nearer: Maker = (rnd) => {
  const { a, b, k, e, c } = re(() => { const k = int(rnd, 2, 4), e = int(rnd, 4, 19), a = -int(rnd, 6, 48), b = a + (k + 1) * e, toA = rnd() < 0.5; return b > 2 && b < 50 ? { a, b, k, e, c: toA ? a + e : b - e } : undefined; }), A = c === a + e, [N, O] = A ? ["A", "B"] : ["B", "A"], w = b - a, T = ["twice", "3 times", "4 times"][k - 2];
  return iz(rnd, `On a number line, point A is at ${Z(a)} and point B is at ${Z(b)}. Point C is between them. It is ${T} as far from ${O} as from ${N}. At which integer is point C?`, c, [
    [A ? b - e : a + e, `That point is nearer to ${O}. C must be nearer to ${N}.`], [-c, "That is on the other side of 0."], [(a + b) / 2, "That is halfway. C is nearer to one of the points."], [e, `That is the distance from ${N} to C, not the place.`], [A ? a + Math.floor(w / k) : b - Math.floor(w / k), `There are ${k} + 1 equal parts between A and B, not ${k}.`],
  ].filter(([v]) => Number.isInteger(v)) as [number, string][], `From A to B it is ${-a} + ${b} = ${w} units. That is ${k + 1} equal parts of ${w} ${D} ${k + 1} = ${e}. Go ${e} units from ${N}: C is at ${Z(c)}.`, (k) => [c + k, `That is ${Math.abs(k)} too far to the ${k > 0 ? "right" : "left"}.`]);
};
/** 17.2.2: two opposites that are d units apart, and a walk from one of them. */
const apart: Maker = (rnd) => {
  const h = int(rnd, 6, 60), j = re(() => { const j = int(rnd, 3, 25); return j !== h && j !== 2 * h ? j : undefined; }), neg = rnd() < 0.6, right = rnd() < 0.5, s = neg ? -h : h, r = s + (right ? j : -j);
  return iz(rnd, `Two opposite integers are ${2 * h} units apart on a number line. Start at the ${neg ? "negative" : "positive"} one and go ${j} units to the ${right ? "right" : "left"}. ${form(rnd, "Where are you?", "At which integer do you stop?")}`, r, [
    [s, `That is the ${neg ? "negative" : "positive"} integer. Now go ${j} units.`], [s - (right ? j : -j), `That goes to the ${right ? "left" : "right"}.`], [2 * s + (right ? j : -j), `The two are ${2 * h} units apart, so each one is only half as far from 0.`], [-s + (right ? j : -j), `That starts at the ${neg ? "positive" : "negative"} integer.`], [-r, "That is on the other side of 0."],
  ], `Opposites are equally far from 0: ${2 * h} ${D} 2 = ${h}. Start at ${Z(s)} and go ${j} units to the ${right ? "right" : "left"}: ${Z(r)}.`, (k) => [r + k, `That is ${Math.abs(k)} too far to the ${k > 0 ? "right" : "left"}.`]);
};
/** 17.2.3: first find the temperatures, then put the towns in order. */
const towns: Maker = (rnd) => {
  const { a, b, c, d, l } = re(() => { const a = -int(rnd, 3, 15), b = int(rnd, 4, 19), c = int(rnd, 5, 24), v = [a, a - b, a - b + c], d = int(rnd, 3, 20), l = [...v, -d]; return new Set(l).size === 4 && Math.min(...l) > -35 && a - b + c !== 0 ? { a, b, c, d, l } : undefined; }), T = sh(rnd, ["Oakville", "Pineville", "Lakeside", "Riverton"]), up = rnd() < 0.5, by = (v: number[], u: boolean) => [0, 1, 2, 3].sort((i, j) => (u ? v[i] - v[j] : v[j] - v[i])).map((i) => T[i]).join(", ");
  const w: TCand[] = [[by(l, !up), `That is from ${up ? "warmest to coldest" : "coldest to warmest"}.`], [by([a, a + b, a + b + c, -d], up), `${T[1]} is colder than ${T[0]}, so go down from ${Z(a)}.`], [by([a, a - b, a - b - c, -d], up), `${T[2]} is warmer than ${T[1]}, so go up.`], [by([a, a - b, a + c, -d], up), `${T[2]} is compared with ${T[1]}, not with ${T[0]}.`], [by(l.map(Math.abs), up), "Look at the signs, too. Farther below 0 is colder."], [by([a, a - b, a - b + c, d], up), `${T[3]} is below 0.`], [by([-a, a - b, a - b + c, -d], up), `${T[0]} is below 0.`]];
  const r = by(l, up);
  return tt(rnd, L, `In ${T[0]} it is ${Z(a)} degrees. ${T[1]} is ${b} degrees colder than ${T[0]}. ${T[2]} is ${c} degrees warmer than ${T[1]}. In ${T[3]} it is ${Z(-d)} degrees. Put the towns in order from ${up ? "coldest to warmest" : "warmest to coldest"}.`, r, w.filter(([o], i) => o !== r && w.findIndex(([x]) => x === o) === i), `${T[1]}: ${Z(l[1])}. ${T[2]}: ${Z(l[2])}. In order: ${[...l].sort((x, y) => (up ? x - y : y - x)).map(Z).join(", ")}.`, {});
};
/** 17.2.4: back to the start. */
const start: Maker = (rnd) => {
  const { a, b, e, s } = re(() => { const s = int(rnd, -14, 9), a = int(rnd, 3, 20), b = int(rnd, 3, 20), e = s - a + b; return s && e && Math.abs(e) < 15 && a !== b && s !== a && e !== b && s > -15 && s - a > -25 ? { a, b, e, s } : undefined; }), t = rnd() < 0.5, one = t ? "degree" : "floor";
  return iz(rnd, t ? `During the night the temperature falls ${a} degrees. In the morning it rises ${b} degrees. Now it is ${Z(e)} degrees. What was the temperature, in degrees, before the night?` : `An elevator goes down ${a} floors, and then it goes up ${b} floors. Now it is at floor ${Z(e)}. At which floor did it start?`, s, [
    [e - a + b, `That does the same changes again. Go back: the opposite changes.`], [e - b, `Going back, there is one more change: ${a} up again.`], [e + a, `Going back, there is one more change: ${b} down again.`], [-s, "That is on the other side of 0."], [e + a + b, `It went up ${b} at the end, so go ${b} down on your way back.`], [b - a, "That is the change, not the start."],
  ], `Go back from ${Z(e)}: first ${b} down to ${Z(e - b)}, and then ${a} up to ${Z(s)}.`, zn(s, one));
};
/** 17.3.1: around a rectangle, from two corners. */
const rect: Maker = (rnd) => {
  const { a, c, w, h } = re(() => { const a = [-int(rnd, 2, 12), int(rnd, 2, 12)], c = [int(rnd, 2, 12), -int(rnd, 2, 12)], w = c[0] - a[0], h = a[1] - c[1]; return w !== h && Math.abs(a[0]) !== c[0] && a[1] !== -c[1] ? { a, c, w, h } : undefined; }), ar = rnd() < 0.5, o = (p: number[]) => `(${Z(p[0])},${NB}${Z(p[1])})`, x = Math.abs(c[0] + a[0]), y = Math.abs(a[1] + c[1]), flip = rnd() < 0.5, [P, Q] = flip ? [[c[0], a[1]], [a[0], c[1]]] : [a, c];
  return wn(rnd, L, `The sides of a rectangle go across and up. Two opposite corners are ${o(P)} and ${o(Q)}. ${ar ? "What is its area, in square units?" : "How many units is it all the way around?"}`, ar ? w * h : 2 * (w + h), [
    [ar ? 2 * (w + h) : w * h, ar ? "That is the way around, not the area." : "That is the area, not the way around."], [ar ? x * y : 2 * (x + y), "The corners are on different sides of 0. Add the two distances."], [w + h, ar ? "Multiply the two sides; do not add them." : "These are only 2 of the 4 sides."], [ar ? w * y : 2 * (w + y), `From ${Z(a[1])} to ${Z(c[1])} you pass 0, so add: ${a[1]} + ${-c[1]}.`], [ar ? x * h : 2 * (x + h), `From ${Z(a[0])} to ${Z(c[0])} you pass 0, so add: ${-a[0]} + ${c[0]}.`],
  ], `Across: ${-a[0]} + ${c[0]} = ${w} units. Up: ${-c[1]} + ${a[1]} = ${h} units. ${ar ? `${w} ${X} ${h} = ${w * h}` : `2 ${X} ${w} + 2 ${X} ${h} = ${2 * (w + h)}`}.`, { u: 2 });
};
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", up = (n: number) => String(n).split("").map((d) => SUP[Number(d)]).join("");
/** 17.4.1: a number that is a power itself. */
const hidden: Maker = (rnd) => {
  const { b, j, k } = re(() => { const b = pick(rnd, [2, 2, 2, 3, 3, 4, 5, 10]), j = int(rnd, 2, b === 2 ? 5 : b === 10 ? 4 : 3), k = int(rnd, 3, 12); return b ** j <= 10000 && j !== k ? { b, j, k } : undefined; }), v = b ** j, first = rnd() < 0.5, p = (k: number, x = b) => `${cm(x)}${up(k)}`;
  const c: TCand[] = [[p(j * k), "Count the factors together: add them, do not multiply."], [p(k + 1), `${cm(v)} is not one factor ${b}. It is ${p(j)}.`], [p(j + k + 1), "That is one factor too many."], [p(k, b * v), "Two different bases do not become one base like this."], [p(j + k, 2 * b), "The base stays the same. Only the number of factors grows."], [p(j + k - 1), "That is one factor too few."]], r = p(j + k);
  return tt(rnd, L, ((e) => form(rnd, `Write this product as one power of ${b}: ${e}.`, `Which power of ${b} is equal to ${e}?`))(first ? `${cm(v)} ${X} ${p(k)}` : `${p(k)} ${X} ${cm(v)}`), r, c.filter(([o], i) => o !== r && c.findIndex(([x]) => x === o) === i), `${cm(v)} = ${Array.from({ length: j }, () => b).join(` ${X} `)} = ${p(j)}. So there are ${j} + ${k} = ${j + k} factors: ${r}.`, {});
};
/** 17.4.2: the square of a sum and the sum of the squares. */
const squares: Maker = (rnd) => {
  const [a, b] = re(() => { const a = int(rnd, 2, 15), b = int(rnd, 2, 12); return a !== b && a + b < 21 && a * b > 5 ? [a, b] : undefined; }), s = a + b, v = a * a + b * b, r = 2 * a * b;
  return wn(rnd, L, `How much larger is (${a} + ${b})² than ${a}² + ${b}²?`, r, [
    [0, "They are not equal. Work out both values."], [s * s, `That is (${a} + ${b})². Now take away ${a}² + ${b}².`], [v, `That is ${a}² + ${b}². Compare it with (${a} + ${b})².`], [s * s + v, "Subtract the two values; do not add them."], [a * b, "That is half of the difference."], [Math.abs(v - 2 * s), `${s}² means ${s} ${X} ${s}, not 2 ${X} ${s}.`],
  ], `(${a} + ${b})² = ${s}² = ${s * s}. ${a}² + ${b}² = ${a * a} + ${b * b} = ${v}. ${s * s} ${M} ${v} = ${r}.`, { u: 2 });
};
/** 17.4.3: undo two steps, then find the exponent. */
const undo: Maker = (rnd) => {
  const { b, k, f, c, m } = re(() => { const b = pick(rnd, [2, 2, 3, 3, 4, 5, 10]), k = int(rnd, 2, b === 2 ? 7 : b === 3 ? 5 : b === 10 ? 5 : 4), f = int(rnd, 2, 9), c = int(rnd, 3, 40), m = rnd() < 0.35; return f !== b && f * b ** k > c ? { b, k, f, c, m } : undefined; }), p = b ** k, V = f * p + (m ? -c : c);
  return wn(rnd, L, `${f} ${X} ${b}ⁿ ${m ? M : "+"} ${c} = ${cm(V)}. ${form(rnd, "Which number is n?", "What is the exponent n?")}`, k, [
    [p < 1000 ? p : 0, `That is the power ${b}ⁿ, not the exponent.`], [p / b === k || p / b > 1000 ? 0 : p / b, `Do not divide only once. Count how often ${b} is a factor.`], [b, "That is the base."], [f, `That is the number in front of the power.`],
  ].filter(([v]) => v) as [number, string][], `${cm(V)} ${m ? "+" : M} ${c} = ${cm(f * p)}. ${cm(f * p)} ${D} ${f} = ${cm(p)}, and ${cm(p)} = ${Array.from({ length: k }, () => b).join(` ${X} `)}. So n is ${k}.`, { u: 1 });
};
/** 17.5.1: one x, two equations. */
const shared: Maker = (rnd) => {
  const { x, a, b, d, m } = re(() => { const x = int(rnd, 3, 12), a = int(rnd, 2, 7), b = int(rnd, 3, 25), d = int(rnd, 3, 9), m = d * x - a * x - b; return d > a && m > 1 && m !== b && m !== x ? { x, a, b, d, m } : undefined; }), n = a * x + b;
  return wn(rnd, L, `x = ${x} satisfies both equations: ${a}x + ${b} = n and ${d}x ${M} m = n. The letter n is the same number in both. Which number is m?`, m, [
    [n, "That is n. Now find m in the second equation."], [d * x, `That is ${d}x. Which number must you take away to get n?`], [d * x + n, "Subtract n; do not add it."], [Math.abs(d * x - a * x), `The ${b} is missing in the first equation.`], [d * x - a * x + b, `In the first equation you add ${b}. So n is larger.`], [Math.abs(Number(`${d}${x}`) - n), `${d}x means ${d} ${X} ${x}, not ${d}${x}.`],
  ], `First find n: ${a} ${X} ${x} + ${b} = ${n}. Then ${d} ${X} ${x} = ${d * x}, and ${d * x} ${M} m = ${n}. So m = ${d * x} ${M} ${n} = ${m}.`, { u: 1 });
};
/** 17.5.2: find x first, then use it. */
const chain: Maker = (rnd) => {
  const { x, a, b, k, y } = re(() => { const x = int(rnd, 4, 25), a = int(rnd, 2, 9), b = int(rnd, 3, 40), k = int(rnd, 2, 5), y = int(rnd, 3, 40); return a * x > b && y !== x && k !== a && y !== k * x ? { x, a, b, k, y } : undefined; }), m = rnd() < 0.4, V = m ? a * x - b : a * x + b, W = k * x + y;
  return wn(rnd, L, `The same number x satisfies ${a}x ${m ? M : "+"} ${b} = ${V} and ${k}x + y = ${W}. ${form(rnd, "Which number is y?", "What is the value of y?")}`, y, [
    [x, "That is x. Put it into the second equation."], [k * x, `That is ${k}x. Which number is missing up to ${W}?`], [W - x, `The second equation has ${k}x, not only x.`], [W + k * x, `Subtract ${k * x}; do not add it.`], [W, "That is the whole right side."], [Math.abs(W - a * x), `That uses ${a}x, not ${k}x.`],
  ], `${V} ${m ? "+" : M} ${b} = ${a * x}, and ${a * x} ${D} ${a} = ${x}, so x is ${x}. Then ${k} ${X} ${x} = ${k * x}, and ${W} ${M} ${k * x} = ${y}.`, { u: 1 });
};
/** a ratio in simplest form: "3 to 5" or "3:5" */
const rat = (a: number, b: number, dots: boolean) => { const g = gcd(a, b); return dots ? `${a / g}:${b / g}` : `${a / g} to ${b / g}`; };
/** 17.6.1: the ratio after a change. */
const change: Maker = (rnd) => re(() => {
  const a = int(rnd, 6, 40), b = int(rnd, 6, 40), d = int(rnd, 2, 18), more = rnd() < 0.5, A = more ? a + d : a - d, g = gcd(A, b), dots = rnd() < 0.5; if (A < 2 || g < 2 || A === b || a === b || A / g > 12 || b / g > 12) return undefined;
  const [x, y, w] = pick(rnd, [["red", "blue", "beads"], ["green", "yellow", "marbles"], ["black", "white", "buttons"]]), f = (p: number, q: number) => rat(p, q, dots), r = f(A, b);
  const c = ([[b, A, `That is the ratio of ${y} to ${x}.`], [a, b, `That is the ratio before the change.`], [A, A + b, `That compares the ${x} ${w} with all of them.`], [more ? a - d : a + d, b, `The ${x} ${w} get ${more ? "more, not fewer" : "fewer, not more"}.`], [A, more ? b + d : b - d, `Only the number of ${x} ${w} changes.`], [A / g + 1, b / g, "The first number is 1 too great."], [A / g, b / g + 1, "The second number is 1 too great."]] as [number, number, string][]).filter(([p, q]) => p > 0 && q > 0).map(([p, q, t]): TCand => [f(p, q), t]).filter(([o], i, l) => o !== r && l.findIndex(([z]) => z === o) === i);
  return tt(rnd, L, `A box has ${a} ${x} ${w} and ${b} ${y} ${w}. ${who(rnd)} ${more ? `puts in ${d} more` : `takes out ${d} of the`} ${x} ${w}. What is the ratio of ${x} to ${y} ${w} now, in simplest form?`, r, c, `Now there are ${a} ${more ? "+" : M} ${d} = ${A} ${x} ${w}. Divide ${A} and ${b} by ${g}: ${r}.`, {});
});
/** 17.6.2: from the difference to equal shares. */
const equal: Maker = (rnd) => {
  const { a, b, e } = re(() => { const a = int(rnd, 2, 9), b = int(rnd, 2, 9), e = int(rnd, 3, 15); return a < b && gcd(a, b) === 1 && ((a + b) * e) % 2 === 0 && b - a > 1 ? { a, b, e } : undefined; }), [A, B] = two(rnd), d = (b - a) * e, r = ((a + b) * e) / 2, w = pick(rnd, ["stickers", "cards", "shells", "marbles"]);
  return wn(rnd, L, `The ratio of ${A}'s ${w} to ${B}'s ${w} is ${a}:${b}. ${B} has ${d} more than ${A}. They put all the ${w} together and share them equally. How many does each of them get?`, r, [
    [2 * r, "That is all of them together. Share them between two."], [a * e, `That is how many ${A} had before.`], [b * e, `That is how many ${B} had before.`], [((a + b) * d) / 2, `The ${d} more are ${b - a} boxes, not one.`], [d / 2, `That is how many ${B} gives to ${A}.`], [e, "That is only one box of a tape diagram."],
  ], `${B} has ${b} ${M} ${a} = ${b - a} boxes more, so one box is ${d} ${D} ${b - a} = ${e}. All ${a + b} boxes are ${a + b} ${X} ${e} = ${2 * r}, and ${2 * r} ${D} 2 = ${r}.`, { u: 1 });
};
const km = () => (sys.us ? "miles" : "kilometers");
/** 17.7.1: hours and minutes. */
const speed: Maker = (rnd) => {
  const { m, h, n, v, d } = re(() => { const m = pick(rnd, [15, 20, 30, 45, 40]), h = int(rnd, 1, 3), g = gcd(m, 60), n = (h * 60 + m) / g, v = sys.us ? int(rnd, 32, 68) : int(rnd, 52, 112), d = (v * (h * 60 + m)) / 60; return Number.isInteger(d) && v % 10 ? { m, h, n, v, d } : undefined; }), g = gcd(m, 60), one = d / n, T = pick(rnd, ["bus", "train", "car"]);
  return wn(rnd, L, `A ${T} goes ${cm(d)} ${km()} in ${h} hour${h > 1 ? "s" : ""} and ${m} minutes at a steady speed. How many ${km()} does it go in 1 hour?`, v, [
    [Math.round(d / (h + 1)), `${m} minutes are not a whole hour.`], [Math.round(d / h), `The ${m} minutes are missing.`], [one, `That is the way in ${g} minutes only.`], [Math.round(d / Number(`${h}.${m / 10}`)), `${m} minutes are ${S([m, 60])} of an hour, not 0.${m % 10 ? m : m / 10}.`], [d - m, `Do not subtract the minutes. Divide the way.`], [v + 10, "That is 10 too much."],
  ], `1 hour is ${60 / g} times ${g} minutes, and ${h} hour${h > 1 ? "s" : ""} and ${m} minutes are ${n} times ${g} minutes. ${cm(d)} ${D} ${n} = ${one}, and ${60 / g} ${X} ${one} = ${v}.`, { u: 2 });
};
/** 17.7.2: the faster one starts later. */
const catchUp: Maker = (rnd) => {
  const { v, w, s, t } = re(() => { const v = sys.us ? int(rnd, 24, 52) : int(rnd, 42, 84), w = sys.us ? int(rnd, 40, 68) : int(rnd, 60, 112), s = int(rnd, 1, 4), t = (v * s) / (w - v); return w > v + 3 && Number.isInteger(t) && t > 1 && t < 12 && t !== s ? { v, w, s, t } : undefined; }), d = w - v, a = v * s;
  return wn(rnd, L, `A truck drives at ${v} ${km()} per hour. ${s === 1 ? "One hour" : `${["Two", "Three", "Four"][s - 2]} hours`} later, a car starts at the same place and follows it at ${w} ${km()} per hour. How many hours does the car need to catch up with the truck?`, t, [
    [d, `That is how many ${km()} the car comes closer in 1 hour.`], [s, `That is how much later the car starts.`], [t + s, `That is the time of the truck. The car starts ${s} hour${s > 1 ? "s" : ""} later.`], [Math.round(a / w), `The truck does not wait. It drives on.`], [Math.round(a / (v + w)) || 1, `They drive the same way, so subtract the two speeds.`],
  ], `The truck is ${v} ${X} ${s} = ${a} ${km()} ahead. Each hour the car comes ${w} ${M} ${v} = ${d} ${km()} closer. ${a} ${D} ${d} = ${t}.`, { u: 1 });
};
const HD: [string, string, string, string][] = [["Eggs", "Cakes", "eggs", "cakes"], ["Cats", "Dogs", "cats", "dogs"], ["Cars", "Vans", "cars", "vans"], ["Girls", "Boys", "girls", "boys"], ["Roses", "Tulips", "roses", "tulips"]];
const PLACE: Record<string, string> = { Eggs: "a bakery", Cats: "a pet shelter", Cars: "a parking lot", Girls: "a sports club", Roses: "a garden" };
/** two whole numbers without a common factor */
const co = (rnd: Rnd, lo: number, hi: number): [number, number] => re(() => { const a = int(rnd, lo, hi), b = int(rnd, lo, hi); return a !== b && gcd(a, b) === 1 ? [a, b] : undefined; });
/** 17.7.3: a column from its difference. */
const differ: Maker = (rnd) => {
  const { a, b, m, l } = re(() => { const [a, b] = co(rnd, 2, 12), m = int(rnd, 6, 15), l = sh(rnd, [2, 3, 4, 5]).slice(0, 2).sort((x, y) => x - y); return Math.abs(a - b) > 1 ? { a, b, m, l } : undefined; }), [A, B, x, y] = pick(rnd, HD), d = Math.abs(a - b), big = a > b ? x : y, small = a > b ? y : x, one = rnd() < 0.5, r = (one ? a : b) * m, [f, g] = [l[0], l[1]];
  return wn(rnd, L, `This ratio table is about ${PLACE[A]}. On another day there are ${d * m} more ${big} than ${small}, and the ratio is the same. How many ${one ? x : y} are there on that day?`, r, [
    [(one ? b : a) * m, `That is the number of ${one ? y : x}.`], [d * m, `That is the difference, not the number of ${one ? x : y}.`], [(one ? a : b) * d * m, `Find out first how many times the first column fits.`], [(one ? a : b) * l[1] + d * m, "A ratio table multiplies. Do not add."], [(a + b) * m, "That is both of them together."], [(one ? a : b) * (m - 1), "That is one time too few."],
  ], `In simplest form the ratio is ${a}:${b}, with a difference of ${d}. ${d * m} ${D} ${d} = ${m}, and ${m} ${X} ${one ? a : b} = ${r}.`, { u: one ? a : b, pic: { kind: "rtab", heads: [A, B], rows: [[a * f, a * g], [b * f, b * g]] } });
};
const pc = (v: number) => `${v}%`;
/** 17.8.1: a part of the white squares. */
const paint: Maker = (rnd) => {
  const { k, n, r } = re(() => { const k = int(rnd, 12, 76), n = int(rnd, 2, 5), e = (100 - k) / n; return Number.isInteger(e) && e > 3 && k !== e ? { k, n, r: k + e } : undefined; }), white = rnd() < 0.4, e = r - k, T = ["half", "one third", "one fourth", "one fifth"][n - 2], a = white ? 100 - r : r, P = who(rnd);
  return bq(rnd, L, `${P} paints ${T} of the white squares blue, too. What percent of all the squares are ${white ? "still white" : "blue"} then?`, a, pc, ([
    [white ? r : 100 - r, white ? "That is the blue part." : "That is the part that stays white."], [e, "These are only the new blue squares."], [white ? 100 - k : k, `That is before ${P} paints.`], [white ? Math.round(100 - k - 100 / n) : Math.round(k + 100 / n), `Take ${T} of the white squares, not of all 100.`], [Math.round(white ? 100 - k - k / n : k + k / n), `Take ${T} of the white squares, not of the blue ones.`],
  ] as [number, string][]).filter(([v]) => v > 0 && v <= 100), `100 ${M} ${k} = ${100 - k} squares are white. ${100 - k} ${D} ${n} = ${e} of them get blue. ${white ? `${100 - k} ${M} ${e} = ${a}` : `${k} + ${e} = ${a}`}.`, beside(a, 1, pc), { kind: "dgrid", n: 100, ks: [k] });
};
/** 17.8.2: from one percent to another percent of the same number. */
const other: Maker = (rnd) => {
  const P: [number, number][] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]], nm = ([k, n]: [number, number]) => (n === 3 ? `${33 * k} ${k}/3%` : `${(100 * k) / n}%`);
  const { a, b, W } = re(() => { const a = pick(rnd, P), b = pick(rnd, P), W = int(rnd, 4, 60) * 10; return a[1] !== b[1] && (a[0] * W) % a[1] === 0 && (b[0] * W) % b[1] === 0 && (a[0] * W) / a[1] > 5 ? { a, b, W } : undefined; }), v = (a[0] * W) / a[1], r = (b[0] * W) / b[1];
  return wn(rnd, L, `${nm(a)} of a number is ${v}. ${form(rnd, `How much is ${nm(b)} of the same number?`, `What is ${nm(b)} of this number?`)}`, r, [
    [W, "That is the whole number, 100%."], [Math.round((b[0] * v) / b[1]), `That takes ${nm(b)} of ${v}. First find the whole number.`], [W - r, `That is the rest of the number, without ${nm(b)}.`], [W / b[1], `That is only ${nm([1, b[1]])} of the number.`], [v / a[0], `That is only ${nm([1, a[1]])} of the number.`], [Math.abs(r - v), "That is the difference of the two parts."],
  ], `${nm(a)} is ${a[0]} of ${a[1]} equal parts. ${a[0] > 1 ? `One part is ${v} ${D} ${a[0]} = ${v / a[0]}, so` : "So"} the number is ${a[1]} ${X} ${v / a[0]} = ${W}. ${nm(b)} is ${b[0]} of ${b[1]} equal parts: ${b[0] > 1 ? `${b[0]} ${X} ${W / b[1]}` : `${W} ${D} ${b[1]}`} = ${r}.`, { u: 1 });
};
/** 17.8.3: a fraction of the grid, then a fraction of the rest. */
const rest: Maker = (rnd) => {
  const { a, b, p, q } = re(() => { const a = F(rnd, [4, 5, 10, 20, 25], 1), b = F(rnd, [2, 3, 4, 5], 1), p = (100 * a[0]) / a[1], q = ((100 - p) * b[0]) / b[1]; return p < 81 && Number.isInteger(q) && q > 2 && 100 - p - q > 2 && p !== q ? { a, b, p, q } : undefined; }), A = `${a[0]}/${a[1]}`, B = `${b[0]}/${b[1]}`, s = (100 * b[0]) / b[1], r = 100 - p - q;
  return bq(rnd, L, `On a grid of 100 squares, ${A} of the squares are blue. ${B} of the other squares are green. The rest are white. What percent of the grid is white?`, r, pc, ([
    [100 - p - Math.round(s), `Take ${B} of the other squares, not of all 100.`], [100 - p, "The green squares are still missing."], [q, "That is the green part."], [p + q, "That is the blue part and the green part together."], [p, "That is the blue part."], [Math.round((p * (b[1] - b[0])) / b[1]), `Take ${B} of the other squares, not of the blue ones.`],
  ] as [number, string][]).filter(([v]) => v > 0), `${A} is ${p}%, so ${100 - p} squares are left. ${B} of ${100 - p} is ${q}, and ${100 - p} ${M} ${q} = ${r}.`, beside(r, 1, pc));
};
const dec = (p: number) => (p % 10 ? `0.${String(p).padStart(2, "0")}` : `0.${p / 10}`);
/** 17.9.1: exactly in the middle. */
const middle: Maker = (rnd) => {
  const { f, p, q } = re(() => { const f = F(rnd, [4, 5, 10, 20, 25, 50], 1), p = (100 * f[0]) / f[1], q = int(rnd, 4, 96); return q !== p && (p + q) % 2 === 0 && Math.abs(p - q) > 5 ? { f, p, q } : undefined; }), A = `${f[0]}/${f[1]}`, r = (p + q) / 2, sw = rnd() < 0.5;
  return bq(rnd, L, `Which percent is exactly in the middle between ${sw ? `${dec(q)} and ${A}` : `${A} and ${dec(q)}`}?`, r, pc, ([
    [p + q, "That is the sum. Share it in two equal parts."], [Math.abs(p - q), `That is the distance between the two numbers.`], [Math.abs(p - q) / 2, "That is half of the distance. Add it to the smaller number."], [p, `That is ${A} itself.`], [q, `That is ${dec(q)} itself.`], [Math.round((f[0] + q) / 2), `${A} is ${p}%, not ${f[0]}%.`],
  ] as [number, string][]).filter(([v]) => v > 0), `${A} = ${p}% and ${dec(q)} = ${q}%. ${p} + ${q} = ${p + q}, and ${p + q} ${D} 2 = ${r}.`, beside(r, 1, pc));
};
/** 17.9.2: how many are left over. */
const others: Maker = (rnd) => {
  const { N, p, f, q, r } = re(() => { const N = int(rnd, 3, 30) * 20, p = 5 * int(rnd, 2, 12), f = F(rnd, [4, 5, 10], 1), q = (100 * f[0]) / f[1], r = (N * (100 - p - q)) / 100; return p !== 50 && p !== q && 100 - p - q > 4 && Number.isInteger(r) && Number.isInteger((N * p) / 100) && Number.isInteger((N * q) / 100) ? { N, p, f, q, r } : undefined; }), A = `${f[0]}/${f[1]}`, i = int(rnd, 0, 2), x = 100 - p - q;
  return wn(rnd, L, [`A school has ${N} students. ${p}% of them walk to school, and ${A} of them ride a bike. All the others take the bus. How many students take the bus?`, `A farmer plants ${N} trees. ${p}% of them are apple trees, and ${A} of them are pear trees. All the others are cherry trees. How many cherry trees are there?`, `A library buys ${N} books. ${p}% of them are novels, and ${A} of them are comics. All the others are about nature. How many books are about nature?`][i], r, [
    [x, `${x} is the percent, not the number.`], [N - r, "That is the number of the first two groups together."], [(N * (100 - p)) / 100, `The ${A} are still missing.`], [(N * (100 - q)) / 100, `The ${p}% are still missing.`], [(N * p) / 100, "That is the first group."], [(N * q) / 100, "That is the second group."],
  ], `${A} = ${q}%. 100 ${M} ${p} ${M} ${q} = ${x}, so the others are ${x}%. ${x}% of ${N} is ${r}.`, { u: 1 });
};
/** 17.10.1: the base is some times the height. */
const timesH: Maker = (rnd) => {
  const { k, h, A } = re(() => { const k = int(rnd, 2, 6), h = int(rnd, 3, 12); return k !== h ? { k, h, A: k * h * h } : undefined; }), base = rnd() < 0.6, r = base ? k * h : h, T = ["twice", "3 times", "4 times", "5 times", "6 times"][k - 2];
  return wn(rnd, L, `The area of a parallelogram is ${A} square units. Its base is ${T} as long as its height. How many units long is its ${base ? "base" : "height"}?`, r, [
    [base ? h : k * h, `That is the ${base ? "height" : "base"}.`], [A / k, `That is the height times itself. Which number times itself is ${A / k}?`], [Math.round(A / (k + 1)), "The area is base times height, not base plus height."], [Math.round(A / 2 / k), `Do not divide by 2. Which number times itself is ${A / k}?`], [k, `${k} tells how many times as long, not the length.`],
  ], `The base is ${k} heights, so the area is ${k} ${X} height ${X} height. ${A} ${D} ${k} = ${A / k}, and ${h} ${X} ${h} = ${A / k}. The height is ${h}, and the base is ${k} ${X} ${h} = ${k * h}.`, { u: 1 });
};
/** 17.10.2: a wall with a door. */
const wall: Maker = (rnd) => {
  const us = sys.us, { b, h, w, l, c, n } = re(() => { const b = us ? int(rnd, 18, 40) : int(rnd, 7, 16), h = us ? int(rnd, 9, 14) : int(rnd, 4, 8), w = us ? int(rnd, 3, 6) : int(rnd, 2, 3), l = us ? 7 : 3, a = b * h - w * l, c = pick(rnd, us ? [25, 30, 35, 40, 45] : [6, 7, 8, 9, 11, 12]), n = a / c; return Number.isInteger(n) && n > 2 && n < 21 && h > l ? { b, h, w, l, c, n } : undefined; }), u = us ? "feet" : "meters", a = b * h, d = w * l;
  return wn(rnd, L, `A stage wall is a parallelogram with a base of ${b} ${u} and a height of ${h} ${u}. It has a door of ${w} ${u} by ${l} ${u}, and the door is not painted. One can of paint is enough for ${c} square ${u}. How many cans do you need for the wall?`, n, [
    [a - d, `That is the area in square ${u}. One can is enough for ${c} of them.`], [Math.round(a / c) === n ? n + 1 : Math.round(a / c), "Take away the door first."], [Math.round((a + d) / c), "The door is not painted: subtract it."], [Math.round((b + h) / c) || 1, `Multiply the base and the height; do not add them.`], [Math.round((a * 2 - d) / c), "That is enough for two walls."], [c, `That is how many square ${u} one can is enough for.`],
  ], `The whole shape: ${b} ${X} ${h} = ${a} square ${u}. The door: ${w} ${X} ${l} = ${d} square ${u}. ${a} ${M} ${d} = ${a - d}, and ${a - d} ${D} ${c} = ${n} cans.`, { u: 1 });
};
export const EXTRA17 = { dm: hops, fw: presents, rc: both, gi: nearer, oi: apart, co: towns, ui: start, cp: rect, ue: hidden, ep: squares, mp: undo, dx: shared, wx: chain, wr: change, td: equal, ur: speed, rw: catchUp, rt: differ, pi: paint, bs: other, fg: rest, cv: middle, cw: others, ua: timesH, ap: wall };

// ======================= the levels' own third questions =======================
/** the reciprocal of a unit fraction */
const unitRec: Maker = (rnd) => {
  const n = int(rnd, 3, 60), lo = sh(rnd, [[`1/${n}`, `That is 1/${n} itself.`], ["1", `1/${n} ${X} 1 = 1/${n}, not 1.`], [`${n - 1}/${n}`, `That is the number to add to 1/${n} to get 1.`]] as TCand[]), hi = sh(rnd, [n + 1, 2 * n, 3 * n]).map((v): TCand => [`${v}`, `1/${n} ${X} ${v} = ${v}/${n}, and that is more than 1.`]), k = int(rnd, 0, 3);
  return tt(rnd, E1, form(rnd, `Which number is the reciprocal of 1/${n}?`, `1/${n} ${X} ___ = 1. Which number is missing?`), `${n}`, [...lo.slice(0, k), ...hi.slice(0, 3 - k)], `Turned around, 1/${n} is ${n}/1, and that is ${n}. 1/${n} ${X} ${n} = 1.`, {});
};
/** two opposites among four points */
const twin: Maker = (rnd) => {
  const { l } = re(() => { const a = int(rnd, 2, 9), b = int(rnd, 1, 9) * (rnd() < 0.5 ? 1 : -1), c = int(rnd, 1, 10) * (rnd() < 0.5 ? 1 : -1), l = sh(rnd, [a, -a, b, c]); return new Set(l).size === 4 && b !== -c && Math.min(...[...l].sort((x, y) => x - y).slice(1).map((v, i) => v - [...l].sort((x, y) => x - y)[i])) > 0 ? { l } : undefined; }), N = "ABCD", P: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], n = ([i, j]: [number, number]) => `${N[i]} and ${N[j]}`, ok = P.find(([i, j]) => l[i] === -l[j])!;
  return tt(rnd, E1, form(rnd, "Which two points show opposite integers?", "Two of these points are at opposite integers. Which ones are they?"), n(ok), sh(rnd, P.filter((p) => p !== ok)).map(([i, j]): TCand => [n([i, j]), `They are at ${Z(l[i])} and ${Z(l[j])}. These are not equally far from 0.`]), `They are at ${Z(l[ok[0]])} and ${Z(l[ok[1]])}: equally far from 0, on different sides.`, { pic: { kind: "iline", lo: -10, hi: 10, st: 1, lab: 2, pts: l.map((v, i): [number, string] => [v, N[i]]) } });
};
/** where does a new integer go? */
const between: Maker = (rnd) => re(() => {
  const l = [...new Set([-int(rnd, 20, 40), -int(rnd, 10, 30), -int(rnd, 2, 15), int(rnd, 1, 9), int(rnd, 10, 30)])].sort((a, b) => a - b), v = int(rnd, -38, 20); if (l.length < 5 || l.includes(v) || v <= l[0] || v >= l[4] || l.some((a, i) => i && a - l[i - 1] < 3) || (v > 0 && rnd() < 0.7)) return undefined;
  const k = l.findIndex((a) => a > v) - 1, n = (i: number) => `between ${Z(l[i])} and ${Z(l[i + 1])}`;
  return tt(rnd, M1, `These integers are in order from least to greatest: ${l.map(Z).join(", ")}. Where does ${Z(v)} belong?`, n(k), [0, 1, 2, 3].filter((i) => i !== k).map((i): TCand => [n(i), v < l[i] ? `${Z(v)} is less than ${Z(l[i])}, so it belongs farther left.` : `${Z(v)} is greater than ${Z(l[i + 1])}, so it belongs farther right.`]), `${Z(l[k])} is less than ${Z(v)}, and ${Z(v)} is less than ${Z(l[k + 1])}.`, {});
});
/** what does a ratio tell? */
const tells: Maker = (rnd) => {
  const [a, b] = co(rnd, 2, 13), [x, y, all] = pick(rnd, [["cats", "dogs", "animals"], ["pens", "pencils", "things"], ["roses", "tulips", "flowers"], ["forks", "spoons", "things"], ["cars", "vans", "cars and vans"]]), q = `${a} to ${b}`;
  return tt(rnd, E1, `The ratio of ${x} to ${y} is ${rnd() < 0.5 ? q : `${a}:${b}`}. What does that tell?`, `${a} ${x} for every ${b} ${y}`, sh(rnd, [[`${b} ${x} for every ${a} ${y}`, `The ${x} come first, and so does the ${a}.`], [`${Math.min(a, b)} of every ${Math.max(a, b)} ${all} are ${a < b ? x : y}`, `The ${Math.max(a, b)} are only the ${a < b ? y : x}, not all.`], [`There are ${Math.abs(a - b)} more ${a > b ? x : y} than ${a > b ? y : x}`, `That is right only for ${a} and ${b}. With twice as many of both, the difference is larger.`], [`There are ${a + b} ${x} and ${y}`, "A ratio does not tell how many there are in all."]] as TCand[]), `The ${x} are named first, so they are the ${a}. The ${y} are the ${b}.`, {});
};
/** the ratio of a table, in simplest form */
const simple: Maker = (rnd) => re(() => {
  const [a, b] = co(rnd, 2, 9), l = sh(rnd, [2, 3, 4, 5, 6, 7]).slice(0, 3).sort((x, y) => x - y), [A, B, x, y] = pick(rnd, HD), dots = rnd() < 0.5, f = (p: number, q: number) => (dots ? `${p}:${q}` : `${p} to ${q}`); if (gcd(l[0], gcd(l[1], l[2])) > 1) return undefined;
  const c: TCand[] = [[f(b, a), `That is the ratio of ${y} to ${x}.`], [f(a * l[0], b * l[0]), `It is equal, but not in simplest form: divide by ${l[0]}.`], [f(a, a + b), `That compares the ${x} with all of them.`], [f(a + 1, b), "The first number is 1 too great."], [f(a, b + 1), "The second number is 1 too great."]];
  return tt(rnd, E1, form(rnd, `What is the ratio of ${x} to ${y} in this table, in simplest form?`, `Write the ratio of ${x} to ${y} in simplest form.`), f(a, b), c, `Divide ${a * l[0]} and ${b * l[0]} by ${l[0]}: ${f(a, b)}. The other columns give the same.`, { pic: { kind: "rtab", heads: [A, B], rows: [l.map((m) => a * m), l.map((m) => b * m)] } });
});
/** two drinks with the same amount of water */
const mixes: Maker = (rnd) => {
  const { a, b, c, d, W, x, y } = re(() => { const [a, b] = co(rnd, 2, 7), [c, d] = co(rnd, 2, 9), W = (b * d) / gcd(b, d) * int(rnd, 1, 4), x = (a * W) / b, y = (c * W) / d; return b !== d && b > a && d > c && a !== c && Math.abs(x - y) > 2 && W < 90 ? { a, b, c, d, W, x, y } : undefined; }), [P, Q] = two(rnd), B = x > y ? P : Q, O = x > y ? Q : P;
  return wn(rnd, H1, `For lemonade, ${P} mixes ${a} spoons of syrup with ${b} spoons of water. ${Q} mixes ${c} spoons of syrup with ${d} spoons of water. Each of them makes a jug with ${W} spoons of water in the same ratio. How many more spoons of syrup does ${B} need than ${O}?`, Math.abs(x - y), [
    [Math.max(x, y), `That is all the syrup of ${B}.`], [Math.min(x, y), `That is all the syrup of ${O}.`], [x + y, "That is the syrup of both together. Subtract."], [Math.abs(a - c), "That compares the small amounts, with different amounts of water."], [Math.abs(b - d), "That compares the water of the small amounts."],
  ], `${P}: ${W} ${D} ${b} = ${W / b}, and ${W / b} ${X} ${a} = ${x}. ${Q}: ${W} ${D} ${d} = ${W / d}, and ${W / d} ${X} ${c} = ${y}. The difference is ${Math.abs(x - y)}.`, { u: 1 });
};
/** two colors on one grid */
const colors: Maker = (rnd) => {
  const { a, b, p, q } = re(() => { const a = F(rnd, [4, 5, 10, 20, 25, 50], 1), b = F(rnd, [4, 5, 10, 20, 25, 50], 1), p = (100 * a[0]) / a[1], q = (100 * b[0]) / b[1]; return a[1] !== b[1] && p + q < 97 && p > 3 && q > 3 ? { a, b, p, q } : undefined; }), A = `${a[0]}/${a[1]}`, B = `${b[0]}/${b[1]}`, white = rnd() < 0.4, s = p + q, r = white ? 100 - s : s;
  return bq(rnd, M1, `On a grid of 100 squares, ${A} of the squares are blue and ${B} are green. What percent of the grid is ${white ? "not painted" : "painted"}?`, r, pc, [[white ? s : 100 - s, white ? "That is the painted part." : "That is the part that is not painted."], [p, "That is only the blue part."], [q, "That is only the green part."], [a[0] + b[0], "Count the squares, not the numerators."], [Math.round((100 * (a[0] + b[0])) / (a[1] + b[1])), "Do not add the denominators. Change each fraction to a percent."]], `${A} is ${p}% and ${B} is ${q}%. ${white ? `100 ${M} ${p} ${M} ${q} = ${r}` : `${p} + ${q} = ${r}`}.`, beside(r, 1, pc));
};
/** a parallelogram cut out of a rectangle */
const sheet: Maker = (rnd) => {
  const us = sys.us, { w, l, b, h } = re(() => { const w = us ? int(rnd, 12, 30) : int(rnd, 22, 60), l = us ? int(rnd, 9, 22) : int(rnd, 18, 40), b = us ? int(rnd, 4, 14) : int(rnd, 8, 30), h = us ? int(rnd, 3, 12) : int(rnd, 6, 24); return w > l && b + h / 2 < w && h < l && b !== h && b * h * 2 !== w * l ? { w, l, b, h } : undefined; }), u = us ? "inches" : "centimeters", A = w * l, P = b * h, N = who(rnd);
  return wn(rnd, H1, `${N} has a rectangular sheet of paper, ${w} ${u} by ${l} ${u}. ${N} cuts out a parallelogram with a base of ${b} ${u} and a height of ${h} ${u}. How many square ${u} of paper are left?`, A - P, [
    [A, "That is the whole sheet."], [P, "That is the parallelogram, not the rest."], [A + P, "The parallelogram is cut out: subtract it."], [A - Math.round(P / 2), "That takes away only half of the parallelogram."], [A - 2 * (b + h), `The area of the parallelogram is ${b} ${X} ${h}.`], [(w - b) * (l - h), "Find the two areas first. Then subtract."],
  ], `The sheet: ${w} ${X} ${l} = ${cm(A)}. The parallelogram: ${b} ${X} ${h} = ${P}. ${cm(A)} ${M} ${P} = ${cm(A - P)}.`, { u: 10 });
};
export const THIRD17: Partial<Record<keyof typeof EXTRA17, Thirds>> = { rc: { easy: unitRec }, oi: { easy: twin }, co: { medium: between }, wr: { easy: tells }, rt: { easy: simple, hard: mixes }, fg: { medium: colors }, ap: { hard: sheet } };
