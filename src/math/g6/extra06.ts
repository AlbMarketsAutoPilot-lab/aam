// Grade 6 Topic 6: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught; and new kinds where the third question came twice. test/g6/extra06.ts works every answer out again.
import { type GkChapter, int, pick, type Rnd, shuffled } from "../gk";
import { clean, dec as N, fra, type Maker, pct, qn, tt, usd, xn, xt } from "./build";
import { D, re, who, X } from "./shared";

const M = "−", PC = { f: pct, u: 1 } as const, I1 = { int: true, u: 1 } as const, US = { f: usd, u: 1 } as const;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const isI = (v: number) => Number.isInteger(clean(v));
const d = (p: number) => N(clean(p / 100));
const pq = <T>(rnd: Rnd, l: T[]) => pick(rnd, l);
const FIV = [5, 10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90];
/** a percent p and a whole n from lo to hi, so that p% of n is a whole number */
const part = (rnd: Rnd, ps: number[], lo: number, hi: number, st = 1) => re(() => { const p = pq(rnd, ps), n = int(rnd, Math.ceil(lo / st), Math.floor(hi / st)) * st; return isI((p * n) / 100) ? { p, n } : undefined; });

/** 6.1.1: the whole gets smaller. */
const ip: Maker = (rnd) => {
  const [x, y, z, al, go] = pq(rnd, [["Oaks", "Pines", "Elms", "trees", "are cut down"], ["Cats", "Dogs", "Birds", "animals", "find a home"], ["Adults", "Teens", "Kids", "visitors", "go home"], ["Roses", "Tulips", "Lilies", "flowers", "are sold"]]), { a, b, c } = re(() => { const a = int(rnd, 1, 8), b = int(rnd, 1, 8), c = int(rnd, 1, 8); return new Set([a, b, c]).size === 3 && 100 % (a + b) === 0 && a + b > 3 && isI((100 * a) / (a + b + c)) ? { a, b, c } : undefined; }), T = a + b, r = (100 * a) / T, l = x.toLowerCase(), old = (100 * a) / (T + c);
  return xn(rnd, `The diagram shows all the ${al}. Then all the ${z.toLowerCase()} ${go}. What percent of the other ${al} are ${l}?`, r, [
    [old, `That was before the ${z.toLowerCase()} ${go}. Now there are fewer boxes.`], [100 - r, `That is the percent of ${y.toLowerCase()}.`], [(100 * b) / (T + c), `That was the percent of ${y.toLowerCase()} before.`], [(100 * c) / (T + c), `That was the percent of ${z.toLowerCase()}.`], [a * 10, `A box is 10% only if there are 10 boxes. Now there are ${T}.`], [100 / T, "That is one box."], [(100 * T) / (T + c), `That is how many percent of the ${al} stay.`], [r + 100 / T, `Count the boxes of ${l} again.`], [r - 100 / T, `Count the boxes of ${l} again.`],
  ], `${a} + ${b} = ${T} boxes are left, and they are the new 100%. One box is 100% ${D} ${T} = ${N(100 / T)}%. ${a} ${X} ${N(100 / T)}% = ${N(r)}%.`, { f: pct, u: 5, ok: (v) => v > 0 && v < 100, pic: { kind: "tdia", rows: [[x, a], [y, b], [z, c]] } });
};
/** 6.1.2: a percent of the white part. */
const bm: Maker = (rnd) => {
  const { n, k, q, e } = re(() => { const n = pq(rnd, [3, 4, 5, 10]), k = int(rnd, 1, n - 1), q = pq(rnd, [10, 20, 25, 50, 75]), e = int(rnd, 6, 60); return isI(((n - k) * e * q) / 100) && gcd(n, k) === 1 && k * e !== (n - k) * e && (n - k) * e * q >= 500 && k * 100 / n !== q ? { n, k, q, e } : undefined; }), w = (n - k) * e, r = (w * q) / 100, P = n === 3 ? `${33 * k}\u00a0${k}/3%` : `${(100 * k) / n}%`;
  return xn(rnd, `The blue part of the strip is ${k * e}. Then ${q}% of the white part is colored red. How much is red?`, r, [
    [(k * e * q) / 100, `That is ${q}% of the blue part.`], [(n * e * q) / 100, `That is ${q}% of the whole strip.`], [w, `That is the whole white part. Take ${q}% of it.`], [w - r, "That is the part that stays white."], [e, "That is one part of the strip."], [(e * q) / 100, `The white part has ${n - k} parts.`], [q, `${q}% of a number is not ${q}.`], [r + e, "Calculate the white part once more."], [r - e, "Calculate the white part once more."],
  ], `One part is ${k * e} ${D} ${k} = ${e}. The white part is ${n - k} ${X} ${e} = ${w}. ${q}% of ${w} is ${r}.`, { ...I1, pic: { kind: "pstrip", n, k, pct: P } });
};
/** 6.1.3: a fraction and a percent in one grid. */
const fg: Maker = (rnd) => {
  const { G, p, t, m } = re(() => { const G = pq(rnd, [20, 25, 40, 50, 200]), p = int(rnd, 2, 14) * (G === 25 ? 4 : G === 50 ? 2 : 5), m = pq(rnd, [4, 5, 8, 10, 20]), t = int(rnd, 1, m - 1); return gcd(t, m) === 1 && isI((G * p) / 100) && isI((G * t) / m) && p + (100 * t) / m < 92 && p !== (100 * t) / m ? { G, p, t, m } : undefined; }), q = clean((100 * t) / m), B = clean((G * p) / 100), Q = (G * t) / m, r = clean(G - B - Q);
  return xn(rnd, `A grid has ${G} small squares. ${p}% of it is blue, ${t}/${m} of it is red, and the rest is white. How many squares are white?`, r, [
    [B + Q, "Those are the blue and the red squares."], [G - B, "The red squares are not white."], [G - Q, "The blue squares are not white."], [100 - p - q, `That is the percent. The grid has ${G} squares, not 100.`], [G - p, `${p}% are not ${p} squares.`], [B, "Those are the blue squares."], [Q, "Those are the red squares."], [G - B - t, `${t}/${m} of the grid are ${Q} squares.`], [r + 2, "Count the blue and the red squares once more."], [r - 2, "Count the blue and the red squares once more."],
  ], `Blue: ${p}% of ${G} are ${B} squares. Red: ${t}/${m} of ${G} are ${Q} squares. White: ${G} ${M} ${B} ${M} ${Q} = ${r}.`, I1);
};
/** 6.2.1: in the middle between a percent, a decimal or a fraction. */
const cv: Maker = (rnd) => {
  const W: [string, (v: number) => string][] = [["a fraction", fra], ["a decimal", N], ["a percent", (v) => pct(clean(v * 100))]], { a, b, i, j } = re(() => { const a = int(rnd, 1, 19) * 5, b = int(rnd, 1, 39) * 2.5, [i, j] = shuffled(rnd, [0, 1, 2]); return Math.abs(a - b) >= 15 && (j !== 0 || b % 5 === 0) ? { a, b, i, j } : undefined; }), r = clean((a + b) / 2), A = W[i][1](clean(a / 100)), B = W[j][1](clean(b / 100)), dd = Math.abs(a - b);
  return xn(rnd, `Which percent is exactly in the middle between ${A} and ${B}?`, r, [
    [a + b, "That is the sum. Take half of it."], [dd, "That is the difference of the two numbers."], [dd / 2, `That is how far the middle is from each number.`], [r / 10, "Count the places of the decimal point again."], [r + 5, `Write both as percents: ${N(a)}% and ${N(b)}%.`], [r - 5, `Write both as percents: ${N(a)}% and ${N(b)}%.`], [Math.max(a, b) - 5, "Is it as far from the one number as from the other?"], [Math.min(a, b) + 5, "Is it as far from the one number as from the other?"],
  ], `As percents the numbers are ${N(a)}% and ${N(b)}%. ${N(a)} + ${N(b)} = ${N(a + b)}, and half of it is ${N(r)}. So it is ${N(r)}%.`, { f: pct, u: 2.5 });
};
/** 6.2.2: two groups with their own percents. */
const cw: Maker = (rnd) => {
  const [w, x, y, v] = pq(rnd, [["the visitors of a zoo", "children", "adults", "buy ice cream"], ["the members of a club", "teens", "children", "play chess"], ["the students at a school", "older", "younger", "come by bike"], ["the players on a team", "new", "not new", "train on Sundays"]]), adj = x === "older" || x === "new", nm = w.split(" ")[1], [gx, gy] = adj ? [`${x} ${nm}`, y === "not new" ? `other ${nm}` : `${y} ${nm}`] : [x, y];
  const { t, n, a, b } = re(() => { const n = pq(rnd, [4, 5, 10]), t = int(rnd, 1, n - 1), a = pq(rnd, FIV), b = pq(rnd, FIV); return gcd(t, n) === 1 && n !== 2 * t && a !== b && Math.abs(a - b) > 9 && isI((t * a) / n) && isI(((n - t) * b) / n) ? { t, n, a, b } : undefined; }), P = (100 * t) / n, A = (t * a) / n, B = ((n - t) * b) / n;
  return xn(rnd, `${t}/${n} of ${w} are ${x}, and the others are ${y === "not new" ? "not" : y}. ${a}% of the ${gx} and ${b}% of the ${gy} ${v}. What percent of all ${nm} ${v}?`, A + B, [
    [A, `Those are only the ${gx}.`], [B, `Those are only the ${gy}.`], [a + b, "These are percents of two different groups, so do not add them."], [(a + b) / 2, "The two groups are not equally big."], [((n - t) * a + t * b) / n, `${t}/${n} are the ${gx}, not the ${gy}.`], [Math.abs(a - b), "Do not subtract the two percents."], [A + B + 5, `${d(a)} ${X} ${N(P)}% and ${d(b)} ${X} ${N(100 - P)}%: calculate once more.`], [A + B - 5, `${d(a)} ${X} ${N(P)}% and ${d(b)} ${X} ${N(100 - P)}%: calculate once more.`],
  ], `${t}/${n} is ${N(P)}%. ${d(a)} ${X} ${N(P)} = ${N(A)}, so ${N(A)}% of all are ${gx} who ${v}. ${d(b)} ${X} ${N(100 - P)} = ${N(B)}, so ${N(B)}% are ${gy} who ${v}. ${N(A)} + ${N(B)} = ${N(A + B)}.`, PC);
};
/** 6.3.1: one percent after the other. */
const ov: Maker = (rnd) => {
  const [s, v] = pq(rnd, [["A video", "views"], ["A new app", "users"], ["A website", "readers"]]), { a, b } = re(() => { const a = pq(rnd, [110, 120, 125, 140, 150, 160, 180, 220, 240, 250, 300, 320]), b = pq(rnd, [110, 120, 125, 130, 140, 150, 175, 220, 250, 260, 300, 350]); return a !== b && isI((a * b) / 100) && a + b > 250 ? { a, b } : undefined; }), r = (a * b) / 100;
  return xn(rnd, `On Tuesday ${s.toLowerCase()} has ${a}% of Monday's ${v}. On Wednesday it has ${b}% of Tuesday's ${v}. What percent of Monday's ${v} does it have on Wednesday?`, r, [
    [a + b, `The ${b}% belong to Tuesday's ${v}, so multiply.`], [b, `That is the percent of Tuesday's ${v}.`], [a, "That is Tuesday."], [a + b - 100, `${b}% of a number is more than ${b - 100}% of Monday's ${v}.`], [r + 100, `${N(a / 100)} ${X} ${N(b / 100)} is the whole number already.`], [r - 100, `${N(a / 100)} ${X} ${N(b / 100)}: do not subtract 1.`], [r / 10, "Count the places of the decimal point again."], [r + 10, `Calculate ${N(a / 100)} ${X} ${N(b / 100)} once more.`], [r - 10, `Calculate ${N(a / 100)} ${X} ${N(b / 100)} once more.`],
  ], `${a}% is ${N(a / 100)}, and ${b}% is ${N(b / 100)}. ${N(b / 100)} ${X} ${N(a / 100)} = ${N(r / 100)}, and that is ${N(r)}%.`, PC);
};
/** 6.4.1: estimate what is left. */
const es: Maker = (rnd) => {
  const [w, x, y, z, k] = pq(rnd, [["A school has", "students", "walk", "come by bike", "come by bus"], ["A theater has", "seats", "are red", "are blue", "are green"], ["A library has", "books", "are novels", "are comics", "are picture books"], ["A park has", "trees", "are oaks", "are pines", "are elms"]]), { p, q, H, n, a, b } = re(() => { const [p, q] = pq(rnd, [[25, 50], [50, 25], [10, 50], [20, 50], [25, 25], [40, 50], [30, 50], [50, 10], [20, 30], [10, 40]]), H = int(rnd, 6, 40) * 100, o = () => pq(rnd, [-1, 1]), n = H + o() * int(rnd, 1, 6), a = p + o(), b = q + o(); return isI(((100 - p - q) * H) / 100) && a !== b ? { p, q, H, n, a, b } : undefined; }), l = 100 - p - q, r = (l * H) / 100;
  return xt(rnd, `${w} ${N(n)} ${x}. ${a}% of them ${y}, ${b}% ${z}, and the others ${k}. About how many ${x} ${k}?`, N(r), ([
    [((p + q) * H) / 100, `That is about how many ${x} ${y} or ${z}.`], [(p * H) / 100, `That is about how many ${x} ${y}.`], [(q * H) / 100, `That is about how many ${x} ${z}.`], [((100 - p) * H) / 100, `The ${x} that ${z} are not among the others.`], [((100 - q) * H) / 100, `The ${x} that ${y} are not among the others.`], [r * 2, `About ${l}% are left. Calculate this once more.`], [r / 2, `About ${l}% are left. Calculate this once more.`], [r / 10, "Count the zeros again."], [H, `That is about how many ${x} there are in all.`],
  ] as [number, string][]).filter(([v]) => isI(v) && Math.abs(v - r) > 0.18 * H * (l > 20 ? 0.5 : 0.3)).map(([v, t]): [string, string] => [N(v), t]), `About ${p}% + ${q}% = ${p + q}% are taken, so about ${l}% are left. ${N(n)} is about ${N(H)}, and ${l}% of ${N(H)} is ${N(r)}.`);
};
/** 6.5.1: more first, then a percent of the new number. */
const pn: Maker = (rnd) => {
  const { n, p, q, up } = re(() => { const n = int(rnd, 4, 60) * 20, p = pq(rnd, [5, 10, 15, 20, 30, 35, 40]), q = pq(rnd, [15, 20, 30, 35, 40, 45, 60, 65, 70, 80]), up = rnd() < 0.6, m = n + ((up ? 1 : -1) * n * p) / 100; return p !== q && isI(m) && isI((m * q) / 100) ? { n, p, q, up } : undefined; }), c = (n * p) / 100, m = up ? n + c : n - c, r = (m * q) / 100, w = up ? "increased" : "decreased";
  return xn(rnd, `The number ${N(n)} is ${w} by ${p}%. What is ${q}% of the result?`, r, [
    [(n * q) / 100, `That is ${q}% of ${N(n)}. First the number is ${w}.`], [(c * q) / 100, `That is ${q}% of ${N(c)}. ${up ? "Add" : "Subtract"} first.`], [m, `That is the result. Now take ${q}% of it.`], [((n + (up ? p : -p)) * q) / 100, `${p}% of ${N(n)} is ${N(c)}, not ${p}.`], [((up ? n - c : n + c) * q) / 100, `${up ? "Increased" : "Decreased"} means: the number gets ${up ? "greater" : "smaller"}.`], [(n * (q + (up ? p : -p))) / 100, `The ${q}% belong to the new number, so do not ${up ? "add" : "subtract"} the percents.`], [m - r, "That is the rest."], [r + 10, "Calculate once more, step by step."], [r - 10, "Calculate once more, step by step."],
  ], `${d(p)} ${X} ${N(n)} = ${N(c)}, so the result is ${N(n)} ${up ? "+" : M} ${N(c)} = ${N(m)}. ${d(q)} ${X} ${N(m)} = ${N(r)}.`, I1);
};
/** 6.5.2: two tests together. */
const wp: Maker = (rnd) => {
  const p = who(rnd), { a, n, b, m } = re(() => { const n = int(rnd, 2, 12) * 5, m = int(rnd, 2, 16) * 5, a = int(rnd, Math.ceil(n * 0.3), n - 2), b = int(rnd, Math.ceil(m * 0.3), m - 2); return Math.abs(n - m) >= 10 && isI((100 * (a + b)) / (n + m)) && Math.abs(a / n - b / m) > 0.12 && n + m > 24 ? { a, n, b, m } : undefined; }), r = (100 * (a + b)) / (n + m), [q, t] = pq(rnd, [["questions right", "test"], ["free throws", "game"], ["words right", "test"]]), w = q.replace(" right", "");
  return xn(rnd, `${p} has ${a} of ${n} ${q} in the first ${t}, and ${b} of ${m} in the second one. What percent of all ${w} is that?`, r, [
    [((100 * a) / n + (100 * b) / m) / 2, `The two ${t}s do not have the same number of ${w}.`], [(100 * a) / n, `That is only the first ${t}.`], [(100 * b) / m, `That is only the second ${t}.`], [a + b, `That is a number of ${w}, not a percent.`], [100 - r, "That is the percent of the others."], [(100 * (a + b)) / Math.max(n, m), `Add the ${w} of both ${t}s: ${n} + ${m}.`], [r + 5, `${a + b} ${D} ${n + m}: calculate once more.`], [r - 5, `${a + b} ${D} ${n + m}: calculate once more.`], [n + m - a - b, `Those are the others, and not a percent.`],
  ], `In all it is ${a} + ${b} = ${a + b} of ${n} + ${m} = ${n + m}. ${a + b} ${D} ${n + m} = ${N(r / 100)}, and that is ${N(r)}%.`, { ...PC, ok: (v) => v > 0 && v <= 100 });
};
/** 6.5.3: the rest of the rest. */
const pw: Maker = (rnd) => {
  const [s, x, y, v] = pq(rnd, [["people visit a park", "adults", "children", "ride the train"], ["fans watch a game", "adults", "children", "wear a team shirt"], ["people go to a concert", "teens", "adults", "buy a poster"], ["runners start in a race", "women", "men", "finish in time"]]), { n, p, q } = re(() => { const n = int(rnd, 6, 90) * 20, p = pq(rnd, FIV), q = pq(rnd, FIV), k = (n * (100 - p)) / 100; return p !== q && p + q !== 100 && isI(k) && isI((k * q) / 100) ? { n, p, q } : undefined; }), k = (n * (100 - p)) / 100, r = (k * (100 - q)) / 100;
  return xn(rnd, `${N(n)} ${s}. ${p}% are ${x}, and the others are ${y}. ${q}% of the ${y} ${v}. How many ${y} do not ${v}?`, r, [
    [k - r, `That is how many ${y} ${v}.`], [k, `That is the number of all ${y}.`], [(((n * p) / 100) * (100 - q)) / 100, `${p}% are the ${x}. Use the ${y}.`], [(n * (100 - q)) / 100, `The ${q}% belong to the ${y} only, not to all.`], [(n * Math.abs(100 - p - q)) / 100, `The ${q}% belong to the ${y} only, so do not subtract both percents from 100%.`], [n - (k - r), `Without the ${y} who ${v}, there are the ${x}, too.`], [(n * p) / 100, `That is the number of ${x}.`], [r + 10, "Calculate once more, step by step."], [r - 10, "Calculate once more, step by step."],
  ], `${y[0].toUpperCase() + y.slice(1)}: 100% ${M} ${p}% = ${100 - p}%, and ${d(100 - p)} ${X} ${N(n)} = ${N(k)}. 100% ${M} ${q}% = ${100 - q}% of them do not ${v}: ${d(100 - q)} ${X} ${N(k)} = ${N(r)}.`, I1);
};
/** 6.5.4: two savings accounts. */
const fd: Maker = (rnd) => {
  const [p, q] = re(() => { const l = [who(rnd), who(rnd)]; return l[0] !== l[1] ? l : undefined; }), { A, B, a, b } = re(() => { const A = int(rnd, 6, 60) * 100, B = int(rnd, 6, 60) * 100, a = pq(rnd, [0.5, 1.25, 1.5, 1.75, 2.25, 2.5, 3.5]), b = pq(rnd, [0.5, 1.25, 1.5, 1.75, 2.25, 2.5, 3.5]), x = (A * a) / 100, y = (B * b) / 100; return A !== B && a !== b && isI(x) && isI(y) && x - y >= 4 ? { A, B, a, b } : undefined; }), x = (A * a) / 100, y = (B * b) / 100, r = x - y;
  return xn(rnd, `${p} has ${usd(A)} in a savings account with ${N(a)}% interest a year. ${q} has ${usd(B)} in an account with ${N(b)}%. How much more interest does ${p} get in one year?`, r, [
    [x, `That is the interest of ${p}. Subtract that of ${q}.`], [y, `That is the interest of ${q}.`], [x + y, "How much more: subtract, do not add."], [Math.abs((A - B) * a) / 100, `${q} has ${N(b)}%, not ${N(a)}%.`], [Math.abs((A * b - B * a) / 100), "The two percents are mixed up."], [r * 10, "Count the places of the decimal point again."], [r / 10, "Count the places of the decimal point again."], [Math.abs(A - B), "That is the difference of the two accounts."], [r + 2, "Calculate both once more."], [r - 2, "Calculate both once more."],
  ], `${p}: ${d(a)} ${X} ${N(A)} = ${N(x)} dollars. ${q}: ${d(b)} ${X} ${N(B)} = ${N(y)} dollars. ${N(x)} ${M} ${N(y)} = ${N(r)}.`, US);
};
/** 6.5.5: many things are bought, one is sold. */
const tx: Maker = (rnd) => {
  const [s, t, lo, hi] = pq(rnd, [["A store", "lamps", 12, 45], ["A bike shop", "helmets", 14, 50], ["A shoe store", "pairs of boots", 30, 90], ["A toy store", "board games", 8, 30]] as [string, string, number, number][]), { n, c, p } = re(() => { const n = int(rnd, 4, 30), c = int(rnd, lo, hi), p = pq(rnd, [20, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]); return isI(c * p / 10) && n !== c ? { n, c, p } : undefined; }), m = (c * p) / 100, r = clean(c + m), one = t.replace("pairs", "pair").replace(/(?<!boot)s$/, "");
  return xn(rnd, `${s} buys ${n} ${t} for ${usd(n * c)} in all. The mark-up is ${p}%. For how much is one ${one} sold?`, r, [
    [c, `That is what the store pays for one ${one}. Add the mark-up.`], [m, "That is only the mark-up."], [n * r, `That is the price of all ${n}.`], [c - m, "A mark-up is added, not subtracted."], [c + p, `${p}% is not ${usd(p)}.`], [(n * c * p) / 100, `That is the mark-up for all ${n}.`], [r + 2, "Calculate the mark-up once more."], [r - 2, "Calculate the mark-up once more."], [c + 2 * m, "Add the mark-up only once."],
  ], `One ${one} costs the store ${usd(n * c)} ${D} ${n} = ${usd(c)}. The mark-up is ${d(p)} ${X} ${usd(c)} = ${usd(m)}. The price is ${usd(c)} + ${usd(m)} = ${usd(r)}.`, US);
};
/** 6.5.6: the whole bill, and the money back. */
const sp: Maker = (rnd) => {
  const p = who(rnd), [t, lo, hi] = pq(rnd, [["games", 15, 45], ["shirts", 12, 35], ["books", 8, 25], ["caps", 9, 24]] as [string, number, number][]), { n, c, q, B } = re(() => { const n = int(rnd, 2, 5), c = int(rnd, lo, hi), q = pq(rnd, [10, 15, 20, 25, 30, 35, 40, 45, 60]), y = (n * c * (100 - q)) / 100, B = y < 50 ? 50 : 100; return y < 96 && isI(y * 10) && Math.abs(B - y) > 3 && n * c <= 160 ? { n, c, q, B } : undefined; }), T = n * c, y = clean((T * (100 - q)) / 100), r = clean(B - y), one = t.slice(0, -1);
  return xn(rnd, `${p} buys ${n} ${t} that cost ${usd(c)} each. Today everything is ${q}% off. ${p} pays with a ${usd(B)} bill. How much money does ${p} get back?`, r, [
    [y, `That is what ${p} pays.`], [B - T, "The discount is missing."], [B - (T * q) / 100, `${usd(clean((T * q) / 100))} is the discount, not the price.`], [(T * q) / 100, "That is the discount."], [B - (c * (100 - q)) / 100, `${p} buys ${n} ${t}, not one ${one}.`], [B - (T - q), `${q}% is not ${usd(q)}.`], [r + 1, "Calculate once more, step by step."], [r - 1, "Calculate once more, step by step."], [r + 10, "Calculate once more, step by step."], [r - 10, "Calculate once more, step by step."],
  ], `The ${t} cost ${n} ${X} ${usd(c)} = ${usd(T)}. ${p} pays 100% ${M} ${q}% = ${100 - q}% of it: ${d(100 - q)} ${X} ${usd(T)} = ${usd(y)}. ${usd(B)} ${M} ${usd(y)} = ${usd(r)}.`, US);
};
/** 6.6.1: another percent of the same number. */
const tp: Maker = (rnd) => {
  const { n, p, q } = re(() => { const n = int(rnd, 4, 90) * 10, p = pq(rnd, FIV), q = pq(rnd, FIV); return Math.abs(p - q) >= 10 && p + q !== 100 && isI((n * p) / 100) && isI((n * q) / 100) ? { n, p, q } : undefined; }), a = (n * p) / 100, r = (n * q) / 100;
  return xn(rnd, `${p}% of a number is ${a}. What is ${q}% of the same number?`, r, [
    [n, `That is the whole number. Take ${q}% of it.`], [(a * q) / 100, `That is ${q}% of ${a}. Find the whole number first.`], [n - a, "That is the rest of the number."], [a + q - p, `${Math.abs(q - p)}% more or less is not ${Math.abs(q - p)}.`], [n - r, `That is ${100 - q}% of the number.`], [(n * (p + q)) / 100, `That is ${p + q}% of the number.`], [(n * (q + 5)) / 100, `That is ${q + 5}% of the number.`], [(n * (q - 5)) / 100, `That is ${q - 5}% of the number.`], [(a * p) / q, `Divide ${a} by ${d(p)}, and multiply by ${d(q)}.`],
  ], `The number: ${a} ${D} ${d(p)} = ${n}. ${q}% of it: ${d(q)} ${X} ${n} = ${r}.`, I1);
};
/** 6.6.1, easy: which calculation finds the whole? */
const tpE: Maker = (rnd) => {
  const { p, n } = part(rnd, FIV, 40, 800, 5), a = (p * n) / 100, x = `${N(a)} ${D} ${d(p)}`;
  return tt(rnd, "easy", `${N(a)} is ${p}% of a number. Which calculation finds the number?`, x, [
    [`${N(a)} ${X} ${d(p)}`, `That is ${p}% of ${N(a)}. The number is greater than ${N(a)}.`], [`${d(p)} ${D} ${N(a)}`, `Divide the part by the percent, not the other way around.`], ...(p === 50 ? [] : [[`${N(a)} ${D} ${d(100 - p)}`, `${N(a)} is ${p}%, not ${100 - p}%.`] as [string, string]]), [`${N(a)} ${X} ${d(100 - p)}`, `That takes a part of ${N(a)}. The number is greater.`], [`${N(a)} + ${p}`, `${p}% is not ${p}.`],
  ], `The number times ${d(p)} is ${N(a)}. Undo it: ${x} = ${N(n)}.`);
};
/** 6.6.1, medium: the tax, the tip or the commission is known. */
const tpM: Maker = (rnd) => {
  const p = who(rnd), { f, c, lo, hi, st, q, w } = pq(rnd, [{ f: "sales tax", c: [4, 5, 6, 8], lo: 20, hi: 400, st: 5, q: "What is the price without the tax?", w: "the price" }, { f: "tip", c: [15, 20, 25], lo: 20, hi: 160, st: 4, q: "How much is the bill without the tip?", w: "the bill" }, { f: "commission", c: [3, 4, 5, 6, 8], lo: 200, hi: 4000, st: 50, q: "How much are the sales?", w: "the sales" }]), { n, k } = re(() => { const k = pq(rnd, c), n = int(rnd, lo / st, hi / st) * st; return isI(n * k) && n !== 100 ? { n, k } : undefined; }), a = clean((n * k) / 100);
  const s = f === "sales tax" ? `The sales tax is ${k}%, and ${p} pays ${usd(a)} of tax.` : f === "tip" ? `${p} leaves a tip of ${k}%. That is ${usd(a)}.` : `${p} gets a commission of ${k}% of all sales. Today that is ${usd(a)}.`;
  return qn(rnd, "medium", `${s} ${q}`, n, [
    [n + a, `That is ${w} with ${usd(a)} more.`], [n - a, `${usd(a)} is not a part that is taken away.`], [clean((a * k) / 100), `That is ${k}% of ${usd(a)}. ${w[0].toUpperCase() + w.slice(1)} must be greater.`], [a * k, `Divide ${usd(a)} by ${d(k)}, do not multiply.`], [n * 10, "Count the places of the decimal point again."], [n / 10, "Count the places of the decimal point again."], [a * 100, `That would be right for 1%.`], [n + st * 2, `${d(k)} ${X} this number is more than ${usd(a)}.`], [n - st * 2, `${d(k)} ${X} this number is less than ${usd(a)}.`],
  ], `${usd(a)} is ${k}% of ${w}: ${usd(a)} ${D} ${d(k)} = ${usd(n)}.`, { f: usd, u: st });
};
/** 6.6.2: only the difference of two years is known. */
const sm: Maker = (rnd) => {
  const [w, v] = pq(rnd, [["A club", "members"], ["A zoo", "animals"], ["A library", "visitors a day"], ["A choir", "singers"]]), { a, b, e } = re(() => { const a = int(rnd, 2, 5), b = int(rnd, a + 1, 9), e = int(rnd, 4, 30); return gcd(a, b) === 1 && isI((100 * b) / a) && b < 3 * a && b - a > 0 && (b - a > 1 || e > 8) ? { a, b, e } : undefined; }), P = (100 * b) / a, k = b - a, dd = k * e, now = rnd() < 0.6, r = (now ? b : a) * e;
  return xn(rnd, `${w} has ${P}% of last year's ${v.split(" ")[0]} now. That is ${dd} more than last year. How many ${v} ${now ? "does it have now" : "did it have last year"}?`, r, [
    [(now ? a : b) * e, `That is the number of ${now ? "last" : "this"} year.`], [e, "That is one box."], [(a + b) * e, "Those are both years together."], [(now ? b : a) * dd, k > 1 ? `${dd} is ${k} boxes, not one box.` : "Calculate once more."], [dd, "That is only the difference."], [r + e, `Count the boxes of ${now ? "this" : "last"} year again.`], [r - e, `Count the boxes of ${now ? "this" : "last"} year again.`], [(dd * 100) / P, `${dd} is the difference, not the number of this year.`],
  ], `This year has ${b} ${M} ${a} = ${k} more box${k > 1 ? "es" : ""}, and that is ${dd}. One box is ${dd} ${D} ${k} = ${e}. ${now ? "This" : "Last"} year: ${now ? b : a} ${X} ${e} = ${r}.`, { ...I1, u: e, pic: { kind: "tdia", rows: [["Last year", a], ["This year", b]] } });
};
/** 6.6.3: a discount and a tax. */
const op: Maker = (rnd) => {
  const p = who(rnd), [t, lo, hi] = pq(rnd, [["tent", 60, 400], ["bike", 120, 600], ["desk", 80, 400], ["guitar", 80, 500], ["jacket", 40, 160]] as [string, number, number][]), { n, q, k } = re(() => { const n = int(rnd, lo / 20, hi / 20) * 20, q = pq(rnd, [10, 20, 25, 30, 40, 50, 60]), k = pq(rnd, [4, 5, 6, 8, 10]), s = (n * (100 - q)) / 100; return isI(s) && isI(s * (100 + k) / 10) ? { n, q, k } : undefined; }), s = (n * (100 - q)) / 100, T = clean((s * (100 + k)) / 100);
  return xn(rnd, `A ${t} is ${q}% off. With ${k}% sales tax on the sale price, ${p} pays ${usd(T)}. What was the regular price without tax?`, n, [
    [s, "That is the sale price without tax. Undo the discount, too."], [(T * 100) / (100 - q), "Undo the tax first."], [T + (T * q) / 100, `The ${q}% belong to the regular price, not to ${usd(T)}.`], [s + (s * q) / 100, `The ${q}% belong to the regular price, not to the sale price.`], [q === 50 ? s : (s * 100) / q, `${usd(s)} is ${100 - q}% of the regular price, not ${q}%.`], [clean(T + q - k), "Percents are not dollars."], [n + 20, "Go forward once more: take the discount, and then add the tax."], [n - 20, "Go forward once more: take the discount, and then add the tax."], [(T * 100) / (100 - q + k), `The tax belongs to the sale price, so do not subtract ${k}% from ${q}%.`],
  ], `${usd(T)} is ${100 + k}% of the sale price: ${usd(T)} ${D} ${N((100 + k) / 100)} = ${usd(s)}. That is ${100 - q}% of the regular price: ${usd(s)} ${D} ${d(100 - q)} = ${usd(n)}.`, { f: usd, u: 5 });
};
/** 6.5.2, medium: which pair is exactly this percent? */
const wpM: Maker = (rnd) => {
  const { p, l } = re(() => { const p = pq(rnd, FIV), ws = shuffled(rnd, [20, 25, 30, 40, 60, 80, 120, 140, 160, 180]).slice(0, 4), l = ws.map((w, i) => { const q = i ? p + [0, 10, -5, 5][i] : p; return { w, q, a: (w * q) / 100 }; }); return l.every((z) => isI(z.a) && z.q > 0 && z.q < 100 && z.a !== p) ? { p, l } : undefined; }), t = (z: { a: number; w: number }) => `${z.a} of ${z.w}`, g = (z: { a: number; w: number; q: number }) => `${z.a} ${D} ${z.w} = ${d(z.q)}, and that is ${z.q}%.`;
  return tt(rnd, "medium", `Which of these is exactly ${p}%?`, t(l[0]), [...l.slice(1).map((z): [string, string] => [t(z), g(z)]), [`${p} of 120`, `${p}% means ${p} of 100, not of 120.`]], g(l[0]));
};
type Thirds = NonNullable<GkChapter["third"]>;
export const EXTRA6 = { ip, bm, fg, cv, cw, ov, es, pn, wp, pw, fd, tx, sp, tp, sm, op };
export const THIRD6: Partial<Record<keyof typeof EXTRA6, Thirds>> = { wp: { medium: wpM }, tp: { easy: tpE, medium: tpM } };
