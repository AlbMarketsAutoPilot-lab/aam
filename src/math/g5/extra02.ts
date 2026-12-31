// Grade 5 Topic 2: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra02.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import type { Thirds } from "../gk/shared";
import { type Cand, D3, Dp, form, nq, re, type TCand, tq, vq, who } from "./shared";

const L = "extra" as const;
const $ = (v: number) => `$${Dp(v, 2)}`;
const H = (h: number) => D3(10 * h);
const digit = (v: number, i: number) => Math.floor(v / 10 ** i) % 10;
/** a decimal in thousandths with p places (its last digit not 0), its whole part lo to hi */
const dv = (rnd: Rnd, lo: number, hi: number, p: number) => re(() => { const u = 10 ** (3 - p), v = int(rnd, lo * 10 ** p, (hi + 1) * 10 ** p - 1) * u; return v > 0 && (!p || digit(v, 3 - p) !== 0) ? v : undefined; });
/** the partner of a: its part after the point and a's make one whole */
const partner = (rnd: Rnd, a: number, lo: number, hi: number) => int(rnd, lo, hi) * 1000 + 1000 - (a % 1000);
const names = (rnd: Rnd, n: number) => re(() => { const l = [...Array(n)].map(() => who(rnd)); return new Set(l).size === n ? l : undefined; });
/** Decimals (in thousandths) as options. The answer is equally often the smallest, second, third or greatest: k slips are taken
 * from below it, the others from above; a plain "too much" or "too little" fills in where a side has too few. */
const dq = (rnd: Rnd, level: Level, question: string, ans: number, cands: Cand[], why: string, f: (v: number) => string = D3): Question => {
  const one = f === $ ? "$1" : "1", ok = sh(rnd, cands.filter(([v], i) => v > 0 && v !== ans && Number.isInteger(v) && (f !== $ || v % 10 === 0) && cands.findIndex(([w]) => w === v) === i));
  const lo = ok.filter(([v]) => v < ans), hi = ok.filter(([v]) => v > ans), has = (v: number) => ok.some(([w]) => w === v);
  for (const [d, t] of [...sh(rnd, [[100, f(100)], [1000, one]] as Cand[]), [2000, f === $ ? "$2" : "2"] as Cand]) {
    if (ans > d && !has(ans - d)) lo.push([ans - d, `That is ${t} too little: check your work.`]);
    if (!has(ans + d)) hi.push([ans + d, `That is ${t} too much: check your work.`]);
  }
  const k = int(rnd, Math.max(0, 3 - hi.length), Math.min(3, lo.length));
  return vq(level, question, f(ans), [...lo.slice(0, k), ...hi.slice(0, 3 - k)].map(([v, x]): TCand => [f(v), x]), why);
};
/** Three steps up or down from the answer, so that it is the smallest, second, third or greatest of the four. */
const steps = (rnd: Rnd) => { const k = int(rnd, 0, 3); return [-3, -2, -1, 1, 2, 3].slice(3 - k, 6 - k); };

/** 2.1.1: three scores first (a pair makes a whole), then what is missing to the total wanted. */
const ap = (rnd: Rnd): Question => {
  const N = who(rnd), x = dv(rnd, 5, 9, 2), z = partner(rnd, x, 4, 8), y = dv(rnd, 5, 9, pick(rnd, [1, 2])), W = x + z, s = W + y, T = (Math.ceil(s / 1000) + int(rnd, 3, 8)) * 1000, r = T - s, l = sh(rnd, [x, y, z]).map(D3);
  return dq(rnd, L, form(rnd, `${N}'s first three dives score ${l[0]}, ${l[1]} and ${l[2]} points. ${N} wants ${D3(T)} points in all after four dives. How many points must the fourth dive score?`,
    `${N} scores ${l[0]}, ${l[1]} and ${l[2]} points in three rounds of a game. How many points must ${N} score in the fourth round to have ${D3(T)} points in all?`), r, [
    [s, `That is the total so far. How much is still missing to ${D3(T)}?`], [r + 1000, `That forgets the 1 whole made by the parts after the point in ${D3(x)} and ${D3(z)}.`], [T - W, `That leaves out ${D3(y)}.`], [r - 1000, "That takes away 1 whole too many."], [T - W - Math.ceil(y / 1000) * 1000, `That takes away ${D3(Math.ceil(y / 1000) * 1000)}, but the score is only ${D3(y)}.`], [T - x - y, `That leaves out ${D3(z)}.`],
  ], `${D3(x)} + ${D3(z)} = ${D3(W)}, and ${D3(W)} + ${D3(y)} = ${D3(s)}. Then ${D3(T)} − ${D3(s)} = ${D3(r)}.`);
};

/** 2.1.2: the same compensation three times, then the change. */
const cp = (rnd: Rnd): Question => {
  const N = who(rnd), W = int(rnd, 4, 15) * 1000, e = int(rnd, 1, 4) * 10, p = W - e, B = 3 * W < 19000 ? 20000 : 50000, r = B - 3 * p, t = pick(rnd, ["books", "puzzles", "games"]), one = t.slice(0, -1);
  return dq(rnd, L, form(rnd, `${N} buys 3 ${t} for ${$(p)} each and pays with a $${D3(B)} bill. How much change does ${N} get?`, `${N} has $${D3(B)} and buys 3 ${t} for ${$(p)} each. How much money is left?`), r, [
    [B - 3 * W, `That pays ${$(W)} for each ${one}. Each one costs ${$(e)} less, so add ${$(3 * e)} back.`], [B - 3 * W + e, `That adds ${$(e)} back only once. There are 3 ${t}.`], [B - 3 * W - 3 * e, `That takes ${$(3 * e)} away again instead of adding it back.`],
    [3 * p, `That is what the 3 ${t} cost.`], [B - 2 * p, `That pays for only 2 ${t}.`], [B - 3 * W + 30 * e, `That adds ${$(30 * e)} back, not ${$(3 * e)}.`],
  ], `Three ${t} at ${$(W)} would cost ${$(3 * W)}, and ${$(B)} − ${$(3 * W)} = ${$(B - 3 * W)}. Each ${one} costs ${$(e)} less, so add back ${$(3 * e)}: ${$(r)}.`, $);
};

/** 2.1.3: two numbers of the left side are joined on the right and split in another way. */
const pr = (rnd: Rnd): Question => {
  const a = dv(rnd, 2, 8, 2), c = partner(rnd, a, 1, 5), b = dv(rnd, 1, 9, 1), W = a + c, e = int(rnd, 1, W / 1000 - 1) * 1000, r = W - e, l = `${D3(a)} + ${D3(b)} + ${D3(c)}`;
  return dq(rnd, L, `What number makes this equation true? ${l} = ${form(rnd, `(${D3(b)} + ___) + ${D3(e)}`, `${D3(e)} + (___ + ${D3(b)})`)}`, r, [
    [W, `That is ${D3(a)} + ${D3(c)}, but the right side has ${D3(e)} already.`], [a + b + c, "That is the whole left side. The blank is only one part of the right side."], [r + 1000, "That is 1 too much: the right side would be 1 greater than the left side."], [r - 1000, `That forgets the 1 whole made by ${D3(a)} and ${D3(c)}.`],
    [c, `${D3(c)} is on the left side, but the right side is grouped in another way.`], [a, `${D3(a)} is on the left side, but the right side is grouped in another way.`], [a + b + c - e, `That leaves out the ${D3(b)} that is on the right side already.`],
  ], `${D3(b)} is on both sides, so the other numbers must be equal, too: ${D3(a)} + ${D3(c)} = ${D3(W)}. The right side has ${D3(e)}, and ${D3(W)} − ${D3(e)} = ${D3(r)}.`);
};

/** a price or number whose digits are not near a tie: tenths 1, 2, 3, 6, 7, 8 or 9 */
const rv = (rnd: Rnd, lo: number, hi: number, p: number) => re(() => { const v = dv(rnd, lo, hi, p); return [0, 4, 5].includes(digit(v, 2)) ? undefined : v; });
const r0 = (v: number) => Math.round(v / 1000) * 1000;
/** 2.2.1: the estimate and the exact total, then how far they are apart. */
const er = (rnd: Rnd): Question => {
  const N = who(rnd), l = re(() => { const l = [rv(rnd, 5, 25, 2), rv(rnd, 5, 25, 2), rv(rnd, 3, 15, 2)], up = l.filter((v) => r0(v) > v).length, d = Math.abs(l.reduce((t, v) => t + r0(v) - v, 0)); return up > 0 && up < 3 && d >= 150 ? l : undefined; });
  const ex = l.reduce((t, v) => t + v, 0), e = l.reduce((t, v) => t + r0(v), 0), d = Math.abs(e - ex), fl = l.reduce((t, v) => t + Math.floor(v / 1000) * 1000, 0), t = pick(rnd, [["a hat", "a scarf", "gloves"], ["a game", "a book", "a poster"]]);
  return dq(rnd, L, `${N} buys ${t[0]} for ${$(l[0])}, ${t[1]} for ${$(l[1])} and ${t[2]} for ${$(l[2])}. ${N} rounds each price to the nearest dollar to estimate the total. ${form(rnd, "How far is the estimate from the exact total?", "What is the difference between the estimate and the exact total?")}`, d, [
    [ex - fl, "That drops the cents of every price instead of rounding."], [fl + 3000 - ex, "That rounds every price up."], [Math.abs(e + 1000 - ex), "That rounds one price up that must be rounded down."], [Math.abs(e - 1000 - ex), "That rounds one price down that must be rounded up."],
  ], `The estimate is ${l.map((v) => `$${D3(r0(v))}`).join(" + ")} = $${D3(e)}. The exact total is ${$(ex)}. The difference is ${$(d)}.`, $);
};

const bm = (v: number) => Math.round(v / 250) * 250;
/** a number close to the benchmark b, not on it */
const close = (rnd: Rnd, b: number) => b + (rnd() < 0.5 ? int(rnd, 1, 4) * 10 : re(() => { const o = int(rnd, 3, 39); return o % 10 ? o : undefined; })) * (rnd() < 0.5 ? 1 : -1);
/** 2.2.2: back from the estimate to a number that fits. */
const eb = (rnd: Rnd): Question => {
  const [A, B, C] = re(() => { const x = [int(rnd, 5, 22), int(rnd, 5, 22), int(rnd, 4, 22)]; return x.some((v) => v % 4) ? x.map((v) => v * 250) : undefined; }), a = close(rnd, A), b = close(rnd, B), T = A + B + C, ok = close(rnd, C);
  return tq(L, form(rnd, `With benchmarks, the sum of three numbers is about ${D3(T)}. Two of the numbers are ${D3(a)} and ${D3(b)}. Which could be the third number?`,
    `${who(rnd)} adds three numbers. With benchmarks, the sum is about ${D3(T)}. Two of the numbers are ${D3(a)} and ${D3(b)}. Which could be the third one?`), D3(ok), steps(rnd).map((o) => 250 * o).map((o): TCand => {
    const x = close(rnd, C + o);
    return [D3(x), `${D3(x)} is closest to ${D3(C + o)}, and ${D3(A)} + ${D3(B)} + ${D3(C + o)} = ${D3(T + o)}, not ${D3(T)}.`];
  }), `The benchmarks of the two numbers are ${D3(A)} and ${D3(B)}, together ${D3(A + B)}. ${D3(T)} − ${D3(A + B)} = ${D3(C)}, and ${D3(ok)} is closest to ${D3(C)}.`);
};

/** 2.3.1: read both colors, add them, then count up to the number wanted. */
const ab = (rnd: Rnd): Question => {
  const N = who(rnd), [a, b, T] = re(() => { const a = int(rnd, 61, 160), b = int(rnd, 25, 98), T = int(rnd, 18, 29) * 10, r = T - a - b; return a % 10 && b % 10 && (a + b) % 10 && r > 11 && r < 130 && r !== a && r !== b && r !== a + b ? [a, b, T] : undefined; }), s = a + b, r = T - s, ks: number[] = [], k2: number[] = [];
  for (let i = 0; i < Math.ceil(T / 100); i++) { const x = Math.min(100, Math.max(0, a - 100 * i)); ks.push(x); k2.push(Math.min(100, Math.max(0, s - 100 * i)) - x); }
  const pic: CountPic = { kind: "dgrid", n: 100, ks, k2 }, cents = rnd() < 0.5;
  return nq(L, cents ? `Each square is $1. ${N} has the blue amount and gets the orange amount from an uncle. How many more cents does ${N} need to have ${$(10 * T)}?` : `Each square is one whole. How many more small squares must be shaded so that blue, orange and the new part show ${H(T)} together?`, r, sh(rnd, [
    [T - a, "That counts only the blue part. The orange part is there already, too."], [T - b, "That counts only the orange part. The blue part is there already, too."], [r + 10, "That is one strip of 10 too many."], [r - 10, "That is one strip of 10 too few."], [s, "That is what is there already, not what is missing."], [r + 100, "That is one whole square too many."],
  ] as Cand[]), `Blue ${a} and orange ${b} make ${s} small squares. ${cents ? $(10 * T) : H(T)} is ${T} small squares, and ${T} − ${s} = ${r}.`, 1, { pic });
};

/** 2.3.2: half of the shaded part first, then what is crossed out already. */
const sb = (rnd: Rnd): Question => {
  const N = who(rnd), [a, b] = re(() => { const a = int(rnd, 66, 149) * 2, b = int(rnd, 15, a / 2 - 12), r = a / 2 - b; return a % 10 && b % 10 && r % 10 && r !== b && r < 100 ? [a, b] : undefined; }), h = a / 2, r = h - b, n = Math.ceil(a / 100);
  const ks = [...Array(n)].map((_, i) => Math.min(100, a - 100 * i)), x = ks.map(() => 0);
  for (let i = n - 1, k = b; i >= 0; i--) { x[i] = Math.min(ks[i], k); k -= x[i]; }
  return nq(L, rnd() < 0.5 ? `Each square is $1. ${N} had the shaded amount and spent the crossed-out part. How many more cents can ${N} spend and still keep half of the shaded amount?` : "Each square is one whole. How many more small squares must be crossed out so that exactly half of the shaded part is left?", r, sh(rnd, [
    [h, `That is half of the shaded part, but ${b} of these are crossed out already.`], [a - b, "That is all that is left now."], [(a - b) / 2, `That is half of what is left now. Take half of the whole shaded part, ${a}.`], [b, "That is what is crossed out already."], [r + 10, "That is one strip of 10 too many."], [r - 10, "That is one strip of 10 too few."],
  ] as Cand[]), `${a} small squares are shaded, and half of them is ${h}. ${b} are crossed out already: ${h} − ${b} = ${r}.`, 1, { pic: { kind: "dgrid", n: 100, ks, x } });
};

/** 2.4.1: each amount is found from the one before, then all three are added. */
const ad = (rnd: Rnd): Question => {
  const N = who(rnd), k = rnd() < 0.5, a = dv(rnd, 4, k ? 6 : 9, 2), d = re(() => { const d = dv(rnd, 0, k ? 1 : 2, k ? 3 : 2); return d > 200 && (!k || d < 1500) ? d : undefined; }), b = a + d, c = b + d, s = a + b + c, f = k ? D3 : $;
  return dq(rnd, L, k ? `${N}'s first dive scores ${f(a)} points. Each of the next two dives scores ${f(d)} points more than the dive before it. What is ${N}'s total for the three dives?` : `${N} saves ${f(a)} in the first week. In each of the next two weeks ${N} saves ${f(d)} more than in the week before. How much does ${N} save in the three weeks?`, s, [
    [s - d, `That makes the third one equal to the second. It is ${f(d)} more again.`], [a + b, "That is only the first two together."], [c, "That is only the third one."], [3 * a, `That leaves out the ${f(d)} more.`], [s + d, `That adds ${f(d)} one time too many.`], [3 * c, "That makes all three as great as the third one."],
  ], `The three are ${f(a)}, ${f(b)} and ${f(c)}. Together: ${f(a)} + ${f(b)} + ${f(c)} = ${f(s)}.`, f);
};

/** 2.4.2: two conditions at once, a sum and "more than". */
const cs = (rnd: Rnd): Question => {
  const [x, y] = re(() => { const x = dv(rnd, 3, 8, 2), y = dv(rnd, 1, 6, 2); return x - y > 600 && x - y < 4000 && (x + y) % 100 && (x - y) % 1000 ? [x, y] : undefined; }), S = x + y, D = x - y, lab = (u: number, v: number) => `${D3(u)} and ${D3(v)}`;
  const k = sh(rnd, [100, 200, 300, 500, 50]), sum = (o: number): TCand => [lab(x + o, y - o), `${D3(x + o)} + ${D3(y - o)} = ${D3(S)}, but ${D3(x + o)} − ${D3(y - o)} = ${D3(D + 2 * o)}, not ${D3(D)}.`], dif = (o: number): TCand => [lab(x + o, y + o), `${D3(x + o)} − ${D3(y + o)} = ${D3(D)}, but ${D3(x + o)} + ${D3(y + o)} = ${D3(S + 2 * o)}, not ${D3(S)}.`];
  return tq(L, form(rnd, `Two numbers have a sum of ${D3(S)}. One of them is ${D3(D)} more than the other. Which are the two numbers?`, `The sum of two numbers is ${D3(S)}, and one number is ${D3(D)} greater than the other. Which two numbers are they?`), lab(x, y),
    sh(rnd, [sum(k[0]), sum(-Math.min(k[1], 250)), dif(k[2]), dif(-k[3])]), `Both must fit: ${D3(x)} + ${D3(y)} = ${D3(S)}, and ${D3(x)} − ${D3(y)} = ${D3(D)}.`);
};

/** 2.4.3: the first sentence gives A, the second one needs it. */
const ca = (rnd: Rnd): Question => {
  const [A, p, B] = re(() => { const A = dv(rnd, 2, 9, 3), p = dv(rnd, 1, 6, 2), B = dv(rnd, 2, 9, 3); return Math.abs(A - B) > 300 && pl(A + p) > 1 ? [A, p, B] : undefined; }), q = A + p, T = A + B;
  const e = [`A + ${D3(p)} = ${D3(q)}`, form(rnd, `A + B = ${D3(T)}`, `B + A = ${D3(T)}`)];
  return dq(rnd, L, `A and B stand for two numbers: ${rnd() < 0.7 ? `${e[0]} and ${e[1]}` : `${e[1]} and ${e[0]}`}. ${form(rnd, "Which number is B?", "What number does B stand for?")}`, B, [
    [A, "That is A. Now use the other sentence to find B."], [T - p, `That takes ${D3(p)} from ${D3(T)}. But ${D3(p)} is not A.`], [T - q, `That takes ${D3(q)} from ${D3(T)}. But ${D3(q)} is the sum of A and ${D3(p)}.`], [T + A, "That adds A. B is a part of the sum, so subtract."], [q + p, `That adds ${D3(p)}. Subtract it to find A first.`],
  ], `First A: ${D3(q)} − ${D3(p)} = ${D3(A)}. Then B: ${D3(T)} − ${D3(A)} = ${D3(B)}.`);
};
const pl = (v: number) => (v % 1000 === 0 ? 0 : v % 100 === 0 ? 1 : v % 10 === 0 ? 2 : 3);

/** 2.5.1: the second part is told by a comparison, so it is found first. */
const sd = (rnd: Rnd): Question => {
  const N = who(rnd), k = rnd() < 0.5, f = k ? D3 : $;
  const [a, d, r] = re(() => { const a = dv(rnd, k ? 31 : 8, k ? 45 : 19, k ? 1 : 2), d = dv(rnd, 1, k ? 3 : 5, k ? 3 : 2), r = dv(rnd, k ? 29 : 5, k ? 46 : 20, 2); return Math.abs(r - a + d) > 300 && Math.abs(r - a) > 300 ? [a, d, r] : undefined; }), b = a - d, T = a + b + r;
  return dq(rnd, L, k ? `${N} swims three laps in ${f(T)} seconds. The first lap takes ${f(a)} seconds. The second lap is ${f(d)} seconds faster than the first. How many seconds does the third lap take?` : `Three toys cost ${f(T)} in all. The first toy costs ${f(a)}. The second toy costs ${f(d)} less than the first. How much does the third toy cost?`, r, [
    [r - 2 * d, `That makes the second one ${f(d)} more than the first, but it is ${f(d)} less.`], [T - a - d, `That takes away ${f(d)}, but the second one is ${f(b)}.`], [b, "That is the second one."], [a + b, "That is the first two together."], [r - d, `That makes the second one equal to the first. It is ${f(d)} less.`], [T - b, "That leaves out the first one."],
  ], `The second one is ${f(a)} − ${f(d)} = ${f(b)}. The first two together are ${f(a + b)}. ${f(T)} − ${f(a + b)} = ${f(r)}.`, f);
};

/** 2.5.2: two differences to the same score: on two sides of it they are added, on one side subtracted. */
const cd = (rnd: Rnd): Question => {
  const [N, M, K] = names(rnd, 3), t = rnd() < 0.5, up = rnd() < 0.5, [p, q] = re(() => { const x = [dv(rnd, 1, 6, pick(rnd, [1, 2])), dv(rnd, 1, 6, pick(rnd, [2, 3]))]; return Math.abs(x[0] - x[1]) > 400 ? sh(rnd, x) : undefined; }), r = up ? Math.abs(p - q) : p + q, u = t ? "seconds" : "points", w = t ? "race time" : "score";
  return dq(rnd, L, `${N}'s ${w} is ${D3(p)} ${u} more than ${M}'s. ${K}'s ${w} is ${D3(q)} ${u} ${up ? "more" : "less"} than ${M}'s. ${form(rnd, `How many ${u} is the difference between ${N}'s and ${K}'s ${w}s?`, `By how many ${u} do the ${w}s of ${N} and ${K} differ?`)}`, r, [
    up ? [p + q, `That adds. But both are greater than ${M}'s, so they are on the same side of it.`] : [Math.abs(p - q), `That subtracts. But one is greater than ${M}'s and the other is less, so they are on two sides of it.`],
    [p, `That is only the difference between ${N}'s and ${M}'s.`], [q, `That is only the difference between ${K}'s and ${M}'s.`], ...(up ? [] : [[r + 1000, "That is 1 too much: add again."], [r - 1000, "That is 1 too little: did you regroup?"]] as Cand[]),
  ], up ? `Both are greater than ${M}'s, one by ${D3(p)} and one by ${D3(q)}: ${D3(Math.max(p, q))} − ${D3(Math.min(p, q))} = ${D3(r)}.` : `${N}'s is ${D3(p)} above ${M}'s, and ${K}'s is ${D3(q)} below it: ${D3(p)} + ${D3(q)} = ${D3(r)}.`);
};

/** 2.5.3: undo the mistake to find the start, then do the right thing. */
const ss = (rnd: Rnd): Question => {
  const N = who(rnd), add = rnd() < 0.5, [b, n] = re(() => { const b = dv(rnd, 1, 4, pick(rnd, [2, 3])), n = dv(rnd, 4, 18, pick(rnd, [1, 2])); return n > 2 * b + 500 ? [b, n] : undefined; }), K = add ? n + b : n - b, r = add ? n - b : n + b;
  return dq(rnd, L, `${N} wants to ${add ? `subtract ${D3(b)} from` : `add ${D3(b)} to`} a number. By mistake ${N} ${add ? "adds" : "subtracts"} ${D3(b)} and gets ${D3(K)}. ${form(rnd, "What is the correct answer?", `What does ${N} get without the mistake?`)}`, r, [
    [n, `That is the number ${N} starts with. Now ${add ? "subtract" : "add"} ${D3(b)}.`], [K, `That is what ${N} gets with the mistake.`], [add ? K + b : K - b, `That repeats the mistake. First go back to the number ${N} starts with.`], [add ? r - b : r + b, `That ${add ? "subtracts" : "adds"} ${D3(b)} one time too many.`],
  ], `The number is ${D3(K)} ${add ? "−" : "+"} ${D3(b)} = ${D3(n)}. The correct answer is ${D3(n)} ${add ? "−" : "+"} ${D3(b)} = ${D3(r)}.`);
};

/** 2.5.4: two expressions with the same numbers; the parentheses make the difference. */
const as = (rnd: Rnd): Question => {
  const k = rnd() < 0.5, [a, b, c] = re(() => { const a = dv(rnd, 14, 30, 1), b = dv(rnd, 4, 8, 2), c = dv(rnd, 1, 3, pick(rnd, [2, 3])); return b - c > 500 ? [a, b, c] : undefined; }), [A, B, C] = [a, b, c].map(D3), u = a - b + c, v = a - b - c, r = 2 * c;
  const [e, f] = k ? [`${A} − (${B} − ${C})`, `${A} − ${B} − ${C}`] : [`${A} − ${B} + ${C}`, `${A} − (${B} + ${C})`];
  return dq(rnd, L, form(rnd, `How much greater is ${e} than ${f}?`, `What is the difference between ${e} and ${f}?`), r, [
    [c, `That is ${C} once. But one expression has ${C} more than ${A} − ${B}, and the other has ${C} less.`], [u, "That is the value of the greater expression."], [v, "That is the value of the smaller expression."], [k ? b - c : b + c, "That is only the part in the parentheses."],
  ], `${e} = ${D3(u)}, and ${f} = ${D3(v)}. ${D3(u)} − ${D3(v)} = ${D3(r)}.`);
};

type Units = { d: string; m: string; l: string };
/** 2.6.1: the second amount from a comparison, both together, then what is left to the limit. */
const wp = (u: Units) => (rnd: Rnd): Question => {
  const N = who(rnd), k = int(rnd, 0, 2), sg = k === 1 ? -1 : 1, a = dv(rnd, 6, 14, 2), d = dv(rnd, 1, 4, 3), b = a + sg * d, T = dv(rnd, Math.ceil((a + b) / 1000) + 3, 48, pick(rnd, [0, 1])), r = T - a - b, U = [u.m, u.d, u.l][k];
  const q = [`An elevator for boxes can lift ${D3(T)} ${U}. One box in it weighs ${D3(a)} ${U}. A second box is ${D3(d)} ${U} heavier than the first. How many more ${U} can the elevator lift?`,
    `A bike trail is ${D3(T)} ${U} long. ${N} rides ${D3(a)} ${U} before lunch and ${D3(d)} ${U} less than that after lunch. How many ${U} are still left?`,
    `A tank holds ${D3(T)} ${U} and is empty. ${N} pours in ${D3(a)} ${U} of water and then ${D3(d)} ${U} more than that. How many more ${U} fit in the tank?`][k];
  return dq(rnd, L, q, r, [
    [T - a - d, `That takes away ${D3(d)}, but the second amount is ${D3(b)}.`], [r + 2 * sg * d, `That makes the second amount ${D3(d)} ${sg > 0 ? "less" : "more"} than the first. It is ${sg > 0 ? "more" : "less"}.`], [a + b, "That is the two amounts together, not what is left."], [T - a, "That leaves out the second amount."], [T - b, "That leaves out the first amount."], [r + sg * d, `That makes both amounts equal. The second is ${D3(d)} ${sg > 0 ? "more" : "less"}.`],
  ], `The second amount is ${D3(a)} ${sg > 0 ? "+" : "−"} ${D3(d)} = ${D3(b)}. Both together: ${D3(a)} + ${D3(b)} = ${D3(a + b)}. ${D3(T)} − ${D3(a + b)} = ${D3(r)}.`);
};
const METRIC: Units = { d: "kilometers", m: "kilograms", l: "liters" }, USU: Units = { d: "miles", m: "pounds", l: "gallons" };

export const EXTRA2 = { ap, cp, pr, er, eb, ab, sb, ad, cs, ca, sd, cd, ss, as, wp: wp(METRIC) };
/** The US version reads the seed two numbers further on, so its questions have their own numbers. */
const further = (f: (rnd: Rnd) => Question) => (rnd: Rnd): Question => { rnd(); rnd(); return f(rnd); };
export const EXTRA2_US = further(wp(USU));

// ---- the levels' own third questions ----
/** 2.1.3, hard: which equation is NOT true. */
const prNot = (rnd: Rnd): Question => {
  const a = dv(rnd, 2, 8, 2), c = partner(rnd, a, 1, 5), b = dv(rnd, 1, 9, 1), W = a + c, [A, B, C] = [a, b, c].map(D3), eq = (r: string) => `${A} + ${B} + ${C} = ${r}`;
  const [ok, t] = pick(rnd, [[`${D3(W - 1000)} + ${B}`, `${A} + ${C} = ${D3(W)}, not ${D3(W - 1000)}.`], [`(${A} + ${B}) + (${B} + ${C})`, `The right side adds ${B} twice.`], [`(${C} + ${A}) − ${B}`, `The right side subtracts ${B}. It must be added.`]]);
  return tq("hard", form(rnd, `Which equation about the sum ${A} + ${B} + ${C} is NOT true?`, `Three of these equations about the sum ${A} + ${B} + ${C} are true. Which one is NOT true?`), eq(ok), sh(rnd, [
    [eq(`${D3(W)} + ${B}`), `That one is true: ${A} + ${C} = ${D3(W)}.`], [eq(`${B} + (${A} + ${C})`), "That one is true: only the order and the grouping changed."], [eq(`(${C} + ${B}) + ${A}`), "That one is true: only the order and the grouping changed."], [eq(`${C} + (${A} + ${B})`), "That one is true: only the order and the grouping changed."],
  ].map(([o, x]): TCand => [o, `${x} The one that is not true: ${eq(ok)}.`])), t);
};
/** 2.2.1, hard: back from the estimate. */
const erBack = (rnd: Rnd): Question => {
  const N = who(rnd), a = rv(rnd, 11, 39, 2), near = (R: number) => R + (rnd() < 0.5 ? int(rnd, 11, 39) : -int(rnd, 11, 39)) * 10, R = int(rnd, 6, 30) * 1000, ok = near(R), E = r0(a) + R;
  return tq("hard", `${N} rounds two numbers to the nearest whole number and adds. The estimate is ${D3(E)}. One of the two numbers is ${D3(a)}. ${form(rnd, "Which could be the other number?", "What could the other number be?")}`, D3(ok), steps(rnd).map((o) => 1000 * o).map((o): TCand => {
    const x = near(R + o); return [D3(x), `${D3(x)} rounds to ${D3(R + o)}, and ${D3(r0(a))} + ${D3(R + o)} = ${D3(E + o)}, not ${D3(E)}.`];
  }), `${D3(a)} rounds to ${D3(r0(a))}, and ${D3(E)} − ${D3(r0(a))} = ${D3(R)}. ${D3(ok)} rounds to ${D3(R)}.`);
};
/** 2.2.2, hard: two ways to estimate, which is closer. */
const ebWho = (rnd: Rnd): Question => {
  const [N, M] = names(rnd, 2), [a, b] = re(() => { const x = [close(rnd, int(rnd, 5, 30) * 250), close(rnd, int(rnd, 5, 30) * 250)], ex = x[0] + x[1], w = Math.abs(r0(x[0]) + r0(x[1]) - ex), m = Math.abs(bm(x[0]) + bm(x[1]) - ex); return m > 0 && w > 0 && Math.abs(w - m) >= 100 ? x : undefined; });
  const ex = a + b, wS = r0(a) + r0(b), mS = bm(a) + bm(b), w = Math.abs(wS - ex), m = Math.abs(mS - ex), [win, lose, x, y] = m < w ? [M, N, m, w] : [N, M, w, m], o = (n: string, v: number) => `${n}'s, ${D3(v)} away`;
  return tq("hard", `${N} and ${M} estimate ${D3(a)} + ${D3(b)}. ${N} rounds each number to the nearest whole number. ${M} uses benchmarks. Whose estimate is closer to the exact sum, and how far away is it?`, o(win, x), sh(rnd, [
    [o(lose, y), `${lose}'s estimate is ${D3(y)} away, and that is farther.`], [o(win, y), `${D3(y)} is how far away ${lose}'s estimate is.`], [o(lose, x), `${D3(x)} is how far away ${win}'s estimate is.`],
  ] as TCand[]), `The exact sum is ${D3(ex)}. ${N} gets ${D3(wS)}, which is ${D3(w)} away, and ${M} gets ${D3(mS)}, which is ${D3(m)} away.`);
};
/** 2.4.1, easy: the zeros at the end. */
const adZeros = (rnd: Rnd): Question => {
  const p = pick(rnd, [0, 1, 1, 2]), x = p ? dv(rnd, 2, p === 2 ? 9 : 20, p) : int(rnd, 11, 60) * 1000, y = dv(rnd, 1, 20, 3), f = (v: number) => Dp(v, 3), w = Math.floor(x / 1000) * 1000, r = x - w;
  const slips: Cand[] = [[x / 10, "That moves every digit one place to the right."], [x * 10, "That moves every digit one place to the left."]];
  if (p) slips.push([w + r / 10, "That puts a zero right after the point and changes the value. Write zeros only at the end."]);
  if (p === 1) slips.push([w + r / 100, "That puts the zeros before the digit and changes the value. Write zeros only at the end."]);
  if (p === 2) slips.push([x * 100, "That moves every digit two places to the left."]);
  if (!p) slips.push([x / 1000, "That puts the whole number after the point. Its point is after the ones."], [x / 100, "That moves every digit two places to the right."]);
  return vq("easy", form(rnd, `Before you add ${D3(x)} + ${D3(y)}, give both numbers three places after the point. How do you write ${D3(x)}?`, `To add ${D3(x)} + ${D3(y)}, write zeros so that both numbers have three places after the point. What does ${D3(x)} become?`),
    f(x), sh(rnd, slips).map(([v, t]): TCand => [f(v), t]), `Zeros at the end do not change the value: ${D3(x)} = ${f(x)}.`);
};
/** 2.4.1, hard: a total, then another one from it. */
const adTeams = (rnd: Rnd): Question => {
  const [N, M] = names(rnd, 2), W = int(rnd, 12, 35) * 1000, b = dv(rnd, 12, 35, 1), c = dv(rnd, 12, 35, 3), d = dv(rnd, 1, 9, 2), s = W + b + c, r = s + d, l = sh(rnd, [W, b, c]).map(D3);
  return dq(rnd, "hard", `${N} scores ${l[0]}, ${l[1]} and ${l[2]} points on three skateboard runs. ${M}'s total for three runs is ${D3(d)} points greater. What is ${M}'s total?`, r, [
    [s, `That is ${N}'s total.`], [s - d, `That makes ${M}'s total less, but it is greater.`], [r - W, `That leaves out the ${D3(W)}.`], [r - 1000, "That is 1 too little: did you regroup?"], [r + 1000, "That is 1 too much: add again."], [W / 1000 + b + c + d, `That puts ${D3(W)} after the point. A whole number's point is after its ones.`],
  ], `${N}'s total: ${l.join(" + ")} = ${D3(s)}. ${M}'s total: ${D3(s)} + ${D3(d)} = ${D3(r)}.`);
};
/** 2.4.2, hard: one number changes, the sum stays. */
const csStay = (rnd: Rnd): Question => {
  const [a, b, d] = re(() => { const a = dv(rnd, 3, 12, 2), b = dv(rnd, 3, 12, 2), d = dv(rnd, 0, 2, pick(rnd, [1, 2])) * (rnd() < 0.5 ? 1 : -1); return Math.abs(d) > 150 && a - d > 500 && b + d > 500 ? [a, b, d] : undefined; }), T = a + b, a2 = a - d, r = b + d;
  return dq(rnd, "hard", `${D3(a)} + ${D3(b)} = ${D3(T)}. ${form(rnd, `The first number changes to ${D3(a2)}. What must the second number be so that the sum is still ${D3(T)}?`, `Now the first number is ${D3(a2)}, and the sum is still ${D3(T)}. What is the second number?`)}`, r, [
    [b, `With ${D3(b)} the sum would be ${D3(a2 + b)}.`], [b - d, `That changes both numbers in the same direction. The sum would be ${D3(a2 + b - d)}.`], [a2, "That is the new first number."], [T + a2, "That adds the first number to the sum. Subtract it."], [Math.abs(d), "That is only how much the first number changes."],
  ], `The two numbers must make ${D3(T)} together: ${D3(T)} − ${D3(a2)} = ${D3(r)}.`);
};
/** 2.4.3, hard: two sentences with the same missing number. */
const caSame = (rnd: Rnd): Question => {
  const e = pick(rnd, [1000, 500, 2000, 100]), [a, x] = re(() => { const a = dv(rnd, 2, 8, 2), x = dv(rnd, 2, 8, 2); return x > 2 * e && a !== x && (a + x) % 100 ? [a, x] : undefined; }), S = a + x, eq = (p: number, s: number) => `___ + ${D3(p)} = ${D3(s)}`;
  return tq("hard", form(rnd, `Which sentence has the same missing number as ${D3(a)} + ___ = ${D3(S)}?`, `${D3(a)} + ___ = ${D3(S)}. In which sentence is the same number missing?`), eq(a + e, S + e), sh(rnd, [[a + e, S], [a, S + e], [a + e, S - e], [a + 2 * e, S + e]]).map(([p, s]): TCand => [eq(p, s), `There the missing number is ${D3(s)} − ${D3(p)} = ${D3(s - p)}.`]),
    `${D3(S)} − ${D3(a)} = ${D3(x)}, and ${D3(S + e)} − ${D3(a + e)} = ${D3(x)}: both numbers grew by ${D3(e)}.`);
};
/** 2.5.1, hard: the same number three times. */
const sdThrice = (rnd: Rnd): Question => {
  const b = dv(rnd, 1, 4, pick(rnd, [2, 3])), W = int(rnd, Math.ceil((3 * b) / 1000) + 2, 40) * 1000, r = W - 3 * b;
  return dq(rnd, "hard", form(rnd, `Start at ${D3(W)} and subtract ${D3(b)} three times. What number do you reach?`, `Subtract ${D3(b)} from ${D3(W)}, then ${D3(b)} again, and then once more. What is left?`), r, [
    [W - 2 * b, `That subtracts ${D3(b)} only two times.`], [W - b, `That subtracts ${D3(b)} only once.`], [3 * b, "That is what is taken away in all."], [W - 4 * b, `That subtracts ${D3(b)} four times.`], [r + 1000, "That is 1 too much: did you regroup?"], [r - 1000, "That is 1 too little: regroup only one whole."],
  ], `${D3(W)} − ${D3(b)} = ${D3(W - b)}, then ${D3(W - b)} − ${D3(b)} = ${D3(W - 2 * b)}, then ${D3(W - 2 * b)} − ${D3(b)} = ${D3(r)}.`);
};
/** 2.6.1, hard: the third of three parts. */
const wpThird = (u: Units) => (rnd: Rnd): Question => {
  const N = who(rnd), k = rnd() < 0.5, a = dv(rnd, 5, 16, 2), b = dv(rnd, 5, 16, 3), T = dv(rnd, Math.ceil((a + b) / 1000) + 3, 50, pick(rnd, [0, 1])), r = T - a - b, U = k ? u.d : u.m;
  return dq(rnd, "hard", k ? `${N} plans to bike ${D3(T)} ${U} in three days. ${N} bikes ${D3(a)} ${U} on Friday and ${D3(b)} ${U} on Saturday. How many ${U} must ${N} bike on Sunday?` : `Three dogs weigh ${D3(T)} ${U} together. The first dog weighs ${D3(a)} ${U} and the second one ${D3(b)} ${U}. How many ${U} does the third dog weigh?`, r, [
    [T - a, `That leaves out the ${D3(b)}.`], [T - b, `That leaves out the ${D3(a)}.`], [a + b, "That is the first two together, not the third."], [T - a + b, `That adds ${D3(b)} instead of taking it away.`], [r - 1000, "That is 1 too little: regroup only one whole."],
  ], `The first two: ${D3(a)} + ${D3(b)} = ${D3(a + b)}. The third: ${D3(T)} − ${D3(a + b)} = ${D3(r)}.`);
};
export const THIRD2: Partial<Record<keyof typeof EXTRA2, Thirds>> = {
  pr: { hard: prNot }, er: { hard: erBack }, eb: { hard: ebWho }, ad: { easy: adZeros, hard: adTeams }, cs: { hard: csStay }, ca: { hard: caSame }, sd: { hard: sdThrice }, wp: { hard: wpThird(METRIC) },
};
export const THIRD2_US: Thirds = { hard: further(wpThird(USU)) };
