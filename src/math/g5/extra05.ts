// Grade 5 Topic 5: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra05.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Question } from "../course";
import type { Thirds } from "../gk/shared";
import { am, dd, type Dv, dv, eHow, es as near, fact, how, mk, parts, R, R10, tm, two } from "./div05";
import { tx, wq } from "./extra03";
import { type Cand, cm, D, form, P, re, type TCand, tq, who, X } from "./shared";

const L = "extra" as const;
type Maker = (rnd: Rnd) => Question;
const $ = (n: number) => `$${cm(n)}`;
const three = (rnd: Rnd): string[] => re(() => { const l = [who(rnd), who(rnd), who(rnd)]; return new Set(l).size === 3 ? l : undefined; });
/** a quotient whose digits are not 0 (a model has a part for each place) */
const mq = (rnd: Rnd, lo: number, hi: number): Dv => re(() => { const x = mk(rnd, lo, hi, 300, 7500, false, 12, 79); return /0/.test(String(x.q)) ? undefined : x; });
const groupsOf = (n: number, d: number) => `${n} group${n === 1 ? "" : "s"} of ${d}`;

/** 5.1.1: both numbers change, the numbers themselves are not told. */
const pa: Maker = (rnd) => {
  const q = int(rnd, 2, 9) * 10, [a, b] = pick(rnd, [[2, 1], [3, 1], [3, 2], [1, 2], [1, -1], [2, -1]]), A = 10 ** a, B = 10 ** Math.abs(b), r = q * 10 ** (a - b), t1 = q * A;
  const s = b > 0 ? `becomes ${cm(B)} times as great` : "is divided by 10";
  const cands: Cand[] = [[t1, "That uses only the change of the dividend."], [r * 10, "That is one zero too many."], [r / 10, "That is one zero too few."], [r * 100, "That is two zeros too many."], [r / 100, "That is two zeros too few."], [r * 1000, "That is three zeros too many."], [r / 1000, "That is three zeros too few."]];
  if (b > 0) cands.unshift([q * A * B, "A greater divisor makes the quotient smaller, not greater."]); else cands.unshift([t1 / 10, "A smaller divisor makes the quotient greater, not smaller."]);
  return wq(rnd, L, form(rnd, `A division has the quotient ${q}. Then the dividend becomes ${cm(A)} times as great, and the divisor ${s}. What is the new quotient?`, `The quotient of a division is ${q}. Now the dividend becomes ${cm(A)} times as great, and the divisor ${s}. What is the quotient now?`), r, cands,
    `With the new dividend the quotient is ${cm(A)} times as great: ${tm(q, A)} = ${cm(t1)}. ${b > 0 ? `With the new divisor it is divided by ${cm(B)}: ${dv(t1, B)} = ${cm(r)}.` : `With the smaller divisor it is 10 times as great again: ${tm(t1, 10)} = ${cm(r)}.`}`);
};
/** 5.1.2: two quotients make a sum, one dividend is missing. */
const ze: Maker = (rnd) => {
  const [x, y] = re(() => { const x = fact(rnd), y = fact(rnd); return x.a !== y.a && x.f !== y.f ? [x, y] : undefined; }), i = int(rnd, 1, 2), d = x.a * 10, e = y.a * 10, q1 = x.f * 10 ** i, q2 = y.f * 10 ** int(rnd, 1, 2), N = d * q1, W = q1 + q2, r = q2 * e;
  return wq(rnd, L, `What number makes this true? ${form(rnd, `${dv(N, d)} + ___ ${D} ${e} = ${cm(W)}`, `___ ${D} ${e} + ${dv(N, d)} = ${cm(W)}`)}`, r, [
    [q2, `That is the second quotient. The blank is divided by ${e} to get it.`], [W * e, `That forgets that ${dv(N, d)} is already ${cm(q1)}.`], [(W + q1) * e, `That adds ${cm(q1)}, but it is already a part of ${cm(W)}.`], [r * 10, "That is one zero too many."], [r / 10, "That is one zero too few."], [q2 * d, `That multiplies by ${d}, but the blank is divided by ${e}.`],
  ], `${dv(N, d)} = ${cm(q1)}, and ${cm(W)} − ${cm(q1)} = ${cm(q2)}. The blank divided by ${e} is ${cm(q2)}: ${tm(q2, e)} = ${cm(r)}.`);
};
/** 5.1.3: things in boxes, boxes on carts. */
const zw: Maker = (rnd) => {
  const [d, e, r] = re(() => { const d = int(rnd, 2, 9) * 10, e = int(rnd, 2, 5) * 10, r = int(rnd, 2, 9) * 10; return d !== e && d * e * r <= 120000 ? [d, e, r] : undefined; }), N = d * e * r, n = cm(N), b = N / d;
  const [s, box, thing, last] = pick(rnd, [
    [`A factory makes ${n} cups. It puts ${d} cups in each box and ${e} boxes on each cart. How many carts does it fill?`, "boxes", "cups", "cart"],
    [`A farm picks ${n} apples. It puts ${d} apples in each crate and ${e} crates on each truck. How many trucks does it fill?`, "crates", "apples", "truck"],
    [`A print shop makes ${n} cards. It puts ${d} cards in each pack and ${e} packs in each box. How many boxes does it fill?`, "packs", "cards", "box"],
  ]);
  return wq(rnd, L, s, r, [
    [b, `That is the number of ${box}. ${e} ${box} fill one ${last}.`], [N / e, `That divides only by ${e}. There are ${d} ${thing} in one of the ${box}.`], [d * e, `That is how many ${thing} are in one ${last}.`], [r * 10, "That is one zero too many."], [r / 10, "That is one zero too few."],
  ], `First the ${box}: ${dv(N, d)} = ${cm(b)}. Then: ${dv(b, e)} = ${r}.`, { u: 10 });
};
/** 5.2.1: the estimate is known, the dividend is not. */
const es: Maker = (rnd) => {
  const x = re(() => { const x = near(rnd); return x.f > 3 && x.d0 > 20 && x.N0 <= 40000 ? x : undefined; }), { N, d, d0, e, f, k } = x, u = 10 ** k, at = int(rnd, 0, 3);
  const w = [-3, -2, -1, 1, 2, 3].slice(3 - at, 6 - at).map((j): TCand => { const M = d0 * (f + j) * u, v = M + pick(rnd, [-1, 1]) * int(rnd, 3, Math.round(M * 0.02) + 3), y = v % 10 ? v : v + 1; return [cm(y), `${cm(y)} is close to ${cm(M)}, and ${dv(M, d0)} = ${cm((f + j) * u)}, not ${cm(e)}.`]; });
  return tq(L, form(rnd, `${who(rnd)} rounds the divisor of ___ ${D} ${d} to the nearest ten, uses a basic fact and gets the estimate ${e}. Which number can go in the blank?`, `With compatible numbers, ___ ${D} ${d} is about ${e}. Which number can the blank be?`), cm(N), w,
    `${d} is close to ${d0}. Go back: ${tm(d0, e)} = ${cm(x.N0)}, and ${cm(N)} is close to it.`);
};
/** 5.2.2: a rate by estimate, then the time for another amount. */
const ew: Maker = (rnd) => {
  const [x, m] = re(() => { const x = near(rnd, [1]), m = int(rnd, 2, 6) * 10; return x.d0 >= 40 && m !== x.d0 && Math.abs(x.e / (x.N / x.d) - 1) < 0.05 ? [x, m] : undefined; }), { N, d, N0, d0, e } = x, G = e * m;
  const [s, w] = pick(rnd, [
    [`A printer prints ${cm(N)} pages in ${d} minutes, about the same number each minute. About how many minutes does it need for ${cm(G)} pages?`, "pages"], [`A machine wraps ${cm(N)} candies in ${d} minutes, about the same number each minute. About how many minutes does it need for ${cm(G)} candies?`, "candies"], [`A machine checks ${cm(N)} light bulbs in ${d} minutes, about the same number each minute. About how many minutes does it need for ${cm(G)} light bulbs?`, "light bulbs"],
  ]);
  return wq(rnd, L, s, m, [
    [e, `That is about how many ${w} there are each minute. The question asks for minutes.`], [m * 10, "That is one zero too many."], [m / 10, "That is one zero too few."], [m * 2, "That is twice the time."], [m / 2, `In ${m / 2} minutes there are only about ${cm((G / 2))} ${w}.`], [(3 * m) / 10, `In ${(3 * m) / 10} minutes there are only about ${cm((3 * G) / 10)} ${w}.`], [d0, `That is about the time for ${cm(N)} ${w}.`],
  ].filter(([v]) => v === e || v === d0 ? Math.abs((v as number) / m - 1) > 0.2 : true) as Cand[], `In one minute: ${dv(N, d)} is about ${dv(N0, d0)} = ${e}. The time for ${cm(G)}: ${dv(G, e)} = ${m}.`, { u: m / 2 });
};
/** 5.3.1: the side and one part are missing. */
const md: Maker = (rnd) => {
  const { N, d, q } = mq(rnd, 21, 99), p = parts(q), j = int(rnd, 0, 1), k = p[j] * d, o = p[1 - j] * d;
  return wq(rnd, L, form(rnd, "This model shows a division with nothing left over. The divisor and one part inside are missing. What is the dividend?", "In this model of a division, the side and one part inside are missing. Nothing is left over. What number is divided?"), N, [
    [k, "That is only one part of the dividend."], [o, "That is only the missing part."], [k + p[1 - j], `That adds the ${p[1 - j]} from the top. The missing part is ${groupsOf(p[1 - j], d)}.`], [N + d, `That is one group of ${d} too many.`], [N - d, `That is one group of ${d} too few.`], [q + k, "That adds the quotient to the part inside."],
  ], `The side: ${dv(k, p[j])} = ${d}. The missing part: ${tm(p[1 - j], d)} = ${cm(o)}. The dividend: ${cm(k)} + ${cm(o)} = ${cm(N)}.`, { pic: am(q, d, { askSide: true, show: p.map((t, i) => (i === j ? t * d : null)) }) });
};
/** 5.4.1: from the partial quotients back to the dividend. */
const pq: Maker = (rnd) => {
  const [a, b, c, d, r] = re(() => { const a = int(rnd, 2, 6) * 10, b = int(rnd, 1, 3) * 10, c = int(rnd, 2, 9), d = dd(rnd, 23, 89), r = int(rnd, 4, d - 4); return a > b && (a + b + c) * d + r < 9000 && r !== c ? [a, b, c, d, r] : undefined; }), q = a + b + c, U = q * d, N = U + r, A = who(rnd);
  return wq(rnd, L, form(rnd, `${A} divides a number by ${d} with the partial quotients ${a}, ${b} and ${c}. In the end ${r} is left. What is the number?`, `${A} takes away ${a} groups of ${d} from a number, then ${b} groups, then ${c} groups. Now ${r} is left. What was the number at the start?`), N, [
    [U, `That leaves out the ${r} that is left.`], [U - r, `The ${r} that is left belongs to the number: add it.`], [(a + b) * d + r, `That leaves out the ${c} groups.`], [(a + c) * d + r, `That leaves out the ${b} groups.`], [N + d, `That is one group of ${d} too many.`], [U + d, `Only ${r} is left, not a whole group of ${d}.`],
  ], `All the groups: ${a} + ${b} + ${c} = ${q}. ${tm(q, d)} = ${cm(U)}, and ${cm(U)} + ${r} = ${cm(N)}.`);
};
/** 5.5.1: the greatest or smallest three-digit number with a given remainder. */
const d3: Maker = (rnd) => {
  const d = dd(rnd, 23, 98), r = int(rnd, 4, d - 4), big = rnd() < 0.5, k = big ? Math.floor((999 - r) / d) : Math.ceil((100 - r) / d), N = d * k + r, w = big ? "greatest" : "smallest", e = Math.floor((big ? 999 : 100) / d) * d;
  if (N === 999 || N === 100) return d3(rnd);
  const c: Cand[] = [[d * k, `${cm(d * k)} has no remainder. The remainder must be ${r}.`], [N + d, big ? `${cm(N + d)} has four digits.` : `${N + d} has this remainder, too, but ${N} is smaller.`], [N - d, big ? `${N - d} has this remainder, too, but ${N} is greater.` : `${N - d} has only two digits.`], [d * k - r, "Add the remainder to the groups; do not subtract it."]];
  c.push(big ? [999 - r, `${999 - r} divided by ${d} is ${R(Math.floor((999 - r) / d), (999 - r) % d)}.`] : [100 + r, `${100 + r} divided by ${d} is ${R(Math.floor((100 + r) / d), (100 + r) % d)}.`]);
  if (e !== d * k && e > 0) c.push([e, `${e} has no remainder. The remainder must be ${r}.`]);
  return wq(rnd, L, form(rnd, `What is the ${w} three-digit number that has the remainder ${r} when it is divided by ${d}?`, `A three-digit number is divided by ${d}, and the remainder is ${r}. What is the ${w} number it can be?`), N, c,
    big ? `${groupsOf(k, d)} are ${d * k}, and ${d * k} + ${r} = ${N}. With one more group the number would be ${cm(N + d)}, which has four digits.` : `${groupsOf(k, d)} ${k === 1 ? "is" : "are"} ${d * k}, and ${d * k} + ${r} = ${N}. With one group less the number would be ${N - d}, which has only two digits.`);
};
/** 5.5.2: how many are needed, then what they cost. */
const w3: Maker = (rnd) => {
  const x = mk(rnd, 4, 19, 150, 990, true, 24, 58), { N, d, q, r } = x, p = int(rnd, 20, 60) * 10, A = (q + 1) * p, [s, t, u] = pick(rnd, [
    [`${N} students go on a trip by bus. Each bus holds ${d} students and costs ${$(p)} for the day. How much do the buses for all the students cost?`, "buses", "students"], [`${N} runners go to a race by bus. Each bus holds ${d} runners and costs ${$(p)}. How much do the buses for all the runners cost?`, "buses", "runners"], [`A hall must seat ${N} guests. One table seats ${d} guests, and it costs ${$(p)} to rent. How much do the tables for all the guests cost?`, "tables", "guests"],
  ]);
  return wq(rnd, L, s, A, [
    [q * p, `That pays for ${q} ${t}. ${r} ${u} would have no place.`], [(q + 2) * p, `That pays for ${q + 2} ${t}, one more than needed.`], [(q - 1) * p, `That pays for only ${q - 1} ${t}.`], [(q + 3) * p, `That pays for ${q + 3} ${t}, more than needed.`],
  ], `${dv(N, d)} = ${R(q, r)}. ${q} ${t} are full, and the ${r} that are left need one more: ${q + 1} ${t}. ${tm(q + 1, p)} = ${cm(A)}.`, { f: $, u: 100 });
};
/** 5.6.1: the same number, divided by another divisor. */
const d4: Maker = (rnd) => {
  const [x, y] = re(() => { const x = mk(rnd, 102, 320, 1500, 9500, true, 14, 78), e = dd(rnd, 14, 88), q = Math.floor(x.N / e), r = x.N % e; return e !== x.d && Math.abs(e - x.d) > 3 && r > 3 && r < e - 3 && r !== x.r && q !== r && q > 30 ? [x, { N: x.N, d: e, q, r }] : undefined; }), U = x.N - x.r;
  const c: TCand[] = [[R(x.q, x.r), "That is the first quotient. With another divisor it changes."], [R(y.q, x.r), "The remainder changes, too, when the divisor changes."], [R(y.q - 1, y.r + y.d), `The remainder ${y.r + y.d} is not less than ${y.d}: one more group fits.`], [R(y.q + 1, y.r), "That is one group too many."], [R(y.r, y.q), "The quotient and the remainder are switched."]];
  if (U % y.d && U % y.d !== y.r) c.push([R(Math.floor(U / y.d), U % y.d), `That leaves out the remainder ${x.r} of the first division.`]);
  return tx(rnd, L, form(rnd, `A number divided by ${x.d} is ${R(x.q, x.r)}. What is the same number divided by ${y.d}?`, `When a number is divided by ${x.d}, the result is ${R(x.q, x.r)}. What is the result when the same number is divided by ${y.d}?`), R(y.q, y.r), c.filter(([o], i) => o !== R(y.q, y.r) && c.findIndex(([v]) => v === o) === i),
    `The number: ${tm(x.d, x.q)} = ${cm(U)}, and ${cm(U)} + ${x.r} = ${cm(x.N)}. ${how(y)}`);
};
/** 5.6.2: the divisor is hidden between two trial quotients. */
const aj: Maker = (rnd) => {
  const x = re(() => { const x = mk(rnd, 4, 8, 100, 850, true, 23, 89); return x.d - x.r !== x.r ? x : undefined; }), { N, d, q, r } = x, o = d - r;
  return wq(rnd, L, form(rnd, `${who(rnd)} divides a number by a hidden divisor. ${q} groups of the divisor leave ${r}. ${q + 1} groups are ${o} too much. What is the number?`, `A number is divided by a hidden divisor. ${q} groups of it are too few: ${r} is left. ${q + 1} groups are too many: they go over by ${o}. What is the number?`), N, [
    [q * d, `That leaves out the ${r} that is left.`], [(q + 1) * d, `That is ${q + 1} groups, and they are ${o} too much.`], [d, "That is the hidden divisor, not the number."], [(q + 1) * d + o, `${q + 1} groups are more than the number: take ${o} away, do not add it.`], [q * d - r, `The ${r} that is left belongs to the number: add it.`], [q * o + r, `One group is not ${o}. It is ${r} + ${o}.`],
  ], `From ${q} groups to ${q + 1} groups is one group: ${r} + ${o} = ${d}. That is the divisor. ${tm(q, d)} = ${q * d}, and ${q * d} + ${r} = ${N}.`);
};
/** 5.7.1: one letter in two equations. */
const cs: Maker = (rnd) => {
  const [d, q, e, B] = re(() => { const d = dd(rnd, 12, 68), q = int(rnd, 12, 78), e = dd(rnd, 12, 68), B = (d * q) / e; return Number.isInteger(B) && B > 11 && B < 99 && B !== q && e !== d && B !== d && d * q >= 300 && d * q <= 4000 ? [d, q, e, B] : undefined; }), A = d * q;
  return wq(rnd, L, form(rnd, `A ${D} ${d} = ${q}, and A ${D} ${e} = B. What is B?`, `A ${D} ${e} = B, and A ${D} ${d} = ${q}. What number is B?`), B, [
    [q, `That is A ${D} ${d}. With the divisor ${e} the quotient changes.`], [A, "That is A. Now find B."], [q + d - e, "The quotient does not change by the same amount as the divisor."], [B + 10, `${tm(B + 10, e)} = ${cm((B + 10) * e)}, not ${cm(A)}.`], [B - 10, `${tm(B - 10, e)} = ${cm((B - 10) * e)}, not ${cm(A)}.`], [B + 1, `${tm(B + 1, e)} = ${cm((B + 1) * e)}, not ${cm(A)}.`], [B - 1, `${tm(B - 1, e)} = ${cm((B - 1) * e)}, not ${cm(A)}.`],
  ], `A is ${tm(q, d)} = ${cm(A)}. Then B = ${dv(A, e)} = ${B}.`);
};
/** 5.7.2: which divisor puts the quotient between two tens? */
const cn: Maker = (rnd) => {
  const lo = int(rnd, 3, 8) * 10, at = int(rnd, 0, 3), [N, d, less, more] = re(() => {
    const { N, d } = mk(rnd, lo + 2, lo + 8, 1200, 6000, true, 24, 78), l: number[] = [], m: number[] = [];
    for (let y = 12; y < 99; y++) if (y % 10) { const v = N / y; if (v > lo + 12 && v < lo * 2.6) l.push(y); if (v < lo - 2 && v > lo * 0.4) m.push(y); }
    return l.length >= at && m.length >= 3 - at ? [N, d, sh(rnd, l).slice(0, at), sh(rnd, m).slice(0, 3 - at)] : undefined;
  }) as [number, number, number[], number[]];
  return tq(L, form(rnd, `${cm(N)} ${D} ___ is between ${lo} and ${lo + 10}. Which number can go in the blank?`, `The quotient ${cm(N)} ${D} ___ is more than ${lo} and less than ${lo + 10}. Which divisor fits?`), String(d), sh(rnd, [
    ...less.map((y): TCand => [String(y), `${tm(y, lo + 10)} = ${cm(y * (lo + 10))} is less than ${cm(N)}, so the quotient is more than ${lo + 10}.`]), ...more.map((y): TCand => [String(y), `${tm(y, lo)} = ${cm(y * lo)} is more than ${cm(N)}, so the quotient is less than ${lo}.`]),
  ]), `${tm(d, lo)} = ${cm(d * lo)} is less than ${cm(N)}, and ${tm(d, lo + 10)} = ${cm(d * (lo + 10))} is more.`);
};
/** 5.8.1: two kinds of things for one total. */
const w4: Maker = (rnd) => {
  const school = rnd() < 0.5, [g, p, c, q] = re(() => { const g = int(rnd, 12, 36), p = school ? int(rnd, 48, 95) : int(rnd, 38, 68), c = school ? dd(rnd, 18, 36) : dd(rnd, 12, 24), q = int(rnd, 23, 95), T = g * p + q * c; return T < 9000 && g * p !== q * c && q !== g ? [g, p, c, q] : undefined; }), G = g * p, S = q * c, T = G + S, a = school ? "desks" : "family tickets", b = school ? "chairs" : "single tickets";
  return wq(rnd, L, school ? `A school buys ${g} desks at ${$(p)} each and some chairs at ${$(c)} each. It pays ${$(T)} in all. How many chairs does it buy?` : `A zoo sells ${g} family tickets at ${$(p)} each and some single tickets at ${$(c)} each. It takes in ${$(T)} in all. How many single tickets does it sell?`, q, [
    [Math.floor(T / c), `The total has the money for the ${a}, too. Take it away first.`], [Math.floor((T - p) / c), `That takes away the price of only one of the ${a}.`], [Math.floor(T / (p + c)), `There are not as many ${b} as ${a}, so do not add the prices.`], [Math.floor(G / c), `That divides the money for the ${a}.`], [q + 10, "Check the division: that is 10 too many."], [q - 10, "Check the division: that is 10 too few."],
  ], `The ${a}: ${tm(g, p)} = ${cm(G)}. For the ${b}: ${cm(T)} − ${cm(G)} = ${cm(S)}. ${dv(S, c)} = ${q}.`);
};
/** 5.8.2: three amounts, told by the smallest one. */
const mc: Maker = (rnd) => {
  const [a, b, q] = re(() => { const a = int(rnd, 11, 24), b = int(rnd, 3, 9), q = int(rnd, 14, 68); return (a + b + 1) % 10 && (a + b + 1) * q < 2500 ? [a, b, q] : undefined; }), n = a + b + 1, T = n * q, r = (a - b) * q, [A, B, C] = three(rnd);
  return wq(rnd, L, form(rnd, `${A}, ${B} and ${C} have ${cm(T)} cards together. ${A} has ${a} times as many as ${C}, and ${B} has ${b} times as many as ${C}. How many more cards does ${A} have than ${B}?`, `A city school, a town school and a village school have ${cm(T)} students together. The city school has ${a} times as many as the village school, and the town school has ${b} times as many as the village school. How many more students does the city school have than the town school?`), r, [
    [q, "That is the smallest of the three amounts: one part."], [a * q, "That is the greatest amount, not the difference."], [b * q, "That is the amount in the middle, not the difference."], [(a - 1) * q, "That compares the greatest amount with the smallest one."], [(a + b) * q, "That adds the two amounts. Subtract them."], [r + q, "That is one part too many."], [r - q, "That is one part too few."],
  ], `The smallest amount is 1 part. All together: ${a} + ${b} + 1 = ${n} parts, and one part is ${dv(T, n)} = ${q}. The difference is ${a} − ${b} = ${a - b} parts: ${tm(a - b, q)} = ${cm(r)}.`);
};
export const EXTRA5 = { pa, ze, zw, es, ew, md, pq, d3, w3, d4, aj, cs, cn, w4, mc };

// ---- the levels' own third questions ----
/** 5.1.1, easy: which division has a quotient 10 times as great? */
const paTen = (rnd: Rnd): Question => {
  const { a, f } = fact(rnd), d = a * 10, N = a * f * 100, q = N / d, x = rnd() < 0.5 ? dv(N * 10, d) : dv(N, a), y = (o: string, v: number): TCand => [o, `${o} = ${cm(v)}. That is not 10 times ${q}.`];
  return tx(rnd, "easy", form(rnd, `Which division has a quotient 10 times as great as ${dv(N, d)}?`, `${dv(N, d)} = ${q}. Which quotient is 10 times as great?`), x, [y(dv(N / 10, d), q / 10), y(dv(N * 10, d * 10), q), y(dv(N * 100, d), q * 100), y(dv(N / 10, a), q)], `${dv(N, d)} = ${q}, and ${x} = ${cm(q * 10)}. ${x.endsWith(` ${d}`) ? "The dividend is 10 times as great." : "The divisor is divided by 10, so each share is 10 times as great."}`);
};
/** 5.1.1, hard: the quotient as a number times a power of ten. */
const paPow = (rnd: Rnd): Question => {
  const { a, f } = fact(rnd), k = int(rnd, 1, 4), d = a * 10, q = f * 10 ** k, N = d * q;
  return tq("hard", `What power of ten makes this true? ${form(rnd, `${dv(N, d)} = ${f} ${X} ___`, `${f} ${X} ___ = ${dv(N, d)}`)}`, P(k), [1, 2, 3, 4].filter((i) => i !== k).map((i): TCand => [P(i), `${f} ${X} ${P(i)} = ${cm(f * 10 ** i)}. That has too ${i > k ? "many" : "few"} zeros.`]), `${dv(N, d)} = ${cm(q)}, and ${cm(q)} = ${f} ${X} ${P(k)}.`);
};
/** 5.1.2, hard: the zeros at the end of the quotient. */
const zeEnd = (rnd: Rnd): Question => {
  const [a, f] = pick(rnd, [[4, 5], [5, 4], [5, 6], [6, 5], [5, 8], [8, 5], [3, 7], [7, 6], [9, 4]]), k = int(rnd, 3, 5), N = a * f * 10 ** k, d = a * 10, q = N / d, r = k - 1, z = (a * f) % 10 === 0, at = int(rnd, 0, Math.min(3, r - 1));
  return wq(rnd, "hard", form(rnd, `How many zeros are at the end of the quotient ${dv(N, d)}?`, `With how many zeros does the quotient ${dv(N, d)} end?`), r, [-3, -2, -1, 1, 2, 3].slice(3 - at, 6 - at).map((i): Cand => [r + i, i > 0 ? `That is ${i} too many. The divisor uses up one zero${z ? `, and the basic fact ${dv(a * f, a)} = ${f} uses up another one` : ""}.` : `That is ${-i} too few. Only ${z ? "the zeros of the divisor and of the basic fact are" : "the zero of the divisor is"} used up.`]),
    `Take one zero from each number: ${dv(N / 10, a)}. The basic fact is ${dv(a * f, a)} = ${f}, and the quotient is ${cm(q)}.`, { u: 1 });
};
/** 5.2.1, easy: the divisor is rounded already; which dividend fits? */
const esPick = (rnd: Rnd): Question => {
  const { N, d, N0, d0, e, k } = re(() => { const x = near(rnd); return x.d0 >= 30 && x.f < 9 ? x : undefined; }), h = 10 ** (k + 1), a = d0 / 10, u = d0 * 10 ** k;
  return wq(rnd, "easy", form(rnd, `To estimate ${dv(N, d)}, ${who(rnd)} divides by ${d0}. Which number is best for the dividend?`, `${d} is close to ${d0}. Which dividend is best to estimate ${dv(N, d)} in your head?`), N0, [
    ...[h, -h].map((i): Cand => [N0 + i, `${(N0 + i) / h} ${D} ${a} is not a basic fact.`]), ...[u, -u, 2 * u, -2 * u].map((i): Cand => [N0 + i, `${cm(N0 + i)} is easy to divide, but it is farther from ${cm(N)}.`]),
  ], `${cm(N0)} is close to ${cm(N)} and easy to divide by ${d0}: ${dv(N0, d0)} = ${cm(e)}.`);
};
/** 5.2.1, medium: which division is about this much? */
const esAbout = (rnd: Rnd): Question => {
  const l = re(() => { const l = [near(rnd), near(rnd), near(rnd), near(rnd)]; return l.every((x, i) => l.every((y, j) => i === j || (Math.abs(x.e - y.e) >= 0.3 * Math.max(x.e, y.e) && x.d0 !== y.d0))) ? l : undefined; }), [x, ...o] = l;
  return tq("medium", form(rnd, `Which quotient is about ${x.e}? Use compatible numbers.`, `Estimate each quotient. Which one is about ${x.e}?`), dv(x.N, x.d), o.map((y): TCand => [dv(y.N, y.d), `That is about ${dv(y.N0, y.d0)} = ${cm(y.e)}.`]), eHow(x));
};
/** 5.2.1, hard: what does an estimate say about an answer? */
const esTell = (rnd: Rnd): Question => {
  const x = near(rnd, [1]), { N, d, e } = x, q = Math.round(N / d), k = int(rnd, 0, 2), w = [q * 10 + int(rnd, 1, 9), Math.max(2, Math.floor(q / 10)), Math.floor(N / d)][k];
  const o = (s: string, v: number) => `It is ${s}: the quotient is about ${v}`, l = [o("far too great", e), o("far too small", e), o("a sensible answer", e)];
  return tq("hard", `${who(rnd)} says that ${dv(N, d)} is ${k === 2 ? "a little more than " : ""}${cm(w)}. ${form(rnd, "What does an estimate tell about this answer?", "Estimate. What is true of this answer?")}`, l[k], [...l.filter((_, i) => i !== k).map((t): TCand => [t, `Compare ${cm(w)} with the estimate ${e}.`]), k === 1 ? [o("a sensible answer", e / 10), "This estimate has one zero too few."] : k === 0 ? [o("a sensible answer", e * 10), "This estimate has one zero too many."] : [o("far too small", e * 10), "This estimate has one zero too many."]], `${eHow(x)} The answer ${cm(w)} is ${["about 10 times too great", "about 10 times too small", "close to it"][k]}.`);
};
/** 5.2.2, medium: first take away, then estimate. */
const ewLeft = (rnd: Rnd): Question => {
  const x = near(rnd, [1]), B = re(() => { const b = int(rnd, 400, 2900); return b % 10 && (x.N + b) % 10 ? b : undefined; }), A = x.N + B, big = Math.round(A / x.d0 / 10) * 10;
  return wq(rnd, "medium", form(rnd, `A farm has ${cm(A)} eggs. It sells ${cm(B)} of them and packs the rest in boxes of ${x.d}. About how many boxes does it need?`, `A shop has ${cm(A)} old magazines. It gives away ${cm(B)} of them and ties the rest in piles of ${x.d}. About how many piles are there?`), x.e, ([
    [big, `That is for all ${cm(A)}. Take away ${cm(B)} first.`], [Math.round((A + B) / x.d0 / 10) * 10, `That adds ${cm(B)}. It is gone, so take it away.`], [x.e * 10, "That is one zero too many."], [x.e / 10, "That is one zero too few."], [2 * x.e, "That is twice as many as needed."], [Math.round(x.e / 2), "That is only about half as many as needed."], [Math.round(x.e * 0.3), `${tm(x.d0, Math.round(x.e * 0.3))} is far from ${cm(x.N)}.`],
  ] as Cand[]).filter(([v]) => Math.abs(v - x.e) > 0.35 * x.e), `${cm(A)} − ${cm(B)} = ${cm(x.N)}. ${eHow(x)}`, { u: 2 * x.e });
};
/** 5.3.1, easy: read the whole division from its model. */
const mdRead = (rnd: Rnd): Question => {
  const { N, d, q } = mq(rnd, 21, 99), p = parts(q);
  return { ...tx(rnd, "easy", form(rnd, "The divisor is at the side of this model, and the parts of the dividend are inside. Which division does it show?", "Which division does this area model show? The divisor is at the side."), dv(N, d), [
    [dv(p[0] * d, d), "That has only the first part of the dividend."], [dv(p[1] * d, d), "That has only the second part of the dividend."], [dv(q, d), "The numbers on top are the quotient, not the dividend."], [dv(N + d, d), `The parts inside make ${cm(N)}, not ${cm(N + d)}.`],
  ], `The parts inside make the dividend: ${cm(p[0] * d)} + ${cm(p[1] * d)} = ${cm(N)}. The divisor ${d} is at the side.`), pic: am(q, d) };
};
/** 5.4.1, easy: what one step takes away. */
const pqTake = (rnd: Rnd): Question => {
  const { N, d, q } = mk(rnd, 23, 69, 600, 5000, false), t = Math.floor(q / 10) * 10, r = t * d;
  return wq(rnd, "easy", form(rnd, `${who(rnd)} divides ${cm(N)} by ${d}. The first partial quotient is ${t}. What number is subtracted from ${cm(N)}?`, `The first step in ${dv(N, d)} is ${t} groups of ${d}. How much do these groups use up?`), r, [
    [t, `That is the number of groups. Each group has ${d}.`], [N - r, "That is what is left after this step."], [t + d, `Multiply ${t} by ${d}; do not add.`], [r / 10, "That is one zero too few."], [r * 10, "That is one zero too many."], [r + d, `That is one group of ${d} too many.`], [r - d, `That is one group of ${d} too few.`],
  ], `${t} groups of ${d}: ${tm(t, d)} = ${cm(r)}.`);
};
/** 5.4.1, medium: which partial quotients belong to a division? */
const pqSet = (rnd: Rnd): Question => {
  const { N, d, a, b, c } = re(() => { const x = mk(rnd, 34, 89, 700, 6500, false), c = x.q % 10, T = x.q - c, a = 10 * int(rnd, Math.ceil(T / 20), T / 10 - 1), b = T - a; return c > 1 && a > b && b !== 10 * c ? { ...x, a, b, c } : undefined; }), q = a + b + c, o = (x: number, y: number, z: number) => `${x}, ${y} and ${z}`, say = (x: number, y: number, z: number): TCand => [o(x, y, z), `${x} + ${y} + ${z} = ${x + y + z}, and ${tm(x + y + z, d)} = ${cm((x + y + z) * d)}.`];
  return tx(rnd, "medium", form(rnd, `Which partial quotients can belong to ${dv(N, d)}? Nothing is left.`, `${who(rnd)} divides ${cm(N)} by ${d}, and nothing is left. Which partial quotients are possible?`), o(a, b, c), [say(a + 10, b, c), say(a, b + 10, c), say(a, b, c + 1), say(a, b, c - 1), say(a, b / 10, c)].filter(([s]) => s !== o(a, b, c)), `${a} + ${b} + ${c} = ${q}, and ${tm(q, d)} = ${cm(N)}.`);
};
/** 5.4.1, hard: the last partial quotient. */
const pqLast = (rnd: Rnd): Question => {
  const { N, d, a, b, r } = re(() => { const x = mk(rnd, 43, 98, 1200, 8000, false), r = int(rnd, 3, 9), a = 10 * int(rnd, 2, 6), b = x.q - r - a; return b >= 10 && b % 10 === 0 && a > b ? { ...x, a, b, r } : undefined; }), q = a + b + r, U = (a + b) * d;
  return wq(rnd, "hard", form(rnd, `${who(rnd)} divides ${cm(N)} by ${d}. The partial quotients are ${a}, ${b} and one more, and nothing is left. What is the last partial quotient?`, `${dv(N, d)} has the partial quotients ${a}, ${b} and one more. Nothing is left. What is the missing one?`), r, [
    [q, "That is the whole quotient, not its last part."], [r + b, `The ${b} groups are known already.`], [N - U, `That is what is left for the last step. How many groups of ${d} is it?`], [r + 1, `${tm(d, r + 1)} = ${d * (r + 1)}, but only ${N - U} is left.`], [r - 1, `${tm(d, r - 1)} = ${d * (r - 1)}, but ${N - U} is left.`], [r - 2, `${tm(d, r - 2)} = ${d * (r - 2)}, but ${N - U} is left.`],
  ], `${tm(a + b, d)} = ${cm(U)}, and ${cm(N)} − ${cm(U)} = ${N - U} is left. ${dv(N - U, d)} = ${r}.`, { u: 1 });
};
/** 5.6.2, easy: the first try from the rounded divisor. */
const ajFirst = (rnd: Rnd): Question => {
  const { N, d, d0, t } = re(() => { const { N, d } = mk(rnd, 4, 8, 120, 850, true, 28, 89), d0 = R10(d), t = Math.floor(N / d0); return d % 10 !== 5 && t > 3 && t < 10 ? { N, d, d0, t } : undefined; }), k = int(rnd, 0, 3), m = (i: number): Cand => [t + i, i > 0 ? `${t + i} groups of ${d0} are ${d0 * (t + i)}, more than ${N}.` : `${groupsOf(t + i, d0)} ${t + i === 1 ? "is" : "are"} only ${d0 * (t + i)}. More of them fit.`];
  return wq(rnd, "easy", form(rnd, `${who(rnd)} wants to find ${dv(N, d)} and rounds ${d} to ${d0}. How many whole groups of ${d0} fit in ${N}? This is the first try.`, `For a first try, round ${d} to ${d0}. What is the greatest number of groups of ${d0} that fit in ${N}?`), t, [-3, -2, -1, 1, 2, 3].slice(3 - k, 6 - k).map(m), `${tm(d0, t)} = ${d0 * t} fits in ${N}, and ${tm(d0, t + 1)} = ${d0 * (t + 1)} does not.`, { u: 1 });
};
/** 5.6.2, medium: for which division is the try right? */
const ajFits = (rnd: Rnd): Question => {
  const { N, d, q, r } = re(() => { const x = mk(rnd, 4, 9, 120, 850, true, 27, 89); return x; }), S = who(rnd), w = (n: number): TCand => [dv(n, d), n < q * d ? `${q * d} is more than ${cm(n)}, so ${q} is too big.` : `${cm(n)} − ${q * d} = ${n - q * d}. That is not less than ${d}, so ${q} is too small.`];
  return tx(rnd, "medium", form(rnd, `${tm(q, d)} = ${q * d}. For which division is ${q} the right quotient, without the remainder?`, `${S} knows that ${tm(q, d)} = ${q * d}. Which division has the quotient ${q} and maybe a remainder?`), dv(N, d), [w(q * d - int(rnd, 2, d - 2)), w((q + 1) * d + int(rnd, 1, d - 2)), w(q * d - d - int(rnd, 1, d - 2)), w((q + 1) * d + d + int(rnd, 1, d - 2))], `${N} − ${q * d} = ${r}, which is less than ${d}, so ${q} is right.`);
};
/** 5.6.2, hard: the remainder from how far the product goes over. */
const ajRest = (rnd: Rnd): Question => {
  const { d, q, r } = mk(rnd, 23, 87, 1100, 8500, true, 23), g = int(rnd, 1, 2), o = g * d - r;
  return wq(rnd, "hard", form(rnd, `${who(rnd)} divides a number by ${d} and tries ${q + g}. The product is ${o} more than the number. What is the right remainder?`, `A number is divided by ${d}. The try ${q + g} is too big: the product goes ${o} over the number. What is the right remainder?`), r, ([
    [o, "That is how much the product goes over. A remainder is what is left under the number."], [o + d, `Take a group of ${d} away; do not add it.`], [r + d, `${r + d} is not less than ${d}, so it cannot be the remainder.`], [r + 10, "Check the subtraction: that is 10 too much."], [r - 10, "Check the subtraction: that is 10 too little."], [r + 1, "Check the subtraction: that is 1 too much."], [r - 1, "Check the subtraction: that is 1 too little."],
  ] as Cand[]), g === 1 ? `Take one group of ${d} away: ${d} − ${o} = ${r} is left.` : `Two groups of ${d} are ${2 * d}. Take them away: ${2 * d} − ${o} = ${r} is left.`, { u: 1 });
};
/** 5.7.1, medium: a multiplication with something added. */
const csPlus = (rnd: Rnd): Question => {
  const { N, d, q, r } = mk(rnd, 13, 78, 500, 5000, true, 15);
  return wq(rnd, "medium", `${form(rnd, `${d} ${X} ___ + ${r} = ${cm(N)}`, `___ ${X} ${d} + ${r} = ${cm(N)}`)}. ${form(rnd, "What number goes in the blank?", "Which number makes it true?")}`, q, [
    [N - r, `That is ${d} times the blank, not the blank alone.`], [q + r, `The ${r} is added after multiplying. It is not a part of the blank.`], [q + 1, `${tm(d, q + 1)} + ${r} = ${cm(N + d)}, not ${cm(N)}.`], [q - 1, `${tm(d, q - 1)} + ${r} = ${cm(N - d)}, not ${cm(N)}.`], [q + 10, `${tm(d, q + 10)} + ${r} = ${cm(N + 10 * d)}, not ${cm(N)}.`], [q - 10, `${tm(d, q - 10)} + ${r} = ${cm(N - 10 * d)}, not ${cm(N)}.`],
  ], `Take away the ${r} first: ${cm(N)} − ${r} = ${cm(N - r)}. Then ${dv(N - r, d)} = ${q}.`);
};
/** 5.7.1, hard: the quotient is a product. */
const csProd = (rnd: Rnd): Question => {
  const { N, d, a, b } = re(() => { const d = dd(rnd, 13, 68), a = int(rnd, 3, 9), b = int(rnd, 4, 9), N = a * b * d; return a !== b && N >= 400 && N <= 3500 && a * b !== d ? { N, d, a, b } : undefined; }), q = a * b, t = (y: number): Cand => [y, `${dv(N, d)} is ${q}, but with ${y} the left side is not ${q}.`];
  return wq(rnd, "hard", `${cm(N)} ${D} ___ = ${a} ${X} ${b}. ${form(rnd, "What number goes in the blank?", "Which number makes it true?")}`, d, [
    [q, "That is the value of the right side, not the blank."], [N % a ? 0 : N / a, `That divides only by ${a}. Divide by ${a} ${X} ${b}.`], [N % b ? 0 : N / b, `That divides only by ${b}. Divide by ${a} ${X} ${b}.`], ...[d + 10, d - 10, d + 1, d - 1, d + 2, d - 2].map(t),
  ], `The right side is ${q}. So the blank is ${dv(N, q)} = ${d}.`);
};
/** 5.8.2, easy: which calculation finds the smaller amount? */
const mcPlan = (rnd: Rnd): Question => {
  const { N, d } = mk(rnd, 14, 68, 250, 1900, false, 12, 36), [A, B] = two(rnd), n = cm(N);
  return tx(rnd, "easy", form(rnd, `${A} has ${n} marbles. That is ${d} times as many as ${B} has. Which calculation gives the number of ${B}'s marbles?`, `A big tree has ${n} apples. That is ${d} times as many as a small tree has. Which calculation gives the number of apples on the small tree?`), dv(N, d), [
    [tm(N, d), "That would be more, but this number must be smaller."], [`${n} − ${d}`, `"${d} times as many" is not "${d} more".`], [`${n} + ${d}`, `"${d} times as many" is not "${d} more", and this number must be smaller.`],
  ], `${n} is ${d} equal parts, and the smaller number is one part. So divide by ${d}.`);
};
/** 5.8.2, medium: one part first, then several of them. */
const mcSome = (rnd: Rnd): Question => {
  const { N, d, q } = mk(rnd, 14, 68, 250, 1900, false, 12, 36), k = int(rnd, 3, 9), r = q * k;
  return wq(rnd, "medium", form(rnd, `A truck carries ${cm(N)} boxes. That is ${d} times as many as a van carries. How many boxes do ${k} of these vans carry?`, `A stadium shop sells ${cm(N)} caps in a week. That is ${d} times as many as a small shop sells. How many caps do ${k} of these small shops sell in a week?`), r, [
    [q, "That is for one of them only."], [N * k, "That multiplies the greater number."], [q + k, `Multiply by ${k}; do not add.`], [r + q, "That is one too many of them."], [r - q, "That is one too few of them."], [N - k * d, `Divide by ${d} first.`],
  ], `One of them: ${dv(N, d)} = ${q}. ${k} of them: ${tm(k, q)} = ${cm(r)}.`);
};
/** 5.8.2, hard: the difference is known. */
const mcDiff = (rnd: Rnd): Question => {
  const { N, d, q } = re(() => { const x = mk(rnd, 13, 65, 300, 2400, false, 12, 36); return (x.d + 1) % 10 ? x : undefined; }), k = d + 1, [A, B] = two(rnd);
  return wq(rnd, "hard", form(rnd, `${A} has ${k} times as many stickers as ${B}. ${A} has ${cm(N)} more stickers than ${B}. How many stickers does ${B} have?`, `A city library has ${k} times as many visitors in a day as a village library. The city library has ${cm(N)} more visitors. How many visitors does the village library have?`), q, [
    [Math.floor(N / k), `The difference is ${k} parts less 1 part, so divide by ${d}, not ${k}.`], [Math.floor(N / (k + 1)), `${k + 1} parts would be the total. ${cm(N)} is the difference.`], [q * k, "That is the greater number."], [q + 10, "Check the division: that is 10 too many."], [q - 10, "Check the division: that is 10 too few."],
  ], `The difference is ${k} − 1 = ${d} equal parts: ${dv(N, d)} = ${q}.`);
};
export const THIRD5: Partial<Record<keyof typeof EXTRA5, Thirds>> = {
  pa: { easy: paTen, hard: paPow }, ze: { hard: zeEnd }, es: { easy: esPick, medium: esAbout, hard: esTell }, ew: { medium: ewLeft }, md: { easy: mdRead }, pq: { easy: pqTake, medium: pqSet, hard: pqLast },
  aj: { easy: ajFirst, medium: ajFits, hard: ajRest }, cs: { medium: csPlus, hard: csProd }, mc: { easy: mcPlan, medium: mcSome, hard: mcDiff },
};
