// Grade 5 Topic 13: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra13.ts works every answer out again.
import { cap, int, pick, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import { bq, type Maker, tt, wn } from "./build";
import { cm, D, D3, form, re, type TCand, who, X } from "./shared";
import { AS, calc, how, isN, M, MD, mk, places, run, rv, show, SW, tk, val } from "./expr13";

const L = "extra" as const, M1 = "medium" as const, H1 = "hard" as const;
const $ = (n: number) => `$${cm(n)}`;

// ======================= the extra hard questions =======================
/** 13.1.1: a number is missing on the other side of the equal sign. */
const same: Maker = (rnd) => {
  const { a, b, c, d, e, x, v, plus } = re(() => { const plus = rnd() < 0.5, a = int(rnd, 12, 60), b = int(rnd, 3, 9), c = int(rnd, 3, 9), v = a + b * c, e = int(rnd, 3, 9), x = int(rnd, 3, 12), d = plus ? v - x * e : v + x * e; return d > 9 && d < 150 && new Set([a, b, c, d, e, x]).size === 6 ? { a, b, c, d, e, x, v, plus } : undefined; }), o = plus ? "+" : M, left = `${a} + ${b} ${X} ${c}`, bad = (a + b) * c;
  return wn(rnd, L, `${left} = ${d} ${o} ___ ${X} ${e}. ${form(rnd, "Both sides have the same value. What number goes in the blank?", "Which number makes both sides equal?")}`, x, [
    [x * e, `That is the whole product. Divide it by ${e}.`], [Math.round(Math.abs(d - bad) / e), `On the left, ${b} ${X} ${c} comes first.`], [v, `That is the value of the left side.`], [Math.abs(v - d) + e, `The product is ${Math.abs(v - d)}. Do not add ${e}: divide by ${e}.`], [Math.round(v / e), `The right side has ${d} in it, too.`], [Math.abs(x * e - e) || 1, `The blank is multiplied by ${e}. So divide by ${e}, do not subtract.`],
  ], `The left side is ${a} + ${b * c} = ${v}. So ___ ${X} ${e} must be ${plus ? `${v} ${M} ${d}` : `${d} ${M} ${v}`} = ${x * e}, and ${x * e} ${D} ${e} = ${x}.`, { u: 1 });
};
/** 13.1.2: find the number from a wrong answer, then work it out right. */
const back: Maker = (rnd) => {
  const P = who(rnd), { a, b, c, minus, bad, x, r } = re(() => { const minus = rnd() < 0.4, a = int(rnd, 12, 60), b = int(rnd, 3, 12), c = int(rnd, 3, 8), x = b, bad = (minus ? a - x : a + x) * c, r = minus ? a - x * c : a + x * c; return r > 4 && new Set([a, b, c]).size === 3 ? { a, b, c, minus, bad, x, r } : undefined; }), o = minus ? M : "+";
  void b;
  return wn(rnd, L, `${P} works out ${a} ${o} ___ ${X} ${c}, but only goes from left to right, and gets ${cm(bad)}. ${form(rnd, "What is the right value?", "What should the answer be?")}`, r, [
    [x, "That is the number in the blank. Now work out the right value."], [bad, `That is ${P}'s wrong answer.`], [bad / c, `That is ${P}'s first step, ${a} ${o} ${x}.`], [x * c, `That is only ${x} ${X} ${c}.`], [minus ? a + x * c : Math.abs(a - x * c), `The sign before the blank is ${o}.`], [bad - r, `That is how far off ${P}'s answer is.`], [bad - a, `Do not subtract ${a} from a wrong answer. Find the blank first.`],
  ], `From left to right: ${cm(bad)} ${D} ${c} = ${bad / c}, so the blank is ${minus ? `${a} ${M} ${bad / c}` : `${bad / c} ${M} ${a}`} = ${x}. Right: ${x} ${X} ${c} = ${x * c}, and ${a} ${o} ${x * c} = ${r}.`, { u: 1 });
};
/** 13.1.3: the greatest value with one pair of parentheses. */
const most: Maker = (rnd) => {
  const { e, v, l } = re(() => { const e = mk(rnd, [`a ${X} b + c ${X} d`, `A ${M} b + c ${X} d`, `a + b ${X} c + d`, `a ${X} b + C ${M} d`, `A ${M} b ${X} c + d`, `a + b ${X} c ${M} d`, `a ${X} B ${M} c + d`], () => true, 5, 300), l = places(e).map((p) => ({ e: p.e, v: rv(p.e) })).filter((p) => Number.isInteger(p.v) && p.v > 0).sort((x, y) => y.v - x.v), v = l[0]?.v; return l.length > 3 && v > val(e) && l[1].v < v && v < 2000 ? { e, v, l } : undefined; }), n = tk(e).filter(isN).map((x) => Number(x.replace(/,/g, "")));
  return wn(rnd, L, form(rnd, `You may put one pair of parentheses anywhere into ${e}. What is the greatest value you can get?`, `${who(rnd)} puts one pair of parentheses into ${e}, so that the value gets as great as it can. What is this value?`), v, [
    [val(e), "That is the value without any new parentheses, or with parentheses that change nothing."], ...[...new Set(l.slice(1).map((p) => p.v))].filter((x) => x !== val(e)).map((x): [number, string] => [x, `That is ${l.find((p) => p.v === x)!.e}. There is a greater value.`]), [n.reduce((a, b) => a + b, 0), "That only adds all the numbers."], [v + n[0], "Work out each place once more. No pair of parentheses gives this value."], [v + 2 * n[n.length - 1], "No pair of parentheses gives this value. Check each step."],
  ], `The best place is ${l[0].e}. ${how(l[0].e)}`, { u: v >= 100 ? 10 : 1 });
};
/** 13.2.1: a number described by another one. */
const two: Maker = (rnd) => {
  const d = (x: number) => D3(Math.round(x * 1000)), { w, m, b, c, up } = re(() => { const [w, m] = pick(rnd, [["half", 2], ["one third", 3], ["one fourth", 4], ["one fifth", 5]] as [string, number][]), q = int(rnd, 31, 190) / 10, c = int(rnd, 12, 89) / 10, up = rnd() < 0.5; return q - c > 1 && (q * 10) % 10 && (c * 10) % 10 && Math.abs(q - 2 * c) > 0.3 ? { w, m, b: Math.round(q * m * 10) / 10, c, up } : undefined; }), q = b / m, r = up ? q + c : q - c, near = (k: number): [number, string] => [r + k, `That is ${Math.abs(k)} too ${k > 0 ? "much" : "little"}: check your work.`];
  return bq(rnd, L, `Number A is ${w} of ${d(b)}. Number B is ${d(c)} ${up ? "more" : "less"} than number A. What is number B?`, r, d, [
    [q, "That is number A."], [up ? q - c : q + c, `"${cap(up ? "more" : "less")} than" means ${up ? "add" : "subtract"}.`], [up ? b + c : b - c, `Number A is only ${w} of ${d(b)}.`], [b * m + (up ? c : -c), `"${cap(w)} of" means divide by ${m}, not multiply.`], [r * 10, "The decimal point is one place too far right."], [r / 10, "The decimal point is one place too far left."],
  ], `A: ${d(b)} ${D} ${m} = ${d(q)}. B: ${d(q)} ${up ? "+" : M} ${d(c)} = ${d(r)}.`, near);
};
/** 13.2.2: from the value back to a number. */
const which: Maker = (rnd) => {
  const { k, a, x, plus, v } = re(() => { const k = int(rnd, 3, 9), plus = rnd() < 0.5, x = int(rnd, 6, 40), a = int(rnd, 5, 40), v = k * (plus ? a + x : x - a); return v > 11 && a !== x && a !== k && x - a !== a ? { k, a, x, plus, v } : undefined; }), g = v / k;
  return wn(rnd, L, plus ? `${k} times the sum of ${a} and a number is ${cm(v)}. ${form(rnd, "What is the number?", "Which number is it?")}` : `You subtract ${a} from a number. Then you multiply the difference by ${k} and get ${cm(v)}. ${form(rnd, "What is the number?", "Which number did you start with?")}`, x, [
    [g, `That is the ${plus ? "sum" : "difference"}. Go one more step back.`], [plus ? g + a : Math.abs(g - a), plus ? `${a} was added. To go back, subtract it.` : `${a} was subtracted. To go back, add it.`], [Math.abs(v - k * k) + 1, `To undo "times ${k}", divide by ${k}.`], [plus ? Math.round((v - a) / k) : Math.round((v + a) / k), `Undo the last step first: divide by ${k}.`], [plus ? v - a : v + a, `Divide by ${k}, too.`],
  ], `${cm(v)} ${D} ${k} = ${g}, and ${plus ? `${g} ${M} ${a}` : `${g} + ${a}`} = ${x}.`, { u: 1 });
};
/** 13.2.3: two sums that are multiplied, and something taken off. */
const story: Maker = (rnd) => {
  const [t, a, b, c, d, f] = re(() => { const t = int(rnd, 0, 3), a = int(rnd, 11, 18), b = int(rnd, 7, 17), c = int(rnd, 3, 12), d = int(rnd, 2, 9), f = 5 * int(rnd, 3, 16); return new Set([a, b, c, d, f]).size === 5 && f < (a + b) * (c + d) / 2 ? [t, a, b, c, d, f] : undefined; });
  const S = [`A class has ${a} girls and ${b} boys. The bus costs ${$(c)} and the lunch ${$(d)} for each child. The school pays ${$(f)} of all this. Which expression gives the dollars that the families pay?`, `A farm has ${a} brown hens and ${b} white hens. In one week each hen lays ${c} eggs, and the next week ${d} eggs. ${f} eggs are sold. Which expression gives the number of eggs that are left?`, `${who(rnd)} reads ${a} pages every morning and ${b} pages every evening, for ${c} days in May and ${d} days in June. ${f} of these pages are comics. Which expression gives the number of the other pages?`, `A shop sells ${a} small kites and ${b} big kites. Each kite gets ${c} red ribbons and ${d} blue ribbons. ${f} ribbons are there already. Which expression gives the number of ribbons that must be bought?`][t], e = `(${a} + ${b}) ${X} (${c} + ${d}) ${M} ${f}`;
  const w: TCand[] = [[`${a} + ${b} ${X} (${c} + ${d}) ${M} ${f}`, `Without parentheses, only ${b} is multiplied.`], [`(${a} + ${b}) ${X} ${c} + ${d} ${M} ${f}`, `Then ${d} is added only once.`], [`(${a} + ${b}) ${X} (${c} + ${d} ${M} ${f})`, `${f} is taken away once from everything, not each time.`], [`(${a} + ${b}) ${X} (${c} + ${d}) + ${f}`, `${f} must be taken away, not added.`], [`(${a} + ${b}) + (${c} + ${d}) ${M} ${f}`, "The two sums must be multiplied."]];
  return tt(rnd, L, S, e, w.filter(([o]) => rv(o) !== rv(e)), `Both sums come first, then ${X}. At the end, ${f} is taken away.`);
};
/** 13.3.1: the same hidden group on both sides. */
const group: Maker = (rnd) => {
  const { m, n, a, x, d } = re(() => { const n = int(rnd, 2, 7), m = n + int(rnd, 2, 6), a = int(rnd, 12, 90), x = int(rnd, 12, 90), d = (m - n) * (a + x); return a !== x && m < 13 ? { m, n, a, x, d } : undefined; }), g = a + x, P = who(rnd), k = m - n;
  return wn(rnd, L, `The same number is in both blanks: A = ${m} ${X} (___ + ${a}) and B = ${n} ${X} (___ + ${a}). A is ${cm(d)} greater than B. ${form(rnd, "Which number is in the blanks?", `Which number did ${P} write in the blanks?`)}`, x, [
    [g, `That is the whole group ___ + ${a}. Subtract ${a}.`], [Math.round(d / m) - a > 0 ? Math.round(d / m) - a : Math.round(d / m), `A has ${k} groups more than B, not ${m}.`], [g + a, `${a} was added to the blank. Subtract it.`], [d, `That is the difference between A and B.`], [Math.round(d / (m + n)), `The difference is ${m} ${M} ${n} groups, not ${m} + ${n}.`], [Math.round((d - a) / k), `First find the whole group: divide by ${k}. Then subtract ${a}.`],
  ], `A has ${m} ${M} ${n} = ${k} groups more. One group is ${cm(d)} ${D} ${k} = ${g}, and ${g} ${M} ${a} = ${x}.`, { u: 1 });
};
/** 13.4.1: from the change back to one price. */
const price: Maker = (rnd) => {
  const { n, p, k, x, bill, ch } = re(() => { const n = int(rnd, 2, 6), p = int(rnd, 9, 28), k = int(rnd, 3, 8), x = int(rnd, 4, 17), T = n * p + k * x, bill = pick(rnd, [100, 150, 200]), ch = bill - T; return x < p && n !== k && ch > 2 && ch < 40 ? { n, p, k, x, bill, ch } : undefined; }), P = who(rnd), [A, B] = pick(rnd, [["adult tickets for the zoo", "child tickets"], ["big pizzas", "small pizzas"], ["books", "puzzles"], ["T-shirts", "caps"]]), one_ = B.replace(/s$/, "");
  return wn(rnd, L, `${P} buys ${n} ${A} for ${$(p)} each and ${k} ${B}. ${P} pays with ${$(bill)} and gets ${$(ch)} back. ${form(rnd, `What does one ${one_} cost?`, `What is the price of one ${one_}?`)}`, x, [
    [k * x, `That is the price of all ${k} ${B}.`], [Math.round((bill - n * p) / k), `${$(ch)} came back. So not all of the ${$(bill)} were spent.`], [Math.round((bill - ch) / k), `The ${A} cost something, too.`], [Math.round((bill - ch - p) / k), `There are ${n} ${A}, not 1.`], [Math.round((bill - ch) / (n + k)), `The ${A} and the ${B} do not have the same price.`], [bill - ch, "That is everything together."],
  ], `Everything costs ${bill} ${M} ${ch} = ${bill - ch}. The ${A}: ${n} ${X} ${p} = ${n * p}. Left for the ${B}: ${bill - ch} ${M} ${n * p} = ${k * x}, and ${k * x} ${D} ${k} = ${x}.`, { f: $, u: 1 });
};
/** 13.4.2: two numbers of the story change. */
const change: Maker = (rnd) => {
  const { a, b, c, p, q, r } = re(() => { const c = int(rnd, 4, 9), a = int(rnd, 14, 60), b = int(rnd, 14, 60), p = int(rnd, 4, 30), q = int(rnd, 1, 4), r = (a + b + p) / (c + q); return (a + b) % c === 0 && Number.isInteger(r) && r > 4 && a !== b && r !== (a + b) / c ? { a, b, c, p, q, r } : undefined; }), [s, g, h, big, one_] = pick(rnd, [["children", "girls", "boys", "tables", "table"], ["eggs", "white eggs", "brown eggs", "boxes", "box"], ["flowers", "tulips", "roses", "vases", "vase"], ["apples", "red apples", "green apples", "bags", "bag"]]);
  return wn(rnd, L, `(${a} + ${b}) ${D} ${c} is the number of ${big} for ${a} ${g} and ${b} ${h}, with ${c} ${s} ${s === "children" ? "at" : "in"} each ${one_}. Now there are ${p} more ${s}, and ${q} more ${q > 1 ? "go" : "goes"} ${s === "children" ? "to" : "into"} each ${one_}. ${form(rnd, `How many ${big} are needed now?`, `What is the number of ${big} now?`)}`, r, [
    [(a + b) / c, `That is the number of ${big} before.`], [Math.round((a + b + p) / c), `Each ${one_} has ${c} + ${q} ${s} now.`], [Math.round((a + b) / (c + q)), `The ${p} new ${s} are missing.`], [Math.round((a + b + p) / q), `Each ${one_} has ${c} + ${q} ${s} now, not ${q}.`], [a + b + p, `That is the number of ${s}.`], [(a + b) / c + p + q, `The new numbers do not count ${big}. Change them in the expression.`],
  ], `The new expression is (${a} + ${b} + ${p}) ${D} (${c} + ${q}) = ${a + b + p} ${D} ${c + q} = ${r}.`, { u: 1 });
};
/** 13.4.3: big numbers, and the last bus is not full. */
const buses: Maker = (rnd) => {
  const { a, b, c, d, n, q } = re(() => { const a = int(rnd, 12, 28), b = int(rnd, 124, 385), c = int(rnd, 312, 1950), d = pick(rnd, [45, 48, 52, 54, 36, 32]), n = a * b - c, q = Math.ceil(n / d); return n % d && n > 2000 ? { a, b, c, d, n, q } : undefined; });
  return wn(rnd, L, `A stadium has ${a} blocks of ${b} seats. Today ${cm(c)} seats are empty. After the game, all the fans leave in buses for ${d} people. ${form(rnd, "How many buses are needed?", "What is the least number of buses for all of them?")}`, q, [
    [q - 1, `${q - 1} buses take only ${cm((q - 1) * d)} fans.`], [q + 1, `${q} buses are enough.`], [Math.ceil((a * b) / d), `${cm(c)} seats are empty. Subtract them first.`], [n, "That is the number of fans, not of buses."], [Math.ceil((a * b + c) / d), "The empty seats must be subtracted, not added."], [Math.ceil(c / d), "That counts the empty seats."], [n % d, "That is how many fans are in the last bus."],
  ], `${a} ${X} ${b} = ${cm(a * b)}, and ${cm(a * b)} ${M} ${cm(c)} = ${cm(n)} fans. ${q - 1} buses take ${cm((q - 1) * d)}, and ${q} buses take ${cm(q * d)}.`, { u: 1 });
};
export const EXTRA13 = { "13.1.1": same, "13.1.2": back, "13.1.3": most, "13.2.1": two, "13.2.2": which, "13.2.3": story, "13.3.1": group, "13.4.1": price, "13.4.2": change, "13.4.3": buses };

// ======================= the levels' own third questions =======================
/** left to right is right only here */
const lucky: Maker = (rnd) => {
  const ok = mk(rnd, [`a ${X} b + c ${M} d`, `A ${D} b ${X} c + d`, `a ${X} b ${M} c + d`, `A + b ${M} c + d`, `A ${D} b + C ${M} d`, `a ${X} B ${D} c + d`], () => true, 5, 200);
  const bad = sh(rnd, [`A + b ${X} c ${M} d`, `A ${M} b ${X} c + d`, `a ${X} b + c ${X} d`, `A + B ${D} c + d`, `A ${M} B ${D} c ${M} d`, `A + b + c ${X} d`]).slice(0, 3).map((t) => mk(rnd, [t], (e) => { const r = run(e, "l2r", false); return !!r && r.v !== val(e); }, 5, 200)), says = (e: string): TCand => { const s = run(e)!.s[0].split(" = ")[0]; return [e, `Here ${s} comes first, not the left step.`]; };
  return tt(rnd, M1, form(rnd, "In which expression can you work only from left to right and still get the right value?", "Which expression has the right value when you simply go from left to right?"), ok, bad.map(says), `Here ${run(ok)!.s.length > 1 ? "every" : "the"} ${X} or ${D} stands before every + and ${M}.`);
};
/** one sign was read wrong; all the steps are right */
const misread: Maker = (rnd) => {
  const nm: Record<string, string> = { "+": "+", [M]: M, [X]: X, [D]: D };
  const { e, o, p, l } = re(() => { const e = mk(rnd, [`A + b ${X} c ${M} d`, `A ${M} b ${X} c + d`, `a ${X} b + c ${M} d`, `A + B ${D} c ${M} d`, `A ${M} B ${D} c + d`], () => true, 5, 200), t = tk(e), l = t.flatMap((o, i) => (AS.includes(o) || MD.includes(o) ? ["+", M, X, D].filter((p) => p !== o).map((p) => ({ o, p, v: rv(show(t.map((x, j) => (j === i ? p : x)))) })) : [])).filter((x) => Number.isInteger(x.v) && x.v > 0 && x.v < 400), r = pick(rnd, l.filter((x) => x.p !== SW[x.o] || rnd() < 0.5)); return r && l.filter((x) => x.v === r.v).length === 1 && r.v !== val(e) && l.length > 3 ? { e, ...r, l } : undefined; }), P = who(rnd), say = (o: string, p: string) => `${nm[o]} read as ${nm[p]}`, got = l.find((x) => x.o === o && x.p === p)!.v;
  return tt(rnd, H1, `${P} works out ${e} and gets ${got}. All the steps are in the right order, but ${P} read one sign wrong. Which one?`, say(o, p), l.filter((x) => x.o !== o || x.p !== p).map((x): TCand => [say(x.o, x.p), `Then the answer would be ${cm(x.v)}, not ${got}.`]), `With this sign the value is ${got}. The right value is ${val(e)}.`);
};
/** multiplying a group: each number in it */
const share: Maker = (rnd) => {
  const a = int(rnd, 3, 12), [b, c] = re(() => { const b = int(rnd, 11, 60), c = int(rnd, 2, 40); return b > c && b !== a && c !== a ? [b, c] : undefined; }), o = pick(rnd, ["+", M]), e = `${a} ${X} (${b} ${o} ${c})`, r = `${a} ${X} ${b} ${o} ${a} ${X} ${c}`, v = rv(e);
  const w: TCand[] = ([[`${a} ${X} ${b} ${o} ${c}`, `Only ${b} is multiplied by ${a} here.`], [`${a} + (${b} ${o} ${c})`, `${a} is added here. It must be multiplied.`], [`${a} ${X} ${b} ${X} ${c}`, `The sign between ${b} and ${c} is ${o}.`], [`${a} ${X} ${b} ${o === "+" ? M : "+"} ${a} ${X} ${c}`, `The sign in the parentheses is ${o}.`], [`${b} ${o} ${a} ${X} ${c}`, `Only ${c} is multiplied by ${a} here.`]] as TCand[]).filter(([x]) => rv(x) !== v);
  return tt(rnd, M1, form(rnd, `Which expression has the same value as ${e}?`, `The parentheses in ${e} are taken away. Which expression still has the same value?`), r, w, `Both are ${cm(v)}: ${a} ${X} a group multiplies every number in the group.`);
};
/** two amounts around the same product */
const apart: Maker = (rnd) => {
  const [k, a, b, p, q] = re(() => { const l = [int(rnd, 3, 12), int(rnd, 103, 480), int(rnd, 17, 98), int(rnd, 6, 60), int(rnd, 6, 60)]; return l[3] !== l[4] && l[1] % 10 && l[2] % 10 ? l : undefined; }), o = pick(rnd, ["+", M]), G = `${k} ${X} (${a} ${o} ${b})`, up = rnd() < 0.55, r = up ? p + q : Math.abs(p - q), [hi, lo] = up ? [`${G} + ${p}`, `${G} ${M} ${q}`] : [`${G} + ${Math.max(p, q)}`, `${G} + ${Math.min(p, q)}`], V = calc(a, o, b) * k;
  return wn(rnd, H1, `Do not calculate the products. How much greater is ${hi} than ${lo}?`, r, [
    [up ? Math.abs(p - q) : p + q, up ? `One is ${p} above the product, and the other one is ${q} below it.` : "Both are above the product. Find the difference."], [k * r, `The product ${G} is the same in both. Do not multiply by ${k} again.`], [Math.max(p, q), "Look at both expressions, not only at one."], [Math.min(p, q), "Look at both expressions, not only at one."], [V, "That is the product. It is the same in both."],
  ], `${G} is in both. ${up ? `One is ${p} more, and the other one is ${q} less: ${p} + ${q}` : `One is ${Math.max(p, q)} more, and the other one is ${Math.min(p, q)} more: ${Math.max(p, q)} ${M} ${Math.min(p, q)}`} = ${r}.`, { u: 1 });
};
export const THIRD13: Partial<Record<keyof typeof EXTRA13, Thirds>> = { "13.1.2": { medium: lucky, hard: misread }, "13.1.3": { medium: share }, "13.3.1": { hard: apart } };
