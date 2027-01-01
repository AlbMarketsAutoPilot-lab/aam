// Grade 7 Topic 7: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra07.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import { clean, type Cn, dec as N, fra, type Maker, usd, xn } from "./build";
import { D, M, re, who, X } from "./shared";

const isI = (v: number) => Number.isInteger(clean(v)), I1 = { int: true } as const;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const COL = ["red", "blue", "green", "yellow"];
const cols = (rnd: Rnd, n: number) => { const c = [...COL]; return Array.from({ length: n }, () => c.splice(int(rnd, 0, c.length - 1), 1)[0]); };

/** 7.1.1: add marbles until the probability is a/b. */
const up: Maker = (rnd) => {
  const [c, d] = cols(rnd, 2), { r, s, a, b, x } = re(() => { const b = int(rnd, 3, 8), a = int(rnd, 2, b - 1), k = int(rnd, 2, 7), s = k * (b - a), R = k * a, x = int(rnd, 2, 20), r = R - x; return gcd(a, b) === 1 && r >= 3 && r !== s && r !== x ? { r, s, a, b, x } : undefined; }), all = r + x + s;
  return xn(rnd, `A bag has ${r} ${c} and ${s} ${d} marbles. You add ${c} marbles until the probability of ${c} is ${a}/${b}. How many do you add?`, x, [
    [r + x, `That is how many ${c} marbles there are at the end.`], [s - r, `Then ${c} and ${d} are equally likely.`], [all, "That is the number of all marbles at the end."], [(r + s) * (a / b) - r, "With the new marbles, the number of all marbles changes, too."], [s * (a / b) - r, `${a}/${b} is the part of all marbles, not of the ${d} ones.`], [x - 1, `Then it is ${r + x - 1} of ${all - 1}, and that is not ${a}/${b}.`], [x + 1, `Then it is ${r + x + 1} of ${all + 1}, and that is not ${a}/${b}.`], [x + 2, `Then it is ${r + x + 2} of ${all + 2}, and that is not ${a}/${b}.`], [x - 2, `Then it is ${r + x - 2} of ${all - 2}, and that is not ${a}/${b}.`],
  ], `The ${s} ${d} marbles stay, and at the end they are 1 ${M} ${a}/${b} = ${b - a}/${b} of all. So 1/${b} is ${s / (b - a)} marbles, and all are ${b} ${X} ${s / (b - a)} = ${all}. ${c[0].toUpperCase()}${c.slice(1)}: ${all} ${M} ${s} = ${r + x}, and ${r + x} ${M} ${r} = ${x}.`, I1);
};
/** 7.2.1: two probabilities and the number of the third color. */
const se: Maker = (rnd) => {
  const [c, d, e] = cols(rnd, 3), { a, b, p, q, n, k } = re(() => { const b = pick(rnd, [2, 3, 4, 5, 6]), q = pick(rnd, [3, 4, 5, 6, 8, 10]), a = int(rnd, 1, b - 1), p = int(rnd, 1, q - 1), L = (b * q) / gcd(b, q), t = 1 - a / b - p / q; if (b === q || gcd(a, b) > 1 || gcd(p, q) > 1 || t < 0.08) return undefined; const k = int(rnd, 1, 6), n = L * k; return n >= 20 && n <= 120 ? { a, b, p, q, n, k } : undefined; }), A = (n * a) / b, B = (n * p) / q, C = n - A - B;
  return xn(rnd, `In a bag of ${c}, ${d}, and ${e} marbles, the probability of ${c} is ${a}/${b} and of ${d} ${p}/${q}. There are ${C} ${e} marbles. How many ${c} marbles are there?`, A, [
    [n, "That is the number of all marbles."], [B, `Those are the ${d} marbles.`], [(C * a) / b, `${a}/${b} is the part of all marbles, not of the ${C} ${e} ones.`], [n - C, `Those are the ${c} and the ${d} marbles together.`], [(C / (1 - a / b)) * (a / b), `The ${d} marbles are missing in this way.`], [C, `There are ${C} ${e} marbles, not ${c} ones.`], [A + k, "Find the number of all marbles once more."], [A - k, "Find the number of all marbles once more."],
  ], `${e[0].toUpperCase()}${e.slice(1)}: 1 ${M} ${a}/${b} ${M} ${p}/${q} = ${fra(C / n)}. That is ${C} marbles, so there are ${n} in all. ${a}/${b} of ${n} is ${A}.`, I1);
};
/** 7.2.2: how high can the prize be? */
const pt: Maker = (rnd) => {
  const pl = pick(rnd, ["At a school fair", "On a sports day", "At a summer party"]), { c, q, n, w, K } = re(() => { const c = int(rnd, 1, 4), q = int(rnd, 4, 10), W = int(rnd, 10, 45), n = q * W, w = int(rnd, 3, 20), K = c * n - W * w; return K >= 20 && w > c ? { c, q, n, w, K } : undefined; }), W = n / q;
  return xn(rnd, `${pl}, a game costs ${usd(c)}. The probability to win is 1/${q}. ${n} people play, and the organizers want to keep ${usd(K)}. How much can each winner get?`, w, [
    [(c * n - K) / n, `Only the winners get a prize, not all ${n} players.`], [K / W, `${usd(K)} are what the organizers keep, not what the winners get.`], [(c * n) / W, `The organizers want to keep ${usd(K)}. Take it away first.`], [(c * n + K) / W, `Take the ${usd(K)} away, do not add them.`], [w + c, `The winners get ${usd(w * W)} together. Divide it by ${W}.`], [w - 1, `Then the organizers keep ${usd(K + W)}.`], [w + 1, `Then the organizers keep only ${usd(K - W)}.`], [w + 2, `Then the organizers keep only ${usd(K - 2 * W)}.`], [w - 2, `Then the organizers keep ${usd(K + 2 * W)}.`],
  ].filter(([, t]) => !String(t).includes(M)) as Cn[], `The players pay ${n} ${X} ${usd(c)} = ${usd(n * c)}. ${usd(n * c)} ${M} ${usd(K)} = ${usd(W * w)} for ${n} ${D} ${q} = ${W} winners. ${usd(W * w)} ${D} ${W} = ${usd(w)}.`, { f: usd, ok: isI });
};
/** 7.3.1: only the new tries. */
const ep: Maker = (rnd) => {
  const A = who(rnd), [s, v, g] = pick(rnd, [["shots", "scores", "goals"], ["free throws", "hits", "hits"], ["throws at a can", "hits", "hits"]] as const), { n, p, m, t, a, b } = re(() => { const n = 10 * int(rnd, 2, 10), p = 5 * int(rnd, 3, 16), m = 10 * int(rnd, 2, 9), t = 5 * int(rnd, 3, 17), a = (n * p) / 100, b = ((n + m) * t) / 100; return p !== t && n !== m && isI(a) && isI(b) && b - a > 2 && b - a < m ? { n, p, m, t, a, b } : undefined; }), r = b - a;
  return xn(rnd, `After ${n} ${s}, the experimental probability that ${A} ${v} is ${p}%. After ${m} more, it is ${t}% for all together. How many ${g} are there in the last ${m}?`, r, [
    [b, `Those are all the ${g}, also the first ones.`], [a, `Those are the ${g} in the first ${n}.`], [(m * t) / 100, `${t}% is for all ${n + m} together, not for the last ${m}.`], [(m * p) / 100, `${p}% is for the first ${n}.`], [(m * Math.abs(t - p)) / 100, "Do not subtract the percents. Work with the counts."], [((n + m) * Math.abs(t - p)) / 100, "Do not subtract the percents. Work with the counts."], [m - r, `Those are the last ${m} without success.`],
  ], `First: ${p}% of ${n} is ${N(a)}. All together: ${t}% of ${n + m} is ${N(b)}. ${N(b)} ${M} ${N(a)} = ${r}.`, I1);
};
/** 7.3.2: how many packs? */
const px: Maker = (rnd) => {
  const [g, v, A, w, P] = pick(rnd, [["seeds", "grow", "A gardener", "plants", "packs"], ["light bulbs", "work", "A hotel", "good bulbs", "boxes"], ["batteries", "are full", "A camp", "full batteries", "packs"]] as const), { n, k, a, b, c, need, r } = re(() => { const b = pick(rnd, [3, 4, 5, 8, 10]), a = int(rnd, Math.ceil(b * 0.6), b - 1), n = b * int(rnd, 4, 12), k = (n * a) / b, c = pick(rnd, [12, 15, 20, 24, 25, 30]), need = 10 * int(rnd, 12, 80), r = Math.ceil(clean((need * b) / (a * c))); return gcd(a, b) === 1 && n >= 20 && n <= 100 && Math.ceil(need / c) < r - 1 && r <= 60 ? { n, k, a, b, c, need, r } : undefined; }), S = (need * b) / a, up = (x: number) => Math.ceil(clean(x / c));
  return xn(rnd, `In a test, ${k} of ${n} ${g} ${v}. ${A} needs ${need} ${w}. The ${g} come in ${P} of ${c}. How many ${P} should be ordered?`, r, [
    [up(need), `Not all ${g} ${v}. So more than ${need} are needed.`], [up((need * a) / b), `That multiplies by ${a}/${b}. But ${need} is the part that must be good.`], [r - 1, `${r - 1} ${P} have only ${N((r - 1) * c)} ${g}.`], [r + 1, `${r} ${P} are enough: they have ${N(r * c)} ${g}.`], [up(need + n - k), `In ${need} ${g}, more than ${n - k} are bad.`], [up(need * (2 - a / b)), `The bad ones are a part of all the ${g}, not of the ${need}.`], [r + 2, `${r} ${P} are enough: they have ${N(r * c)} ${g}.`],
  ], `${k}/${n} = ${a}/${b} of the ${g} ${v}. ${a}/${b} of them must be ${need}: ${need} ${D} ${a} ${X} ${b} ${isI(S) ? `= ${N(S)}` : `is between ${N(Math.floor(S))} and ${N(Math.ceil(S))}`}. ${r - 1} ${P} have ${N((r - 1) * c)}, and ${r} have ${N(r * c)}. So ${r} ${P}.`, I1);
};
/** 7.4.1: times as likely. */
const TW = ["", "", "twice", "3 times", "4 times", "5 times"];
const cd: Maker = (rnd) => {
  const [c, d, e] = cols(rnd, 3), { a, b, k, i } = re(() => { const a = int(rnd, 2, 5), b = int(rnd, 2, 5), k = int(rnd, 5, 40); return k * (1 + b + a * b) >= 60 ? { a, b, k, i: int(rnd, 0, 2) } : undefined; }), p = [a * b, b, 1], all = 1 + b + a * b, n = k * all, r = k * p[i], q = [c, d, e][i];
  return xn(rnd, `On a spinner, ${c} is ${TW[a]} as likely as ${d}, and ${d} is ${TW[b]} as likely as ${e}. About how many of ${N(n)} spins will land on ${q}?`, r, [
    ...([0, 1, 2] as const).filter((j) => j !== i).map((j): Cn => [k * p[j], `That is for ${[c, d, e][j]}.`]), [n / 3, "The three colors are not equally likely."], [(n * [a, b, 1][i]) / (a + b + 1), `${c[0].toUpperCase()}${c.slice(1)} is ${TW[a]} as likely as ${d}, so it has ${a} ${X} ${b} = ${a * b} parts.`], [n / all * (all - p[i]), `That is how many do not land on ${q}.`], [n / (a * b), `There are ${a * b} + ${b} + 1 = ${all} parts in all.`], [(n * p[i]) / (a * b), `There are ${all} parts in all, not ${a * b}.`], [(k + 1) * p[i], `One part is ${N(n)} ${D} ${all} = ${k} spins.`], [(k - 1) * p[i], `One part is ${N(n)} ${D} ${all} = ${k} spins.`],
  ], `${e[0].toUpperCase()}${e.slice(1)} is 1 part, ${d} ${b} parts, and ${c} ${a} ${X} ${b} = ${a * b} parts: ${all} parts in all. One part is ${N(n)} ${D} ${all} = ${k} spins, so ${q} comes about ${p[i] === 1 ? "" : `${p[i]} ${X} ${k} = `}${N(r)} times.`, I1);
};
/** 7.4.2: one or the other, and what fits both counts once. */
const ss: Maker = (rnd) => {
  const { a, b, x, y, m } = re(() => { const a = int(rnd, 10, 60), b = a + int(rnd, 20, 60), x = int(rnd, 3, 9), y = int(rnd, 4, 12), m = (x * y) / gcd(x, y); return x < y && y % x && c(a, b, m) >= 1 && m <= 60 ? { a, b, x, y, m } : undefined; }), A = c(a, b, x), B = c(a, b, y), O = c(a, b, m), r = A + B - O;
  return xn(rnd, `A whole number from ${a} to ${b} is picked. The event is "a multiple of ${x} or of ${y}". How many outcomes does it have?`, r, [
    [A + B, `${O === 1 ? "One number fits" : `${O} numbers fit`} both rules. Count ${O === 1 ? "it" : "them"} only once.`], [O, `That counts only what fits both rules.`], [A + B - 2 * O, "What fits both rules counts, too, but only once."], [A, `The multiples of ${y} count, too.`], [B, `The multiples of ${x} count, too.`], [b - a + 1, "That is the whole sample space."], [b - a + 1 - r, "Those are the numbers that do not fit."], [r + 1, `Look at the multiples at both ends, near ${a} and near ${b}.`], [r - 1, `Look at the multiples at both ends, near ${a} and near ${b}.`],
  ], `There are ${A} multiples of ${x} and ${B} multiples of ${y}. ${O === 1 ? "1 of them is" : `${O} of them are`} in both lists: multiples of ${m}. ${A} + ${B} ${M} ${O} = ${r}.`, I1);
};
function c(a: number, b: number, m: number) { return Math.floor(b / m) - Math.floor((a - 1) / m); }
/** 7.5.1: a code of different digits, with a rule for the first one. */
const no: Maker = (rnd) => {
  const d = int(rnd, 5, 9), k = pick(rnd, [3, 3, 4]), t = int(rnd, 0, 2), g = int(rnd, 2, d - 2), R = ["even", "odd", `greater than ${g}`][t], f = [Math.floor(d / 2), Math.ceil(d / 2), d - g][t], rest = Array.from({ length: k - 1 }, (_, i) => d - 1 - i), P = (l: number[]) => l.reduce((a, b) => a * b, 1), r = f * P(rest), w = t < 2 ? `an ${R} digit` : `a digit ${R}`;
  return xn(rnd, `A code has ${k} different digits from 1 to ${d}. How many of these codes start with ${w}?`, r, [
    [d * P(rest), `Those are all codes. The first digit must be ${R}.`], [f * d ** (k - 1), "The digits must be different, so there is one less each time."], [f ** k, `Only the first digit must be ${R}, and all must be different.`], [f * P(rest.map((x) => x - 1)), `After the first digit, ${d - 1} digits are left, not ${d - 2}.`], [f * P(rest.map((x) => x + 1)), `After the first digit, only ${d - 1} digits are left.`], [f + rest.reduce((a, b) => a + b, 0), "Every digit goes with every other one. Multiply, do not add."], [(d - f) * P(rest), `From 1 to ${d}, there are ${f} digits that are ${R}.`], [P(Array.from({ length: k }, (_, i) => f - i)), `Only the first digit must be ${R}.`],
  ].filter(([v]) => (v as number) > 0) as Cn[], `For the first digit there are ${f} ways. Then ${rest[0]} digits are left, and then ${rest.slice(1).join(", and then ")}. ${[f, ...rest].join(` ${X} `)} = ${N(r)}.`, I1);
};
/** 7.5.2: pairs of the same kind. */
const sc: Maker = (rnd) => {
  const [p, x, y] = pick(rnd, [["In a room there", "students", "teachers"], ["In a box there", "red pens", "blue pens"], ["On a shelf there", "comics", "novels"], ["On a farm there", "horses", "ponies"]] as const), { a, b } = re(() => { const a = int(rnd, 3, 10), b = int(rnd, 3, 9); return a !== b ? { a, b } : undefined; }), C = (n: number) => (n * (n - 1)) / 2, r = C(a) + C(b), n = a + b;
  return xn(rnd, `${p} are ${a} ${x} and ${b} ${y}. Two of them are picked. How many different pairs are of the same kind, two ${x} or two ${y}?`, r, [
    [2 * r, "That counts each pair twice: the order does not matter."], [C(n), "Those are all pairs, also the mixed ones."], [a * b, "Those are the mixed pairs, one of each kind."], [C(a), `The pairs of two ${y} count, too.`], [C(b), `The pairs of two ${x} count, too.`], [C(a) * C(b), "It is one kind or the other. So add, do not multiply."], [(a * a + b * b) / 2, "Nobody can be picked twice, so there is one less for the second one."], [C(a + 1) + C(b + 1), "Nobody can be picked twice, so there is one less for the second one."], [C(a - 1) + C(b - 1), `For ${a} ${x}, it is ${a} ${X} ${a - 1} ${D} 2.`],
  ], `Two ${x}: ${a} ${X} ${a - 1} ${D} 2 = ${C(a)} pairs. Two ${y}: ${b} ${X} ${b - 1} ${D} 2 = ${C(b)} pairs. ${C(a)} + ${C(b)} = ${r}.`, I1);
};
/** 7.6.1: two different bags. */
const pc: Maker = (rnd) => {
  const [c, d] = cols(rnd, 2), same = rnd() < 0.5, { a, b, e, f } = re(() => { const [a, b, e, f] = [0, 0, 0, 0].map(() => int(rnd, 1, 7)); return a + b >= 3 && e + f >= 3 && a + b <= 10 && e + f <= 10 && a * f !== b * e && a !== b && e !== f && (a !== e || b !== f) ? { a, b, e, f } : undefined; }), n = (a + b) * (e + f), p1 = same ? a * e : a * f, p2 = same ? b * f : b * e, r = (p1 + p2) / n, W = (x: number, y: number, i: number) => `${x}/${a + b} ${X} ${y}/${e + f} = ${i}/${n}`;
  return xn(rnd, `Bag A has ${a} ${c} and ${b} ${d} marbles. Bag B has ${e} ${c} and ${f} ${d} ones. You take one marble from each bag. What is the probability of two ${same ? "marbles of the same color" : "different colors"}?`, r, [
    [1 - r, `That is the probability of two ${same ? "different colors" : "marbles of the same color"}.`], [p1 / n, `There are two ways. This is only one of them, with ${c} from Bag A.`], [p2 / n, `There are two ways. This is only one of them, with ${d} from Bag A.`], [(p1 * p2) / (n * n), "It is one way or the other. So add the two, do not multiply."], [1 / 2, "The bags are not half and half, so count."], [(p1 + p2) / (a + b + e + f) / 2, `All outcomes: ${a + b} ${X} ${e + f} = ${n}.`], [((same ? (a + e) ** 2 + (b + f) ** 2 : 2 * (a + e) * (b + f))) / (a + b + e + f) ** 2, "Do not put the two bags together. One marble comes from each bag."], [(p1 + p2 + 1) / n, "Multiply once more in each of the two ways."], [(p1 + p2 - 1) / n, "Multiply once more in each of the two ways."],
  ].filter(([v]) => (v as number) > 0 && (v as number) < 1) as Cn[], `${c[0].toUpperCase()}${c.slice(1)} from A and ${same ? c : d} from B: ${W(a, same ? e : f, p1)}. ${d[0].toUpperCase()}${d.slice(1)} from A and ${same ? d : c} from B: ${W(b, same ? f : e, p2)}. Together: ${p1 + p2}/${n}${gcd(p1 + p2, n) > 1 ? ` = ${fra(r)}` : ""}.`, { f: fra, u: 1 / n, ok: (v) => v > 0 && v < 1 });
};
/** 7.7.1: from the digits to a prediction. */
const sm: Maker = (rnd) => {
  const [A, t, h, W, w] = pick(rnd, [["A player hits", "of all free throws", "a hit", "games with 3 free throws", "hit at least 2 times"], ["A team wins", "of its games", "a win", "weeks with 3 games", "win at least 2 games"], ["A bus is late on", "of all days", "a late bus", "groups of 3 days", "be late at least 2 times"]] as const), { p, G, N0, n } = re(() => { const p = int(rnd, 3, 8), G = Array.from({ length: 10 }, () => [0, 0, 0].map(() => int(rnd, 0, 9))), q = G.filter((g) => g.filter((d) => d < p).length >= 2).length; return q >= 2 && q <= 9 && new Set(G.map(String)).size === 10 ? { p, G, N0: 10 * int(rnd, 4, 30), n: q } : undefined; });
  const k = (P: number, least: number) => G.filter((g) => g.filter((d) => d < P).length >= least).length, r = (n * N0) / 10, ex = G.filter((g) => g.filter((d) => d < p).length === 2).length;
  return xn(rnd, `${A} ${p * 10}% ${t}. In a simulation, the lowest digits, beginning with 0, mean ${h}. Each group stands for 3 tries: ${G.map((g) => g.join("")).join(", ")}. In about how many of ${N0} ${W} will the ${A.split(" ")[1]} ${w}?`, r, [
    [(k(p + 1, 2) * N0) / 10, `The digits are 0 to ${p - 1}, not 0 to ${p}. The 0 counts, too.`], [(k(p, 3) * N0) / 10, "At least 2 means 2 or 3."], [(ex * N0) / 10, "3 is also at least 2."], [(k(p, 1) * N0) / 10, "That counts the groups with at least 1."], [N0 - r, "Those are the ones where it does not happen."], [(p * N0) / 10, `${p * 10}% is for one try. Count the groups.`], [n, `That is how many of the 10 groups fit. Now take the ${N0}.`], [r + N0 / 10, "Look at the 10 groups once more."], [r - N0 / 10, "Look at the 10 groups once more."],
  ], `${p * 10}% are ${p} of 10 digits, 0 to ${p - 1}. ${n} of the 10 groups have at least 2 of them. ${n}/10 ${X} ${N0} = ${N(r)}.`, { ...I1, u: N0 / 10 });
};

export const EXTRA7 = { up, se, pt, ep, px, cd, ss, no, sc, pc, sm };
