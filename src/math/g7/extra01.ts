// Grade 7 Topic 1: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra01.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import { type Cn, clean, dec as N, fra as F, imp, type Maker, rd, rf, rm, usd, xn } from "./build";
import { D, M, NB, P, re, u, who, X, Z } from "./shared";

const I1 = { int: true, below: true } as const, NEG = { below: true } as const;
const isI = (v: number) => Number.isInteger(clean(v));
const AGAIN = "Calculate once more, step by step.";
const SIGN = (v: number): Cn => [-v, "The size is right, but the sign is wrong."];
/** a number in parentheses if it is below 0 */
const p = (v: number, f = N) => (v < 0 ? `(${f(v)})` : f(v));
const sg = (rnd: Rnd) => (rnd() < 0.5 ? -1 : 1);
/** "3 − 5 + 7" from signed numbers, decimals or dollars */
const sum = (l: number[], f = N) => l.map((v, i) => (i ? `${v < 0 ? M : "+"} ${f(Math.abs(v))}` : f(v))).join(" ");
const places = (v: number) => (String(clean(v)).split(".")[1] ?? "").length;

/** 1.1.1: opposites and a point halfway, from the sum of the absolute values. */
const abo: Maker = (rnd) => {
  const k = int(rnd, 7, 68), s = sg(rnd), T = 5 * k, r = s * k;
  return xn(rnd, `a and b are opposite integers, and a is ${s > 0 ? "negative" : "positive"}. The integer c is halfway between 0 and b. You know that |a| + |b| + |c| = ${T}. Which integer is c?`, r, [
    SIGN(r), [2 * r, "That is b. But c is only half as far from 0."], [-2 * r, "That is a."], [(s * T) / 3, "The three absolute values are not equal: c is nearer to 0."], [(-s * T) / 3, "The three absolute values are not equal: c is nearer to 0."], [s * (T - 2 * k), `That is |a| + |c|.`], [(s * T) / 4, "a and b are 2 parts each, and c is 1 part. That makes 5 parts."], [r + 1, AGAIN], [r - 1, AGAIN],
  ], `|c| is 1 part, and |a| and |b| are 2 parts each. That makes 5 parts, and ${T} ${D} 5 = ${k}. b and c are ${s > 0 ? "positive" : "negative"}, because a is ${s > 0 ? "negative" : "positive"}.`, I1);
};
/** 1.1.2: the same changes again and again; what is missing to 0? */
const zero: Maker = (rnd) => {
  const w = u("meters", "feet"), n = int(rnd, 2, 4), { a, b, c } = re(() => { const a = u(int(rnd, 12, 40), int(rnd, 35, 130)), b = u(int(rnd, 3, 20), int(rnd, 10, 70)), c = u(int(rnd, 3, 30), int(rnd, 10, 90)), d = n * (a - b); return a - b > 2 && c !== b && d - c > 2 && d < u(90, 300) ? { a, b, c } : undefined; }), d = n * (a - b), r = d - c, t = ["", "", "twice", "three times", "four times"][n];
  return xn(rnd, `A submarine starts at the surface. It sinks ${a} ${w} and then rises ${b} ${w}. It does these two moves ${t} in all. After that it rises ${c} ${w} more. How many ${w} must it still rise to reach the surface?`, r, [
    [a - b - c, `It makes the two moves ${t}.`], [d, `It has already gone ${c} ${w} up at the end.`], [d + c, `The last ${c} ${w} bring it nearer to the surface.`], [n * (a - b - c), `The last ${c} ${w} come only once.`], [n * a - b - c, `It rises ${b} ${w} each time, too.`], [n * (a + b) - c, `Rising is the opposite of sinking, so subtract ${b}.`], [a - b, "That is the change after the first two moves."], [r + n, AGAIN], [r - n, AGAIN],
  ], `One time: ${a} ${M} ${b} = ${a - b} ${w} down. ${n} times: ${n} ${X} ${a - b} = ${d}. Then ${d} ${M} ${c} = ${r}.`, { int: true });
};
/** 1.1.3: the top floor first, then down past 0. */
const uin: Maker = (rnd) => {
  const { b, n, d, t } = re(() => { const b = int(rnd, 2, 9), n = int(rnd, 20, 75), t = n - b - 1, d = int(rnd, t - b + 1, t + b - 1); return t > 9 && d !== t && d > 5 ? { b, n, d, t } : undefined; }), r = t - d;
  return xn(rnd, `A building has ${n} floors. They are numbered without a gap from ${Z(-b)} up to the top floor, and floor 0 is the lobby. An elevator starts at the top floor and goes ${d} floors down. At which floor does it stop?`, r, [
    SIGN(r), [n - b - d, "Floor 0 is one of the floors, too."], [n - d, `The ${b} floors below 0 and floor 0 are part of the ${n} floors.`], [n + b - d, `The ${b} floors below 0 belong to the ${n} floors.`], [-d, "The elevator does not start at floor 0."], [-b, "That is the lowest floor."], [r - 1, "Count the floors once more, and floor 0, too."], [r + 2, AGAIN],
  ], `Below 0 are ${b} floors, and floor 0 is one more. So the top floor is ${n} ${M} ${b} ${M} 1 = ${t}. ${d} floors down ${d < t ? `lead to ${t} ${M} ${d} = ${r}` : `are ${t} down to 0 and ${d - t} more`}.`, I1);
};
/** 1.1.4: the same step again, then the opposite. */
const inl: Maker = (rnd) => {
  const { a, b } = re(() => { const a = sg(rnd) * int(rnd, 20, 140), b = sg(rnd) * int(rnd, 5, 90), c = 2 * b - a; return a !== b && c && Math.abs(c) < 260 && Math.abs(a - b) > 9 && Math.abs(c) !== Math.abs(b) && Math.abs(c) !== Math.abs(a) ? { a, b } : undefined; }), g = Math.abs(a - b), c = 2 * b - a;
  return xn(rnd, `Three points are on a number line. Point B is exactly halfway between A and C. A is at ${Z(a)}, and B is at ${Z(b)}. Point D is the opposite of C. Which integer is at D?`, -c, [
    [c, "That is point C. D is its opposite."], [-b, "That is the opposite of B."], [-a, "That is the opposite of A."], [-(a + b) / 2, "B is in the middle, not C."], [(a + b) / 2, "B is in the middle, not C."], [-(2 * a - b), "Go from A to B, and then the same way on."], [-g, "That is a distance from 0. Count it from B."], [g, "That is the distance from A to B."],
  ], `From A to B it is ${g} to the ${b > a ? "right" : "left"}, and from B to C the same again: C is at ${Z(c)}. Its opposite is ${Z(-c)}.`, I1);
};
/** 1.1.5: the step, the mark, then signs and bars. */
const gin: Maker = (rnd) => {
  const { n, s, l, k } = re(() => { const n = int(rnd, 7, 16), s = pick(rnd, [3, 4, 5, 6, 7, 8, 9, 12, 15, 20, 25]), l = int(rnd, 2, n - 2), k = int(rnd, 2, n - 1); return k !== l && k !== 2 * l ? { n, s, l, k } : undefined; }), lo = -l * s, hi = (n - l) * s, v = lo + k * s, r = -Math.abs(v);
  return xn(rnd, `A number line goes from ${Z(lo)} to ${hi}. Marks cut it into ${n} equal spaces. The integer p is at the mark ${k} spaces to the right of ${Z(lo)}. Which integer is ${M}|p|?`, r, [
    SIGN(r), [-k * s, `Count the ${k} spaces from ${Z(lo)}, not from 0.`], [k * s, `Count the ${k} spaces from ${Z(lo)}, not from 0.`], [-(k * s - lo), `From ${Z(lo)}, go to the right.`], [lo, "That is the left end of the line."], [-s, "That is the opposite of one space."], [r - s, "Count the spaces once more."], [r + s, "Count the spaces once more."],
  ], `The line is ${N(hi - lo)} units long, and one space is ${N(hi - lo)} ${D} ${n} = ${s}. So p = ${Z(lo)} + ${k * s} = ${Z(v)}. |p| = ${Math.abs(v)}, and ${M}|p| is its opposite.`, { ...I1, u: s, ok: (x) => x !== 0 });
};
/** 1.2.1: the missing numerator. */
const toDec: Maker = (rnd) => {
  const { d, n } = re(() => { const d = pick(rnd, [8, 16, 20, 25, 40, 50, 80, 125]), n = int(rnd, 3, 3 * d); return n % d && n % 2 && n % 5 ? { d, n } : undefined; }), s = rnd() < 0.7 ? -1 : 1, v = (s * n) / d, r = s * n, t = N(v), m = 10 ** places(v), top = Math.round(Math.abs(v) * m);
  return xn(rnd, `n is an integer, and n/${d} = ${t}. Which integer is n?`, r, [
    SIGN(r), [s * top, `Those are the digits of the decimal, but the denominator is ${d}, not ${N(m)}.`], [r + s * d, "Check the whole number of the decimal."], [r - s * d, "Check the whole number of the decimal."], [2 * r, `${d} is not ${2 * d}.`], [r + s, AGAIN], [r - s, AGAIN], [s * (d - (n % d)), "Look at the decimal part once more."],
  ], `The fraction is n ${D} ${d}, so undo the division: ${N(Math.abs(v))} ${X} ${d} = ${n}.${s < 0 ? " The decimal is negative, so n is negative." : ""}`, I1);
};
/** 1.2.2: a repeating decimal greater than 1 as one fraction. */
const rat: Maker = (rnd) => {
  const { d, k, w } = re(() => { const d = pick(rnd, [3, 9, 11, 33]), k = int(rnd, 1, d - 1), w = int(rnd, 1, 9); return (d !== 9 || k % 3) && (d !== 33 || (k % 3 && k % 11)) ? { d, k, w } : undefined; }), one = d === 3 || d === 9, g = String((k * (one ? 9 : 99)) / d).padStart(one ? 1 : 2, "0"), t = `${w}.${g}${g}${one ? g : ""}…`, r = (w * d + k) / d, top = w * d + k;
  return xn(rnd, `The decimal ${t} goes on forever in the same way. Which fraction is equal to it?`, r, [
    [k / d, `The whole number ${w} was left out.`], [(w + k) / d, `${w} whole are ${w * d}/${d}, not ${w}/${d}.`], [(w * d - k) / d, "Add the fraction to the whole number."], [(w * 10 + k) / d, `${w} whole are ${w} ${X} ${d} = ${w * d} parts.`], [d / k, "That is the reciprocal of the fraction part."], [(top + d) / d, `That is 1 too much: the whole number is ${w}.`], [(top - d) / d, `That is 1 too little: the whole number is ${w}.`],
  ], `0.${g}${g}… = ${Number(g)}/${one ? 9 : 99}${d === (one ? 9 : 99) ? "" : ` = ${k}/${d}`}. Together with the ${w} whole that is ${w}${NB}${k}/${d}, and ${w} ${X} ${d} + ${k} = ${top}.`, { f: imp, u: 1 / d });
};
/** 1.2.3: how many integers n make k/n an integer, or a whole number? */
const cls: Maker = (rnd) => {
  const k = pick(rnd, [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 52, 54, 56, 60, 63, 64, 66, 70, 72, 75, 78, 80, 81, 84, 88, 90, 96, 98, 99]), s = sg(rnd), q = int(rnd, 0, 2), fs = Array.from({ length: k }, (_, i) => i + 1).filter((i) => k % i === 0), c = fs.length, r = q ? c : 2 * c, what = ["an integer", "an integer, but not a whole number", "a whole number"][q], need = (s > 0) === (q === 2) ? "positive" : "negative";
  return xn(rnd, `The letter n stands for an integer. For how many different n is the quotient ${Z(s * k)}/n ${what}?`, r, [
    [q ? 2 * c : c, q ? `Half of these give ${q === 2 ? "a negative integer, and that is not a whole number" : "a positive integer, and that is a whole number"}.` : "n can also be negative."], [c - 1, `Count 1 and ${k}, too: both divide ${k}.`], [c + 1, `Count the factors of ${k} once more.`], [2 * c - 1, "Every factor has its opposite, so the count is even."], [2 * c + 1, "n cannot be 0: you cannot divide by 0."], [k, `n must divide ${k} without a remainder.`], [c - 2, `1 and ${k} are factors, too.`], [2 * c - 2, `1 and ${k} are factors, too.`], [2 * c + 2, AGAIN], [c + 2, AGAIN],
  ], `The positive factors of ${k} are ${fs.slice(0, -1).join(", ")} and ${k}: ${c} numbers. ${q ? `The quotient must be ${q === 2 ? "positive" : "negative"}, so n must be ${need}. That leaves ${c} numbers.` : `Their opposites work, too: 2 ${X} ${c} = ${2 * c}.`}`, { int: true });
};
/** 1.3.1: a jump, and back twice as far. */
const adl: Maker = (rnd) => {
  const m = pick(rnd, [2, 2, 3]), { s, j } = re(() => { const s = sg(rnd) * int(rnd, 4, 60), j = sg(rnd) * int(rnd, 5, 48), e = s + j - m * j; return e && e !== -s && e !== j ? { s, j } : undefined; }), e = s + j - m * j, g = Math.abs(e - s);
  return xn(rnd, `You start at ${Z(s)} on a number line and make two jumps. The second jump goes in the other direction, and it is ${m === 2 ? "twice" : "three times"} as long as the first. You stop at ${Z(e)}. Which number does the first jump add?`, j, [
    SIGN(j), [-m * j, "That is the second jump."], [m * j, "That is the length of the second jump."], [(e - s) / (m + 1), "The jumps go in different directions, so their lengths do not add up."], [-(e - s) / (m + 1), "The jumps go in different directions, so their lengths do not add up."], [s + j, "That is the number where the first jump ends."], [e - s, `That is the whole change from ${Z(s)} to ${Z(e)}.`], [j + 1, AGAIN], [j - 1, AGAIN],
  ], `From ${Z(s)} to ${Z(e)} it is ${g} to the ${e > s ? "right" : "left"}. The second jump goes the first one back and ${m === 2 ? "once" : "twice"} its length more, so the first jump is ${m === 2 ? g : `${g} ${D} 2 = ${g / 2}`} long. It goes to the ${j > 0 ? "right" : "left"}.`, I1);
};
/** 1.3.2: two sums in a chain. */
const adi: Maker = (rnd) => {
  const { a, b, c } = re(() => { const [a, b, c] = [0, 0, 0].map(() => sg(rnd) * int(rnd, 12, 95)); return a + b && b + c && new Set([a, b, c].map(Math.abs)).size === 3 && a + b !== b + c ? { a, b, c } : undefined; }), S = a + b, T = b + c;
  return xn(rnd, `a = ${Z(a)}, a + b = ${Z(S)}, and b + c = ${Z(T)}. Which integer is c?`, c, [
    SIGN(c), [b, "That is b. Now use the second sum."], [T + b, "Add the opposite of b, not b."], [T - (S + a), `b is ${Z(S)} + ${P(-a)}: add the opposite of a.`], [T - S, "b is not the same as a + b."], [T - a, "The second sum has b in it, not a."], [S + T, "Find b first."], [c + 1, AGAIN], [c - 1, AGAIN],
  ], `First b: ${Z(S)} + ${P(-a)} = ${Z(b)}. Then c: ${Z(T)} + ${P(-b)} = ${Z(c)}.`, I1);
};
/** 1.3.3: the greatest or the least possible sum. */
const adr: Maker = (rnd) => {
  const { l } = re(() => { const l = [0, 0, 0].map(() => int(rnd, 8, 90)); return new Set(l).size === 3 && Math.max(...l) * 2 !== l[0] + l[1] + l[2] ? { l } : undefined; }), hi = rnd() < 0.5, two = rnd() < 0.6, T = l[0] + l[1] + l[2], big = Math.max(...l), sm = Math.min(...l), mid = T - big - sm;
  const r = two ? (hi ? 2 * big - T : 2 * sm - T) : hi ? T - 2 * sm : T - 2 * big, al = [2 * big - T, 2 * sm - T, 2 * mid - T, T - 2 * sm, T - 2 * big, T - 2 * mid], lone = (two === hi) ? big : sm;
  return xn(rnd, `|a| = ${l[0]}, |b| = ${l[1]}, and |c| = ${l[2]}. Exactly ${two ? "two" : "one"} of the three integers ${two ? "are" : "is"} negative. What is the ${hi ? "greatest" : "least"} possible value of a + b + c?`, r, [
    SIGN(r), ...al.map((v): Cn => [v, v === 2 * mid - T || v === T - 2 * mid ? `There is a ${hi ? "greater" : "smaller"} sum: try another number with the other sign.` : `Look again at how many numbers are negative, and if the sum must be the greatest or the least.`]), [T, "Then no number would be negative."], [-T, "Then all three numbers would be negative."],
  ], `The only ${two ? "positive" : "negative"} number must be ${two ? (hi ? "as great as possible" : "as small as possible") : hi ? "as near to 0 as possible" : "as far from 0 as possible"}: ${Z(two ? lone : -lone)}. The other two make ${Z(two ? lone - T : T - lone)}. ${Z(two ? lone : -lone)} + ${P(two ? lone - T : T - lone)} = ${Z(r)}.`, I1);
};
/** 1.3.4: where does the long sum end? */
const ad3: Maker = (rnd) => {
  const m = int(rnd, 12, 90), k = int(rnd, 2, 3), up = rnd() < 0.6 ? 1 : -1, n = up * (m + k), left = Array.from({ length: k }, (_, i) => up * (m + i + 1)), S = left.reduce((a, b) => a + b, 0), way = up > 0 ? "from" : "down from";
  return xn(rnd, `Kai adds all integers ${way} ${Z(-up * m)} ${up > 0 ? "up " : ""}to the integer n, and no number is left out. The sum is ${Z(S)}. Which integer is n?`, n, [
    SIGN(n), [up * (m + 1), `That is only the first number that has no partner.`], [S, "That is the sum, not the last number."], [S - up * m, `The numbers from ${Z(-up * m)} to ${Z(up * m)} make 0 together.`], [n + up, `Then ${Z(n + up)} would be in the sum, too.`], [n - up, `Then the sum would be ${Z(S - n)}.`], [up * m, "Then the sum would be 0."], [up * (m + k + 2), AGAIN],
  ], `From ${Z(-up * m)} to ${Z(up * m)} everything makes 0. Then ${left.map((v, i) => (i ? P(v) : Z(v))).join(" + ")} = ${Z(S)}, so the last number is ${Z(n)}.`, I1);
};
/** 1.4.1: from point to point with differences. */
const sul: Maker = (rnd) => {
  const { x, y, c } = re(() => { const x = sg(rnd) * int(rnd, 5, 60), y = sg(rnd) * int(rnd, 5, 60), c = sg(rnd) * int(rnd, 3, 50), a = c + y + x; return a && c + y && Math.abs(x) !== Math.abs(y) && Math.abs(a) < 110 ? { x, y, c } : undefined; }), b = c + y, a = b + x, way = (v: number) => `${Math.abs(v)} to the ${v > 0 ? "right" : "left"}`;
  return xn(rnd, `A, B and C are integers on a number line. A ${M} B = ${Z(x)}, B ${M} C = ${Z(y)}, and C = ${Z(c)}. Which integer is A?`, a, [
    SIGN(a), [b, "That is B. Now go on to A."], [b - x, `A is ${way(x)} of B.`], [c - y + x, `B is ${way(y)} of C.`], [c - y - x, "Both steps go the wrong way."], [x + y, "That is A − C. Do not forget where C is."], [c + x, "That leaves out the step from C to B."], [a + 1, AGAIN], [a - 1, AGAIN],
  ], `B is ${way(y)} of C: ${Z(b)}. A is ${way(x)} of B: ${Z(a)}.`, I1);
};
/** 1.4.2: words, then an equation. */
const sui: Maker = (rnd) => {
  const { b, d, e, less } = re(() => { const b = sg(rnd) * int(rnd, 12, 90), d = int(rnd, 5, 45), e = sg(rnd) * int(rnd, 12, 90), less = rnd() < 0.5, x = (less ? e - d : e + d) + b; return x && Math.abs(b) !== Math.abs(e) && (less ? e - d : e + d) ? { b, d, e, less } : undefined; }), t = less ? e - d : e + d, x = t + b;
  return xn(rnd, `You subtract ${Z(b)} from a number. The result is ${d} ${less ? "less" : "greater"} than ${Z(e)}. What is the number?`, x, [
    SIGN(x), [t, "That is the result of the subtraction, not the number."], [t - b, `Undo the subtraction: add ${Z(b)}.`], [(less ? e + d : e - d) + b, `${d} ${less ? "less" : "greater"} than ${Z(e)} is ${Z(t)}.`], [e + b, `The result is not ${Z(e)}. It is ${d} ${less ? "less" : "greater"}.`], [(less ? d - e : d + e) - b, AGAIN], [x + 1, AGAIN], [x - 1, AGAIN],
  ], `${d} ${less ? "less" : "greater"} than ${Z(e)} is ${Z(t)}. To undo the subtraction, add ${P(b)}: ${Z(t)} + ${P(b)} = ${Z(x)}.`, I1);
};
/** 1.4.3: two animals under water and a bird above it. */
const swp: Maker = (rnd) => {
  const w = u("meters", "feet"), { a, b, d, c } = re(() => { const a = u(int(rnd, 40, 95), int(rnd, 130, 380)), b = u(int(rnd, 12, 60), int(rnd, 30, 250)), d = u(int(rnd, 4, 25), int(rnd, 12, 90)), c = u(int(rnd, 5, 30), int(rnd, 15, 95)); return b < a - u(4, 15) && a - b + d !== a && b !== d && c !== d && c !== b ? { a, b, d, c } : undefined; }), h = -a + b - d, r = c - h;
  return xn(rnd, `A diver is at ${Z(-a)} ${w}. A dolphin is ${b} ${w} above the diver, and a bird flies at ${c} ${w}. Now the dolphin dives ${d} ${w} deeper. How many ${w} higher than the dolphin is the bird now?`, r, [
    [c + a, "That is the difference between the bird and the diver."], [-h - c, "The bird is above the water, and the dolphin is below it. So add both distances from 0."], [-h, "That is only the way from the dolphin to the surface."], [c + a - b, `The dolphin dives ${d} ${w} deeper.`], [r - 2 * d, "The dolphin goes down, so the bird is farther away."], [c + a + b + d, "The dolphin is above the diver, so it is nearer to the surface."], [c + b + d, "Start at the place of the diver."], [r + 2, AGAIN], [r - 2, AGAIN],
  ], `The dolphin starts at ${Z(-a)} + ${b} = ${Z(b - a)}. After the dive it is at ${Z(b - a)} ${M} ${d} = ${Z(h)}. The difference is ${c} ${M} ${P(h)} = ${r}.`, { int: true });
};
/** 1.4.4: the difference swapped, and used again. */
const sur: Maker = (rnd) => {
  const d = sg(rnd) * int(rnd, 12, 180), [a, b] = pick(rnd, [["a", "b"], ["x", "y"], ["m", "n"], ["p", "q"]]), k = rnd() < 0.5, r = k ? -2 * d : 2 * d, one = `(${a} ${M} ${b})`, two = `(${b} ${M} ${a})`;
  return xn(rnd, `You know that ${a} ${M} ${b} = ${Z(d)}. What is the value of ${k ? `${two} ${M} ${one}` : `${one} ${M} ${two}`}?`, r, [
    SIGN(r), [0, `${b} ${M} ${a} and ${a} ${M} ${b} are opposites, not equal numbers.`], [d, `That is only ${a} ${M} ${b}.`], [-d, `That is only ${b} ${M} ${a}.`], [d * d, "Subtract the two differences, do not multiply them."], [r / 2 + 2, AGAIN], [3 * (r / 2), "There are only two differences."], [r + 2, AGAIN], [r - 2, AGAIN],
  ], `${b} ${M} ${a} is the opposite of ${a} ${M} ${b}, so it is ${Z(-d)}. Then ${k ? `${Z(-d)} ${M} ${P(d)}` : `${Z(d)} ${M} ${P(-d)}`} = ${Z(r)}.`, I1);
};
/** 1.4.5: the same number in both blanks. */
const ceq: Maker = (rnd) => {
  const { a, c, x } = re(() => { const a = sg(rnd) * int(rnd, 11, 90), x = sg(rnd) * int(rnd, 3, 60), c = 2 * x - a; return c && Math.abs(c) < 150 && Math.abs(a) !== Math.abs(x) && Math.abs(c) !== Math.abs(a) ? { a, c, x } : undefined; }), l = a > 0 ? `+ ${a}` : `${M} ${-a}`; // ___ + a = C − ___, so 2x = C − a
  const A = a, C = c + 2 * a;
  return xn(rnd, `The same number goes into both blanks: ___ ${l} = ${Z(C)} ${M} ___. Which number is it?`, x, [
    SIGN(x), [C - A, "That is twice the number. Take half of it."], [A - C, "That is twice the number, with the wrong sign."], [(C + A) / 2, `Take ${P(A)} away from ${Z(C)}, do not add it.`], [C + A, `Take ${P(A)} away from ${Z(C)}, and then take half.`], [C, "That works only for the right side."], [x + 1, `Put ${Z(x + 1)} into both blanks: the two sides are not equal.`], [x - 1, `Put ${Z(x - 1)} into both blanks: the two sides are not equal.`],
  ], `Add the number to both sides: twice the number ${l} = ${Z(C)}. So twice the number is ${Z(C - A)}, and the number is ${Z(x)}. Check: both sides are ${Z(x + A)}.`, I1);
};
/** 1.5.1: between two points, twice or three times as far from one. */
const dst: Maker = (rnd) => {
  const m = pick(rnd, [2, 3]), { a, b, s } = re(() => { const s = int(rnd, 11, 39) / 10, a = (rnd() < 0.8 ? -1 : 1) * rd(rnd, 1.1, 9.8, 1), b = clean(a + s * (m + 1)); return b > 0.05 && b % 1 && clean(a + m * s) && clean(a + s) && Math.abs(a + m * s) > 0.05 && Math.abs(a + s) > 0.05 ? { a, b, s } : undefined; }), far = rnd() < 0.5, r = clean(far ? a + m * s : a + s), d = clean(b - a), t = m === 2 ? "twice" : "three times", v = (n: number) => N(clean(n));
  return xn(rnd, `A is at ${N(a)}, and B is at ${N(b)} on a number line. Point C lies between A and B. It is ${t} as far from ${far ? "A as from B" : "B as from A"}. Which number is at C?`, r, [
    [far ? a + s : a + m * s, `Then C would be ${t} as far from ${far ? "B as from A" : "A as from B"}.`], [(a + b) / 2, "That is the point halfway between A and B."], [far ? m * s : s, `That is the distance from A to C. Count it from ${N(a)}.`], [far ? a + d / m : a + d / (m + 1) / m, `The way has ${m + 1} equal parts.`], SIGN(r), [b - d / m, `The way has ${m + 1} equal parts, not ${m}.`], [r + 0.1, AGAIN], [r - 0.1, AGAIN],
  ], `From A to B it is ${v(d)}. That is ${m + 1} equal parts of ${v(d)} ${D} ${m + 1} = ${v(s)}. C is ${far ? `${m} parts` : "1 part"} from A: ${N(a)} + ${v(far ? m * s : s)} = ${v(r)}.`, { ...NEG, u: 0.1 });
};
/** 1.5.2: the third of three numbers. */
const ars: Maker = (rnd) => {
  const { a, b, t } = re(() => { const a = -rm(rnd, 1, 6, [2, 4, 5]), b = rd(rnd, 1.1, 7.9, 1), t = sg(rnd) * rd(rnd, 0.5, 9.8, 1); return clean(a + b) && clean(t - a - b) ? { a: clean(a), b, t } : undefined; }), k = clean(a + b), r = clean(t - k);
  return xn(rnd, `The sum of three numbers is ${N(t)}. One of them is ${F(a)}, and another is the opposite of ${N(-b)}. What is the third number, as a decimal?`, r, [
    SIGN(r), [t - a + b, `The opposite of ${N(-b)} is ${N(b)}.`], [t + k, "Take the two known numbers away from the sum, do not add them."], [k, "That is the sum of the two known numbers."], [t - a, "There is a second known number, too."], [t - b, "There is another known number, too."], [t - clean(-a + b), `${F(a)} is negative.`], [r + 1, AGAIN], [r - 1, AGAIN],
  ], `The two known numbers make ${N(a)} + ${N(b)} = ${N(k)}. The third number is ${N(t)} ${M} ${p(k)} = ${N(r)}.`, NEG);
};
/** 1.5.3: a letter that disappears. */
const aru: Maker = (rnd) => {
  const { a, b } = re(() => { const a = sg(rnd) * rd(rnd, 1.1, 9.8, 1), b = sg(rnd) * rd(rnd, 1.1, 9.8, 1); return Math.abs(a) !== Math.abs(b) ? { a, b } : undefined; }), x = pick(rnd, ["x", "a", "n", "k"]), r = clean(a + b), t = (v: number) => `${v > 0 ? "+" : M} ${N(Math.abs(v))}`; // −(x − a) + (x + b)
  return xn(rnd, `${M}(${x} ${t(-a)}) + (${x} ${t(b)}) has the same value for every number ${x}. What is this value?`, r, [
    SIGN(r), [clean(b - a), "The minus sign takes the opposite of both numbers in its parentheses."], [clean(a - b), "Only the first parentheses have a minus sign in front."], [0, `Only ${M}${x} and ${x} make 0. The other two numbers stay.`], [a, `The second parentheses have ${N(b)}, too.`], [b, `The first parentheses give ${N(a)}, too.`], [clean(r + 1), AGAIN], [clean(r - 1), AGAIN],
  ], `Without the first parentheses: ${M}${x} ${t(a)} + ${x} ${t(b)}. ${M}${x} and ${x} make 0, and ${sum([a, b])} = ${N(r)}.`, NEG);
};
/** 1.5.4: how much was the bill? */
const dec2: Maker = (rnd) => {
  const n = who(rnd), { a, b, e } = re(() => { const a = -int(rnd, 812, 5980) / 100, b = int(rnd, 40, 160), m = a + b, e = (rnd() < 0.6 ? -1 : 1) * int(rnd, 312, 4990) / 100; return m > 9 && m - e > 11 && m - e < 120 && clean(a * 100) % 10 && clean(e * 100) % 10 ? { a, b, e } : undefined; }), m = clean(a + b), r = clean(m - e);
  return xn(rnd, `An account shows ${usd(a)}. ${n} pays in ${usd(b)}. Then a bill is paid, and after that the account shows ${usd(e)}. How much was the bill?`, r, [
    [Math.abs(clean(m + e)), e < 0 ? `From ${usd(m)} to ${usd(e)}, the account passes 0. So add both parts.` : `The account goes from ${usd(m)} down to ${usd(e)}: subtract.`], [clean(-a + b - e), `The account started with a debt, so ${usd(b)} did not all stay.`], [m, "That is what the account shows before the bill."], [clean(b - e), "The account did not start at $0."], [clean(Math.abs(a) + Math.abs(e)), `${n} pays in ${usd(b)}, too.`], [clean(r + 1), AGAIN], [clean(r - 1), AGAIN], [clean(r + 0.1), AGAIN], [clean(r - 0.1), AGAIN],
  ], `Before the bill: ${N(a)} + ${b} = ${N(m)}. The bill is the difference ${N(m)} ${M} ${p(e)} = ${N(r)}.`, { f: usd });
};
/** 1.5.5: two equations with fractions. */
const frc: Maker = (rnd) => {
  const q = (lo: number, hi: number) => sg(rnd) * (int(rnd, lo, hi) + rf(rnd, [2, 3, 4, 6])), { p1, a, b } = re(() => { const p1 = q(1, 3), a = q(0, 2), b = q(0, 2); return Math.abs(p1 + a) > 1e-9 && Math.abs(a + b) > 1e-9 && Math.abs(Math.abs(a) - Math.abs(b)) > 1e-9 ? { p1, a, b } : undefined; }), s = p1 + a, t = a + b, o = (v: number) => p(v, F);
  return xn(rnd, `You know that ${F(p1)} + a = ${F(s)}, and a + b = ${F(t)}. Which number is b?`, b, [
    SIGN(b), [a, "That is a. Now use the second equation."], [t + a, "Take a away from the second sum, do not add it."], [t - (s + p1), `a is ${F(s)} ${M} ${o(p1)}.`], [t - s, "The second sum has a in it, not the first sum."], [t - p1, `The second sum has a in it, not ${F(p1)}.`], [b + 1, AGAIN], [b - 1, AGAIN],
  ], `First a: ${F(s)} ${M} ${o(p1)} = ${F(a)}. Then b: ${F(t)} ${M} ${o(a)} = ${F(b)}.`, { ...NEG, f: F });
};
/** 1.6.1: at most how many negative factors? */
const mur: Maker = (rnd) => {
  const n = int(rnd, 9, 40), k = int(rnd, 2, 7), neg = rnd() < 0.5, m = n - k, odd = m % 2 === 1, r = odd === neg ? m : m - 1, w = neg ? "negative" : "positive";
  return xn(rnd, `The product of ${n} integers is ${w}. At least ${k} of the integers are positive, and none is 0. How many of the integers can be negative at most?`, r, [
    [odd === neg ? m - 1 : m, `${odd === neg ? m - 1 : m} negative factors make the product ${neg ? "positive" : "negative"}.`], [n % 2 === (neg ? 1 : 0) ? n : n - 1, `At least ${k} factors are positive.`], [n, `At least ${k} factors are positive.`], [k, "That is how many are positive at least."], [r - 2, "That is possible, but it is not the greatest count."], [r + 2, `Then fewer than ${k} factors would be positive.`], [r - 1, `The count of negative factors must be ${neg ? "odd" : "even"}.`], [r + 1, `${odd === neg ? "Then too few factors would be positive." : `The count of negative factors must be ${neg ? "odd" : "even"}.`}`],
  ], `At most ${n} ${M} ${k} = ${m} can be negative. A ${w} product needs an ${neg ? "odd" : "even"} count of negative factors${r === m ? `, and ${m} is ${neg ? "odd" : "even"}` : `. But ${m} is ${neg ? "even" : "odd"}, so take 1 less: ${r}`}.`, { int: true });
};
/** 1.6.2: the first jump past a number. */
const mun: Maker = (rnd) => {
  const { s, j, t } = re(() => { const s = int(rnd, 15, 95), j = int(rnd, 6, 19), t = int(rnd, 8, 80), q = (s + t) / j; return !isI(q) && q > 4 && !isI(s / j) ? { s, j, t } : undefined; }), g = s + t, r = Math.ceil(g / j);
  return xn(rnd, `You start at ${s} on a number line and make equal jumps of ${Z(-j)}. After how many jumps are you at a number less than ${Z(-t)} for the first time?`, r, [
    [r - 1, `After ${r - 1} jumps you are at ${Z(s - j * (r - 1))}. That is still greater than ${Z(-t)}.`], [Math.ceil(s / j), "Then you are only past 0."], [Math.ceil(t / j), `You do not start at 0, but at ${s}.`], [r + 1, `After ${r} jumps you are already at ${Z(s - j * r)}.`], [Math.ceil(Math.abs(s - t) / j), `From ${s} to ${Z(-t)}, add both distances from 0.`], [r + 2, `After ${r} jumps you are already at ${Z(s - j * r)}.`], [r - 2, AGAIN], [r + 3, AGAIN],
  ], `From ${s} to ${Z(-t)} it is ${s} + ${t} = ${g}. ${r - 1} jumps are only ${N(j * (r - 1))}, and ${r} jumps are ${N(j * r)}. After ${r} jumps you are at ${Z(s - j * r)}.`, { int: true });
};
/** 1.6.3: two integers from their product and their sum. */
const mui: Maker = (rnd) => {
  const { a, b } = re(() => { const a = sg(rnd) * int(rnd, 2, 15), b = sg(rnd) * int(rnd, 2, 15); return a < b && a + b && !(a > 0 && b > 0) ? { a, b } : undefined; }), low = rnd() < 0.5, r = low ? a : b, o = low ? b : a;
  return xn(rnd, `The product of two integers is ${Z(a * b)}, and their sum is ${Z(a + b)}. Which is the ${low ? "smaller" : "greater"} one of the two integers?`, r, [
    [o, `That is the ${low ? "greater" : "smaller"} one.`], [-o, `${Z(-o)} and ${Z(-r)} have the same product, but the sum ${Z(-a - b)}.`], [-r, `${Z(-o)} and ${Z(-r)} have the same product, but the sum ${Z(-a - b)}.`], [a + b, "That is the sum of the two integers."], [r + 1, `${Z(r + 1)} does not fit: try the product and the sum.`], [r - 1, `${Z(r - 1)} does not fit: try the product and the sum.`], [b - a, "That is how far apart they are."],
  ], `The two integers are ${Z(a)} and ${Z(b)}: ${Z(a)} ${X} ${P(b)} = ${Z(a * b)}, and ${Z(a)} + ${P(b)} = ${Z(a + b)}. ${Z(a)} is less than ${Z(b)}.`, { ...I1, ok: (v) => v !== 0 });
};
/** 1.7.1: the temperature some hours ago. */
const mur2: Maker = (rnd) => {
  const { c, h, t } = re(() => { const c = sg(rnd) * (int(rnd, 0, 2) + rf(rnd, [2, 4])), h = int(rnd, 3, 9), t = int(rnd, -15, 15), r = t - h * c; return r && Math.abs(r) < 30 && t ? { c, h, t } : undefined; }), r = t - h * c, up = c > 0;
  return xn(rnd, `The temperature changes by ${F(c)} ${Math.abs(c) < 1 ? "degree" : "degrees"} every hour. Now it is ${Z(t)} ${Math.abs(t) === 1 ? "degree" : "degrees"}. How many degrees was it ${h} hours ago?`, r, [
    SIGN(r), [t + h * c, `That is the temperature in ${h} hours, not ${h} hours ago.`], [-h * c, "That is only the change. Start at the temperature now."], [h * c, "That is only the change. Start at the temperature now."], [t - c, "That is the temperature one hour ago."], [r + 1, AGAIN], [r - 1, AGAIN], [t - (h - 1) * c, `That goes back only ${h - 1} hours.`], [t - (h + 1) * c, `That goes back ${h + 1} hours.`],
  ], `Every hour it gets ${up ? "warmer" : "colder"}, so ${h} hours ago it was ${up ? "colder" : "warmer"}. Going back ${h} hours: ${Z(-h)} ${X} ${p(c, F)} = ${F(-h * c)}. Then ${Z(t)} + ${p(-h * c, F)} = ${F(r)}.`, { ...NEG, f: F });
};
/** 1.7.2: money in and out every month. */
const mud: Maker = (rnd) => {
  const { a, o, i, n } = re(() => { const a = int(rnd, 12, 90), o = int(rnd, 45, 160) / 10, i = int(rnd, 20, 120) / 10, n = int(rnd, 4, 12), r = a + n * (i - o); return o - i > 0.9 && clean(r) && !isI(o) && Math.abs(r) < 90 ? { a, o, i, n } : undefined; }), c = clean(i - o), r = clean(a + n * c), nm = who(rnd);
  return xn(rnd, `${nm}'s account shows ${usd(a)}. Every month, ${usd(o)} goes out and ${usd(i)} comes in. Nothing else changes. What does the account show after ${n} months?`, r, [
    SIGN(r), [clean(n * c), `That is only the change. The account started at ${usd(a)}.`], [clean(a - n * c), "More goes out than comes in, so the account goes down."], [clean(a + c), "That is the account after 1 month."], [clean(a - n * o + i), `${usd(i)} comes in every month, not only once.`], [clean(a - n * (o + i)), `${usd(i)} comes in, so it does not go out.`], [clean(a + (n - 1) * c), `That is the account after ${n - 1} months.`], [clean(a + (n + 1) * c), `That is the account after ${n + 1} months.`],
  ], `One month: ${N(-o)} + ${N(i)} = ${N(c)}. ${n} months: ${n} ${X} ${p(c)} = ${N(n * c)}. Then ${a} + ${p(clean(n * c))} = ${N(r)}.`, { ...NEG, f: usd });
};
/** 1.7.3: the number first, then its product with itself. */
const muf: Maker = (rnd) => {
  const { a, x } = re(() => { const a = sg(rnd) * rf(rnd, [2, 3, 4, 5, 6, 8]), x = sg(rnd) * rf(rnd, [2, 3, 4, 5, 6, 7]); return Math.abs(Math.abs(a) - Math.abs(x)) > 1e-9 && a + x < 1.2 && !(a > 0 && x > 0) ? { a, x } : undefined; }), c = a * x, r = x * x;
  return xn(rnd, `The number n makes ${F(a)} ${X} n = ${F(c)} true. What is n ${X} n?`, r, [
    SIGN(r), [x, `That is n. Now multiply it by itself.`], [2 * x, "That is n + n, not n × n."], [Math.abs(x), "Multiply n by itself: numerator and denominator."], [c * c, `That multiplies ${F(c)} by itself, not n.`], [(a * c) ** 2, `To find n, divide by ${F(a)}.`], [r * 2, AGAIN], [a * a, `That multiplies ${F(a)} by itself, not n.`], [1 / r, "The fraction is upside down."],
  ], `n = ${F(c)} ${D} ${p(a, F)} = ${F(x)}. Then ${F(x)} ${X} ${p(x, F)} = ${F(r)}.`, { ...NEG, f: F });
};
/** 1.8.1: two quotients in a chain. */
const der: Maker = (rnd) => {
  const { q, k, c } = re(() => { const q = sg(rnd) * int(rnd, 2, 12), k = sg(rnd) * int(rnd, 2, 12), c = sg(rnd) * int(rnd, 2, 9); return Math.abs(q * k * c) < 700 && Math.abs(q) !== Math.abs(k) ? { q, k, c } : undefined; }), b = k * c, a = q * b, [l, m, n] = pick(rnd, [["a", "b", "c"], ["x", "y", "z"], ["k", "m", "n"]]);
  return xn(rnd, `${l} ${D} ${m} = ${Z(q)}, ${m} ${D} ${n} = ${Z(k)}, and ${n} = ${Z(c)}. Which integer is ${l}?`, a, [
    SIGN(a), [b, `That is ${m}. Now use the first division.`], [-b, `That is ${m} with the wrong sign.`], [q * c, `The first division has ${m} in it, not ${n}.`], [q * k, `That is ${l} ${D} ${n}.`], [-q * k, `Use ${n}, too.`], [a + q, AGAIN], [a - q, AGAIN], [q + b, `${l} is ${Z(q)} times ${m}, so multiply.`],
  ], `${m} = ${Z(k)} ${X} ${P(c)} = ${Z(b)}. Then ${l} = ${Z(q)} ${X} ${P(b)} = ${Z(a)}.`, I1);
};
/** 1.8.2: a minus sign in front of the blank. */
const eqs: Maker = (rnd) => {
  const { d, q, e } = re(() => { const d = int(rnd, 3, 14), q = sg(rnd) * int(rnd, 3, 15), e = sg(rnd) * int(rnd, 3, 12); return d !== Math.abs(e) ? { d, q, e } : undefined; }), r = -q * d, t = q * e;
  return xn(rnd, `${M}(n/${d}) = ${Z(t)}/${P(e)}. Which integer is n?`, r, [
    SIGN(r), [q, `That is the value of ${Z(t)}/${P(e)}.`], [-q, `That is n/${d}. Multiply it by ${d}.`], [t, `The denominators ${d} and ${Z(e)} are not equal.`], [-t, `The denominators ${d} and ${Z(e)} are not equal.`], [-q * (d + 1), AGAIN], [-q * (d - 1), AGAIN], [d - q, `Multiply by ${d}, do not add it.`],
  ], `${Z(t)} ${D} ${P(e)} = ${Z(q)}. So n/${d} is the opposite, ${Z(-q)}, and n = ${Z(-q)} ${X} ${d} = ${Z(r)}.`, I1);
};
/** 1.8.3: the mean is known, one value is missing. */
const div3: Maker = (rnd) => {
  const n = int(rnd, 4, 6), { l, m, x } = re(() => { const l = Array.from({ length: n - 1 }, () => int(rnd, -16, 9)), m = int(rnd, -11, 5), x = n * m - l.reduce((a, b) => a + b, 0); return m && x && x > -22 && x < 15 && Math.min(...l) < 0 && Math.max(...l) > 0 && !l.includes(x) && new Set(l).size > 2 ? { l, m, x } : undefined; }), s = l.reduce((a, b) => a + b, 0);
  return xn(rnd, `The mean of the temperatures on ${n} days is ${Z(m)} ${Math.abs(m) === 1 ? "degree" : "degrees"}. On ${n - 1} of the days it was ${l.slice(0, -1).map(Z).join(", ")} and ${Z(l[n - 2])} degrees. How many degrees was it on the other day?`, x, [
    SIGN(x), [m, "That is the mean, not the missing temperature."], [n * m + s, "Take the known sum away, do not add it."], [s, `That is the sum of the ${n - 1} known temperatures.`], [n * m, `That is the sum of all ${n} temperatures.`], [(n - 1) * m - s, `The mean is for ${n} days, not for ${n - 1}.`], [m - s, `Multiply the mean by ${n} first.`], [x + 1, AGAIN], [x - 1, AGAIN],
  ], `All ${n} days together: ${n} ${X} ${P(m)} = ${Z(n * m)}. The known days together: ${Z(s)}. So the other day: ${Z(n * m)} ${M} ${P(s)} = ${Z(x)}.`, I1);
};
/** 1.8.4: work backward through three steps. */
const cmd: Maker = (rnd) => {
  const { x, a, b, d, e } = re(() => { const x = sg(rnd) * int(rnd, 3, 30), a = -int(rnd, 2, 9), b = sg(rnd) * int(rnd, 5, 60), d = sg(rnd) * int(rnd, 2, 9), e = (x * a + b) / d; return isI(e) && e && Math.abs(e) > 1 && Math.abs(e) < 90 && Math.abs(a) !== Math.abs(d) ? { x, a, b, d, e } : undefined; }), m = e * d, k = m - b, add = b > 0 ? `adds ${b}` : `subtracts ${-b}`, n = who(rnd);
  return xn(rnd, `${n} thinks of a number. ${n} multiplies it by ${Z(a)}, then ${add}, and then divides the result by ${Z(d)}. Now ${n} has ${Z(e)}. What was the first number?`, x, [
    SIGN(x), [(m + b) / a, `Undo the second step: ${b > 0 ? `subtract ${b}` : `add ${-b}`}.`], [k, `The first step is not undone yet: divide by ${Z(a)}.`], [m, "That is the number before the last step."], [(-m - b) / a, "Look at the sign when you undo the division."], [(e - b) / a, "The last step was a division. Undo it first."], [(x * a + b) / d * a, "Go backward, and undo each step."], [x + 1, AGAIN], [x - 1, AGAIN],
  ], `Go backward. Before the division: ${Z(e)} ${X} ${P(d)} = ${Z(m)}. Before the second step: ${Z(m)} ${b > 0 ? M : "+"} ${Math.abs(b)} = ${Z(k)}. At the start: ${Z(k)} ${D} ${P(a)} = ${Z(x)}.`, I1);
};
/** 1.9.1: the number behind a quotient, then the product. */
const drn: Maker = (rnd) => {
  const { a, q } = re(() => { const a = sg(rnd) * rf(rnd, [2, 3, 4, 5, 6, 8]), q = sg(rnd) * int(rnd, 2, 24); return !(a > 0 && q > 0) ? { a, q } : undefined; }), n = a * q, r = n * a, nm = who(rnd);
  return xn(rnd, `${nm} divides a number by ${F(a)} and gets ${Z(q)}. But ${nm} should multiply the number by ${F(a)}. What is the right result?`, r, [
    SIGN(r), [n, "That is the number itself. Now multiply it."], [-n, AGAIN], [q / a, `To find the number, multiply ${Z(q)} by ${F(a)}. Do not divide.`], [q * 2, AGAIN], [q / (a * a), "Undo the division first, with a multiplication."], [r + 1, AGAIN], [r - 1, AGAIN], [q, "That is the wrong result."],
  ], `The number is ${Z(q)} ${X} ${p(a, F)} = ${F(n)}. Then ${F(n)} ${X} ${p(a, F)} = ${F(r)}.`, { ...NEG, f: F });
};
/** 1.9.2: the distributive property backward. */
const mdr: Maker = (rnd) => {
  const pl = rnd() < 0.5, { a, b, c } = re(() => { const a = int(rnd, 3, 19), T = pick(rnd, [10, 20, 30, 40, 50, 100]), b = pl ? rd(rnd, 1.1, T - 1.1, 1) : rd(rnd, T + 1.1, T + 9.8, 1), c = clean(Math.abs(T - b)); return b !== c && c > 1 ? { a, b, c } : undefined; }), T = clean(pl ? b + c : b - c), r = -a * T, wrong = clean(pl ? b - c : b + c);
  return xn(rnd, `Look for an easy way to find ${Z(-a)} ${X} ${N(b)} ${pl ? "+" : M} (${Z(-a)}) ${X} ${N(c)}. What is the value?`, r, [
    SIGN(r), [-a * wrong, pl ? `Add ${N(b)} and ${N(c)}: both products are added.` : `Subtract ${N(c)} from ${N(b)}: the second product is subtracted.`], [a * wrong, "Look at the sign of each product once more."], [-2 * a * T, `The factor ${Z(-a)} comes only once in front of the parentheses.`], [T - a, `Multiply by ${Z(-a)}, do not add it.`], [-T, `Multiply by ${Z(-a)}, too.`], [r + a, AGAIN], [r - a, AGAIN], [r * 10, "That is ten times too much."],
  ], `Both products have the factor ${Z(-a)}: ${Z(-a)} ${X} (${N(b)} ${pl ? "+" : M} ${N(c)}) = ${Z(-a)} ${X} ${N(T)} = ${N(r)}.`, NEG);
};
/** 1.9.3: the number in the middle. */
const mdq: Maker = (rnd) => {
  const { a, x, d, e } = re(() => { const a = sg(rnd) * rd(rnd, 0.2, 4.8, 1), x = sg(rnd) * (rnd() < 0.6 ? int(rnd, 2, 15) : rd(rnd, 1.2, 6.5, 1)), d = sg(rnd) * pick(rnd, [0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), e = (a * x) / d; return places(e) < 2 && Math.abs(e) > 1 && Math.abs(e) < 120 && (a < 0 || d < 0) ? { a, x, d, e: clean(e) } : undefined; }), m = clean(e * d), l = pick(rnd, ["n", "x", "k"]);
  return xn(rnd, `${N(a)} ${X} ${l} ${D} ${p(d)} = ${N(e)}. Which number is ${l}?`, x, [
    SIGN(x), [m, `That is ${N(a)} ${X} ${l}. Divide it by ${N(a)}.`], [clean(e / d / a), `Undo the division: multiply ${N(e)} by ${N(d)}.`], [clean(m * a), `Divide by ${N(a)}, do not multiply by it.`], [clean(e / a), `The division by ${N(d)} is not undone.`], [clean(x * 10), "The decimal point is one place too far to the right."], [clean(x / 10), "The decimal point is one place too far to the left."],
  ], `Undo the last step first: ${N(e)} ${X} ${p(d)} = ${N(m)}. Then ${N(m)} ${D} ${p(a)} = ${N(x)}.`, NEG);
};
/** 1.10.1: the same speed, but not from 0. */
const quo: Maker = (rnd) => {
  const w = u("meters", "feet"), { v, t, s, n } = re(() => { const v = u(int(rnd, 25, 95) / 10, int(rnd, 8, 30)), t = int(rnd, 3, 8), s = u(int(rnd, 10, 60), int(rnd, 30, 200)), n = int(rnd, 5, 20); return isI(2 * v) && isI(v * t) && isI(v * n) && n !== t && v * n + s < u(190, 650) ? { v, t, s, n } : undefined; }), c = v * t, e = s + v * n;
  return xn(rnd, `In ${t} minutes, the height of a submarine changes by ${Z(-c)} ${w}. Now it is at ${Z(-s)} ${w}, and it goes on sinking at the same speed. After how many minutes will it be at ${Z(-e)} ${w}?`, n, [
    [e / v, `The submarine is already at ${Z(-s)} ${w}, not at 0.`], [(e - s) / c, `${Z(-c)} ${w} is the change in ${t} minutes, not in one minute.`], [(e + s) / v, `The change still to come is ${Z(-e)} ${M} (${Z(-s)}).`], [n + t, `Count the minutes from now on, without the first ${t}.`], [v, `That is how many ${w} it sinks in one minute.`], [(e - s) / t, `Divide by the change in one minute, not by the ${t} minutes.`], [n + 1, AGAIN], [n - 1, AGAIN], [n + 2, AGAIN],
  ], `One minute: ${Z(-c)} ${D} ${t} = ${N(-v)}. Still to come: ${Z(-e)} ${M} (${Z(-s)}) = ${Z(-(e - s))}. Then ${Z(-(e - s))} ${D} (${N(-v)}) = ${n}.`, { int: true });
};
/** 1.10.2: poured in, taken out: what still fits? */
const msw: Maker = (rnd) => {
  const w = u("liters", "gallons"), { T, f, n, a, b } = re(() => { const f = pick(rnd, [1 / 2, 1 / 4, 3 / 4, 1 / 5, 2 / 5]), T = u(int(rnd, 4, 20) * 20, int(rnd, 2, 8) * 20), n = int(rnd, 3, 9), a = u(rd(rnd, 4.5, 12.5, 1), rd(rnd, 1.5, 5.5, 1)), b = pick(rnd, [1, 2, 3, 4, 5]) + pick(rnd, [1 / 2, 1 / 4, 3 / 4]), x = T * f + n * a; return x < T - 1 ? { T, f, n, a, b } : undefined; }), s = T * f, i = clean(n * a), now = clean(s + i - b), r = clean(T - now);
  return xn(rnd, `A barrel for ${T} ${w} is ${F(f)} full. ${who(rnd)} pours in ${n} buckets of ${N(a)} ${w} each and then takes out ${F(b)} ${w}. How many ${w} still fit into the barrel?`, r, [
    [now, "That is how much is in the barrel now, not how much still fits."], [clean(T - s - i - b), `After ${F(b)} ${w} are taken out, more fits in, not less.`], [clean(T - s - a + b), `There are ${n} buckets, not only one.`], [clean(T - i + b), `The barrel was ${F(f)} full before.`], [clean(s - i + b), `That takes the ${F(f)} as the free part of the barrel.`], [clean(T - s - i), `The ${F(b)} ${w} at the end are missing.`], [clean(r + 1), AGAIN], [clean(r - 1), AGAIN],
  ], `At the start: ${F(f)} of ${T} is ${N(s)}. The buckets: ${n} ${X} ${N(a)} = ${N(i)}. Now there are ${N(s)} + ${N(i)} ${M} ${N(b)} = ${N(now)} ${w}. So ${T} ${M} ${N(now)} = ${N(r)} still fit.`);
};
/** 1.10.3: three parts of a whole, the second one compared with the first. */
const asw: Maker = (rnd) => {
  const w = u("meters", "feet"), less = rnd() < 0.6, { a, d, c } = re(() => { const a = u(int(rnd, 2, 9), int(rnd, 6, 20)) + pick(rnd, [1 / 2, 1 / 4, 3 / 4]), d = rd(rnd, 0.3, 1.8, 1), c = rd(rnd, u(1.5, 5), u(9, 20), 1), b = less ? a - d : a + d; return b > 0.6 && Math.abs(c - a) > 0.2 && Math.abs(c - b) > 0.2 ? { a, d, c } : undefined; }), b = clean(less ? a - d : a + d), T = clean(a + b + c), t = pick(rnd, ["ribbons", "ropes"]), wo = less ? "shorter" : "longer";
  return xn(rnd, `Three ${t} are ${N(T)} ${w} long together. The first is ${F(a)} ${w} long. The second is ${N(d)} ${w} ${wo} than the first. How many ${w} long is the third?`, c, [
    [clean(T - a), `That leaves out the second of the ${t}.`], [clean(T - a - d), `${N(d)} ${w} is not the length of the second one. It is the difference.`], [clean(less ? c - 2 * d : c + 2 * d), `The second one is ${wo} than the first.`], [clean(a + b), "That is the first and the second one together."], [b, "That is the second one."], [clean(T - b), "That leaves out the first one."], [clean(c + 1), AGAIN], [clean(c - 1), AGAIN],
  ], `The second: ${N(a)} ${less ? M : "+"} ${N(d)} = ${N(b)}. The first two: ${N(a)} + ${N(b)} = ${N(a + b)}. The third: ${N(T)} ${M} ${N(a + b)} = ${N(c)}.`);
};
/** 1.10.4: the speed first, then the time. */
const mdw: Maker = (rnd) => {
  const w = u("kilometers", "miles"), { v, f, t } = re(() => { const v = 2 * u(int(rnd, 6, 13), int(rnd, 4, 8)), f = pick(rnd, [3 / 4, 1 / 2, 1 / 4, 3 / 2, 5 / 4]), t = int(rnd, 1, 4) + pick(rnd, [0, 1 / 2, 1 / 4, 3 / 4]); return isI(2 * v * f) && isI(v * t) && t > f + 0.3 ? { v, f, t } : undefined; }), a = v * f, b = v * t, n = who(rnd);
  return xn(rnd, `${n} rides ${F(a)} ${w} on a bike in ${F(f)} ${f > 1 ? "hours" : "hour"}. How many hours does ${n} need for ${b} ${w} at the same speed?`, t, [
    [(b * f) / 10, AGAIN], [b / a, `That tells how many times ${F(a)} fits into ${b}. But ${F(a)} ${w} take ${F(f)} ${f > 1 ? "hours" : "hour"}.`], [t / f, `One ride of ${F(a)} ${w} takes ${F(f)} ${f > 1 ? "hours" : "hour"}.`], [a / b, "That divides the other way around."], [t + 1, AGAIN], [t - 1, AGAIN], [t + f, `The ${b} ${w} are not added to the first ride.`], [t + 0.5, AGAIN], [t - 0.5, AGAIN],
  ], `One hour: ${F(a)} ${D} ${F(f)} = ${v} ${w}. Then ${b} ${D} ${v} = ${F(t)} hours.`, { f: F, u: 0.25 });
};
export const EXTRA1 = { abo, zero, uin, inl, gin, toDec, rat, cls, adl, adi, adr, ad3, sul, sui, swp, sur, ceq, dst, ars, aru, dec2, frc, mur, mun, mui, mur2, mud, muf, der, eqs, div3, cmd, drn, mdr, mdq, quo, msw, asw, mdw };
