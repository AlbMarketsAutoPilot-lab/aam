// Math mode M9, Grade 5 Topic 5
// ==== Topic 5: Use Models and Strategies to Divide Whole Numbers. Grade 4 Topic 5 divides by one-digit numbers only; every
// divisor here has two digits (Common Core 5.NBT.B.6: quotients of up to four-digit dividends and two-digit divisors with
// place value, properties and the relation of multiplication and division; 5.NBT.A.2 for the patterns). Division patterns
// (the dividend, the divisor or both grow, powers of ten, missing numbers), numbers ending in zeros, estimates (compatible
// numbers, digits of the quotient, between which tens, more or less, which answer is reasonable), area models read
// backward and with a remainder, partial quotients, sharing by place value, quotients with a 0 inside, trial quotients
// that are too big or too small, missing numbers, numbers chosen for a quotient, and word problems: what the remainder
// means, numbers not needed, two steps, times as many. Counts and money only: no measurement units, so no Metric and US
// versions. The introductions are in intro05.ts, the extra hard and the levels' own third questions in extra05.ts.
import { type GkChapter, int, pick, type Rnd, shuffled } from "../gk";
import type { IntroPart, Question } from "../course";
import { ownOne, own } from "../intro";
import type { Thirds } from "../gk/shared";
import { am, dd, type Dv, dv, eHow, type Es, es, fact, how, mk, money, parts, R, R10, rq, sQ, tm, two } from "./div05";
import { EXTRA5, THIRD5 } from "./extra05";
import { INTRO5 } from "./intro05";
import { by, C, type Cand, cm, D, form, type Gen, mute, nq, P as E, Q6, re, type TCand, vq, who, X } from "./shared";

// ======================= 5.1.1 division patterns over increasing place values =======================
const Z = (q: number): Cand[] => [[q * 10, "That is one zero too many."], [q / 10, "That is one zero too few."], [q * 100, "That is two zeros too many."], [q / 100, "That is two zeros too few."]];
const zHow = (N: number, d: number) => `Take one zero from each number: ${dv(N, d)} is the same as ${dv(N / 10, d / 10)}, which is ${cm(N / d)}.`;
const paFact: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), m = int(rnd, 2, 4), N = a * f * 10 ** m, d = a * 10, q = N / d;
  return nq(level, form(rnd, `Use the basic fact ${dv(a * f, a)} = ${f}. What is ${dv(N, d)}?`, `${dv(a * f, a)} = ${f}. Use this fact to find ${dv(N, d)}. What is the quotient?`), q,
    [[q * 10, `That is ${dv(N, a)}: the zero of ${d} was not used.`], ...Z(q).slice(1)], zHow(N, d), q / 10);
};
const paNext: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), d = a * 10, N = a * f * 10, m = pick(rnd, [1, 10]), n = N * m, q = f * m * 100;
  return nq(level, `${dv(n, d)} = ${cm(q / 100)}, ${dv(n * 10, d)} = ${cm(q / 10)}, ${dv(n * 100, d)} = ___. ${form(rnd, "What number goes in the blank?", "What is the next quotient in the pattern?")}`, q,
    [[q / 10, "The dividend grew again, so the quotient grows again."], ...Z(q)], `The dividend is 10 times as great each time and the divisor stays the same, so the quotient is 10 times as great: ${cm(q)}.`, q / 10);
};
const HOW4 = ["It is multiplied by 10", "It is divided by 10", "It stays the same", "It is multiplied by 100"];
const paHow: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), N = a * f * 100, k = int(rnd, 0, 2), d = a * 10;
  const [x, y, u, v] = k === 0 ? [N, d, N * 10, d] : k === 1 ? [N, a, N, d] : [N, a, N * 10, d], q1 = x / y, q2 = u / v;
  const why = `${dv(x, y)} = ${cm(q1)} and ${dv(u, v)} = ${cm(q2)}. ${["Only the dividend is 10 times as great.", "Only the divisor is 10 times as great, so each share is smaller.", "Both numbers are 10 times as great, so the quotient does not change."][k]}`;
  return vq(level, form(rnd, `Look at ${dv(x, y)} and then ${dv(u, v)}. What happens to the quotient?`, `${dv(x, y)} changes to ${dv(u, v)}. What happens to the quotient?`), HOW4[k],
    HOW4.map((o): TCand => [o, "Find both quotients and compare them."]).filter(([o]) => o !== HOW4[k]), why);
};
const paExp: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), k = int(rnd, 2, 5), n = a * f, N = n * 10 ** k, d = a * 10, q = N / d, t = (n * 10 * k) / d;
  return nq(level, form(rnd, `What is (${n} ${X} ${E(k)}) ${D} ${d}?`, `Find the quotient: (${n} ${X} ${E(k)}) ${D} ${d}. What is it?`), q,
    [[t, `${E(k)} is not 10 ${X} ${k}.`], [q * 10, `The zero of ${d} was not used.`], ...Z(q).slice(1), [q * 100, "That is two zeros too many."]],
    `${n} ${X} ${E(k)} = ${cm(N)}, and ${dv(N, d)} = ${cm(q)}.`, Math.max(1, q / 10));
};
const paBoth: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), N = a * f * 100, d = a * 10, q = f * 10, A = q * 100;
  return nq(level, form(rnd, `${dv(N, d)} = ${q}. What is ${dv(N * 10, a)}?`, `You know that ${dv(N, d)} = ${q}. Use it to find ${dv(N * 10, a)}. What is the quotient?`), A,
    [[q * 10, "Only one of the two changes was used."], [q, "The two changes do not undo each other: both make the quotient greater."], [q * 1000, "That is one zero too many."], [q * 10000, "That is two zeros too many."]],
    `The dividend is 10 times as great, and the divisor went from ${d} to ${a}, so the quotient is 10 times as great, then 10 times again: ${cm(A)}.`, q * 10);
};
const paMiss: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), d = a * 10, q = f * 10 ** int(rnd, 2, 3), N = d * q;
  if (rnd() < 0.5) return nq(level, `___ ${D} ${d} = ${cm(q)}. What number goes in the blank?`, N, [[N / 10, `${dv(N / 10, d)} = ${cm(q / 10)}, one zero too few.`], [N * 10, `${dv(N * 10, d)} = ${cm(q * 10)}, one zero too many.`], [N / 100, `${dv(N / 100, d)} = ${cm(q / 100)}, two zeros too few.`], [N * 100, `${dv(N * 100, d)} = ${cm(q * 100)}, two zeros too many.`]], `Multiply to find the dividend: ${tm(d, q)} = ${cm(N)}.`, N / 10);
  return nq(level, `${cm(N)} ${D} ___ = ${cm(q)}. What number goes in the blank?`, d, [[a, `${dv(N, a)} = ${cm(q * 10)}, ten times too much.`], [d * 10, `${dv(N, d * 10)} = ${cm(q / 10)}, too little.`], [d * 100, `${dv(N, d * 100)} = ${cm(q / 100)}, too little.`], [f * 10, `The basic fact is ${dv(a * f, a)} = ${f}, so the blank starts with ${a}.`]], `${tm(d, q)} = ${cm(N)}, so ${dv(N, d)} = ${cm(q)}.`, 10);
};

// ======================= 5.1.2 divide numbers ending in zeros =======================
const zeDiv: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), N = a * f * 10 ** int(rnd, 2, 3), d = a * 10, q = N / d;
  return nq(level, form(rnd, `What is ${dv(N, d)}?`, `Find the quotient: ${dv(N, d)}. What is it?`), q, [[q * 10, `The zero of ${d} was not used.`], ...Z(q).slice(1)], zHow(N, d), q / 10);
};
const zeMany: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), N = a * f * 100, d = a * 10, q = N / d;
  return nq(level, form(rnd, `How many groups of ${d} are in ${cm(N)}?`, `How many ${d}s make ${cm(N)}?`), q, [[f, `${f} groups of ${d} make only ${cm(f * d)}.`], [q * 10, `${cm(q * 10)} groups of ${d} make ${cm(N * 10)}.`], [q + 10, `${q + 10} groups of ${d} make ${cm((q + 10) * d)}.`], [q - 10, `${q - 10} groups of ${d} make ${cm((q - 10) * d)}.`]], `${tm(q, d)} = ${cm(N)}.`, 10);
};
const zeSame: Gen = (rnd, level) => {
  const { a, f } = fact(rnd), N = a * f * 10 ** int(rnd, 2, 3), d = a * 10, q = N / d;
  return vq(level, form(rnd, `Which division has the same quotient as ${dv(N, d)}?`, `Which division is equal to ${dv(N, d)}?`), dv(N / 10, a),
    [[dv(N, a), `Only one number lost its zero: ${dv(N, a)} = ${cm(q * 10)}.`], [dv(N * 100, d), `Only the dividend changed: ${dv(N * 100, d)} = ${cm(q * 100)}.`], q >= 100 ? [dv(N / 10, d), `Only one number lost its zero: ${dv(N / 10, d)} = ${cm(q / 10)}.`] : [dv(N / 100, a), `The dividend lost two zeros and the divisor only one: ${dv(N / 100, a)} = ${cm(q / 10)}.`]],
    `Divide both numbers by 10: ${dv(N / 10, a)}. Both quotients are ${cm(q)}.`);
};
const ZF: [number, number][] = [[4, 5], [5, 4], [5, 6], [6, 5], [5, 8], [8, 5]];
const zeZero: Gen = (rnd, level) => {
  const [a, f] = pick(rnd, ZF), N = a * f * 10 ** int(rnd, 2, 3), d = a * 10, q = N / d;
  return nq(level, form(rnd, `What is ${dv(N, d)}? Watch the zeros.`, `Watch the zeros: what is ${dv(N, d)}?`), q, [[q / 10, `The fact ${dv(a * f, a)} = ${f} uses only one zero of the dividend; the other zeros still count.`], [q * 10, "One zero of the dividend belongs to the basic fact and is used up."], ...Z(q).slice(2)], `${dv(a * f, a)} = ${f}. ${zHow(N, d)}`, q / 10);
};
const zeTwo: Gen = (rnd, level) => {
  const d = pick(rnd, [12, 15, 25, 35, 45]), f = int(rnd, 2, 9), q = f * 10 ** int(rnd, 1, 2), N = d * q;
  return nq(level, form(rnd, `What is ${dv(N, d)}?`, `Divide ${cm(N)} by ${d}. What is the quotient?`), q, Z(q), `${d} ${X} ${f} = ${d * f}, so ${tm(d, q)} = ${cm(N)}.`, q / 10);
};
const zeCmp: Gen = (rnd, level) => {
  const [x, y] = re(() => { const x = fact(rnd), y = fact(rnd); return x.f - y.f > 1 && x.a !== y.a ? [x, y] : undefined; }), m = pick(rnd, [100, 1000]);
  const A = x.a * x.f * m, B = y.a * y.f * m, da = x.a * 10, db = y.a * 10, qa = A / da, qb = B / db;
  return nq(level, form(rnd, `How much greater is ${dv(A, da)} than ${dv(B, db)}?`, `Subtract the quotients: (${dv(A, da)}) − (${dv(B, db)}). What is the difference?`), qa - qb,
    [[qa, "That is only the first quotient."], [qa + qb, "That adds the quotients."], [(qa - qb) * 10, "That is one zero too many."], [qb, "That is only the second quotient."], [(qa - qb) / 10, "That is one zero too few."]],
    `${dv(A, da)} = ${cm(qa)} and ${dv(B, db)} = ${cm(qb)}; ${cm(qa)} − ${cm(qb)} = ${cm(qa - qb)}.`, m / 10);
};

// ======================= 5.1.3 divide numbers ending in zeros: word problems =======================
/** zeros in a story: the dividend a × f × 100 or × 1,000, the divisor a tens */
const zn = (rnd: Rnd, m = [100]) => { const { a, f } = fact(rnd), k = pick(rnd, m); return { N: a * f * k, d: a * 10, q: (f * k) / 10 }; };
const zwPack: Gen = (rnd, level) => {
  const { N, d, q } = zn(rnd, [100, 1000]), n = cm(N);
  return nq(level, form(rnd, `A print shop packs ${n} flyers in boxes of ${d}. How many boxes does it fill?`, `A bakery supplier packs ${n} paper cups in sleeves of ${d}. How many sleeves does it fill?`, `A nursery plants ${n} seeds in trays of ${d}. How many trays does it fill?`), q, [[q * 10, `The zero of ${d} was not used.`], ...Z(q).slice(1)], zHow(N, d), q / 10);
};
const zwEach: Gen = (rnd, level) => {
  const { N, d, q } = zn(rnd), n = cm(N);
  return nq(level, form(rnd, `A theater has ${n} seats in ${d} equal rows. How many seats are in each row?`, `A museum has ${n} visitors in ${d} days, the same number each day. How many visitors come each day?`, `An airline carries ${n} passengers on ${d} full flights of the same size. How many passengers are on each flight?`), q, [[q * 10, `The zero of ${d} was not used.`], ...Z(q).slice(1)], zHow(N, d), 10);
};
const zwTimes: Gen = (rnd, level) => {
  const { N, d, q } = zn(rnd, [1000]), n = cm(N);
  return nq(level, form(rnd, N <= 50000 ? `A city marathon has ${n} runners. That is ${d} times as many runners as a school race has. How many runners does the school race have?` : `A national library has ${n} books. That is ${d} times as many books as a small school library has. How many books does the small library have?`, `A national park has ${n} trees. That is ${d} times as many trees as a city park has. How many trees does the city park have?`), q,
    [[N - d, `"Times as many" means divide here, not subtract.`], [q * 10, `The zero of ${d} was not used.`], ...Z(q).slice(1)], `The smaller number times ${d} is ${n}. ${zHow(N, d)}`, q / 10);
};
const zwMore: Gen = (rnd, level) => {
  const [a, b] = re(() => { const a = zn(rnd), b = zn(rnd); return a.q > b.q + 10 && a.d !== b.d ? [a, b] : undefined; }), A = a.q - b.q;
  return nq(level, form(rnd, `A city library puts ${cm(a.N)} books on ${a.d} shelves, the same number on each. A school library puts ${cm(b.N)} books on ${b.d} shelves, the same number on each. How many more books are on each city shelf than on each school shelf?`,
    `A big farm packs ${cm(a.N)} oranges equally in ${a.d} crates. A small farm packs ${cm(b.N)} oranges equally in ${b.d} crates. How many more oranges are in each crate of the big farm?`), A,
    [[a.q, "That is only the first quotient; subtract the second one."], [b.q, "That is only the second quotient."], [a.q + b.q, "That adds; how many more is a difference."], [A * 10, "That is one zero too many."], [A / 10, "That is one zero too few."]],
    `${dv(a.N, a.d)} = ${a.q} and ${dv(b.N, b.d)} = ${b.q}; ${a.q} − ${b.q} = ${A}.`, 10);
};
const zwTwo: Gen = (rnd, level) => {
  const { N, d, q } = zn(rnd, [1000]), A = R10(N / int(rnd, 3, 6) / 10) * 10, B = N - A;
  return nq(level, form(rnd, `A farm picks ${cm(A)} apples in the morning and ${cm(B)} apples in the afternoon. It packs all of them in crates of ${d}. How many crates does it fill?`,
    `A factory makes ${cm(A)} pencils on Monday and ${cm(B)} pencils on Tuesday. It packs all of them in boxes of ${d}. How many boxes does it fill?`), q,
    [[Math.floor(A / d), "That packs only the first number."], [Math.floor(B / d), "That packs only the second number."], [q * 10, `The zero of ${d} was not used.`], [q / 10, "That is one zero too few."], [q * 100, "That is two zeros too many."]], `${cm(A)} + ${cm(B)} = ${cm(N)}. ${dv(N, d)} = ${cm(q)}.`, q / 10);
};
const zwRate: Gen = (rnd, level) => {
  const { N, d, q } = zn(rnd), k = re(() => { const k = int(rnd, 3, 8); return k * 10 !== d ? k : undefined; }), A = q * k;
  return nq(level, form(rnd, `A machine fills ${cm(N)} bottles in ${d} minutes, the same number each minute. How many bottles does it fill in ${k} minutes?`, `A printer prints ${cm(N)} pages in ${d} minutes, the same number each minute. How many pages does it print in ${k} minutes?`), A,
    [[q, "That is for one minute only."], [N * k, `Divide by ${d} first to find one minute.`], [q + k, `Multiply by ${k}; do not add.`], [A * 10, "That is one zero too many."], [A / 10, "That is one zero too few."]], `In one minute: ${dv(N, d)} = ${q}. In ${k} minutes: ${tm(k, q)} = ${cm(A)}.`, 10);
};

// ======================= 5.2.1 estimate quotients: 2-digit divisors =======================
/** the estimate's mistakes: all far from it, so no other estimate is as good */
const sE = ({ N, d0, e, f, k }: Es): Cand[] => {
  const u = 10 ** k, t = (x: number): Cand => [x, `${tm(d0, x)} = ${cm(d0 * x)}, far from ${cm(N)}.`];
  return [[e * 10, "That is one zero too many."], [e / 10, "That is one zero too few."], t(Math.round(f * 1.6) * u), t(Math.round(f * 0.5) * u), t(f * 2 * u), t(Math.max(1, Math.round(f * 0.3)) * u)];
};
const esQ: Gen = (rnd, level) => { const x = es(rnd); return nq(level, form(rnd, `Use compatible numbers to estimate ${dv(x.N, x.d)}. What is the estimate?`, `About how much is ${dv(x.N, x.d)}?`), x.e, sE(x), eHow(x), x.e); };
const esDig: Gen = (rnd, level) => {
  const n = int(rnd, 1, 3), d = dd(rnd, 21, 89), q = int(rnd, n === 1 ? 4 : 10 ** (n - 1) + 2, 10 ** n - 1), N = d * q + int(rnd, 1, d - 1), g = (k: number) => `${k} digit${k === 1 ? "" : "s"}`;
  const lo = 10 ** (n - 1), hi = 10 ** n;
  return vq(level, form(rnd, `How many digits are in the whole-number part of ${dv(N, d)}?`, `Estimate ${dv(N, d)}. How many digits does the quotient have before the remainder?`), g(n),
    [1, 2, 3, 4].filter((k) => k !== n).map((k): TCand => [g(k), k < n ? `That is too few digits: the quotient is at least ${lo}.` : `That is too many digits: the quotient is less than ${cm(hi)}.`]),
    `${n > 1 ? `${tm(d, lo)} = ${cm(d * lo)} fits in ${cm(N)}, but ` : ""}${tm(d, hi)} = ${cm(d * hi)} is too much, so the quotient has ${g(n)}.`);
};
const esBet: Gen = (rnd, level) => {
  const d = dd(rnd, 21, 89), t = int(rnd, 2, 8) * 10, N = d * t + int(rnd, d, 9 * d), o = (a: number, b: number) => `${a} and ${b}`, bad = (a: number, b: number): TCand => [o(a, b), a < t ? `${tm(d, b)} = ${cm(d * b)} still fits in ${cm(N)}.` : `${tm(d, a)} = ${cm(d * a)} is already more than ${cm(N)}.`];
  return vq(level, form(rnd, `Between which two numbers is the quotient ${dv(N, d)}?`, `${dv(N, d)} is between which two tens?`), o(t, t + 10),
    shuffled(rnd, [bad(t - 10, t), bad(t + 10, t + 20), bad(t + 20, t + 30), ...(t > 20 ? [bad(t - 20, t - 10)] : [])]), `${tm(d, t)} = ${cm(d * t)} and ${tm(d, t + 10)} = ${cm(d * (t + 10))}; ${cm(N)} is between them.`);
};
const esWhich: Gen = (rnd, level) => {
  const x = es(rnd), { N, d, N0, d0, f, k } = x, u = d0 * 10 ** k, o = d > d0 ? d0 + 10 : d0 - 10, m = pick(rnd, [1, -1]);
  return vq(level, form(rnd, `Which compatible numbers are best to estimate ${dv(N, d)}?`, `${who(rnd)} wants to estimate ${dv(N, d)} with a basic fact. Which numbers are closest?`), dv(N0, d0),
    [[dv(N0, o || 30), `${d} is closer to ${d0} than to ${o || 30}.`], [dv(N0 + m * u, d0), `${cm(N0 + m * u)} is farther from ${cm(N)} than ${cm(N0)} is.`], [dv(N0 - m * u * (f > 3 || m < 0 ? 2 : 1), d0), `${cm(N0 - m * u * (f > 3 || m < 0 ? 2 : 1))} is far from ${cm(N)}.`]], eHow(x));
};
const esMore: Gen = (rnd, level) => {
  const sg = pick(rnd, [1, -1]), x = es(rnd, [1], sg), { N, d, N0, d0, e } = x, a = `${sg > 0 ? "More" : "Less"} than ${e}`;
  return vq(level, `${who(rnd)} estimates ${dv(N, d)} with ${dv(N0, d0)} = ${e}. ${form(rnd, "How does the exact quotient compare with the estimate?", "What is true of the exact quotient?")}`, a,
    [[`${sg > 0 ? "Less" : "More"} than ${e}`, "It is the other way around."], [`Exactly ${e}`, "Both numbers were changed, so the estimate is not exact."], [sg > 0 ? `More than ${e * 10}` : `Less than ${e / 10}`, "The estimate is close, so the exact quotient cannot be that far away."]],
    sg > 0 ? `${cm(N)} is more than ${cm(N0)}, and groups of ${d} are smaller than groups of ${d0}, so more groups fit.` : `${cm(N)} is less than ${cm(N0)}, and groups of ${d} are bigger than groups of ${d0}, so fewer groups fit.`);
};
/** answers far from an exact quotient, on both sides */
const sFar = (q: number, N: number, d: number): Cand[] => { const t = (x: number): Cand => [x, `${tm(R10(d), x)} = ${cm(R10(d) * x)}, not close to ${cm(N)}.`]; return [t(q * 10), t(Math.floor(q / 10)), t(Math.floor(q / 10) * 100 + (q % 10)), t(Math.round(q * 0.55)), t(Math.round(q * 1.6)), t(Math.round(q * 0.35))]; };
const esReas: Gen = (rnd, level) => {
  const { N, d, q } = re(() => { const x = mk(rnd, 21, 98, 1000, 9000, false, 21, 89); return x.q % 10 && x.d % 10 !== 5 ? x : undefined; });
  return nq(level, form(rnd, `Use an estimate. Which answer is reasonable for ${dv(N, d)}?`, `Only one of these can be ${dv(N, d)}. Which one? Estimate first.`), q, sFar(q, N, d), `${tm(R10(d), q)} = ${cm(R10(d) * q)}, close to ${cm(N)}.`, q);
};

// ======================= 5.2.2 estimate quotients: word problems =======================
const ewEach: Gen = (rnd, level) => {
  const x = es(rnd), n = cm(x.N), d = x.d;
  return nq(level, form(rnd, `A theater sells ${n} tickets for ${d} shows, about the same number for each. About how many tickets does it sell for each show?`, `A charity shares ${n} books among ${d} schools, about the same number for each. About how many books does each school get?`, `A website has ${n} visits in ${d} days, about the same number each day. About how many visits does it have each day?`), x.e, sE(x), eHow(x), x.e);
};
const ewPack: Gen = (rnd, level) => {
  const x = es(rnd), n = cm(x.N), d = x.d;
  return nq(level, form(rnd, `A factory puts ${d} marbles in each bag. About how many bags does it need for ${n} marbles?`, x.e < 100 ? `Each page of an album holds ${d} stamps. About how many pages are needed for ${n} stamps?` : `A print shop puts ${d} posters in each box. About how many boxes are needed for ${n} posters?`, x.e < 100 ? `A bus carries ${d} passengers. About how many buses are needed for ${n} passengers?` : `A toy maker puts ${d} beads in each kit. About how many kits can be made from ${n} beads?`), x.e, sE(x), eHow(x), x.e);
};
const ewWhich: Gen = (rnd, level) => {
  const x = es(rnd), { N, d, N0, d0, f, k } = x, n = cm(N), u = d0 * 10 ** k;
  return vq(level, form(rnd, `${n} fans sit in ${d} sections of a stadium, about the same number in each. Which division gives the best estimate of the fans in each section?`, `A farm packs ${n} carrots in ${d} crates, about the same number in each. Which division gives the best estimate of the carrots in each crate?`), dv(N0, d0),
    [[dv(N0, d > d0 ? d0 + 10 : d0 - 10 || 30), `${d} is closer to ${d0}.`], [dv(N0 + u, d0), `${cm(N0 + u)} is farther from ${n} than ${cm(N0)} is.`], [dv(N0 - (f > 3 ? 2 : 1) * u, d0), `${cm(N0 - (f > 3 ? 2 : 1) * u)} is far from ${n}.`]], eHow(x));
};
const ewSum: Gen = (rnd, level) => {
  const x = es(rnd), A = re(() => { const a = Math.round(x.N / int(rnd, 3, 6)) + int(rnd, 1, 9); return a % 10 && (x.N - a) % 10 ? a : undefined; }), B = x.N - A;
  return nq(level, form(rnd, `A bread factory makes ${cm(A)} rolls in the morning and ${cm(B)} in the afternoon. It packs them in bags of ${x.d}. About how many bags does it need in all?`, `In one year, ${cm(A)} children and ${cm(B)} adults visit a cave in groups of ${x.d}. About how many groups are there in all?`), x.e, sE(x), `${cm(A)} + ${cm(B)} = ${cm(x.N)}. ${eHow(x)}`, x.e);
};
const ewEnough: Gen = (rnd, level) => {
  const x = es(rnd, [1]), yes = rnd() < 0.5, need = yes ? x.e - 20 : x.e + 20, a = `${yes ? "Yes" : "No"}: there are about ${x.e} for each`;
  const o = (y: string, n: number) => `${y}: there are about ${n} for each`;
  return vq(level, form(rnd, `A school has ${cm(x.N)} tiles for ${x.d} equal mosaics. Each mosaic needs ${need} tiles. Are there enough? Use an estimate.`, `A camp has ${cm(x.N)} beads for ${x.d} campers. Each camper needs ${need} beads. Are there enough? Use an estimate.`), a,
    [[o(yes ? "No" : "Yes", x.e), `Compare ${x.e} with ${need}.`], [o("Yes", x.e * 10), "The estimate has one zero too many."], [o("No", x.e / 10), "The estimate has one zero too few."]], `${eHow(x)} Each needs ${need}, so there are ${yes ? "enough" : "not enough"}.`);
};
const ewMore: Gen = (rnd, level) => {
  const [a, b] = re(() => { const a = es(rnd, [1]), b = es(rnd, [1]); return a.f - b.f > 1 && a.d0 !== b.d0 ? [a, b] : undefined; }), A = a.e - b.e;
  return nq(level, form(rnd, `A city zoo has ${cm(a.N)} visitors in ${a.d} days. A small zoo has ${cm(b.N)} visitors in ${b.d} days. Estimate each quotient, then subtract. About how many more visitors does the city zoo have each day?`,
    `Shop A sells ${cm(a.N)} cards in ${a.d} days. Shop B sells ${cm(b.N)} cards in ${b.d} days. Estimate each quotient, then subtract. About how many more cards does Shop A sell each day?`), A,
    [[a.e, "That is only the first estimate; subtract the second one."], [a.e + b.e, "That adds the estimates."], [A * 10, "That is one zero too many."], [b.e, "That is only the second estimate."], [A / 10, "That is one zero too few."]], `${dv(a.N0, a.d0)} = ${a.e} and ${dv(b.N0, b.d0)} = ${b.e}; ${a.e} − ${b.e} = ${A}.`, 10);
};

// ======================= 5.3.1 divide by 2-digit numbers using models =======================
/** quotients whose digits are not 0, so the model has a part for each place */
const mq = (rnd: Rnd, lo: number, hi: number, rem = false) => re(() => { const x = mk(rnd, lo, hi, 200, 9500, rem, 12, 79); return /0/.test(String(x.q)) ? undefined : x; });
const mHow = ({ N, d, q }: Dv) => `${parts(q).map((p) => `${tm(d, p)} = ${cm(d * p)}`).join(", ")}: the parts make ${cm(N)}, and the tops make ${cm(q)}.`;
const mdTop: Gen = (rnd, level) => {
  const x = re(() => { const x = mq(rnd, 21, 59); return x.q % 10 > 3 ? x : undefined; }), { N, d, q } = x, p = parts(q), j = int(rnd, 0, 1), v = p[j];
  return nq(level, form(rnd, `This area model splits ${cm(N)} into parts to divide it by ${d}. What number is missing on top?`, `Part of the top is missing in this model of ${dv(N, d)}. What number goes there?`), v,
    [[v * 10, "That is one zero too many."], [v / 10, "That is one zero too few."], [v + (j ? 1 : 10), `${tm(d, v + (j ? 1 : 10))} = ${cm(d * (v + (j ? 1 : 10)))}, not ${cm(d * v)}.`], [v - (j ? 1 : 10), `${tm(d, v - (j ? 1 : 10))} = ${cm(d * (v - (j ? 1 : 10)))}, not ${cm(d * v)}.`], [q, "That is the whole quotient."]],
    `The part below it is ${cm(v * d)}, and ${dv(v * d, d)} = ${v}.`, j ? 1 : 10, { pic: am(q, d, { askTop: j }) });
};
const mdPart: Gen = (rnd, level) => {
  const x = mq(rnd, 21, 59), { N, d, q } = x, p = parts(q), j = int(rnd, 0, 1), v = p[j] * d;
  return nq(level, form(rnd, `This area model shows ${dv(N, d)}. What number is missing inside?`, `One part is missing inside this model of ${dv(N, d)}. What number goes there?`), v,
    [[v * 10, "That is one zero too many."], [p[j] + d, "Multiply the top by the side; do not add."], [v + d, `That is one group of ${d} too many.`], [v - d, `That is one group of ${d} too few.`], [N, "That is the whole dividend."]],
    `${tm(d, p[j])} = ${cm(v)}; the parts ${cm(p[0] * d)} and ${cm(p[1] * d)} make ${cm(N)}.`, 10, { pic: am(q, d, { show: p.map((t, i) => (i === j ? null : t * d)) }) });
};
const mdQuot: Gen = (rnd, level) => {
  const x = mq(rnd, 112, 299), { N, d, q } = x, p = parts(q), j = int(rnd, 0, 2);
  return nq(level, form(rnd, `Find the missing number on top, then find ${dv(N, d)}. What is the quotient?`, `The model shows ${dv(N, d)} with one number missing on top. What is the whole quotient?`), q,
    [[q - p[j], "The missing number belongs to the quotient too."], [p[j], "That is only the missing number."], [q * 10, "That is one zero too many."], [q + 10, `${tm(d, q + 10)} is more than ${cm(N)}.`], [q + 100, `${tm(d, q + 100)} is more than ${cm(N)}.`]],
    mHow(x), 10, { pic: am(q, d, { askTop: j }) });
};
const mdProp: Gen = (rnd, level) => {
  const { N, d, q } = mq(rnd, 21, 59), p = parts(q), t = p[0] * d, o = p[1] * d, S = (a: string, b: string, op = "+") => `(${a}) ${op} (${b})`;
  return vq(level, form(rnd, `Which is equal to ${dv(N, d)}?`, `Which way of splitting ${dv(N, d)} is right?`), S(dv(t, d), dv(o, d)),
    shuffled(rnd, [[S(dv(N, d - (d % 10)), dv(N, d % 10)), "Split the dividend, never the divisor."], [S(dv(t, d), dv(o, d), "−"), "The two parts are added, not subtracted."], [S(dv(t, d), dv(o * 10, d)), `${cm(t)} and ${cm(o * 10)} do not make ${cm(N)}.`], [S(dv(N, d), dv(o, d)), `The first part is already all of ${cm(N)}.`]] as TCand[]),
    `${cm(t)} + ${cm(o)} = ${cm(N)}, and both parts divide by ${d}: ${p[0]} + ${p[1]} = ${q}.`);
};
const mdSide: Gen = (rnd, level) => {
  const { N, d, q } = mq(rnd, 21, 99), p = parts(q);
  return nq(level, form(rnd, "This model shows a division. The divisor is missing at the side. What is the divisor?", "What number is missing at the side of this division model?"), d,
    [[q, "That is the quotient, on top."], [d + 10, `${tm(p[0], d + 10)} = ${cm(p[0] * (d + 10))}, not ${cm(p[0] * d)}.`], [d - 10, `${tm(p[0], d - 10)} = ${cm(p[0] * (d - 10))}, not ${cm(p[0] * d)}.`], [d * 10, "That is one zero too many."], [d - 1, `${tm(p[1], d - 1)} = ${p[1] * (d - 1)}, not ${p[1] * d}.`]],
    `${dv(p[0] * d, p[0])} = ${d}, and ${tm(p[1], d)} = ${cm(p[1] * d)}. The model shows ${dv(N, d)} = ${q}.`, 1, { pic: am(q, d, { askSide: true }) });
};
const mdRem: Gen = (rnd, level) => {
  const x = mq(rnd, 21, 89, true), { N, d, q, r } = x, p = parts(q);
  return vq(level, form(rnd, `${cm(N)} is divided by ${d}. The model shows the part of ${cm(N)} that is used up. What is the quotient with its remainder?`, `The model shows equal groups of ${d} taken out of ${cm(N)}. What is ${dv(N, d)} with its remainder?`), R(q, r),
    shuffled(rnd, [[cm(q), `The parts make ${cm(d * q)}, not ${cm(N)}: something is left.`], [R(p[0], r), "Add every number on top."], [R(q, r + d), `The remainder must be less than ${d}.`], [R(q + 1, r), `The remainder does not add a group: it is less than ${d}.`]] as TCand[]),
    `The parts make ${cm(p[0] * d)} + ${cm(p[1] * d)} = ${cm(d * q)}. ${cm(N)} − ${cm(d * q)} = ${r} is left.`, { pic: am(q, d) });
};

// ======================= 5.4.1 divide by 2-digit numbers using partial quotients =======================
const pqLeft: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 23, 69, 600, 5000, false), t = Math.floor(q / 10) * 10, L = N - t * d;
  return nq(level, form(rnd, `${who(rnd)} starts ${dv(N, d)} by taking away ${t} groups of ${d}. How much is left?`, `The first partial quotient of ${dv(N, d)} is ${t}. How much of ${cm(N)} is left to divide?`), L,
    [[t * d, `That is what ${t} groups use, not what is left.`], [N - t, `Subtract ${t} groups of ${d}, not ${t}.`], [N - d, `That takes away only one group of ${d}.`], [L - d, `That takes away one group of ${d} too many.`], [L + 10, "Check the subtraction: that is 10 too much."]], `${tm(t, d)} = ${cm(t * d)}, and ${cm(N)} − ${cm(t * d)} = ${cm(L)}.`, 10);
};
const pqAdd: Gen = (rnd, level) => {
  const x = mk(rnd, 32, 79, 600, 6000, false), { N, d, q } = x, o = q % 10 || undefined;
  if (!o) return pqAdd(rnd, level);
  const T = q - o, a = 10 * int(rnd, Math.ceil(T / 20), T / 10 - 1), b = T - a;
  if (a === b) return pqAdd(rnd, level);
  return nq(level, form(rnd, `${who(rnd)} divides ${cm(N)} by ${d} with the partial quotients ${a}, ${b} and ${o}. Nothing is left. What is the quotient?`, `${dv(N, d)}: first ${a} groups of ${d}, then ${b} groups, then ${o} groups use up all of ${cm(N)}. What is the quotient?`), q,
    [[a + o, `The ${b} groups were left out.`], [T, `The last ${o} groups were left out.`], [q + b, `The ${b} groups were added twice.`], [q * 10, "That is one zero too many."], [T + 10, "Add the partial quotients one by one."]], `${a} + ${b} + ${o} = ${q}, and ${tm(q, d)} = ${cm(N)}.`);
};
const pqFirst: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 32, 89, 900, 8000, true), t = Math.floor(q / 10) * 10;
  return nq(level, form(rnd, `The first partial quotient of ${dv(N, d)} is a multiple of 10. What is the greatest it can be?`, `What is the greatest multiple of 10 that works as the first partial quotient of ${dv(N, d)}?`), t,
    [[t + 10, `${tm(d, t + 10)} = ${cm(d * (t + 10))}, which is more than ${cm(N)}.`], [t - 10, `It works, but ${tm(d, t)} = ${cm(d * t)} works too and is greater.`], [t * 10, `${tm(d, t * 10)} is far more than ${cm(N)}.`], [t - 20, "It works, but a greater one works too."]], `${tm(d, t)} = ${cm(d * t)} fits in ${cm(N)}; ${tm(d, t + 10)} = ${cm(d * (t + 10))} does not.`, 10);
};
const pqMore: Gen = (rnd, level) => {
  const x = mk(rnd, 32, 79, 900, 7000, false), { N, d, q } = x, t = 10 * int(rnd, 2, Math.floor(q / 10) - 1), L = N - t * d, m = q - t;
  return nq(level, form(rnd, `After ${t} groups of ${d} are taken away from ${cm(N)}, ${cm(L)} is left. What is ${dv(N, d)}?`, `To find ${dv(N, d)}, ${who(rnd)} takes away ${t} groups and has ${cm(L)} left. What is the quotient?`), q,
    [[m, `That is only ${dv(L, d)}: the first ${t} groups count too.`], [t, `${cm(L)} still holds more groups of ${d}.`], ...sQ(x)], `${dv(L, d)} = ${m}, and ${t} + ${m} = ${q}.`);
};
const pqErr: Gen = (rnd, level) => {
  const x = mk(rnd, 34, 89, 900, 8500, true), { N, d, q, r } = x, g = int(rnd, 1, 3), o = q % 10;
  if (o <= g) return pqErr(rnd, level);
  const t = q - o, L = r + g * d, s = who(rnd);
  return vq(level, `${s} divides ${cm(N)} by ${d} with the partial quotients ${t} and ${o - g} and stops with ${L} left. ${form(rnd, `What is ${dv(N, d)}?`, "What is the right quotient with its remainder?")}`, R(q, r),
    [[R(q - g, L), `${L} is not less than ${d}, so more groups fit.`], ...shuffled(rnd, [[R(q - g, r), `The groups taken from the last ${L} count too.`], [R(q + 1, r), `Only ${g} more group${g === 1 ? "" : "s"} of ${d} fit${g === 1 ? "s" : ""} in ${L}.`], [R(q, r + 10), `Check: ${L} − ${g * d} = ${r}.`]] as TCand[])], `${g === 1 ? "One more group" : `${g} more groups`} of ${d} fit${g === 1 ? "s" : ""} in ${L}, and ${r} is left. ${how(x)}`);
};
const pqRem: Gen = (rnd, level) => { const x = mk(rnd, 41, 98, 2000, 9500, true, 23); return rq(rnd, level, form(rnd, `Use partial quotients to find ${dv(x.N, x.d)}. What is the quotient with its remainder?`, `Divide ${cm(x.N)} by ${x.d} with partial quotients. What do you get?`), x); };

// ======================= 5.5.1 divide 2-digit and 3-digit numbers by 2-digit numbers =======================
const d3Two: Gen = (rnd, level) => { const x = mk(rnd, 2, 7, 40, 99, true, 12, 34); return rq(rnd, level, form(rnd, `What is ${dv(x.N, x.d)}?`, `Divide ${x.N} by ${x.d}. What is the quotient with its remainder?`), x); };
const d3Ex: Gen = (rnd, level) => { const x = mk(rnd, 12, 59, 200, 999, false); return nq(level, form(rnd, `What is ${dv(x.N, x.d)}?`, `Find the quotient: ${dv(x.N, x.d)}. What is it?`), x.q, sQ(x), how(x)); };
const d3Rem: Gen = (rnd, level) => { const x = mk(rnd, 12, 69, 200, 999, true, 13); return rq(rnd, level, form(rnd, `Divide ${x.N} by ${x.d}. What is the quotient with its remainder?`, `What is ${dv(x.N, x.d)}? Write the remainder too.`), x); };
const d3Chk: Gen = (rnd, level) => {
  const x = mk(rnd, 12, 59, 200, 999, true), { N, d, q, r } = x, e = (a: number, b: number, c: number, s = "+") => `${a} ${X} ${b} ${s} ${c}`;
  return vq(level, form(rnd, `Which expression checks that ${dv(N, d)} = ${R(q, r)}?`, `${dv(N, d)} = ${R(q, r)}. Which expression gives back ${N}?`), e(d, q, r),
    [[e(d, r, q), "The remainder is added; it is not a factor."], [e(q, r, d), "Multiply the divisor by the quotient."], [e(d, q, r, "−"), "The remainder is what is left over, so it is added back."]], `Divisor times quotient, plus the remainder: ${d * q} + ${r} = ${N}.`);
};
const d3Tens: Gen = (rnd, level) => {
  const { N, d, T, t, l } = re(() => { const x = mk(rnd, 12, 49, 250, 999, false), T = Math.floor(x.N / 10), t = Math.floor(T / x.d), l = T - t * x.d; return l > 3 && l !== t ? { ...x, T, t, l } : undefined; }), o = N % 10;
  return nq(level, form(rnd, `To divide ${N} by ${d}, share the ${T} tens equally among ${d} groups first. How many tens are left to trade for ones?`, `${N} is ${T} tens and ${o} ones. ${d} groups share the tens, as many as possible each. How many tens are left over?`), l,
    [[t, "That is how many tens each group gets."], [l + d, `${l + d} tens are enough to give each group one more ten.`], [l * 10 + o, "That is the number of ones after the trade."], [T - d, `Each group gets ${t} tens, not 1.`]], `${d} ${X} ${t} = ${d * t} tens are shared, and ${T} − ${d * t} = ${l} tens are left.`);
};
const d3Dvd: Gen = (rnd, level) => {
  const x = mk(rnd, 13, 39, 300, 999, true), { N, d, q, r } = x;
  return nq(level, form(rnd, `A number divided by ${d} is ${R(q, r)}. What is the number?`, `___ ${D} ${d} = ${R(q, r)}. What number goes in the blank?`), N,
    [[d * q, `That leaves out the remainder ${r}.`], [d * q - r, "The remainder is added, not subtracted."], [d + q + r, `Multiply ${d} by ${q}; do not add.`], [d * (q + 1), `That is one more group of ${d} in place of the remainder.`], [N + d, `That is one group of ${d} too many.`], [N + 10, "Check the sum: that is 10 too much."]], `${tm(d, q)} = ${d * q}, and ${d * q} + ${r} = ${N}.`, 10);
};

// ======================= 5.5.2 divide 2-digit and 3-digit numbers by 2-digit numbers: word problems =======================
const w3Each: Gen = (rnd, level) => {
  const x = mk(rnd, 12, 45, 200, 999, false, 12, 48), { N, d } = x;
  return nq(level, form(rnd, `At a big show, ${N} dancers stand in ${d} equal rows. How many dancers are in each row?`, `A school shares ${N} pencils equally among ${d} classes. How many pencils does each class get?`, `A game designer puts ${N} hidden stars in ${d} levels, the same number in each. How many stars are in each level?`), x.q, sQ(x), how(x));
};
const w3Times: Gen = (rnd, level) => {
  const x = mk(rnd, 12, 48, 200, 999, false, 12, 36), { N, d } = x, [a, b] = two(rnd);
  return nq(level, form(rnd, `${a}'s video has ${N} likes. That is ${d} times as many as ${b}'s video has. How many likes does ${b}'s video have?`, `A big aquarium has ${N} fish. That is ${d} times as many as a pet shop has. How many fish does the pet shop have?`), x.q, [[N - d, `"${d} times as many" does not mean ${d} more.`], ...sQ(x)], how(x));
};
const w3Up: Gen = (rnd, level) => {
  const x = mk(rnd, 6, 24, 150, 990, true, 24, 58), { N, d, q, r } = x;
  return nq(level, form(rnd, `${N} students go to a science fair by bus. Each bus holds ${d} students. How many buses are needed for all of them?`, `A museum hangs ${N} photos on boards that hold ${d} photos each. How many boards are needed for all the photos?`, `A library packs ${N} old books in boxes that hold ${d} books each. How many boxes are needed for all the books?`), q + 1,
    [[q, `${r} are still left, and they need one more.`], [r, "That is the remainder."], [q + 2, "One more is enough for the ones that are left."], [q - 1, `${tm(d, q - 1)} = ${d * (q - 1)}: many are left out.`], [q + 11, "Check the division: that is 10 too many."]], `${dv(N, d)} = ${R(q, r)}: ${q} full ones, and one more for the ${r} that are left: ${q + 1}.`);
};
const w3Left: Gen = (rnd, level) => {
  const x = mk(rnd, 8, 38, 200, 999, true, 14, 48), { N, d, q, r } = x;
  return nq(level, form(rnd, `A jeweler has ${N} beads and uses ${d} for each necklace, making as many as possible. How many beads are left over?`, `A cook has ${N} dumplings and fills plates of ${d}, as many as possible. How many dumplings are left over?`), r,
    [[q, "That is how many can be made, not what is left."], [d - r, "That is how many are missing for one more."], [r + d, `${r + d} is enough for one more.`], [r + 10, "Check the subtraction: that is 10 too much."]], how(x));
};
const w3Fill: Gen = (rnd, level) => {
  const x = mk(rnd, 8, 38, 200, 999, true, 24, 58), { N, d, q, r } = x, A = d - r;
  return nq(level, form(rnd, `A collector has ${N} coins in pages of ${d}. All pages are full except the last one. How many more coins fill the last page?`, `A chef fills trays with ${d} cookies each. ${N} cookies are baked, and the last tray is not full. How many more cookies fill the last tray?`), A,
    [[r, "That is how many are on the last one already."], [q, "That is how many are full."], [q + 1, "That counts the full ones and the last one."], [A + 10, "Check the subtraction: that is 10 too much."], [A + d, "That fills one more after the last one."]], `${dv(N, d)} = ${R(q, r)}: the last one has ${r}, and ${d} − ${r} = ${A}.`);
};
const w3Two: Gen = (rnd, level) => {
  const { N, d, q, k, n } = re(() => { const x = mk(rnd, 12, 36, 200, 990, false, 14, 45), k = int(rnd, 4, 9); return x.N % k === 0 && x.N / k !== x.d && x.N / k >= 25 ? { ...x, k, n: x.N / k } : undefined; });
  return nq(level, form(rnd, `A store gets ${k} crates of ${n} oranges and packs them all in bags of ${d}. How many bags does it fill?`, `A teacher opens ${k} boxes of ${n} craft sticks and puts them all in sets of ${d}. How many sets are there?`), q,
    [[N, `That is how many there are in all; divide by ${d} next.`], [k * d, `Multiply ${k} by ${n} first, then divide by ${d}.`], ...sQ({ N, d, q, r: 0 })], `${tm(k, n)} = ${N}, and ${dv(N, d)} = ${q}.`);
};

// ======================= 5.6.1 divide 4-digit numbers by 2-digit numbers =======================
const PLN = ["ones", "tens", "hundreds", "thousands"];
const d4Place: Gen = (rnd, level) => {
  const h = rnd() < 0.5, { N, d } = h ? mk(rnd, 112, 680, 1500, 9900, true) : mk(rnd, 21, 98, 1200, 9000, true, 23), k = h ? 2 : 1, H = Math.floor(N / 100), T = Math.floor(N / 10);
  return vq(level, form(rnd, `In ${dv(N, d)}, where does the first digit of the quotient go?`, `Where do you write the first digit of the quotient in ${dv(N, d)}?`), `In the ${PLN[k]} place`,
    PLN.map((p, i): TCand => [`In the ${p} place`, i < k ? `${d} already goes into ${h ? `${H} hundreds` : `${T} tens`}.` : i === 2 ? `${H} hundreds are fewer than ${d}, so no group gets a hundred.` : `${Math.floor(N / 1000)} thousand${N < 2000 ? " is" : "s are"} fewer than ${d}, so no group gets a thousand.`]).filter((_, i) => i !== k),
    h ? `${H} hundreds can be shared among ${d} groups, so the quotient starts in the hundreds place.` : `${H} hundreds are fewer than ${d}, but ${T} tens are enough, so the quotient starts in the tens place.`);
};
const d4Ex: Gen = (rnd, level) => { const x = mk(rnd, 23, 98, 1100, 9500, false, 13); return nq(level, form(rnd, `What is ${dv(x.N, x.d)}?`, `Divide ${cm(x.N)} by ${x.d}. What is the quotient?`), x.q, sQ(x), how(x)); };
const d4Rem: Gen = (rnd, level) => { const x = mk(rnd, 23, 98, 1100, 9500, true, 14); return rq(rnd, level, form(rnd, `What is ${dv(x.N, x.d)} with its remainder?`, `Divide ${cm(x.N)} by ${x.d}. What is the quotient with its remainder?`), x); };
const d4Zero: Gen = (rnd, level) => {
  const h = int(rnd, 1, 6), o = int(rnd, 2, 9), q = h * 100 + o, d = re(() => { const d = dd(rnd, 12, 48), N = d * q; return N >= 1200 && N <= 9900 ? d : undefined; }), N = d * q, x = { N, d, q, r: 0 };
  return nq(level, form(rnd, `What is ${dv(N, d)}? Think about each place.`, `Think about each place: what is ${dv(N, d)}?`), q,
    [[h * 10 + o, "The quotient needs a 0 in the tens place."], [h * 100 + o * 10, "The 0 goes in the tens place, not in the ones place."], [h * 1000 + o, "There is one 0 too many."], [q - 1, `${tm(d, q - 1)} = ${cm(d * (q - 1))}: one more group of ${d} fits.`]], how(x), 1);
};
const d4Miss: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 23, 98, 1100, 9500, false, 21, 88), t = (y: number): Cand => [y, `${tm(y, q)} = ${cm(y * q)}, not ${cm(N)}.`];
  return nq(level, form(rnd, `${cm(N)} is divided by a two-digit number, and the quotient is ${q}. What is the divisor?`, `${cm(N)} ${D} ___ = ${q}. What is the missing divisor?`), d, [t(d + 10), t(d - 10), t(d + 1), t(d - 1), [d * 10, "That is one zero too many."]], `${dv(N, q)} = ${d}, so ${dv(N, d)} = ${q}.`);
};
const d4Big: Gen = (rnd, level) => { const x = re(() => { const x = mk(rnd, 112, 789, 1500, 9900, true); return x.q % 10 ? x : undefined; }); return rq(rnd, level, form(rnd, `What is ${dv(x.N, x.d)}? Write the remainder too.`, `${cm(x.N)} is shared equally among ${x.d} groups. What is the quotient with its remainder?`), x); };

// ======================= 5.6.2 adjust quotients =======================
/** a one-digit quotient and a trial one away from it (or equal) */
const tr = (rnd: Rnd, s: number) => { const x = re(() => { const x = mk(rnd, 4, 8, 100, 850, true, 23, 89); return x.d % 10 !== 5 ? x : undefined; }); return { ...x, t: x.q + s, P: (x.q + s) * x.d }; };
const ajDig: Gen = (rnd, level) => {
  const x = tr(rnd, pick(rnd, [1, -1])), { N, d, q, r, t, P } = x, s = who(rnd), big = t > q;
  return nq(level, big ? `${s} tries ${t} for ${dv(N, d)}, but ${tm(t, d)} = ${P}. ${form(rnd, "What is the right quotient, without the remainder?", "Which whole number is the quotient, without the remainder?")}` : `${s} tries ${t} for ${dv(N, d)}. ${tm(t, d)} = ${P}, and ${N - P} is left. ${form(rnd, "What is the right quotient, without the remainder?", "Which whole number is the quotient, without the remainder?")}`, q,
    [[t, big ? `${P} is more than ${N}.` : `${N - P} is not less than ${d}.`], [2 * q - t, `${tm(2 * q - t, d)} = ${(2 * q - t) * d}: ${big ? `one more group fits.` : `that is more than ${N}.`}`], [q * 10, "That is one zero too many."]], `${big ? `${t} is too big` : `${t} is too small`}: ${tm(q, d)} = ${q * d}, and ${N} − ${q * d} = ${r}, less than ${d}.`);
};
const ajMult: Gen = (rnd, level) => {
  const { N, d, q } = tr(rnd, 0), m = (k: number): Cand => [d * k, k > q ? `${d * k} is more than ${N}.` : `${d * (k + 1)} is a multiple of ${d} too, and it is closer.`];
  return nq(level, form(rnd, `What is the greatest multiple of ${d} that is not more than ${N}?`, `Which multiple of ${d} is the closest to ${N} without going over?`), d * q, [m(q + 1), m(q - 1), [R10(d) * q, `That is a multiple of ${R10(d)}, not of ${d}.`], m(q - 2), m(q + 2), m(q + 3)], `${tm(d, q)} = ${d * q}, and ${tm(d, q + 1)} = ${d * (q + 1)} goes over ${N}.`, d);
};
const ajNext: Gen = (rnd, level) => {
  const x = tr(rnd, pick(rnd, [1, -1, 0])), { N, d, q, t, P } = x, s = who(rnd), a = t === q ? `Keep ${t}` : `Try ${q}`;
  const why = t > q ? `${P} is more than ${N}, so ${t} is too big.` : t < q ? `${N} − ${P} = ${N - P}, which is not less than ${d}, so ${t} is too small.` : `${N} − ${P} = ${N - P}, which is less than ${d}, so ${t} is right.`;
  return vq(level, `To find ${dv(N, d)}, ${s} tries ${t}: ${tm(t, d)} = ${P}. ${form(rnd, "What comes next?", `What should ${s} do now?`)}`, a, [[`Keep ${t}`, "Check the product and what is left."], [`Try ${t - 1}`, "A smaller number leaves too much."], [`Try ${t + 1}`, "A bigger number goes over."], [`Try ${t * 10}`, "Ten times as many groups go far over."]], why);
};
const ajTrue: Gen = (rnd, level) => {
  const x = tr(rnd, pick(rnd, [-1, 0])), { N, d, t, P } = x, L = N - P, low = L >= d, s = who(rnd);
  const o = low ? [`${t} is too small: ${L} is more than ${d}`, `${t} is right: ${L} is the remainder`, `${t} is too big: ${L} is more than ${d}`, `${t} is too big: ${L} is left over`] : [`${t} is right: ${L} is less than ${d}`, `${t} is too small: ${L} is left over`, `${t} is too big: ${L} is less than ${d}`, `${t} is too small: ${L} is less than ${d}`];
  if (L === d) return ajTrue(rnd, level);
  return vq(level, form(rnd, `${s} tries ${t} for ${dv(N, d)} and has ${L} left. Which is true?`, `For ${dv(N, d)}, ${t} groups of ${d} leave ${L}. Which is true?`), o[0], o.slice(1).map((y): TCand => [y, "Compare what is left with the divisor."]), low ? `What is left must be less than ${d}; one more group of ${d} fits.` : `What is left is less than ${d}, so no more groups fit.`);
};
const ajOver: Gen = (rnd, level) => {
  const x = mk(rnd, 23, 87, 1100, 8500, true, 23), { N, d, q, r } = x, g = int(rnd, 1, 2), t = q + g, P = t * d;
  return vq(level, `${who(rnd)} tries ${t} for ${dv(N, d)}. ${tm(t, d)} = ${cm(P)}, which is ${P - N} too much. ${form(rnd, "What is the quotient with its remainder?", `What is ${dv(N, d)}?`)}`, R(q, r),
    [[R(t, P - N), `${cm(P)} is already more than ${cm(N)}, so ${t} is too big.`], ...shuffled(rnd, [[R(t - g - 1, r + d), `The remainder ${r + d} is not less than ${d}.`], [g === 2 ? R(q + 1, d - r) : R(q, d - r), `${g === 2 ? `${q + 1} is still too big` : `${d - r} is how much one more group would go over`}.`], [R(q + g + 1, r), `${t} is too big, so go down, not up.`]] as TCand[])], how(x));
};
const ajRem: Gen = (rnd, level) => {
  const x = mk(rnd, 23, 87, 1100, 8500, true, 23), { N, d, q, r } = x, g = int(rnd, 1, 2), L = r + g * d, s = who(rnd);
  return vq(level, form(rnd, `${s} writes ${dv(N, d)} = ${R(q - g, L)}. The remainder is too big. What is the right answer?`, `${dv(N, d)} = ${R(q - g, L)} cannot be right. What should it be?`), R(q, r),
    shuffled(rnd, [[R(q - g, r), `The groups of ${d} taken from ${L} must be added to the quotient.`], [R(q + g, r), `Only ${g} more group${g === 1 ? "" : "s"} of ${d} fit${g === 1 ? "s" : ""} in ${L}.`], [R(q - g - 1, L + d), "The remainder grew; it must be made smaller."], [R(q + 1, r), "That is one group too many."]] as TCand[]), `${L} is ${g === 1 ? "one more group" : `${g} more groups`} of ${d} and ${r}. ${how(x)}`);
};

// ======================= 5.7.1 complete the division sentence: 2-digit divisors =======================
const BL = ["What number goes in the blank?", "Which number makes it true?"];
const csDvr: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 12, 48, 200, 999, false), t = (y: number): Cand => [y, `${tm(y, q)} = ${cm(y * q)}, not ${N}.`];
  return nq(level, `${N} ${D} ___ = ${q}. ${form(rnd, ...BL)}`, d, [t(d + 10), t(d - 10), t(d - 2), t(d + 1), [N - q, "Divide; do not subtract."]], `${dv(N, q)} = ${d}, and ${tm(d, q)} = ${N}.`);
};
const csDvd: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 12, 68, 300, 2500, false);
  return nq(level, `___ ${D} ${d} = ${q}. ${form(rnd, ...BL)}`, N, [[N - d, `${dv(N - d, d)} = ${q - 1}.`], [N + d, `${dv(N + d, d)} = ${q + 1}.`], [d * (q % 10) + d * Math.floor(q / 10), "The tens digit stands for tens: a row is missing its zero."], [d + q, "Multiply; do not add."], [N * 10, "That is one zero too many."]], `Multiply to find the dividend: ${tm(d, q)} = ${cm(N)}.`, 10);
};
const csRem: Gen = (rnd, level) => {
  const { N, d, q, r } = mk(rnd, 13, 78, 500, 5000, true, 15);
  return nq(level, `${dv(N, d)} = ${q} R ___. ${form(rnd, ...BL)}`, r, [[d - r, "That is what is missing for one more group."], [r + d, `The remainder must be less than ${d}.`], [r + 10, "Check the subtraction: that is 10 too much."], [r - 10, "Check the subtraction: that is 10 too little."]], `${tm(d, q)} = ${cm(d * q)}, and ${cm(N)} − ${cm(d * q)} = ${r}.`);
};
const csSum: Gen = (rnd, level) => {
  const x = re(() => { const x = mk(rnd, 32, 88, 900, 7000, false), o = x.q % 10; return o < 7 ? x : undefined; }), { N, d, q } = x, up = rnd() < 0.5, t = up ? Math.floor(q / 10) * 10 + 10 : 10 * int(rnd, 2, Math.floor(q / 10) - 1), A = Math.abs(q - t);
  return nq(level, `${dv(N, d)} = ${t} ${up ? "−" : "+"} ___. ${form(rnd, ...BL)}`, A, [[q, `That is the whole quotient; the other side has ${t} already.`], [A + 10, "That is 10 too much."], [A - 10, "That is 10 too little."], [q + t, "That adds both sides."]], `${dv(N, d)} = ${q}, and ${q} = ${t} ${up ? "−" : "+"} ${A}.`);
};
const csBoth: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 12, 48, 300, 2500, false), e = re(() => { const e = dd(rnd, 12, 48); return e !== d && e !== q ? e : undefined; }), A = e * q;
  return nq(level, `${dv(N, d)} = ___ ${D} ${e}. ${form(rnd, ...BL)}`, A, [[N, `${dv(N, e)} is not ${q}: the divisor changed, so the dividend changes too.`], [q, `That is the quotient of ${dv(N, d)}.`], [Math.abs(N + e - d), `The dividend does not change by the same amount as the divisor.`], [A + e, `${dv(A + e, e)} = ${q + 1}.`], [A - e, `${dv(A - e, e)} = ${q - 1}.`]], `${dv(N, d)} = ${q}, and ${tm(e, q)} = ${cm(A)}, so ${dv(A, e)} = ${q} too.`, 10);
};
const csDvR: Gen = (rnd, level) => {
  const x = mk(rnd, 13, 58, 500, 4000, true, 15), { N, d, q, r } = x, t = (y: number): Cand => [y, `${tm(y, q)} + ${r} = ${cm(y * q + r)}, not ${cm(N)}.`];
  return nq(level, `${cm(N)} ${D} ___ = ${R(q, r)}. ${form(rnd, ...BL)}`, d, [t(d + 10), t(d - 10), t(d + 1), t(d - 1), [d * 10, "That is one zero too many."]], `Take away the remainder: ${cm(N)} − ${r} = ${cm(N - r)}. Then ${dv(N - r, q)} = ${d}.`);
};

// ======================= 5.7.2 choose numbers with a particular quotient =======================
const pr = (N: number, d: number) => `${cm(N)} and ${d}`;
const act = (N: number, d: number) => `${dv(N, d)} = ${R(Math.floor(N / d), N % d)}.`;
const cnTwo: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 14, 48, 250, 999, false), w = (s: number): TCand => { const e = re(() => { const e = dd(rnd, 13, 48), n = e * (q + s); return e !== d && n >= 150 && n < 1000 ? e : undefined; }); return [pr(e * (q + s), e), act(e * (q + s), e)]; };
  return vq(level, form(rnd, `Which two numbers have a quotient of ${q}?`, `Which pair of numbers gives the quotient ${q} when you divide?`), pr(N, d), shuffled(rnd, [w(1), w(-1), w(2), w(-2)]), how({ N, d, q, r: 0 }));
};
const cnNum: Gen = (rnd, level) => {
  const { N, d, q } = mk(rnd, 13, 68, 250, 2500, false), m = (k: number): Cand => [d * k, `${dv(d * k, d)} = ${k}.`];
  return nq(level, form(rnd, `Which number has the quotient ${q} when it is divided by ${d}?`, `Which number divided by ${d} gives ${q}?`), N, [m(q + 1), m(q - 1), m(q + 10), m(q - 10), [d + q, "Multiply; do not add."]], `${tm(d, q)} = ${cm(N)}, so ${dv(N, d)} = ${q}.`, d);
};
const cnList: Gen = (rnd, level) => {
  const { N, d, q, M, e } = re(() => { const x = mk(rnd, 14, 48, 250, 999, false), e = dd(rnd, 13, 58), M = e * (x.q + pick(rnd, [-2, -1, 1, 2])); return e !== x.d && M >= 200 && M < 1000 && M !== x.N && M / x.d !== x.q ? { ...x, e, M } : undefined; });
  return vq(level, `${form(rnd, "Look at these numbers", "Choose from these numbers")}: ${shuffled(rnd, [N, M, d, e]).join(", ")}. Which two have a quotient of ${q}?`, pr(N, d), shuffled(rnd, [[pr(M, e), act(M, e)], [pr(N, e), act(N, e)], [pr(M, d), act(M, d)]] as TCand[]), how({ N, d, q, r: 0 }));
};
const cnRem: Gen = (rnd, level) => {
  const x = mk(rnd, 13, 48, 300, 2500, true, 18), { N, d, q, r } = x, w = (n: number, e: number): TCand => [dv(n, e), act(n, e)];
  return vq(level, form(rnd, `Which division gives ${R(q, r)}?`, `Which division has ${R(q, r)} as its answer?`), dv(N, d), shuffled(rnd, [w(d * r + q, d), w(N - r + (d - r), d), w(N + d, d), w(N - d, d)]).filter(([o]) => o !== dv(N, d)), how(x));
};
const cnBet: Gen = (rnd, level) => {
  const lo = 10 * int(rnd, 3, 7), x = mk(rnd, lo + 2, lo + 8, 900, 7000, true, 15), w = (a: number, b: number): TCand => { const y = mk(rnd, a, b, 600, 9000, true, 15); return [dv(y.N, y.d), act(y.N, y.d)]; };
  return vq(level, form(rnd, `Which division has a quotient between ${lo} and ${lo + 10}?`, `The quotient is more than ${lo} and less than ${lo + 10}. Which division is it?`), dv(x.N, x.d), shuffled(rnd, [w(lo - 12, lo - 4), w(lo + 13, lo + 24), w(lo + 28, lo + 60)]), `${tm(x.d, lo)} = ${cm(x.d * lo)} and ${tm(x.d, lo + 10)} = ${cm(x.d * (lo + 10))}; ${cm(x.N)} is between them.`);
};
const cnMost: Gen = (rnd, level) => {
  const big = rnd() < 0.5, l = re(() => { const l = [0, 1, 2, 3].map(() => mk(rnd, 14, 79, 700, 6000, false, 15)), s = [...l].sort((a, b) => (big ? b.q - a.q : a.q - b.q)); return new Set(l.map((x) => x.q)).size === 4 && Math.abs(s[0].q - s[1].q) > 2 && (big ? s[0].N < Math.max(...l.map((x) => x.N)) : s[0].N > Math.min(...l.map((x) => x.N))) ? s : undefined; });
  return vq(level, `Which division has the ${big ? "greatest" : "smallest"} quotient? ${form(rnd, "Look at both numbers.", `A ${big ? "greater" : "smaller"} dividend is not enough.`)}`, dv(l[0].N, l[0].d), l.slice(1).map((y): TCand => [dv(y.N, y.d), act(y.N, y.d)]), `${dv(l[0].N, l[0].d)} = ${l[0].q}, the ${big ? "greatest" : "smallest"} of the four.`);
};

// ======================= 5.8.1 divide 4-digit numbers by 2-digit numbers: word problems =======================
const w4Each: Gen = (rnd, level) => {
  const x = mk(rnd, 34, 98, 1200, 6000, false, 14, 64), n = cm(x.N), d = x.d;
  return nq(level, form(rnd, `A company mails ${n} packages with ${d} trucks, the same number in each. How many packages are in each truck?`, `A puzzle club sorts ${n} pieces equally into ${d} trays. How many pieces are in each tray?`, `A road crew plants ${n} trees along ${d} streets, the same number on each. How many trees are on each street?`), x.q, sQ(x), how(x));
};
const w4Cost: Gen = (rnd, level) => {
  const x = mk(rnd, 23, 95, 1100, 5000, false, 14, 48), n = cm(x.N), d = x.d;
  return money(nq(level, form(rnd, `A school pays $${n} for ${d} desks. Each desk costs the same. How much does one desk cost?`, `A team earns $${n} by washing cars for ${d} days, the same amount each day. How much does it earn each day?`, `A soccer league pays $${n} for ${d} equal team kits. How much does one kit cost?`), x.q, sQ(x), how(x)));
};
const w4Extra: Gen = (rnd, level) => {
  const x = mk(rnd, 34, 98, 1200, 6500, false, 21, 68), { N, d, q } = x, e = re(() => { const e = int(rnd, 8, 19); return e !== d ? e : undefined; }), n = cm(N);
  return nq(level, form(rnd, `A concert hall has ${n} seats in ${d} equal rows and ${e} doors. How many seats are in each row?`, `A ship carries ${n} boxes in ${d} equal containers and has a crew of ${e}. How many boxes are in each container?`, `A library moves ${n} books on ${d} equal carts with the help of ${e} students. How many books are on each cart?`), q,
    [[Math.floor(N / e), `The ${e} is not needed: it does not tell how many groups there are.`], ...sQ(x), [Math.floor(N / (d + e)), `The ${e} is not needed here.`]], `The ${e} is not needed. ${how(x)}`);
};
const w4Up: Gen = (rnd, level) => {
  const x = mk(rnd, 23, 95, 1200, 7000, true, 24, 78), { N, d, q, r } = x, n = cm(N);
  return nq(level, form(rnd, `${n} fans travel to a final by bus. Each bus holds ${d} fans. How many buses are needed for all of them?`, `A bakery has ${n} rolls to deliver in boxes of ${d}. How many boxes are needed for all the rolls?`, `A photographer stores ${n} photos in albums that hold ${d} photos each. How many albums are needed for all the photos?`), q + 1,
    [[q, `${r} are still left, and they need one more.`], [q + 11, "Check the division: that is 10 too many."], [q - 9, "Check the division: that is 10 too few."], [q + 2, "One more is enough for the ones that are left."], [r, "That is the remainder."]], `${dv(N, d)} = ${R(q, r)}: ${q} full ones, and one more for the ${r} that are left: ${q + 1}.`);
};
const w4Rest: Gen = (rnd, level) => {
  const x = mk(rnd, 23, 88, 1100, 5000, false, 14, 48), { N, d, q } = x, F = 25 * int(rnd, 9, 34), T = N + F;
  return nq(level, form(rnd, `A club has $${cm(T)} for a trip. It pays $${F} for a bus and spends the rest on tickets at $${d} each. How many tickets does it buy?`, `A school has $${cm(T)} for books. It pays $${F} for shelves and spends the rest on books at $${d} each. How many books does it buy?`), q,
    [[Math.floor(T / d), `Take away the $${F} first.`], [Math.floor((T + F) / d), `The $${F} is spent, so subtract it.`], ...sQ(x)], `$${cm(T)} − $${F} = $${cm(N)}, and ${dv(N, d)} = ${q}.`);
};
const w4Left: Gen = (rnd, level) => {
  const { N, d, q, r, k, n } = re(() => { const x = mk(rnd, 23, 88, 1100, 6000, true, 24, 78), k = int(rnd, 12, 48); return x.N % k === 0 && x.N / k !== x.d && x.N / k > 24 && x.N / k < 200 ? { ...x, k, n: x.N / k } : undefined; });
  return nq(level, form(rnd, `A farm fills ${k} baskets with ${n} plums each. It repacks all the plums in boxes of ${d}, as many full boxes as possible. How many plums are left over?`, `A printer makes ${k} sheets of ${n} stickers. The stickers are packed in sets of ${d}, as many full sets as possible. How many stickers are left over?`), r,
    [[q, "That is how many are full, not what is left."], [d - r, "That is how many are missing for one more."], [r + d, `${r + d} is enough for one more.`], [r + 10, "Check the subtraction: that is 10 too much."]], `${tm(k, n)} = ${cm(N)}. ${how({ N, d, q, r })}`);
};

// ======================= 5.8.2 multi-step word problems: multiplicative comparison =======================
const mcAll: Gen = (rnd, level) => {
  const x = mk(rnd, 14, 68, 250, 1900, false, 12, 36), { N, d, q } = x, [a, b] = two(rnd), A = N + q;
  return nq(level, form(rnd, `${a} has ${cm(N)} points in a game. That is ${d} times as many as ${b} has. How many points do they have together?`, `A train carries ${cm(N)} people. That is ${d} times as many as a bus carries. How many people do they carry together?`), A,
    [[q, "That is only the smaller number."], [N, "That is only the greater number."], [N - q, "That is the difference, not the total."], [N + d, `Divide by ${d} first: ${d} is not the smaller number.`], [N * d, `The ${cm(N)} is the greater number already.`]], `${dv(N, d)} = ${q}, and ${cm(N)} + ${q} = ${cm(A)}.`, 10);
};
const mcMore: Gen = (rnd, level) => {
  const x = mk(rnd, 14, 68, 250, 1900, false, 12, 36), { N, d, q } = x, [a, b] = two(rnd), A = N - q;
  return nq(level, form(rnd, `${a} collects ${cm(N)} stamps. That is ${d} times as many as ${b} collects. How many more stamps does ${a} collect than ${b}?`, `A city school has ${cm(N)} students. That is ${d} times as many as a village school has. How many more students does the city school have?`), A,
    [[q, "That is the smaller number, not the difference."], [N + q, "That is the total, not the difference."], [N - d, `Divide by ${d} first, then subtract the quotient.`], [N, "That is the greater number, not the difference."], [A + 10, "Check the subtraction: that is 10 too much."]], `${dv(N, d)} = ${q}, and ${cm(N)} − ${q} = ${cm(A)}.`, 10);
};
const mcShare: Gen = (rnd, level) => {
  const { B, k, N, d, q } = re(() => { const x = mk(rnd, 14, 78, 1000, 6000, false, 14, 58), k = int(rnd, 6, 18); return x.N % k === 0 && x.N / k > 60 && x.N / k !== x.d && k !== x.d ? { ...x, k, B: x.N / k } : undefined; });
  return nq(level, form(rnd, `A village library has ${B} books. A city library has ${k} times as many, on ${d} equal shelves. How many books are on each city shelf?`, `A small farm has ${B} plants. A big farm has ${k} times as many, in ${d} equal rows. How many plants are in each row of the big farm?`), q,
    [[k * B, `That is how many there are in all; divide by ${d} next.`], [Math.floor(B / d), `Multiply by ${k} first.`], [Math.floor((B + k) / d), `"${k} times as many" means multiply, not add.`], ...sQ({ N, d, q, r: 0 })], `${tm(k, B)} = ${cm(N)}, and ${dv(N, d)} = ${q}.`);
};
const mcRate: Gen = (rnd, level) => {
  const x = mk(rnd, 13, 49, 300, 1800, false, 14, 42), { N, d, q } = x, k = int(rnd, 3, 9), A = q * k;
  return nq(level, form(rnd, `An old machine makes ${cm(N)} toys in ${d} hours, the same number each hour. A new machine makes ${k} times as many each hour. How many toys does the new machine make each hour?`, `A small oven bakes ${cm(N)} rolls in ${d} hours, the same number each hour. A big oven bakes ${k} times as many each hour. How many rolls does the big oven bake each hour?`), A,
    [[q, "That is for the first one, each hour."], [q + k, `"${k} times as many" means multiply, not add.`], [N * k, `That is what the second one makes in ${d} hours.`], [Math.floor(N / (d * k)), `Multiply by ${k}; do not divide by it.`], [A + 10, "Check the product: that is 10 too much."]], `${dv(N, d)} = ${q}, and ${tm(k, q)} = ${A}.`, 10);
};
const mcTog: Gen = (rnd, level) => {
  const { N, d, q } = re(() => { const x = mk(rnd, 13, 65, 300, 2400, false, 12, 36); return (x.d - 1) % 10 ? x : undefined; }), k = d - 1, [a, b] = two(rnd);
  return nq(level, form(rnd, `${a} and ${b} have ${cm(N)} cards together. ${a} has ${k} times as many as ${b}. How many cards does ${b} have?`, `A lake and a pond have ${cm(N)} fish together. The lake has ${k} times as many as the pond. How many fish does the pond have?`), q,
    [[N - q, "That is the greater number."], [Math.floor(N / k), `The total is ${k} parts and 1 more part, so divide by ${d}, not ${k}.`], [Math.floor(N / 2), "The two shares are not equal."], ...sQ({ N, d, q, r: 0 })], `The total is ${k} + 1 = ${d} equal parts: ${dv(N, d)} = ${q}.`);
};
const mcHow: Gen = (rnd, level) => {
  const { N, d, q, A, B } = re(() => { const x = mk(rnd, 12, 48, 500, 3000, false, 14, 78), A = Math.round(x.N / int(rnd, 2, 4)) + int(rnd, 1, 40); return A % x.d ? { ...x, A, B: x.N - A } : undefined; }), [a, b] = two(rnd);
  return nq(level, form(rnd, `${a} scores ${cm(A)} points on Friday and ${cm(B)} points on Saturday. ${b} scores ${d} points in all. How many times as many points does ${a} score as ${b}?`, `A zoo sells ${cm(A)} tickets online and ${cm(B)} tickets at the gate. A small museum sells ${d} tickets in all. How many times as many tickets does the zoo sell as the museum?`), q,
    [[N - d, "How many times as many means divide, not subtract."], [Math.floor(A / d), "Add both numbers of the greater total first."], [Math.floor(B / d), "Add both numbers of the greater total first."], ...sQ({ N, d, q, r: 0 })], `${cm(A)} + ${cm(B)} = ${cm(N)}, and ${dv(N, d)} = ${q}.`);
};

const T5 = {
  pa: Q6(paFact, paNext, paHow, paExp, paBoth, paMiss),
  ze: Q6(zeDiv, zeMany, zeSame, zeZero, zeTwo, zeCmp),
  zw: Q6(zwPack, zwEach, zwTimes, zwMore, zwTwo, zwRate),
  es: Q6(esQ, esDig, esBet, esWhich, esMore, esReas),
  ew: Q6(ewEach, ewPack, ewWhich, ewSum, ewEnough, ewMore),
  md: Q6(mdTop, mdPart, mdQuot, mdProp, mdSide, mdRem),
  pq: Q6(pqLeft, pqAdd, pqFirst, pqMore, pqErr, pqRem),
  d3: Q6(d3Two, d3Ex, d3Rem, d3Chk, d3Tens, d3Dvd),
  w3: Q6(w3Each, w3Times, w3Up, w3Left, w3Fill, w3Two),
  d4: Q6(d4Place, d4Ex, d4Rem, d4Zero, d4Miss, d4Big),
  aj: Q6(ajDig, ajMult, ajNext, ajTrue, ajOver, ajRem),
  cs: Q6(csDvr, csDvd, csRem, csSum, csBoth, csDvR),
  cn: Q6(cnTwo, cnNum, cnList, cnRem, cnBet, cnMost),
  w4: Q6(w4Each, w4Cost, w4Extra, w4Up, w4Rest, w4Left),
  mc: Q6(mcAll, mcMore, mcShare, mcRate, mcTog, mcHow),
};
let J = 80;
type Key = keyof typeof T5;
/** Each of these makers reads the seed with a stride of its own (t03.ts says why). */
const one = (intro: IntroPart[], n: number, f: (rnd: Rnd) => Question) => ownOne(intro, (rnd) => mute(f(() => { for (let i = 1; i < n; i++) rnd(); return rnd(); })));
/** A chapter: its introduction, its questions without those the introduction works out, its extra ones. */
const CH = (id: string, k: Key): GkChapter => {
  J++;
  const i = INTRO5[k], third: Thirds | undefined = THIRD5[k];
  return { ...C(id, i, own(i, by(J, T5[k]))), extra: one(i, 2 + (J % 7), EXTRA5[k]), ...(third ? { third: Object.fromEntries(Object.entries(third).map(([l, f], n) => [l, one(i, 9 + 3 * n + (J % 3), f)])) } : {}) };
};
export const CHAPTERS: GkChapter[] = [
  CH("5.1.1", "pa"), CH("5.1.2", "ze"), CH("5.1.3", "zw"),
  CH("5.2.1", "es"), CH("5.2.2", "ew"),
  CH("5.3.1", "md"),
  CH("5.4.1", "pq"),
  CH("5.5.1", "d3"), CH("5.5.2", "w3"),
  CH("5.6.1", "d4"), CH("5.6.2", "aj"),
  CH("5.7.1", "cs"), CH("5.7.2", "cn"),
  CH("5.8.1", "w4"), CH("5.8.2", "mc"),
];
