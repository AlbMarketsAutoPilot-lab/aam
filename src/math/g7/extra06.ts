// Grade 7 Topic 6: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra06.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { bx as plot, mad, mean, mix, srt, uniq } from "../g6/t08";
import { int, pick, type Rnd } from "../gk";
import { clean, type Cn, dec as N, type Maker, usd, xn } from "./build";
import { D, M, re, who, X } from "./shared";

const isI = (v: number) => Number.isInteger(clean(v)), I1 = { int: true } as const;
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0);

/** 6.1.1: the same percent of another population. */
const pp: Maker = (rnd) => {
  const A = who(rnd), [g, p] = pick(rnd, [["students", "school"], ["people", "town"], ["workers", "company"], ["members", "club"]] as const), { q, a, b } = re(() => { const q = pick(rnd, [2, 3, 4, 5, 6, 8, 10, 12, 15]), a = 50 * int(rnd, 10, 60), b = 50 * int(rnd, 10, 80); return a !== b && isI((a * q) / 100) && isI((b * q) / 100) && (a * q) / 100 >= 15 ? { q, a, b } : undefined; }), n = (a * q) / 100, r = (b * q) / 100;
  return xn(rnd, `${A} asks ${n} of the ${N(a)} ${g} of a ${p}. In another ${p} with ${N(b)} ${g}, the sample must be the same percent. How many ${g} must be asked there?`, r, [
    [n, "The percent is the same, not the number."], [n + b - a, `Multiply or divide from one ${p} to the other. Do not add the difference.`], [q, "That is the percent of the sample. Now take it of the other population."], [(b * n) / 100, `${n} is the number in the sample, not its percent.`], [(a * n) / b, `The sample belongs to ${N(a)} ${g}. Compare the two populations once more.`], [2 * r, `${N(2 * r)} ${g} are ${2 * q}% of ${N(b)}.`], [r / 2, `${N(r / 2)} ${g} are only ${N(q / 2)}% of ${N(b)}.`],
  ], `${n} ${D} ${N(a)} = ${N(q / 100)}, so the sample is ${q}%. ${N(q / 100)} ${X} ${N(b)} = ${N(r)}.`, I1);
};
/** 6.1.2: three groups, from one group in the sample to another one. */
const rb: Maker = (rnd) => {
  const [W, g1, g2, g3] = pick(rnd, [["A club", "adults", "teenagers", "children"], ["A library", "novels", "comics", "guides"], ["A garden", "roses", "tulips", "lilies"], ["A parking garage", "cars", "vans", "motorcycles"]] as const), { a, b, n } = re(() => { const a = 5 * int(rnd, 3, 13), b = 5 * int(rnd, 2, 12), n = 20 * int(rnd, 2, 15), c = 100 - a - b; return c >= 10 && c !== a && c !== b && a !== b ? { a, b, n } : undefined; }), c = 100 - a - b, k = (n * a) / 100, r = (n * c) / 100;
  return xn(rnd, `${W} has ${a}% ${g1}, ${b}% ${g2}, and the others are ${g3}. A representative sample has ${k} ${g1}. How many ${g3} are in this sample?`, r, [
    [n, "That is the whole sample."], [(n * b) / 100, `Those are the ${g2}.`], [n - k, `The ${g2} do not count here.`], [c, `That is the percent of the ${g3}. Take it of the sample.`], [(k * c) / 100, `${k} are only the ${g1}, not the whole sample.`], [k + c - a, "Percents and numbers cannot be mixed like this."], [k, `There are not as many ${g3} as ${g1}.`],
  ], `${k} ${g1} are ${a}%, so the sample has ${k} ${D} ${N(a / 100)} = ${n}. ${g3[0].toUpperCase()}${g3.slice(1)}: 100% ${M} ${a}% ${M} ${b}% = ${c}%, and ${N(c / 100)} ${X} ${n} = ${r}.`, I1);
};
/** 6.2.1: what all of them spend. */
const es: Maker = (rnd) => {
  const [g, v, t, lo, hi] = pick(rnd, [["visitors of a museum", "buy a postcard", "postcard", 1, 3], ["fans in a stadium", "buy a hot dog", "hot dog", 4, 8], ["visitors of a fair", "buy a balloon", "balloon", 3, 7], ["guests of a theater", "buy a program", "program", 5, 9]] as const), { n, f, k, p } = re(() => { const n = pick(rnd, [20, 25, 30, 40, 50, 60]), f = int(rnd, 10, 50), k = int(rnd, 4, n - 5), p = int(rnd, lo, hi); return 2 * k !== n && f !== k ? { n, f, k, p } : undefined; }), all = n * f, r = f * k * p, s = g.split(" ")[0];
  return xn(rnd, `In a random sample of ${n} of the ${N(all)} ${g}, ${k} ${v}. One ${t} costs ${usd(p)}. About how much money do all ${s} spend on ${t}s?`, r, [
    [k * p, "That is only the money of the sample."], [all * p, `Not all ${s} ${v}.`], [(n - k) * f * p, `${n - k} are the ones that do not ${v}.`], ...(p > 1 ? [[f * k, `That is how many ${s} ${v}. Now find the money.`] as Cn] : []), [(all - n + k) * p, "From the sample to all, multiply. Do not add the difference."], [(all / k) * p, `${N(all)} ${D} ${n} tells how many times as large the population is.`], [f * p * n * 0.5, `It is ${k} of ${n}, not half of them.`],
  ], `${N(all)} ${D} ${n} = ${f}, so ${f} ${X} ${k} = ${N(f * k)} ${s} ${v}. ${N(f * k)} ${X} ${usd(p)} = ${usd(r)}.`, { f: usd, ok: isI });
};
/** 6.2.2: one more day changes the mean. */
const cg: Maker = (rnd) => {
  const o = pick(rnd, ["visitors", "emails", "tickets", "rides", "calls", "orders"]), { x, m, d, up } = re(() => { const x = Array.from({ length: 4 }, () => int(rnd, 4, 20)), m = mean(x), d = int(rnd, 1, 4), up = rnd() < 0.6; return uniq(x).length === 4 && isI(m) && (up || m - 5 * d >= 2) ? { x, m, d, up } : undefined; }), m2 = up ? m + d : m - d, r = 5 * m2 - sum(x), by = pick(rnd, [4, 5]), max = Math.ceil(Math.max(...x) / by) * by;
  return xn(rnd, `The bars show ${o}. With Friday, the mean is ${d} ${up ? "higher" : "lower"} than the mean of these four days. How many ${o} are there on Friday?`, r, [
    [m2, "That is the new mean. Find the new sum."], [up ? m + 4 * d : m - 4 * d, `All five days must go ${up ? "up" : "down"} by ${d}, not only four.`], [m, "That is the mean of the four days."], [4 * m2 - sum(x) + m, `Now there are five days, so take 5 ${X} ${m2}.`], [up ? m - 5 * d : m + 5 * d, `The mean goes ${up ? "up, so Friday must be higher" : "down, so Friday must be lower"} than the mean.`], [Math.max(...x), "That is the highest bar."], [5 * m2, "That is the sum of all five days."], [r + 1, "Read the bars once more."],
  ], `The sum is ${x.join(" + ")} = ${sum(x)}, and the mean is ${sum(x)} ${D} 4 = ${m}. The new mean is ${m2}, so five days have 5 ${X} ${m2} = ${5 * m2}. ${5 * m2} ${M} ${sum(x)} = ${r}.`, { ...I1, pic: { kind: "bars", labels: ["Mon", "Tue", "Wed", "Thu"], vals: x, max, by } as CountPic });
};
/** a box: five numbers over 20 marks of `st` from `from` on */
const five = (rnd: Rnd) => { const s = new Set<number>(); while (s.size < 5) s.add(int(rnd, 1, 15)); return srt([...s]).map((x, i) => x + i); };
/** 6.2.3: from the box of the sample to a part of the population. */
const bx: Maker = (rnd) => {
  const c = mix(rnd), { st, from, b, n, f, i, over } = re(() => { const st = pick(rnd, [1, 2]), from = st * 5 * int(rnd, 1, 5), b = five(rnd).map((t) => from + t * st), n = 2 * int(rnd, 5, 30), f = pick(rnd, [10, 20, 30, 40, 50]), i = pick(rnd, [1, 3]), over = rnd() < 0.5; return b[4] - b[0] >= 10 * st && n !== f ? { st, from, b, n, f, i, over } : undefined; }), all = 2 * n * f, q = over ? 4 - i : i, r = (all * q) / 4;
  const than = c.v === "have" ? (over ? "have more than" : "have fewer than") : `${c.v} ${over ? "over" : "under"}`;
  return xn(rnd, `${n} ${c.es} of this random sample lie in the box. The population is ${f} times as large as the sample. About how many of all the ${c.es} ${than} ${b[i]} ${c.o}?`, r, [
    [all / 2, `The box is half of the sample. Look at the parts ${over ? "to the right" : "to the left"} of ${b[i]}.`], [(all * (4 - q)) / 4, "That is the other side."], [(all * q) / 8, `${n} ${c.es} are only the middle half of the sample.`], [all, `Those are all the ${c.es}.`], [(2 * n * q) / 4, `That is only in the sample. Multiply by ${f}.`], [(all * q) / 5, "The five numbers cut the data into four parts, not five."], [(n * q) / 4, `The sample has 2 ${X} ${n} ${c.es}, and the population has ${f} times as many.`],
  ], `The box is half of the sample, so the sample has 2 ${X} ${n} = ${2 * n} ${c.es}, and the population has ${f} ${X} ${2 * n} = ${N(all)}. ${b[i]} is the ${i === 1 ? "first" : "third"} quartile, so it is ${q === 1 ? "one part" : "three parts"} of four: ${q === 1 ? "" : `3 ${X} `}${N(all / 4)}${q === 1 ? "" : ` = ${N(r)}`}.`, { ...I1, ...plot({ from, st, b: [b] }, c) });
};
/** 6.2.4: the result of the third sample is missing. */
const mi: Maker = (rnd) => {
  const [g, p, t] = pick(rnd, [["students", "of a school", "walk to school"], ["people", "of a town", "want a new pool"], ["fans", "in a stadium", "wear a scarf"], ["apples", "on a truck", "have a spot"]] as const), { n, f, a, b, c } = re(() => { const n = pick(rnd, [20, 25, 30, 40, 50]), f = int(rnd, 3, 20), m = int(rnd, 5, n - 6), [a, b, c] = [0, 0, 0].map(() => m + int(rnd, -4, 5)); return a !== b && b !== c && a !== c ? { n, f, a, b, c } : undefined; }), all = 3 * n * f, E = f * (a + b + c);
  return xn(rnd, `Three random samples of ${n} of the ${N(all)} ${g} ${p} are taken. In the first two, ${a} and ${b} ${g} ${t}. All three together give the estimate ${N(E)}. How many ${g} in the third sample ${t}?`, c, [
    [a + b + c, "That is in all three samples together."], [(a + b) / 2, "The third sample need not be the mean of the other two."], [f, "That is how many times as large the population is."], [clean(E / (3 * f)) - a - b, `The estimate comes from all three samples: ${N(all)} ${D} ${3 * n} = ${f}.`], [E / f - a, `Take both away, ${a} and ${b}.`], [(a + b + c) / 3, "That is the mean of the three samples."], [c + 1, `Then the estimate is ${f} higher.`], [c - 1, `Then the estimate is ${f} lower.`], [c + 2, `Then the estimate is ${2 * f} higher.`], [c - 2, `Then the estimate is ${2 * f} lower.`],
  ], `The samples have 3 ${X} ${n} = ${3 * n} ${g}, and ${N(all)} ${D} ${3 * n} = ${f}. So ${N(E)} ${D} ${f} = ${a + b + c} ${g} in the samples ${t}, and ${a + b + c} ${M} ${a} ${M} ${b} = ${c}.`, I1);
};
/** 6.2.5: marked in two weeks; how many have no mark? */
const ps: Maker = (rnd) => {
  const [a, p] = pick(rnd, [["fish", "in a lake"], ["turtles", "on an island"], ["frogs", "at a pond"], ["crabs", "in a bay"]] as const), { x, y, k, q } = re(() => { const x = int(rnd, 15, 70), y = int(rnd, 12, 60), k = int(rnd, 3, 10), q = int(rnd, 4, 15), c = k * q; return x !== y && c >= 24 && c <= 100 && c !== x + y ? { x, y, k, q } : undefined; }), m = x + y, c = k * q, r = q * m - m;
  return xn(rnd, `A ranger marks ${x} ${a} ${p} in one week and ${y} more in the next week. Later, ${k} of ${c} caught ${a} have a mark. About how many of all the ${a} there have no mark?`, r, [
    [q * m, `Those are all the ${a}, also the marked ones.`], [q * x - x, `Count the ${y} marked ${a} of the next week, too.`], [q * m - k, `There are ${m} marked ${a} in all, not only ${k}.`], [c - k, `Those are only the ${a} in the catch without a mark.`], [q * m - c, `Take the ${m} marked ${a} away, not the ${c} that were caught.`], [q * y - y, `Count the ${x} marked ${a} of the first week, too.`], [m + c - k, `That only adds the ${a} that were caught.`],
  ], `${x} + ${y} = ${m} ${a} are marked. ${c} ${D} ${k} = ${q}, so one of ${q} has a mark, and there are about ${q} ${X} ${m} = ${N(q * m)}. ${N(q * m)} ${M} ${m} = ${N(r)}.`, I1);
};
/** 6.3.1: a third group, measured in interquartile ranges. */
const cb: Maker = (rnd) => {
  const c = mix(rnd), { st, from, b, t, P, r } = re(() => { const st = pick(rnd, [1, 2]), from = st * 5 * int(rnd, 1, 5), b = [five(rnd), five(rnd)].map((l) => l.map((v) => from + v * st)), P = int(rnd, 0, 1), t = pick(rnd, [1.5, 2, 2.5, 3]), iq = b[P][3] - b[P][1], r = b[P][2] + t * iq - b[1 - P][2]; return b.every((l) => l[4] - l[0] >= 10 * st) && iq >= 2 * st && iq !== b[1 - P][3] - b[1 - P][1] && b[0][2] !== b[1][2] && r >= 2 && isI(r) ? { st, from, b, t, P, r } : undefined; });
  const p = b[P], q = b[1 - P], [Pn, Qn] = P ? ["B", "A"] : ["A", "B"], iq = p[3] - p[1], iq2 = q[3] - q[1];
  return xn(rnd, `The median of a group C is ${t} interquartile ranges of ${Pn} greater than the median of ${Pn}. How much greater is the median of C than the median of ${Qn}?`, r, [
    [t * iq, `That is how much greater it is than the median of ${Pn}.`], [p[2] + t * iq, "That is the median of C itself."], [p[2] + t * iq2 - q[2], `Use the box of ${Pn}, not the box of ${Qn}.`], [p[2] + t * (p[4] - p[0]) - q[2], "That uses the range, from end to end. Use only the box."], [t * iq + q[2] - p[2], "Find the median of C first, and then subtract."], [p[2] + iq - q[2], `Take ${t} interquartile ranges, not only one.`], [Math.abs(p[2] - q[2]), "That compares only A and B."],
  ].filter(([v]) => (v as number) > 0) as Cn[], `The box of ${Pn} is ${p[3]} ${M} ${p[1]} = ${iq} long, and ${t} ${X} ${iq} = ${t * iq}. The median of C is ${p[2]} + ${t * iq} = ${p[2] + t * iq}, and ${p[2] + t * iq} ${M} ${q[2]} = ${r}.`, { ...I1, ...plot({ from, st, b }, c) });
};
/** 6.4.1: everything from the picture: how many MADs apart? */
const cd: Maker = (rnd) => {
  const c = mix(rnd), { from, k, a, b, P, r } = re(() => {
    const from = int(rnd, c.lo, 40), k = 9, l = (lo: number) => srt(Array.from({ length: 5 }, () => lo + int(rnd, 0, 4))), x = l(from), y = l(from + int(rnd, 2, 4)), [a, b] = rnd() < 0.5 ? [x, y] : [y, x], P = int(rnd, 0, 1), d = Math.abs(mean(a) - mean(b)), m = mad([a, b][P]), r = clean(d / m), all = [...a, ...b];
    return isI(mean(a)) && isI(mean(b)) && d >= 2 && m >= 0.8 && mad(a) !== mad(b) && isI(r * 2) && r >= 1.5 && Math.min(...all) === from && Math.max(...all) < from + k && [a, b].every((z) => uniq(z).length > 2) ? { from, k: Math.max(...all) - from + 1, a, b, P, r } : undefined;
  });
  const p = [a, b][P], n = P ? "B" : "A", o = P ? "A" : "B", d = Math.abs(mean(a) - mean(b)), m = mad(p), m2 = mad([a, b][1 - P]), S = (l: number[]) => Array.from({ length: k }, (_, i) => l.filter((v) => v === from + i).length), e = p.map((v) => Math.abs(v - mean(p)));
  return xn(rnd, `How many MADs of ${n} are the means of A and B apart? (MAD: mean absolute deviation)`, r, [
    [d, "That is how far the means are apart. Now divide by the MAD."], [m, `That is the MAD of ${n}.`], [d / m2, `That uses the MAD of ${o}.`], [d / sum(e), `The sum of the distances must be divided by 5 first.`], [d / (p[4] - p[0]), "That uses the range, not the MAD."], [d - m, "Divide by the MAD. Do not subtract it."], [d * m, "Divide by the MAD. Do not multiply by it."], [r + 1, "Find the distances from the mean once more."], [r - 1, "Find the distances from the mean once more."],
  ], `The means are ${mean(a)} and ${mean(b)}, so they are ${d} apart. In ${n}, the distances from ${mean(p)} are ${e.join(", ")}. The MAD is ${sum(e)} ${D} 5 = ${N(m)}, and ${d} ${D} ${N(m)} = ${N(r)}.`, { u: 0.5, ok: (v) => v > 0 && isI(v * 10), pic: { kind: "dplot", from, xs: S(a), two: S(b), t: c.t } as CountPic });
};

export const EXTRA6 = { pp, rb, es, cg, bx, mi, ps, cb, cd };
