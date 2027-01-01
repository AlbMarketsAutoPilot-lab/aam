// Grade 8 Topic 4: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra04.ts works every answer out again.
import { int, pick } from "../gk";
import { clean, type Cn, type Maker, sys, xn, xt } from "./build";
import { cm, D, half, M, re, X } from "./shared";
import { ln, num, pt, uneven, z } from "./t02";
import { cloud, DNC, less, lp, mod, rl, sc, TW, UPC, wc, WL } from "./t04";

type XY = [number, number];
const INT = { int: true } as const, PC = { int: true, f: (v: number) => `${v}%`, ok: (v: number) => v > 0 && v <= 100 } as const;
const Z = (n: number) => num([n, 1]), abs = Math.abs, W = (v: number) => Number.isInteger(clean(v)), sum = (l: number[]) => l.reduce((a, b) => a + b, 0);
const up1 = (s: string) => s[0].toUpperCase() + s.slice(1);

/** 4.1.1: two dots give the steps of the axes, then a third dot. */
const scp: Maker = (r) => {
  const { sx, sy, a, b, d, e, f, g } = re(() => { const sx = pick(r, [2, 3, 4, 5, 10, 20]), sy = pick(r, [2, 4, 5, 10, 20, 50]), d = int(r, 2, 6), e = int(r, 2, 6) * (half(r) ? 1 : -1), f = int(r, 2, 6), g = int(r, 1, 5) * (half(r) ? 1 : -1), a = sx * int(r, 1, 9), b = sy * int(r, 1, 12); return sx !== sy && d !== f && abs(e) !== abs(g) && b + e * sy > 0 && b + (e + g) * sy > 0 ? { sx, sy, a, b, d, e, f, g } : undefined; }), P: XY = [a + d * sx, b + e * sy], A = pt([P[0] + f * sx, P[1] + g * sy]), ud = (n: number, w: string) => `${abs(n)} ${abs(n) === 1 ? "space" : "spaces"} ${n > 0 ? "above" : "below"} ${w}`;
  return xt(r, `Two dots of a scatter plot show ${pt([a, b])} and ${pt(P)}. On paper, the second dot is ${d} spaces to the right of the first one and ${ud(e, "it")}. A third dot is ${f} spaces to the right of the second one and ${ud(g, "it")}. Which data does it show?`, A, ([
    [pt([P[0] + f, P[1] + g]), "One space is not 1. Find out what one space stands for, across and up."], [pt([a + f * sx, b + g * sy]), "Count from the second dot, not from the first one."], [pt([P[0] + f * sx, P[1] - g * sy]), `The third dot is ${g > 0 ? "above" : "below"} the second one, so its second number is ${g > 0 ? "greater" : "less"}.`], [pt([P[0] + f * sy, P[1] + g * sx]), `One space is ${sx} across and ${sy} up, not the other way around.`], [pt([P[1] + g * sy, P[0] + f * sx]), "The two numbers are switched. The first one goes across."], [pt([P[0] + d * sx, P[1] + e * sy]), "The third dot is not as far from the second one as the second one from the first."],
  ] as [string, string][]).filter(([o]) => o !== A && !o.includes(M)), `Across, ${d} spaces are ${P[0]} ${M} ${a} = ${d * sx}, so one space is ${sx}. Up, ${abs(e)} spaces are ${cm(abs(e) * sy)}, so one space is ${sy}. ${P[0]} + ${f} ${X} ${sx} = ${P[0] + f * sx}, and ${cm(P[1])} ${g > 0 ? "+" : M} ${abs(g)} ${X} ${sy} = ${cm(P[1] + g * sy)}.`);
};
/** 4.1.2: a percent of only some of the dots. */
const dsc: Maker = (r) => {
  const { c, P, cut, h, s, all, yes } = re(() => { const up = half(r), c = pick(r, up ? UPC : DNC), P = cloud(r, up ? "up" : "down", c, int(r, 9, 12)).map((q) => rl(q, c)), cut = c.sx * pick(r, [4, 5, 6]), h = c.sy * pick(r, [2, 3, 4]), s = half(r) ? 1 : -1, all = P.filter(([x]) => s * (x - cut) > 0), yes = all.filter(([, y]) => y > h); return [4, 5].includes(all.length) && yes.length && yes.length < all.length && P.every(([x, y]) => x !== cut && abs(y - h) >= c.sy * 0.18) ? { c, P, cut, h, s, all: all.length, yes: yes.length } : undefined; }), T = P.length, k = P.filter(([, y]) => y > h).length, pc = (100 * yes) / all, o = P.filter(([x]) => s * (x - cut) < 0), w = s > 0 ? "more" : "fewer";
  return xn(r, `Look only at the dots with ${w} than ${cut} ${c.x}. What percent of them show more than ${cm(h)} ${c.y}?`, pc, [
    [100 - pc, `That is the percent with fewer than ${cm(h)} ${c.y}.`], [(100 * yes) / T, `The whole is not all ${T} dots, but only those with ${w} than ${cut} ${c.x}.`], [(100 * all) / T, `That is the percent of the dots with ${w} than ${cut} ${c.x}.`], [(100 * yes) / k, `The whole is the dots with ${w} than ${cut} ${c.x}, not the dots above ${cm(h)}.`], [(100 * o.filter(([, y]) => y > h).length) / (o.length || 1), `That is for the dots with ${s > 0 ? "fewer" : "more"} than ${cut} ${c.x}.`], [(100 * k) / T, `Look only at the dots ${s > 0 ? "to the right" : "to the left"} of ${cut}.`], [yes * 10, `${yes} is the number of dots. Divide it by ${all}.`], [pc + 100 / all, `Count again: ${yes} of these ${all} dots are above ${cm(h)}.`], [pc - 100 / all, `Count again: ${yes} of these ${all} dots are above ${cm(h)}.`],
  ], `There are ${all} dots to the ${s > 0 ? "right" : "left"} of ${cut}, and ${yes} of them are above ${cm(h)}. ${yes} of ${all} are ${pc}%.`, { ...PC, pic: sc(P.map(([x, y]): XY => [x / c.sx, y / c.sy]), c) });
};
/** 4.1.3: the mean without the outlier. */
const out: Maker = (r) => {
  const { P, k, mean, all } = re(() => { const m = z(r, 4, 9), b = m > 0 ? int(r, 10, 30) : int(r, 70, 95), xs = uneven(r, 5, 1, 9), k = int(r, 1, 3), P = xs.map((x): XY => [x, m * x + b + int(r, -1, 1)]); P[k] = [xs[k], P[k][1] + (half(r) ? 1 : -1) * int(r, 24, 40)]; const o = P.filter((_, i) => i !== k).map((p) => p[1]), mean = sum(o) / 4, all = sum(P.map((p) => p[1])) / 5; return P.every((p) => p[1] > 3 && p[1] < 125) && W(mean) && new Set(P.map((p) => p[1])).size === 5 ? { P, k, mean, all } : undefined; }), o = P.filter((_, i) => i !== k).map((p) => p[1]), S = sum(o), so = [...o].sort((a, b) => a - b);
  return xn(r, `One of these pairs is an outlier: ${P.map(pt).join(", ")}. Leave it out. What is the mean of the other second numbers?`, mean, [
    [all, `The outlier ${pt(P[k])} must be left out.`], [S / 5, "Only four numbers are left, so divide by 4."], [(S + P[k][1]) / 4, `The outlier ${pt(P[k])} still is in the sum.`], [sum(P.filter((_, i) => i !== k).map((p) => p[0])) / 4, "That is the mean of the first numbers."], [(so[1] + so[2]) / 2, "That is the median, not the mean."], ...[0, 4].filter((i) => i !== k).map((i): Cn => [(S + P[k][1] - P[i][1]) / 4, `You left out ${pt(P[i])}, but this pair follows the pattern.`]), [(so[0] + so[3]) / 2, "The mean needs all four numbers, not only the least and the greatest one."],
  ], `The outlier is ${pt(P[k])}. ${o.join(" + ")} = ${S}, and ${S} ${D} 4 = ${mean}.`, INT);
};
/** three things in a row, with the signs of the two associations */
const CHN: [string, string, string, 1 | -1, 1 | -1][] = [
  ["the temperature outside", "the number of visitors at a pool", "the amount of ice cream sold at the pool", 1, 1], ["the hours of rain", "the number of visitors at a pool", "the number of sandwiches sold at the pool", -1, 1],
  ["the speed of a train", "the travel time", "the number of pages read on the train", -1, 1], ["the price of a ticket", "the number of tickets sold", "the number of empty seats", -1, -1],
  ["the hours of practice", "the number of mistakes in a piece of music", "the time needed to correct the mistakes", -1, 1], ["the number of customers", "the number of rolls sold", "the number of rolls left in the evening", 1, -1],
  ["the size of a garden", "the number of plants in the garden", "the time needed to water the plants", 1, 1], ["the hours of phone use", "the battery charge left", "the time until the phone turns off", -1, 1],
  ["the number of guests at a party", "the amount of food eaten", "the amount of food left", 1, -1], ["the height of a mountain hut", "the temperature at the hut", "the number of hot drinks sold at the hut", -1, -1],
  ["the number of days with rain", "the amount of water used for a garden", "the water bill", -1, 1], ["the number of cars on a road", "the speed of the cars", "the time needed for the way to work", -1, -1],
  ["the age of a laptop", "the price of the laptop", "the money you get when you sell the laptop", -1, 1], ["the number of helpers", "the time needed to clean a park", "the free time left after the cleaning", -1, -1],
];
/** 4.2.1: two associations in a row give a third one. */
const asc: Maker = (r) => {
  const [a, b, c, s, t] = pick(r, CHN), v = s * t, [p, q, s1, s2, x, y] = half(r) ? [[a, b], [b, c], s, t, a, c] as const : [[c, b], [b, a], t, s, c, a] as const, N = (k: number) => (k > 0 ? "positive" : "negative"), O: Record<string, string> = { up: "Dots that rise along a line", down: "Dots that fall along a line", none: "Dots without any direction", flip: "Dots that fall first and rise later" }, more = (k: number) => (k > 0 ? "great" : "small");
  return xt(r, `Two scatter plots show strong linear associations. The one for ${p[0]} and ${p[1]} is ${N(s1)}. The one for ${q[0]} and ${q[1]} is ${N(s2)}. ${pick(r, ["What do you expect in a plot for", "What does a third plot probably show for"])} ${x} and ${y}?`, v > 0 ? O.up : O.down, [
    [v > 0 ? O.down : O.up, s1 === s2 ? (s1 > 0 ? "Both associations are positive: each number grows with the one before it." : "Two negative associations in a row: the third number grows again when the first one grows.") : "One of the two associations turns the direction around, and the other one keeps it."],
    [O.none, "Both associations are strong, so the first thing also tells you something about the last one."], [O.flip, "Both associations are linear, so there is no reason for a turn in the middle."],
  ], `A great value of the first goes with a ${more(s1)} value of the second, and that goes with a ${more(s1 * s2)} value of the third. So the association is ${N(v)}.`);
};
/** 4.2.2: how far the dots are from the line, on average. */
const lbf: Maker = (r) => {
  const { m, b, xs, e, mean } = re(() => { const m = z(r, 2, 9), b = m > 0 ? int(r, 10, 40) : int(r, 85, 120), xs = uneven(r, 4, 1, 10), e = xs.map(() => z(r, 1, 7)), mean = sum(e.map(abs)) / 4; return W(mean) && mean > 1 && e.some((v) => v > 0) && e.some((v) => v < 0) && abs(sum(e)) <= 6 && xs.every((x, i) => m * x + b + e[i] > 3) ? { m, b, xs, e, mean } : undefined; }), P = xs.map((x, i): XY => [x, m * x + b + e[i]]), d = e.map(abs), S = sum(d);
  return xn(r, `A line of best fit is ${ln([m, 1], b)}. Its dots are ${P.map(pt).join(", ")}. How many units above or below the line is a dot on average?`, mean, [
    [S, "That is the sum of the four distances. Divide it by 4."], [abs(sum(e)) / 4, "A distance is never negative. Do not subtract the dots below the line."], [abs(sum(e)), "A distance is never negative. Do not subtract the dots below the line."], [Math.max(...d), "That is the greatest distance, not the mean."], [Math.min(...d), "That is the least distance, not the mean."], [S / 2, `There are four dots, so divide ${S} by 4.`], [mean + 1, `Add the four distances again: ${d.join(" + ")}.`], [mean - 1, `Add the four distances again: ${d.join(" + ")}.`],
  ], `The line gives ${xs.map((x) => m * x + b).join(", ")}. The distances are ${d.join(", ")}. ${d.join(" + ")} = ${S}, and ${S} ${D} 4 = ${mean}.`, INT);
};
/** 4.3.1: a second line from words. */
const ilw: Maker = (r) => {
  const { w, a, db, dm, x, v } = re(() => { const w = pick(r, WL()), a = mod(r, w), S = w.y1 === "dollar" ? 20 : w.yn === "buyers" ? 5 : 1, lim = Math.max(2, Math.floor(a.b * 0.25)), db = z(r, 1, Math.max(2, Math.floor(lim / S))) * S, am = abs(a.m), dm = z(r, 1, Math.max(1, Math.floor(am / 3))), n = am + dm, x = int(r, 4, w.y1 === "dollar" ? 12 : w.s < 0 ? 9 : 10), v = w.s * n * x + a.b + db; return a.b + db > 1 && v > (w.s < 0 ? 15 : 0) && n > 1 && (w.yn === "minutes" ? v > 30 : true) && (w.y === "test score" ? v <= 100 : true) ? { w, a, db, dm, x, v } : undefined; }), am = abs(a.m), n = am + dm, B = a.b + db, L = (k: number, c: number) => w.s * k * x + c, yb = (k: number) => `${cm(abs(k))} ${abs(k) === 1 ? w.y1 : w.yn}`;
  return xn(r, `${a.say} For a second line, the start is ${yb(db)} ${db > 0 ? "higher" : "lower"}, and each ${w.x1} ${less(w)} ${yb(dm)} ${dm > 0 ? "more" : "less"}. How many ${w.yn} does the second line give for ${x} ${w.xn}?`, v, [
    [L(am, a.b), "That is what the first line gives."], [L(n, a.b), `The start is different, too: it is ${cm(B)}.`], [L(am, B), `The slope is different, too: each ${w.x1} ${less(w)} ${n}.`], [L(n, a.b - db), `The start is ${db > 0 ? "higher" : "lower"}: ${db > 0 ? "add" : "subtract"} ${cm(abs(db))}.`], [L(am - dm, B), `Each ${w.x1} ${less(w)} ${dm > 0 ? "more" : "less"}: ${am} ${dm > 0 ? "+" : M} ${abs(dm)} = ${n}.`], [n * x, `That is only the change in ${x} ${w.xn}. The start is missing.`], [L(am, B) + w.s * dm, `The ${abs(dm)} ${dm > 0 ? "more" : "less"} counts for each ${w.x1}, not only once.`], ...(w.s < 0 ? [[n * x + B, "The slope is negative, so subtract."] as Cn] : []),
  ], `The new start is ${cm(a.b)} ${db > 0 ? "+" : M} ${cm(abs(db))} = ${cm(B)}, and the new slope is ${Z(w.s * n)}. ${Z(w.s * n)} ${X} ${x} + ${cm(B)} = ${w.s < 0 ? M : ""}${cm(n * x)} + ${cm(B)} = ${cm(v)}.`, INT);
};
/** 4.3.2: go on with the line past the plot, and compare with the real value. */
const prd: Maker = (r) => {
  const { w, c, a, x, v, y } = re(() => { const w = pick(r, WL().filter((q) => q.s > 0 && q.y !== "test score")), c = wc(r, w), a = lp(r, c, 1), x = c.sx * int(r, 11, 20), v = a.B + a.m * x, y = v + z(r, 2, sys.us ? 9 : 15); return W(v) && a.B > 0 && W(a.m) && (w.y !== "weight of a puppy" || v <= (sys.us ? 90 : 42)) && y > 0 ? { w, c, a, x, v, y } : undefined; }), d = abs(y - v), B = a.B, m = a.m;
  return xn(r, `The line goes on past the plot. The real value for ${x} ${w.xn} is ${cm(y)} ${w.yn}. By how many ${w.yn} does the prediction miss it?`, d, [
    [v, "That is the prediction. Compare it with the real value."], [abs(y - m * x), `The line starts at ${B}, not at 0.`], [abs(y - v - m * c.sx), `Count the steps again: ${x} ${w.xn} are ${x / c.sx} spaces across.`], [abs(y - v + m * c.sx), `Count the steps again: ${x} ${w.xn} are ${x / c.sx} spaces across.`], [abs(y - B), `That compares with the start of the line. Find the prediction for ${x} ${w.xn}.`], [abs(y - (B + m * 10 * c.sx)), `That compares with the prediction for ${10 * c.sx} ${w.xn}, at the edge of the plot.`], [d + 1, `The prediction is ${cm(v)}. Compare it with ${cm(y)} again.`], [d - 1, `The prediction is ${cm(v)}. Compare it with ${cm(y)} again.`],
  ], `The line starts at ${B} and adds ${m} for each ${w.x1}: ${B} + ${x} ${X} ${m} = ${cm(v)}. The difference between ${cm(v)} and ${cm(y)} is ${d}.`, { int: true, pic: sc(a.p, c, { lns: [a.ln] }) });
};
/** 4.3.3: two points of the line, then a prediction. */
const wlb: Maker = (r) => {
  const { m, b, p, q, x } = re(() => { const m = z(r, 2, 12), b = m > 0 ? int(r, 5, 90) : int(r, 120, 260), p = int(r, 2, 9), q = p + int(r, 2, 6), x = int(r, q + 2, 20); return m * x + b > 5 && p !== b ? { m, b, p, q, x } : undefined; }), f = (t: number) => m * t + b, v = f(x), y = f(p), k = f(q);
  return xn(r, `A line of best fit goes through ${pt([p, y])} and ${pt([q, k])}. What does it predict for x = ${x}?`, v, [
    [y + m * x, `${y} belongs to x = ${p}, not to x = 0.`], [k + m * x, `${k} belongs to x = ${q}, not to x = 0.`], [m * x, `The y-intercept, ${b}, is missing.`], [k + (k - y), `That is only ${q - p} more across, for x = ${q + q - p}.`], [(k * x) / q, "The line does not start at 0, so y is not proportional to x."], [k + x - q, `For 1 more across, y changes by ${Z(m)}, not by 1.`], [k - m * (x - q), m > 0 ? "The line rises, so the prediction must be greater." : "The line falls, so the prediction must be less."], [v + m, `That is the prediction for x = ${x + 1}.`], [v - m, `That is the prediction for x = ${x - 1}.`],
  ], `The slope is ${Z(k - y)} ${D} ${q - p} = ${Z(m)}. From ${q} to ${x}, it is ${x - q} more: ${k} ${m > 0 ? "+" : M} ${x - q} ${X} ${abs(m)} = ${v}.`, INT);
};
const TMS = ["", "", "twice", "three times", "four times"];
/** 4.4.1: the two rows as parts, then the table. */
const twf: Maker = (r) => {
  const t = pick(r, TW), { k, n, a, c, i } = re(() => { const k = int(r, 2, 4), n = int(r, 21, 90), i = int(r, 0, 1), a = int(r, 11, k * n - 11), c = int(r, 8, n - 8), bd = k * n - a + n - c; return a !== c && a !== n && c !== n - c && bd !== a ? { k, n, a, c, i } : undefined; }), T = (k + 1) * n, [R0, R1] = i ? [1, 0] : [0, 1], j = half(r) ? 1 : 0, b = k * n - a, d = n - c, O = 1 - j;
  return xn(r, `A survey counts ${T} ${t.who}. There are ${TMS[k]} as many ${t.rn[R0]} as ${t.rn[R1]}. ${a} of the ${t.rn[R0]} ${t.cp[j]}. In all, ${b + d} ${t.who} ${t.cp[O]}. How many of the ${t.rn[R1]} ${t.cp[j]}?`, c, [
    [d, `That is how many of the ${t.rn[R1]} ${t.cp[O]}.`], [b, `That is how many of the ${t.rn[R0]} ${t.cp[O]}.`], [n, `That is the number of all ${t.rn[R1]}.`], [a / k, `The ${t.rn[R1]} need not have the same share as the ${t.rn[R0]}.`], [T / k - d, `${up1(TMS[k])} as many: the two groups are ${k + 1} equal parts, not ${k}.`], [T - b - d, `That is how many ${t.who} ${t.cp[j]} in all.`], [abs(T / 2 - a), `The two groups are not equally large.`], [c + 1, `Subtract again: ${n} ${M} ${d}.`], [c - 1, `Subtract again: ${n} ${M} ${d}.`],
  ], `There are ${T} ${D} ${k + 1} = ${n} ${t.rn[R1]} and ${k * n} ${t.rn[R0]}. ${k * n} ${M} ${a} = ${b} of the ${t.rn[R0]} ${t.cp[O]}. So ${b + d} ${M} ${b} = ${d} of the ${t.rn[R1]} do, too, and ${n} ${M} ${d} = ${c}.`, INT);
};
/** 4.5.1: percents of the rows give a percent of all. */
const rfq: Maker = (r) => {
  const t = pick(r, TW), { s, p, q, v } = re(() => { const s = pick(r, [20, 30, 40, 60, 70, 80, 25, 75]), p = 5 * int(r, 2, 18), q = 5 * int(r, 2, 18), v = (s * p + (100 - s) * q) / 100; return abs(p - q) >= 20 && W(v) && W((s * p) / 100) ? { s, p, q, v } : undefined; }), j = half(r) ? 1 : 0, i = half(r) ? 1 : 0, A = t.rn[i], B = t.rn[1 - i], x = (s * p) / 100, y = ((100 - s) * q) / 100;
  return xn(r, `${s}% of the ${t.who} in a survey ${t.rp[i]}, and the others ${t.rp[1 - i]}. ${p}% of the ${A} and ${q}% of the ${B} ${t.cp[j]}. What percent of all ${t.who} ${t.cp[j]}?`, v, [
    [(p + q) / 2, `There are more ${s > 50 ? A : B} than ${s > 50 ? B : A}, so it is not the middle of the two percents.`], [p + q, "These percents have different wholes. You cannot simply add them."], [x, `That is only the part of the ${A}.`], [y, `That is only the part of the ${B}.`], [((100 - s) * p + s * q) / 100, `The ${p}% belong to the ${A}, and they are ${s}% of all.`], [100 - v, `That is the percent of all who ${t.cp[1 - j]}.`.replace("all who", `all ${t.who} ${t.w}`)], [abs(p - q), "Do not subtract the two percents. Take each one of its own group."],
  ], `${p}% of ${s}% is ${p / 100} ${X} ${s}% = ${x}%. The ${B} are ${100 - s}%, and ${q}% of that is ${q / 100} ${X} ${100 - s}% = ${y}%. ${x}% + ${y}% = ${v}%.`, PC);
};

export const EXTRA4 = { scp, dsc, out, asc, lbf, ilw, prd, wlb, twf, rfq };
