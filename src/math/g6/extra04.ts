// Grade 6 Topic 4: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra04.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, dec as N, fra as F, type Maker, rd, rf, xn, xt } from "./build";
import { D, many, NB, re, u, who, X } from "./shared";

const M = "−", I1 = { int: true, u: 1 } as const, LET = ["n", "x", "y", "m", "k", "p"];
const two = (rnd: Rnd): [string, string] => re(() => { const l: [string, string] = [who(rnd), who(rnd)]; return l[0] !== l[1] ? l : undefined; });
const P = (x: number, y: number) => `(${N(x)}, ${N(y)})`;
const list = (l: string[]) => `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`;
const line = (k: number, b: number, X0: number, top: number): [number, number][] => Array.from({ length: X0 + 1 }, (_, x): [number, number] => [x, k * x + b]).filter(([, y]) => y <= top);

/** 4.1.1: of how many equations is the number a solution? */
const is: Maker = (rnd) => {
  const { x, l, r } = re(() => {
    const x = int(rnd, 4, 20) * 3, a = int(rnd, 3, 9), b = int(rnd, 11, 80), c = int(rnd, 11, x + 20), d = pick(rnd, [2, 3, 4, 6].filter((z) => x % z === 0)), e = int(rnd, 30, 90), off = () => pick(rnd, [-10, -2, -1, 1, 2, 10]);
    const all: [string, string, number][] = [[`${a}x`, `${a} ${X} ${x}`, a * x], [`x + ${b}`, `${x} + ${b}`, x + b], [`x ${M} ${Math.min(c, x - 1)}`, `${x} ${M} ${Math.min(c, x - 1)}`, x - Math.min(c, x - 1)], [`x/${d}`, `${x} ${D} ${d}`, x / d], [`${e + x} ${M} x`, `${e + x} ${M} ${x}`, e]], n = int(rnd, 1, 4), yes = shuffled(rnd, [0, 1, 2, 3, 4]).slice(0, n);
    const l = shuffled(rnd, all.map(([t, w, v], i) => { const ok = yes.includes(i), s = ok ? v : v + off(); return { t: `${t} = ${s}`, w, v, s, ok }; })); return l.every((z) => z.s > 0) ? { x, l, r: n } : undefined;
  }), ok = l.find((z) => z.ok)!, no = l.find((z) => !z.ok)!;
  return xn(rnd, `Look at these equations: ${list(l.map((z) => z.t))}. Of how many of them is x = ${x} a solution?`, r, [
    [r - 1, `The equation ${ok.t} is true: ${ok.w} = ${ok.v}.`], [r + 1, `The equation ${no.t} is not true: ${no.w} = ${no.v}.`], [5 - r, "Count the equations that are true, not the others."], [r - 2, `The equation ${ok.t} is true: ${ok.w} = ${ok.v}.`], [r + 2, `The equation ${no.t} is not true: ${no.w} = ${no.v}.`], [5, `The equation ${no.t} is not true: ${no.w} = ${no.v}.`], [r + 3, `The equation ${no.t} is not true: ${no.w} = ${no.v}.`],
  ], `Put ${x} in: ${l.map((z) => `${z.w} = ${z.v}${z.ok ? "" : `, not ${z.s}`}`).join("; ")}. So ${r === 1 ? "1 of them is" : `${r} of them are`} true.`, { ...I1, ok: (v) => v >= 0 && v <= 5 });
};
/** 4.1.2: one solution for two equations; the second one has a number missing. */
const wh: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "y", "m"]), { a, x, j, c } = re(() => { const c = int(rnd, 3, 12), x = c * int(rnd, 6, 25), a = int(rnd, 21, 190), j = int(rnd, 0, 2); return x >= 30 && a !== x && a > 20 ? { a, x, j, c } : undefined; }), up = rnd() < 0.5, B = up ? x + a : x - a, j0 = up || B > 5;
  const e1 = j0 ? (up ? `${v} + ${a} = ${B}` : `${v} ${M} ${a} = ${B}`) : `${v} + ${a} = ${x + a}`, T = j0 ? B : x + a, r = j === 0 ? x / c : j === 1 ? c * x : x + 10 * c + 3, e2 = j === 0 ? `${v}/${c} = k` : j === 1 ? `${c}${v} = k` : `k ${M} ${10 * c + 3} = ${v}`, bad = j0 && !up ? T - a : T + a, f = (z: number) => (j === 0 ? z / c : j === 1 ? c * z : z + 10 * c + 3);
  return xn(rnd, `The same number ${v} is a solution of ${e1} and of ${e2}. Which number is k?`, r, [
    [x, `That is ${v}. Put it into the second equation.`], [f(T), `${N(T)} is not ${v}. First find ${v} in ${e1}.`], [f(bad), `For ${v} = ${N(bad)} the first equation is not true.`], [j === 0 ? c * x : x / c, j === 2 ? "" : j === 0 ? `${v}/${c} means ${v} divided by ${c}.` : `${c}${v} means ${c} times ${v}.`], [j === 2 ? x - 10 * c - 3 : x - c, j === 2 ? `k is greater than ${v}.` : "Look at the second equation again."], [f(x - 10), `For ${v} = ${x - 10} the first equation is not true.`], [f(x + 10), `For ${v} = ${x + 10} the first equation is not true.`],
  ].filter(([z, t]) => t && Number(z) > 0) as [number, string][], `${v} = ${x} makes the first equation true: ${e1.replace(v, `${x}`)}. Put it into the second one: ${j === 0 ? `${x} ${D} ${c} = ${r}` : j === 1 ? `${c} ${X} ${x} = ${N(r)}` : `${N(r)} ${M} ${10 * c + 3} = ${x}`}. So k = ${N(r)}.`, { int: true, u: j === 1 ? c : 1 });
};
/** 4.1.3: words on both sides. */
const ee: Maker = (rnd) => {
  const v = pick(rnd, LET), { k, a, b } = re(() => { const k = int(rnd, 2, 12), a = int(rnd, 5, 60), b = int(rnd, 5, 60); return new Set([k, a, b]).size === 3 ? { k, a, b } : undefined; }), less = rnd() < 0.6, more = rnd() < 0.5, L = `${k}${v} ${less ? M : "+"} ${a}`, Rt = `${v} ${more ? "+" : M} ${b}`;
  return xt(rnd, `How do you write this with numbers and signs? "${a} ${less ? "less" : "more"} than ${k} times a number ${v} is the same as ${b} ${more ? "more" : "less"} than ${v}."`, `${L} = ${Rt}`, [
    [less ? `${a} ${M} ${k}${v} = ${Rt}` : `${k}(${v} + ${a}) = ${Rt}`, less ? `"Less than" turns the order around: you start with ${k}${v}.` : `Only ${v} is multiplied by ${k}, not the ${a}.`], [less ? `${k}(${v} ${M} ${a}) = ${Rt}` : `${k}${v} ${M} ${a} = ${Rt}`, less ? `Only ${v} is multiplied by ${k}, not the ${a}.` : `"More than" means +.`], [`${L} + ${Rt}`, `"Is the same as" stands for the equal sign.`], [more ? `${L} = ${b}${v}` : `${L} = ${b} ${M} ${v}`, more ? `"More than" means +, not times.` : `"Less than" turns the order around: you start with ${v}.`], [`${L} = ${v} ${more ? M : "+"} ${b}`, `"${more ? "More" : "Less"} than" means ${more ? "+" : M}.`], [`${k}${v} = ${Rt}`, `The ${a} is missing.`],
  ], `"${k} times ${v}" is ${k}${v}, and ${a} ${less ? "less" : "more"} than that is ${L}. "Is the same as" is the equal sign. "${b} ${more ? "more" : "less"} than ${v}" is ${Rt}.`);
};
/** 4.2.1: two changes on both sides. */
const pe: Maker = (rnd) => {
  const [a, b] = pick(rnd, [["x", "y"], ["p", "q"], ["m", "n"], ["a", "b"]]), { k, c, d, s, t } = re(() => { const k = int(rnd, 2, 9), c = int(rnd, 2, 12), d = int(rnd, 2, 20), s = rnd() < 0.6, t = rnd() < 0.5; return new Set([k, c, d]).size === 3 && Math.abs(s ? k * c + (t ? d : -d) : -k * c + (t ? d : -d)) > 0 && c !== 2 ? { k, c, d, s, t } : undefined; }), e = (z: number, w = k) => `${w === 1 ? "" : w}${b} ${z < 0 ? M : "+"} ${Math.abs(z)}`, S = s ? c : -c, T = t ? d : -d, r = e(k * S + T), ok = (z: number) => z !== 0;
  const c0: [number, string][] = [[S + T, `Multiply the whole side by ${k}, also the ${c}.`], [k * S, `The ${d} is missing: ${t ? "add" : "subtract"} it, too.`], [k * (S + T), `First multiply by ${k}, and then ${t ? "add" : "subtract"} ${d}.`], [k * S - T, `The ${d} is ${t ? "added" : "subtracted"}.`], [-k * S + T, `In ${a} = ${e(S, 1)} the ${c} is ${s ? "added" : "subtracted"}.`]];
  return xt(rnd, `${a} = ${e(S, 1)}. Which expression is equal to ${k}${a} ${t ? "+" : M} ${d}?`, r, [...c0.filter(([z]) => ok(z) && z !== k * S + T).map(([z, w]): [string, string] => [e(z), w]), [e(k * S + T, 1), `${b} is multiplied by ${k}, too.`]], `Both sides times ${k}: ${k}${a} = ${e(k * S)}. Then ${t ? "add" : "subtract"} ${d} on both sides: ${k}${a} ${t ? "+" : M} ${d} = ${r}.`);
};
/** 4.3.1: the solution goes into a second equation. */
const as: Maker = (rnd) => {
  const { x, a, y, p, q } = re(() => { const x = int(rnd, 60, 480), a = int(rnd, 35, 390), y = int(rnd, 40, 480), p = rnd() < 0.5, q = rnd() < 0.5; return (p || x - a > 20) && Math.abs(x - y) > 9 && x % 10 && a % 10 ? { x, a, y, p, q } : undefined; }), B = p ? x + a : x - a, sec = q ? `x + y = ${x + y}` : y > x ? `y ${M} x = ${y - x}` : `x ${M} y = ${x - y}`, S2 = q ? x + y : Math.abs(x - y), use = (z: number) => (q ? S2 - z : y > x ? z + S2 : z - S2), bad = p ? B + a : B - a;
  return xn(rnd, `x ${p ? "+" : M} ${a} = ${B}, and ${sec}. What is y?`, y, [
    [x, "That is x. Put it into the second equation."], [use(bad), `${a} is ${p ? "added to" : "subtracted from"} x, so ${p ? "subtract" : "add"} it on both sides.`], [use(B), `${B} is not x. First find x.`], [q ? S2 + x : y > x ? S2 > x ? S2 - x : x - S2 : x + S2, q ? `x is added to y, so subtract it from ${S2}.` : y > x ? "x is subtracted from y, so add it." : `y is less than x.`], [use(x - 10), "Calculate x once more."], [use(x + 10), "Calculate x once more."],
  ], `x = ${B} ${p ? M : "+"} ${a} = ${x}. Put it in: ${sec.replace("x", `${x}`)}. So y = ${q ? `${S2} ${M} ${x}` : y > x ? `${S2} + ${x}` : `${x} ${M} ${S2}`} = ${y}.`, { int: true, u: 10 });
};
/** 4.3.2: two people. */
const AW: [string, string, string][] = [["stickers", "gives away", "has"], ["cards", "gives away", "has"], ["points", "loses", "has"], ["coins", "spends", "has"]];
const aw: Maker = (rnd) => {
  const [p, q] = two(rnd), [th, v] = pick(rnd, AW), { a, b, c, more } = re(() => { const a = int(rnd, 26, 180), b = int(rnd, 60, 290), c = int(rnd, 26, 180), more = rnd() < 0.5; return a !== c && (more || a + b - c > 20) ? { a, b, c, more } : undefined; }), s = a + b, r = more ? s + c : s - c;
  return xn(rnd, `${p} ${v} ${a} ${th} and still has ${b}. Before that, ${q} had ${c} ${th} ${more ? "more" : "fewer"} than ${p}. How many ${th} does ${q} have?`, r, [
    [s, `That is how many ${p} had before.`], [more ? b + c : b - c, `Compare with the number that ${p} had before, not with what is left.`], [more ? s - c : s + c, `${q} had ${more ? "more" : "fewer"}, not ${more ? "fewer" : "more"}.`], [Math.abs(b - a) + (more ? c : -c), `${p} ${v} ${a}, so before there were more than ${b}.`], [r + 10, "Calculate once more, step by step."], [r - 10, "Calculate once more, step by step."],
  ], `Let n be what ${p} had before: n ${M} ${a} = ${b}, so n = ${b} + ${a} = ${s}. ${q} had ${c} ${more ? "more" : "fewer"}: ${s} ${more ? "+" : M} ${c} = ${r}.`, { int: true, u: 10 });
};
/** 4.3.3: a diagram with a hint for one part. */
const ad: Maker = (rnd) => {
  const [w, v] = pick(rnd, [["w", "n"], ["p", "x"], ["m", "k"]]), { a, d, more } = re(() => { const a = int(rnd, 65, 290), d = int(rnd, 15, 120), more = rnd() < 0.5; return more || a - d > 30 ? { a, d, more } : undefined; }), b = more ? a + d : a - d, T = a + b, pic: CountPic = { kind: "ebar", top: w, parts: [`${a}`, v], cut: Math.round((a / T) * 100) / 100 };
  return xn(rnd, `In this diagram ${v} is ${d} ${more ? "more" : "less"} than ${a}. What is ${w}?`, T, [
    [b, `That is ${v}. The upper bar is both parts together.`], [a + d, `${d} is not a part of the bar. First find ${v}.`], [more ? a + a - d : a + a + d, `${v} is ${more ? "greater" : "less"} than ${a}.`], [2 * a, "The two parts are not equal."], [Math.abs(a - b) + a, "Add the two parts."], [T + 10, "Add once more."], [T - 10, "Add once more."],
  ], `${v} = ${a} ${more ? "+" : M} ${d} = ${b}. The upper bar is the whole: ${w} ${M} ${a} = ${b}, so ${w} = ${b} + ${a} = ${T}.`, { int: true, u: 10, pic });
};
/** 4.4.1: x links a quotient and a product. */
const ms: Maker = (rnd) => {
  const { a, b, c, x, y } = re(() => { const c = int(rnd, 3, 15), y = int(rnd, 4, 40), x = c * y, a = int(rnd, 3, 12); return x % a === 0 && a !== c && x / a > 3 && x / a !== y && x <= 480 && x >= 36 ? { a, b: x / a, c, x, y } : undefined; });
  return xn(rnd, `x/${a} = ${b}, and ${c}y = x. What is y?`, y, [
    [x, "That is x. Put it into the second equation."], [x * c, `${c}y means ${c} times y. Divide by ${c} to get y alone.`], [b / a / c, `x is divided by ${a}, so multiply by ${a} on both sides.`], [b / c, `${b} is not x. First find x.`], [b * c, `${b} is not x. First find x.`], [x - c, `${c}y is a product. Undo it by dividing.`], [(a + b) / c, `x is divided by ${a}, so multiply ${b} by ${a}, do not add.`], [x / a, "That is the right side of the first equation."],
  ], `x = ${b} ${X} ${a} = ${x}. So ${c}y = ${x}, and y = ${x} ${D} ${c} = ${y}.`, I1);
};
/** 4.4.2: the same whole, cut again. */
const md: Maker = (rnd) => {
  const { n, a, k, r } = re(() => { const n = int(rnd, 3, 8), k = int(rnd, 2, 12), a = int(rnd, 12, 60), r = (n * a) / k; return k !== n && Number.isInteger(r) && r !== k && r > 4 && k !== a ? { n, a, k, r } : undefined; }), T = n * a;
  return xn(rnd, `Another bar is as long as this whole bar, but it is cut into ${k} equal parts. How great is one of its parts?`, r, [
    [T, "That is the whole bar. Divide it into the new parts."], [a * k, `The new bar has ${k} parts. Divide the whole by ${k}.`], [a / k, `Divide the whole bar by ${k}, not one part of it.`], [T * k, `Divide the whole by ${k}, do not multiply.`], [a, "That is one part of the first bar."], [a + n - k, "The parts do not change by the same number."], [((n + 1) * a) / k, "Count the parts of the lower bar again."], [((n - 1) * a) / k, "Count the parts of the lower bar again."],
  ], `The lower bar has ${n} parts with ${a} in each: ${n} ${X} ${a} = ${T}. ${k} equal parts: ${T} ${D} ${k} = ${r}.`, { ...I1, pic: { kind: "ebar", top: "x", parts: Array(n).fill(`${a}`) } });
};
/** 4.4.3: some groups leave. */
const MW: [string, string, string, string, number, number][] = [["buses", "students", "carry", "drive away", 28, 52], ["tables", "guests", "seat", "go home", 4, 12], ["boxes", "pencils", "hold", "are sold", 12, 48], ["rows", "chairs", "have", "are taken away", 12, 36]];
const mw: Maker = (rnd) => {
  const [g, th, v, go, lo, hi] = pick(rnd, MW), { n, a, k } = re(() => { const n = int(rnd, 5, 16), a = int(rnd, lo, hi), k = int(rnd, 2, n - 2); return n - k !== k && a !== n ? { n, a, k } : undefined; }), T = n * a, r = (n - k) * a;
  return xn(rnd, `${n} equal ${g} ${v} ${T} ${th} in all. ${k} of these ${g} ${go}. How many ${th} are left?`, r, [
    [k * a, `Those are the ${th} of the ${k} ${g} that ${go}.`], [T - k, `${k} ${g} ${go}, not ${k} ${th}.`], [a, `That is only one of the ${g}.`], [n - k, `That is how many ${g} are left.`], [r - a, `${n} ${M} ${k} = ${n - k} ${g} are left.`], [r + a, `${n} ${M} ${k} = ${n - k} ${g} are left.`], [T - a, `That is right if only one of them is gone.`],
  ], `${n}x = ${T}, so each one has x = ${a}. ${n} ${M} ${k} = ${n - k} are left: ${n - k} ${X} ${a} = ${r}.`, { int: true, u: a });
};
/** 4.4.4: the wrong operation. */
const al: Maker = (rnd) => {
  const p = who(rnd), j = int(rnd, 0, 3), { a, n } = re(() => { const a = j < 2 ? int(rnd, 3, 12) : int(rnd, 26, 180), n = j < 2 ? a * int(rnd, 3, 15) : int(rnd, 60, 480); return (j !== 2 && j !== 3) || n - a > 20 ? { a, n } : undefined; });
  const [want, did, got, r, back] = j === 0 ? [`divide a number by ${a}`, `multiplies it by ${a}`, n * a, n / a, `${N(n * a)} ${D} ${a}`] as const : j === 1 ? [`multiply a number by ${a}`, `divides it by ${a}`, n / a, n * a, `${n / a} ${X} ${a}`] as const : j === 2 ? [`subtract ${a} from a number`, `adds ${a}`, n + a, n - a, `${n + a} ${M} ${a}`] as const : [`add ${a} to a number`, `subtracts ${a}`, n - a, n + a, `${n - a} + ${a}`] as const;
  const f = j === 0 ? (z: number) => z / a : j === 1 ? (z: number) => z * a : j === 2 ? (z: number) => z - a : (z: number) => z + a, now = j === 0 ? `${n} ${D} ${a}` : j === 1 ? `${n} ${X} ${a}` : j === 2 ? `${n} ${M} ${a}` : `${n} + ${a}`;
  return xn(rnd, `${p} wants to ${want}, but ${did} by mistake and gets ${N(got)}. What is the right result?`, r, [
    [n, `That is the number at the start. Now do what ${p} wants to do.`], [j === 2 ? n + 2 * a : j === 3 ? n - 2 * a : j === 0 ? got * a : got / a, `${p} did the wrong step once. Undo it first.`], [got, "That is the wrong result."], [f(f(r)), "That is one step too many."], [j < 2 ? n - a : n * 2, j < 2 ? "Multiplying is undone by dividing, and dividing by multiplying." : "Undo the wrong step, and then do the right one."], [r + 10, "Calculate once more, step by step."], [r - 10, "Calculate once more, step by step."],
  ], `Undo the mistake: ${back} = ${n}. That is the number. Now the right step: ${now} = ${N(r)}.`, { int: true, u: j < 2 ? a : 10 });
};
/** 4.4.5: boxes and single things. */
const wp: Maker = (rnd) => {
  const p = who(rnd), v = pick(rnd, ["n", "s", "x"]), [th, box, lo, hi] = pick(rnd, [["pencils", "packs", 8, 24], ["candles", "boxes", 6, 20], ["cookies", "bags", 8, 20], ["balloons", "packs", 15, 50]] as [string, string, number, number][]), { a, b, s } = re(() => { const a = int(rnd, 3, 9), b = int(rnd, lo, hi), s = int(rnd, 3, 19); return a !== b && s !== a && s !== b ? { a, b, s } : undefined; }), T = a * b + s;
  return xt(rnd, `${p} buys ${a} ${box} of ${b} ${th} and some single ${th}. There are ${T} ${th} in all. Which equation has the number of single ${th}, ${v}, as its solution?`, `${v} + ${a * b} = ${T}`, [
    [`${v} + ${a + b} = ${T}`, `${a} ${box} of ${b} are ${a} ${X} ${b}, not ${a} + ${b}.`], [`${v} + ${b} = ${T}`, `There are ${a} ${box}, not only one.`], [`${a * b}${v} = ${T}`, `The single ${th} are added, not multiplied.`], [`${v} ${M} ${a * b} = ${T}`, `Nothing is taken away. The ${box} and the single ${th} together are ${T}.`], [`${a}${v} = ${T}`, `Then ${v} would be the number in one of ${a} equal groups.`], [`${v} + ${T} = ${a * b}`, `${T} is the number of all ${th}.`],
  ], `The ${box} hold ${a} ${X} ${b} = ${a * b} ${th}. With the single ones it is ${T}: ${v} + ${a * b} = ${T}. So ${v} = ${s}.`);
};
/** 4.5.1: a decimal, then a mixed number. */
const da: Maker = (rnd) => {
  const { x, a, f, p, q } = re(() => { const x = rd(rnd, 2.1, 19.9, 2), a = rd(rnd, 1.1, 9.9, 1), f = int(rnd, 1, 4) + pick(rnd, [0.25, 0.5, 0.75]), p = rnd() < 0.5, q = rnd() < 0.6; return (p || x - a > 0.5) && (q || x - f > 0.5) ? { x, a, f, p, q } : undefined; }), B = clean(p ? x + a : x - a), y = clean(q ? x + f : x - f), g = F(f).replace(" ", NB), use = (z: number) => clean(q ? z + f : z - f);
  return xn(rnd, `x ${p ? "+" : M} ${N(a)} = ${N(B)}, and ${q ? `y ${M} x` : `x ${M} y`} = ${g}. What is y, written as a decimal?`, y, [
    [x, "That is x. Put it into the second equation."], [use(p ? B + a : B - a), `${N(a)} is ${p ? "added to" : "subtracted from"} x, so ${p ? "subtract" : "add"} it on both sides.`], [use(B), `${N(B)} is not x. First find x.`], [q ? x - f : x + f, `${q ? "x is subtracted from y, so y is greater" : "y is subtracted from x, so y is less"} than x.`], [q ? x + Math.floor(f) + (f % 1) / 2.5 : x - Math.floor(f) - (f % 1) / 2.5, `${g} is ${N(f)} as a decimal.`],
  ], `x = ${N(B)} ${p ? M : "+"} ${N(a)} = ${N(x)}. ${g} = ${N(f)}. So y = ${N(x)} ${q ? "+" : M} ${N(f)} = ${N(y)}.`, { u: 0.1 });
};
/** 4.5.2: a fraction, then a decimal. */
const dm: Maker = (rnd) => {
  const { f, x, d, mul } = re(() => { const f = rf(rnd, [3, 4, 5, 6, 8]), x = int(rnd, 6, 90), d = pick(rnd, [0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.5, 2.5]), mul = rnd() < 0.4, B = clean(f * x); return Number.isInteger(B) && B > 2 && (!mul || clean((x / d) * 10) % 1 === 0) ? { f, x, d, mul } : undefined; }), B = clean(f * x), y = clean(mul ? x / d : x * d), use = (z: number) => clean(mul ? z / d : z * d), [t, n] = F(f).split("/");
  return xn(rnd, `${F(f)} x = ${B}, and ${mul ? `${N(d)}y` : `y ${D} ${N(d)}`} = x. What is y?`, y, [
    [x, "That is x. Put it into the second equation."], [use(B * f), `Divide ${B} by ${F(f)}, do not multiply.`], [use(B), `${B} is not x. First find x.`], [mul ? x * d : x / d, mul ? `${N(d)}y means ${N(d)} times y. Undo it by dividing.` : `y is divided by ${N(d)}. Undo it by multiplying.`], [use(x) * 10, "Check the decimal point."], [use(x) / 10, "Check the decimal point."], [use(B / Number(t)), `${B} ${D} ${t} is only one of ${n} parts of x.`],
  ], `x = ${B} ${X} ${t === "1" ? n : `${n}/${t}`} = ${x}. So ${mul ? `${N(d)}y` : `y ${D} ${N(d)}`} = ${x}, and y = ${x} ${mul ? D : X} ${N(d)} = ${N(y)}.`);
};
/** 4.5.3: until the tank is full. */
const dw: Maker = (rnd) => {
  const { f, T, m } = re(() => { const f = rf(rnd, [3, 4, 5, 6, 8]), T = int(rnd, u(4, 3), u(40, 25)) * u(10, 6), m = int(rnd, 2, 9), a = clean(f * T), l = clean(T - a); return Number.isInteger(a) && l % m === 0 && l / m > 3 && l / m < 60 && Math.abs(f - 0.5) > 0.01 ? { f, T, m } : undefined; }), a = clean(f * T), l = T - a, r = l / m, L = many("L"), [t, n] = F(f).split("/");
  return xn(rnd, `A tank is ${F(f)} full. There are ${a} ${L} of water in it, and now ${m} ${L} flow in every minute. After how many minutes is the tank full?`, r, [
    [T / m, "The tank is not empty at the start."], [l, `That many ${L} are missing. Every minute ${m} ${L} flow in.`], [a / m, `${a} ${L} are in it already. Find out how many are missing.`], [T, `That is how many ${L} the full tank holds.`], [clean((a - a * f) / m), `${a} ${L} are ${F(f)} of the full tank, not the full tank.`], [l - m, `Divide the missing ${L} by ${m}.`], [(a / Number(t)) / m, `That is only 1/${n} of the tank.`],
  ], `The full tank: ${F(f)} x = ${a}, so x = ${a} ${X} ${t === "1" ? n : `${n}/${t}`} = ${T}. Missing: ${T} ${M} ${a} = ${l} ${L}. ${m}y = ${l}, so y = ${r}.`, I1);
};
/** 4.6.1: how many integers fit both? */
const si: Maker = (rnd) => {
  const v = pick(rnd, LET), { a, b, p, q } = re(() => { const a = -int(rnd, 3, 30), b = int(rnd, 3, 30); return -a !== b ? { a, b, p: rnd() < 0.5, q: rnd() < 0.5 } : undefined; }), lo = p ? a : a + 1, hi = q ? b : b - 1, r = hi - lo + 1;
  return xn(rnd, `How many integers are solutions of both ${v} ${p ? "≥" : ">"} ${N(a)} and ${v} ${q ? "≤" : "<"} ${b}?`, r, [
    [r - 1, "0 is an integer, too. Count it."], [r + 1, `${p ? (q ? "Count the two ends only once each." : `The sign < leaves ${b} out.`) : `The sign > leaves ${N(a)} out.`}`], [hi, "Those are only the positive ones."], [-lo, "Those are only the negative ones."], [Math.abs(b + a), "The negative numbers and the positive ones are both counted, so add them."], [r + 2, "Look at the signs: are the ends included?"], [r - 2, "Look at the signs: are the ends included?"], [hi + 1, "The negative numbers fit, too."],
  ], `The least one is ${N(lo)}, and the greatest one is ${hi}. That makes ${-lo} negative integers, 0, and ${hi} positive ones: ${-lo} + 1 + ${hi} = ${r}.`, I1);
};
/** 4.7.1: the opposites of all solutions. */
const gi: Maker = (rnd) => {
  const v = pick(rnd, LET), a = int(rnd, 1, 12) * (rnd() < 0.5 ? 1 : -1), up = rnd() < 0.5, op = rnd() < 0.5, s = (g: boolean, o: boolean) => (g ? (o ? ">" : "≥") : o ? "<" : "≤"), lo = a - 3;
  return xt(rnd, `Every number on this graph is changed to its opposite. Which inequality do the opposites fit?`, `${v} ${s(!up, op)} ${N(-a)}`, [
    [`${v} ${s(up, op)} ${N(-a)}`, `The opposites of greater numbers are less. So the sign turns around, too.`], [`${v} ${s(up, op)} ${N(a)}`, "That is the graph itself, before the change."], [`${v} ${s(!up, op)} ${N(a)}`, `The opposite of ${N(a)} is ${N(-a)}.`], [`${v} ${s(!up, !op)} ${N(-a)}`, op ? `The circle is open, so ${N(a)} does not belong to the graph.` : `The circle is closed, so ${N(a)} belongs to the graph.`],
  ], `The graph shows the numbers ${up ? "greater" : "less"} than ${op ? "" : "or equal to "}${N(a)}. The circle moves to the opposite, ${N(-a)}, and stays ${op ? "open" : "closed"}. Numbers to the ${up ? "right" : "left"} move to the ${up ? "left" : "right"}. So it is ${v} ${s(!up, op)} ${N(-a)}.`, { pic: { kind: "ray", lo, hi: lo + 6, at: a, open: op, dir: up ? 1 : -1 } });
};
/** 4.7.2: a piece with two ends, cut into parts of 1 whole. */
const wi: Maker = (rnd) => {
  const { d, a, b, p, q } = re(() => { const d = pick(rnd, [2, 2, 4]), lo = -int(rnd, 1, 9), a = lo, b = a + int(rnd, 5, 9), p = rnd() < 0.5, q = rnd() < 0.5; return (a % d || b % d) && a < 0 && b > 0 && b - a > d ? { d, a, b, p, q } : undefined; }), ints = Array.from({ length: 21 }, (_, i) => i - 10).filter((x) => (p ? x * d > a : x * d >= a) && (q ? x * d < b : x * d <= b)), marks = b - a + 1 - (p ? 1 : 0) - (q ? 1 : 0), lo = Math.min(a - 1, -d), v = pick(rnd, LET), r = ints.length, z = (x: number) => N(x / d);
  if (r < 2) return wi(rnd);
  return xn(rnd, `The thick line shows the solutions for ${v}. How many integers are solutions?`, r, [
    [r - 1, `Count 0, too.`], [marks, `Not every mark is an integer. Between two integers there ${d === 2 ? "is another mark" : "are more marks"}.`], [r + 1, `Count only the integers: ${ints.map(N).join(", ")}.`], [r + 2, `Count only the integers: ${ints.map(N).join(", ")}.`], [ints.filter((x) => x > 0).length, "0 and the negative numbers are integers, too."], [b - a, `The marks stand for ${d === 2 ? "halves" : "fourths"}, not for integers.`], [r - 2, `Count all of them: ${ints.map(N).join(", ")}.`],
  ], `The line goes from ${z(a)} to ${z(b)}. ${p && a % d === 0 ? `The circle at ${z(a)} is open, so it is left out. ` : ""}${q && b % d === 0 ? `The circle at ${z(b)} is open, so it is left out. ` : ""}The integers on it are ${list(ints.map(N))}: ${r}.`, { ...I1, pic: { kind: "ray", lo, hi: Math.max(b + 1, d), den: d, at: a, open: p, dir: 0, to: [b, q] } });
};
/** 4.7.3: how many at most? */
const iw: Maker = (rnd) => {
  const p = who(rnd), [th, lo, hi] = pick(rnd, [["rides", 3, 8], ["tickets", 7, 15], ["books", 6, 14], ["T-shirts", 9, 19]] as [string, number, number][]), { m, k, c } = re(() => { const m = int(rnd, 40, 98), k = int(rnd, 5, 25), c = int(rnd, lo, hi); return (m - k) % c && m - k > 2 * c && Math.floor(m / c) > Math.floor((m - k) / c) ? { m, k, c } : undefined; }), r = Math.floor((m - k) / c), one = th.slice(0, -1);
  return xn(rnd, `${p} has $${m} and wants to keep at least $${k}. One ${one} costs $${c}. What is the greatest number of ${th} that ${p} can pay for?`, r, [
    [r + 1, `${r + 1} ${X} ${c} = ${(r + 1) * c}, and that is more than ${m - k} dollars.`], [Math.floor(m / c), `Then less than $${k} is left.`], [Math.floor((m + k) / c), `The $${k} are not spent, so subtract them.`], [Math.floor(k / c), `$${k} is what ${p} keeps.`], [m - k, `That is how many dollars ${p} can spend.`], [r - 1, `One more is possible: ${r} ${X} ${c} = ${r * c}.`], [r - 2, `More are possible: ${r} ${X} ${c} = ${r * c}.`],
  ], `${p} can spend at most ${m} ${M} ${k} = ${m - k} dollars: ${c}n ≤ ${m - k}. ${r} ${X} ${c} = ${r * c} fits, and ${r + 1} ${X} ${c} = ${(r + 1) * c} does not.`, I1);
};
/** 4.8.1: a chain of three variables. */
const DV: [string, string, string, string, string, string, number[], number[], string][] = [
  ["h", "hours", "m", "dollars", "s", "dollars", [12, 15, 18, 20, 24], [3, 4, 5, 6], "earns m dollars in h hours and saves s dollars of them"],
  ["b", "boxes", "c", "cookies", "p", "plates", [12, 15, 18, 20, 24], [3, 4, 5, 6], "buys b boxes, has c cookies then, and fills p plates with them"],
  ["d", "days", "p", "pages", "c", "chapters", [20, 24, 30, 36], [8, 10, 12], "reads p pages in d days, and that makes c chapters"],
];
const dv: Maker = (rnd) => {
  const [a, , b, , c, , ks, qs, st] = pick(rnd, DV), k = pick(rnd, ks), q = pick(rnd, qs), t = (x: string, y: string, z: string) => `${x} depends on ${y}, and ${y} depends on ${z}.`;
  return xt(rnd, `${who(rnd)} ${st}. Here ${shuffled(rnd, [`${b} = ${k}${a}`, `${c} = ${b}/${q}`]).join(" and ")}. Which sentence is right?`, t(c, b, a), [
    [t(a, b, c), "It is the other way around. The letter that stands alone is the one that depends."], [t(b, c, a), `In ${c} = ${b}/${q} the letter ${c} is worked out from ${b}.`], [t(c, a, b), `In ${b} = ${k}${a} the letter ${b} is worked out from ${a}.`], [t(a, c, b), `${a} is chosen first. It does not depend on the others.`], [t(b, a, c), `${a} is chosen first. It does not depend on the others.`],
  ], `${b} = ${k}${a}: ${b} is worked out from ${a}, so it depends on ${a}. ${c} = ${b}/${q}: ${c} is worked out from ${b}, so it depends on ${b}.`);
};
/** 4.8.2: from the dependent variable back to the independent one. */
const DT: [string, string, string, string, number, number][] = [["Tickets", "Cost ($)", "the number of tickets", "the total cost", 6, 24], ["Hours", "Money ($)", "the number of hours", "the money earned", 11, 24], ["Boxes", "Pencils", "the number of boxes", "the number of all pencils", 8, 30], ["Rows", "Chairs", "the number of rows", "the number of all chairs", 11, 30], ["Minutes", "Pages", "the number of minutes", "the number of printed pages", 14, 40]];
const dt: Maker = (rnd) => {
  const [h1, h2, x1, y1, lo, hi] = pick(rnd, DT), { k, xs, n } = re(() => { const k = int(rnd, lo, hi), x0 = int(rnd, 2, 4), xs = [x0, x0 + int(rnd, 1, 3), 0], n = int(rnd, 9, 30); xs[2] = xs[1] + int(rnd, 1, 3); return n !== k ? { k, xs, n } : undefined; });
  return xn(rnd, `The table shows ${x1} and ${y1}. It goes on with the same rule. What is the independent variable when the dependent variable is ${N(k * n)}?`, n, [
    [k, `That is the change for 1 more. Divide ${N(k * n)} by it.`], [k * n * k, `${N(k * n)} is the dependent variable already. Go back: divide.`], [(k * n) / xs[0], `Divide by the number for 1, not by ${xs[0]}.`], [k * n - k * xs[2] + xs[2], "The two rows do not grow by the same number."], [(k * n) / xs[1], `Divide by the number for 1, not by ${xs[1]}.`], [n - xs[0], `Count from 0, not from ${xs[0]}.`],
  ], `For 1 it is ${k * xs[0]} ${D} ${xs[0]} = ${k}. The dependent variable is ${y1}: ${k}x = ${N(k * n)}, so x = ${N(k * n)} ${D} ${k} = ${n}.`, { ...I1, pic: { kind: "rtab", heads: [h1, h2], rows: [xs, xs.map((x) => k * x)], xy: true } });
};
/** 4.9.1: a number in the rule is missing. */
const ct: Maker = (rnd) => {
  const [x, y] = pick(rnd, [["x", "y"], ["a", "b"], ["m", "n"], ["s", "t"]]), { a, k, x1, x2 } = re(() => { const a = int(rnd, 2, 12), k = int(rnd, 3, 40), x1 = int(rnd, 2, 9), x2 = x1 + int(rnd, 2, 9); return k !== a && k !== x1 ? { a, k, x1, x2 } : undefined; }), y1 = a * x1 + k, r = a * x2 + k;
  return xn(rnd, `The table belongs to ${y} = ${a}${x} + k, where k is one fixed number. Which number is missing in the table?`, r, [
    [a * x2, `Add k, too. Find it with the first pair.`], [k, "That is k. Now use the whole rule."], [y1 + x2 - x1, `When ${x} grows by 1, ${y} grows by ${a}.`], [(y1 / x1) * x2, `${y} is not a multiple of ${x}, because k is added.`], [a * x2 + y1, `${y1} is ${y} for ${x} = ${x1}, not k.`], [r - a, `From ${x1} to ${x2} there are ${x2 - x1} steps.`], [r + a, `From ${x1} to ${x2} there are ${x2 - x1} steps.`],
  ], `The first pair: ${a} ${X} ${x1} + k = ${y1}, so k = ${y1} ${M} ${a * x1} = ${k}. Then ${a} ${X} ${x2} + ${k} = ${r}.`, { int: true, u: a, pic: { kind: "rtab", heads: [x, y], rows: [[x1, x2], [y1, "?"]], xy: true } });
};
/** 4.9.2: the rule backward. */
const et: Maker = (rnd) => {
  const [x, y] = pick(rnd, [["x", "y"], ["a", "b"], ["m", "n"], ["s", "t"]]), { a, b, xs, n } = re(() => { const a = int(rnd, 2, 9), b = int(rnd, 2, 30), s = int(rnd, 1, 2), x0 = int(rnd, 1, 4), xs = [x0, x0 + s, x0 + 2 * s, x0 + 3 * s], n = int(rnd, 11, 40); return a !== b && a !== s ? { a, b, xs, n } : undefined; }), Y = a * n + b, s = xs[1] - xs[0];
  return xn(rnd, `The table goes on with the same rule. For which ${x} is ${y} = ${Y}?`, n, [
    [a * Y + b, `${Y} is ${y}, not ${x}. Go back.`], [(Y + b) / a, `The ${b} is added in the rule, so subtract it.`], [Y / a, `Take away the ${b} first.`], [(Y - b) / (a * s), `The upper numbers grow by ${s}. Find the change for 1.`], [Y - (a * xs[0] + b - xs[0]), "The two rows do not grow by the same number."], [Y - b, `Divide by ${a}, too.`], [(Y - a) / b, `The rule is ${y} = ${a}${x} + ${b}, not the other way around.`], [n - xs[0], `Use the rule for ${x} itself, not for the steps from ${xs[0]}.`],
  ], `When ${x} grows by ${s}, ${y} grows by ${a * s}${s > 1 ? `, so by ${a} for each 1` : ""}. The rule is ${y} = ${a}${x} + ${b}. ${Y} ${M} ${b} = ${a * n}, and ${a * n} ${D} ${a} = ${n}.`, { ...I1, pic: { kind: "rtab", heads: [x, y], rows: [xs, xs.map((z) => a * z + b)], xy: true } });
};
/** 4.9.3: two tanks. */
const fv: Maker = (rnd) => {
  const { a, b, p, q, t } = re(() => { const p = int(rnd, 2, u(15, 9)), q = int(rnd, 2, u(15, 9)), t = int(rnd, 5, 25), b = int(rnd, 2, 12) * u(10, 5), a = b + (p + q) * t; return p !== q && a % 5 === 0 && a - p * t > 0 && [(a - b) / p, (a - b) / q, (a - b) / Math.abs(p - q), a / (p + q), (a + b) / (p + q), a / p].filter((z) => Number.isInteger(z) && z !== t).length > 1 ? { a, b, p, q, t } : undefined; }), L = many("L");
  return xn(rnd, `After m minutes there are w = ${a} ${M} ${p}m ${L} of water in tank A and w = ${b} + ${q}m ${L} in tank B. After how many minutes do both tanks hold the same amount?`, t, [
    [(a - b) / p, `Tank B gets fuller at the same time: ${q} ${L} every minute.`], [(a - b) / q, `Tank A gets emptier at the same time: ${p} ${L} every minute.`], [(a - b) / Math.abs(p - q), `One gets less and one gets more, so the two changes are added: ${p} + ${q}.`], [a / (p + q), `Tank B is not empty at the start. It holds ${b} ${L}.`], [a / p, "Then tank A is empty."], [a - b, `That is the difference at the start, in ${L}.`], [(a + b) / (p + q), `Subtract the two amounts at the start, do not add them.`], [a - p * t, `That is how many ${L} are in each tank then.`],
  ], `At the start A holds ${a} ${M} ${b} = ${a - b} ${L} more. Every minute the difference gets ${p} + ${q} = ${p + q} ${L} smaller. ${a - b} ${D} ${p + q} = ${t}. Then both hold ${a - p * t} ${L}.`, I1);
};
/** 4.9.4: two prices for one thing, and a coupon or a fee. */
const w2: Maker = (rnd) => {
  const [th, one, ex, lo, hi] = pick(rnd, [["T-shirts", "T-shirt", "the picture on it", 9, 18], ["caps", "cap", "the name on it", 8, 16], ["mugs", "mug", "the photo on it", 6, 12], ["bags", "bag", "the logo on it", 9, 20]] as [string, string, string, number, number][]), { a, b, d, off } = re(() => { const a = int(rnd, lo, hi), b = int(rnd, 2, 6), d = int(rnd, 5, 25); return new Set([a, b, d, a + b]).size === 4 && a !== b * 2 ? { a, b, d, off: rnd() < 0.5 } : undefined; }), v = pick(rnd, ["n", "x"]), s = off ? M : "+", o = off ? "+" : M;
  return xt(rnd, `A club orders ${v} ${th}. Each ${one} costs $${a}, and ${ex} costs $${b} more for each. ${off ? `A coupon takes $${d} off the whole order.` : `Shipping costs $${d} for the whole order.`} Which equation gives the total cost c in dollars?`, `c = ${a + b}${v} ${s} ${d}`, [
    [`c = ${a}${v} + ${b} ${s} ${d}`, `The $${b} are paid for each ${one}, not only once.`], [`c = ${a + b}${v} ${o} ${d}`, off ? "A coupon makes the order cheaper." : "Shipping makes the order dearer."], [`c = ${a + b}(${v} ${s} ${d})`, `The $${d} belong to the whole order, not to the number of ${th}.`], [`c = ${a + b + (off ? -d : d) > 1 ? a + b + (off ? -d : d) : a}${v}`, `The $${d} are not ${off ? "taken off" : "paid"} for each ${one}.`], [`c = ${a * b}${v} ${s} ${d}`, `Add $${a} and $${b} for one ${one}, do not multiply them.`], [`c = ${a}${v} ${s} ${d}`, `The $${b} for ${ex} are missing.`],
  ], `One ${one} costs ${a} + ${b} = ${a + b} dollars. ${v} ${th} cost ${a + b}${v}. The $${d} are ${off ? "taken off" : "added"} once: c = ${a + b}${v} ${s} ${d}.`);
};
/** 4.9.5: equal boxes and some single things. */
const rv: Maker = (rnd) => {
  const [box, th, lo, hi] = pick(rnd, [["boxes", "pencils", 12, 48], ["bags", "apples", 6, 20], ["crates", "bottles", 12, 24], ["packs", "cards", 15, 50]] as [string, string, number, number][]), { n, a, s, m } = re(() => { const n = int(rnd, 3, 9), a = int(rnd, lo, hi), s = int(rnd, 3, 20), m = int(rnd, 10, 25); return s !== n && s !== a && a !== m ? { n, a, s, m } : undefined; }), T = n * a + s, r = m * a + s;
  return xn(rnd, `${n} equal ${box} and ${s} single ${th} are ${T} ${th} together. How many ${th} are ${m} of these ${box} and ${s} single ${th}?`, r, [
    [m * a, `The ${s} single ${th} count, too.`], [(T / n) * m, `Take away the ${s} single ${th} before you divide.`], [(T / n) * m + s, `Take away the ${s} single ${th} before you divide.`], [T + m - n, `${m - n} more ${box} are more than ${m - n} ${th}.`], [T * m, `${T} is not the number in one of the ${box}.`], [r - s * 2, `The single ${th} are added.`], [r - a, `There are ${m} ${box}.`], [r + a, `There are ${m} ${box}.`], [(a + 1) * m + s, `Calculate the number in one of the ${box} again.`],
  ], `The ${box} alone: ${T} ${M} ${s} = ${n * a}. One of them: ${n * a} ${D} ${n} = ${a}. Then ${m} ${X} ${a} + ${s} = ${N(m * a)} + ${s} = ${N(r)}.`, { int: true, u: a });
};
/** 4.10.1: from y back to x, far outside the picture. */
const gr0 = (rnd: Rnd) => re(() => { const sy = pick(rnd, [1, 2, 5, 10]), k = sy * int(rnd, 1, 3), b = sy * int(rnd, 0, 3); return k * 2 + b <= 8 * sy && k > 1 ? { sy, k, b } : undefined; });
const eg: Maker = (rnd) => {
  const { sy, k, b } = re(() => { const g = gr0(rnd); return g.b > 0 && g.b !== g.k ? g : undefined; }), n = int(rnd, 11, 40), Y = k * n + b;
  return xn(rnd, `The line goes on in the same way. For which x is y = ${N(Y)}?`, n, [
    [Y / k, `The line starts at ${b}, not at 0. Take away ${b} first.`], [(Y + b) / k, `The ${b} is added in the equation, so subtract it.`], [Y - b, `Divide by ${k}, too.`], [k * Y + b, `${N(Y)} is y, not x. Go back.`], [(Y - b) / sy, `For each step to the right the line goes up by ${k}.`], [(Y - k) / b, `${b} is where the line starts, and ${k} is how much it goes up.`], [n + 1, `For x = ${n + 1} y is ${N(Y + k)}.`], [n - 1, `For x = ${n - 1} y is ${N(Y - k)}.`],
  ], `The line starts at (0, ${b}) and goes up by ${k} for each step: y = ${k}x + ${b}. ${N(Y)} ${M} ${b} = ${N(k * n)}, and ${N(k * n)} ${D} ${k} = ${n}.`, { ...I1, pic: { kind: "plane", x: 5, y: 8, ...(sy > 1 ? { sy } : {}), lns: [{ p: line(k, b, 5, 8 * sy) }] } });
};
/** 4.10.2: the point that two graphs share. */
const tg: Maker = (rnd) => {
  const { a, k, b, x } = re(() => { const k = int(rnd, 1, 6), d = int(rnd, 1, 4), x = int(rnd, 2, 9), b = d * x, a = k + d; return b !== k && a !== x ? { a, k, b, x } : undefined; }), y = a * x, kx = k === 1 ? "x" : `${k}x`, f = (z: number) => k * z + b;
  const on = (z: number): [string, string][] => [[P(z, a * z), `For x = ${z} the second graph is at ${f(z)}, not at ${a * z}.`], [P(z, f(z)), `For x = ${z} the first graph is at ${a * z}, not at ${f(z)}.`]];
  return xt(rnd, `The graphs of y = ${a}x and y = ${kx} + ${b} have one point in common. Which point is it?`, P(x, y), [[P(y, x), "The x-coordinate comes first."], ...shuffled(rnd, [...on(x + 1), ...on(x - 1), ...on(x + 2)]).slice(0, 3), [P(0, b), `Only the second graph goes through ${P(0, b)}.`]], `Both must have the same y. At x = 0 the second graph is ${b} higher. For each step the first one goes up ${a - k} more. ${b} ${D} ${a - k} = ${x}, so x = ${x}: ${a} ${X} ${x} = ${y}, and ${k === 1 ? x : `${k} ${X} ${x}`} + ${b} = ${y}.`);
};
/** 4.10.3: how far does the axis reach? */
const gr: Maker = (rnd) => {
  const { s, c, n, w } = re(() => { const s = int(rnd, 5, 25), c = int(rnd, 3, 14), n = int(rnd, 5, 10), w = pick(rnd, [10, 15, 20, 25]), q = (n * w - s) / c; return !Number.isInteger(q) && q < 35 && q > 4 && Math.floor((n * w) / c) > Math.floor(q) ? { s, c, n, w } : undefined; }), T = n * w, r = Math.floor((T - s) / c);
  return xn(rnd, `A game costs $${s} to join and $${c} for every round. In a graph, the vertical axis for the cost has ${n} spaces, and each space stands for $${w}. Up to which number of rounds does the graph fit?`, r, [
    [Math.floor(T / c), `The $${s} to join are paid, too.`], [r + 1, `${r + 1} rounds cost ${c * (r + 1) + s} dollars, and the axis ends at ${T}.`], [Math.floor((T + s) / c), `The $${s} to join need a part of the axis, so subtract them.`], [T, `The axis ends at ${T} dollars, not at ${T} rounds.`], [Math.floor(T / (s + c)), `The $${s} to join are paid only once.`], [n, "That is the number of spaces."], [r - 1, `One more round fits: ${r} rounds cost ${c * r + s} dollars.`], [r - 2, `More rounds fit: ${r} rounds cost ${c * r + s} dollars.`],
  ], `The axis ends at ${n} ${X} ${w} = ${T} dollars. ${T} ${M} ${s} = ${T - s} dollars are for rounds. ${r} ${X} ${c} = ${r * c} fits, and ${r + 1} ${X} ${c} = ${(r + 1) * c} does not.`, I1);
};
/** 4.10.4: two points give a third one. */
const ig: Maker = (rnd) => {
  const { k, b, x1, x2, n } = re(() => { const k = int(rnd, 2, 9), b = int(rnd, 1, 20), x1 = int(rnd, 1, 4), x2 = x1 + int(rnd, 2, 4), n = x2 + int(rnd, 4, 14); return b !== k ? { k, b, x1, x2, n } : undefined; }), f = (x: number) => k * x + b, r = f(n), s = x2 - x1;
  return xn(rnd, `A line goes through the points ${P(x1, f(x1))} and ${P(x2, f(x2))}. What is y at the point (${n}, y) of the same line?`, r, [
    [k * n, `The line does not go through (0, 0). It starts at ${b}.`], [f(x2) + n - x2, `y grows by ${k} for each step, not by 1.`], [(f(x2) / x2) * n, `The line does not go through (0, 0), so y is not a multiple of x.`], [f(x2) + k * s * (n - x2), `From x = ${x1} to x = ${x2} there are ${s} steps. Find the change for one step.`], [f(x1) + k * (n - x2), `From ${P(x1, f(x1))} there are ${n - x1} steps to x = ${n}.`], [f(x2) + k * s, `That is y for x = ${x2 + s}.`], [f(x2) + k * n, `From x = ${x2} there are only ${n - x2} steps to x = ${n}.`], [r - k, `That is y for x = ${n - 1}.`], [r + k, `That is y for x = ${n + 1}.`],
  ], `From x = ${x1} to x = ${x2} y grows by ${f(x2)} ${M} ${f(x1)} = ${k * s}. That is ${k} for each step. From ${x2} to ${n} there are ${n - x2} steps: ${f(x2)} + ${n - x2} ${X} ${k} = ${r}.`, { int: true, u: k });
};
/** 4.10.5: who arrives later, and by how much? */
const gw: Maker = (rnd) => {
  const [p, q] = two(rnd), { sy, a, b, T } = re(() => { const sy = pick(rnd, u([4, 5, 6], [3, 4])), [a, b] = pick(rnd, [[3, 2], [4, 3], [2, 1], [4, 2], [3, 1]]), T = int(rnd, 5, u(24, 18)) * sy; return a * sy <= u(25, 16) && T % (a * sy) === 0 && T % (b * sy) === 0 && T / (b * sy) <= 9 && T > 6 * sy ? { sy, a, b, T } : undefined; }), A = T / (a * sy), Bt = T / (b * sy), r = Bt - A, km = many("km");
  return xn(rnd, `Line A shows ${p}'s bike ride, and line B shows ${q}'s. They start together, keep their speed, and ride to a lake that is ${T} ${km} away. How many hours after ${p} does ${q} get there?`, r, [
    [Bt, `That is the time ${q} needs. Compare it with the time of ${p}.`], [A, `That is the time ${p} needs.`], [A + Bt, "Subtract the two times, do not add them."], [(a - b) * sy, `That is how many ${km} ${p} rides more in one hour.`], [T / ((a - b) * sy), "Work out the time of each one first, and then subtract."], [r + 1, `${p} needs ${A} hours, and ${q} needs ${Bt} hours.`], [r + 2, `${p} needs ${A} hours, and ${q} needs ${Bt} hours.`], [r - 1, `${p} needs ${A} hours, and ${q} needs ${Bt} hours.`],
  ], `In one hour ${p} rides ${a * sy} ${km}, and ${q} rides ${b * sy} ${km}. ${T} ${D} ${a * sy} = ${A} hours, and ${T} ${D} ${b * sy} = ${Bt} hours. ${Bt} ${M} ${A} = ${r}.`, { ...I1, pic: { kind: "plane", x: 6, y: 6, sy, xl: "h", yl: u("km", "mi"), lns: [{ p: line(a * sy, 0, 6, 6 * sy), n: "A" }, { p: line(b * sy, 0, 6, 6 * sy), n: "B" }] } });
};
export const EXTRA4 = { is, wh, ee, pe, as, aw, ad, ms, md, mw, al, wp, da, dm, dw, si, gi, wi, iw, dv, dt, ct, et, fv, w2, rv, eg, tg, gr, ig, gw };
