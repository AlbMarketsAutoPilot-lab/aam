// Grade 5 Topic 10: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra10.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Thirds } from "../gk/shared";
import type { Question } from "../course";
import { type Maker, sys, tt, wn } from "./build";
import { amt, cnt, cols, FH, fHow, FL, fc, fN_, fpic, type Fp, fplot, freqPic, FT, fT, grp, hits, kAt, LH, listF, listW, LP, N, of, small5, sum, T, tab, tSrc, V, vals } from "./data10";
import { fq } from "./frac07";
import { add, den, K, mul, type R, type RC, S, sub, v, whole } from "./frac08";
import { D, form, re, type TCand, who, X } from "./shared";

const L = "extra" as const;
type Lv = Question["level"];
const f2 = (rnd: Rnd, level: Lv, q: string, a: R, c: RC[], why: string, extra: Partial<Question> = {}) => fq(rnd, level, q, a, c, why, extra, S);
const at2 = (P: { from: number; xs: number[] }, n: number) => P.xs[n - P.from] ?? 0;
const times = (n: number) => (n === 1 ? "1 time" : `${n} times`);

// ======================= the extra hard questions =======================
/** 10.1.1: k things are taken out of every group with more than t. */
const wh: Maker = (rnd) => {
  const k = int(rnd, 1, 3), ok = (P: { from: number; xs: number[] }) => vals(P).filter((x) => x > k && cnt(P, "more than", x) > 1 && cnt(P, "more than", x) < N(P) - 1);
  const { g, P, head, ex } = LP(rnd, undefined, (P) => ok(P).length > 0), t = pick(rnd, ok(P)), c = cnt(P, "more than", t), r = T(P) - k * c, Q = who(rnd), c2 = cnt(P, "at least", t);
  return wn(rnd, L, g.e === "game" ? `${head} In every game with more than ${t} goals, ${k} of the goals ${k > 1 ? "were" : "was"} made by ${Q}. How many goals were made by the others in all the games together?` : `${head} ${Q} takes ${k} ${k > 1 ? g.os : g.o} from every ${g.e} with more than ${t} ${g.os}. How many ${g.os} are left ${g.in} all the ${g.es} together?`, r, [
    [T(P), `That is the number of all the ${g.os}. ${k * c} of them must be taken away.`], [T(P) - k * c2, `"More than ${t}" does not count ${t} itself.`], [T(P) - k, `That takes ${k} away only once. There are ${c} such ${g.es}.`], [T(P) - k * N(P), `Not every ${g.e} has more than ${t} ${g.os}.`], [k * c, "That is what is taken away."], [N(P), `That is the number of ${g.es}.`],
  ], `All the ${g.os}: ${T(P)}. More than ${t}: ${c} ${g.es}, so ${c} ${X} ${k} = ${c * k} are taken away. ${T(P)} − ${c * k} = ${r}.`, { u: 1, pic: ex.pic as never });
};
/** 10.2.1: two X's over the same mark are missing. Metric and US. */
const mk: Maker = (rnd) => {
  const c = fc(rnd), F = fplot(rnd, 4, 8, (F) => cols(F).some((t) => kAt(F, t) >= 3)), t = pick(rnd, cols(F).filter((t) => kAt(F, t) >= 3)), G: Fp = { ...F, xs: F.xs.map((k, i) => (F.from + i === t ? k - 2 : k)) }, tot = fT(F), now = fT(G), a: R = [t, F.q];
  return f2(rnd, L, `${FH(c)} Two X's are missing, and they belong over the same mark. All ${fN_(F)} ${c.es} together have ${amt(c, tot)}. Over which mark do the two X's go?`, a, [
    [sub(tot, now), "That is the amount for both X's together. Share it by 2."], [now, "That is the total of the X's you see."], [mul(tot, [1, fN_(F)]), `That shares the whole total by ${fN_(F)}.`], [add(a, [1, F.q]), "That is one mark too far to the right."], [sub(a, [1, F.q]), "That is one mark too far to the left."], [add(a, [2, F.q]), "That is two marks too far to the right."], [sub(a, [2, F.q]), "That is two marks too far to the left."],
  ], `The X's you see make ${fHow(G)}. Missing: ${S(tot)} − ${S(now)} = ${S(sub(tot, now))} for two X's, so ${S(a)} for each.`, fpic(c, G));
};
/** 10.3.1: every piece gets as much as the greatest one. Metric and US. */
const ci: Maker = (rnd) => {
  const c = fc(rnd), F = fplot(rnd, 5, 9, (F) => { const l = cols(F), m = l[l.length - 1]; return fN_(F) * m - sum(l.map((t) => t * kAt(F, t))) > F.q / 2; }), l = cols(F), m = l[l.length - 1], n = fN_(F), all: R = [n * m, F.q], A = sub(all, fT(F)), top: R = [m, F.q], low: R = [l[0], F.q];
  return f2(rnd, L, `${FH(c)} ${c.e === "piece" ? `All the pieces should be as long as the longest one. How many ${c.us} of ${c.st} are missing in all?` : `More ${c.st} comes, until every ${c.e} has as much as the fullest one. How many ${c.us} of ${c.st} is that in all?`}`, A, [
    [all, "That is how much there is at the end. Some of it is there already."], [fT(F), "That is how much there is now."], [sub(top, low), `That fills only one ${c.e}, the one with the least.`], [[sum(l.map((t) => m - t)), F.q], "That counts each mark only once. Every X is missing something."], [mul(K(n), sub(top, low)), `Not every ${c.e} starts at ${S(low)}.`],
  ], `The greatest amount is ${S(top)}: ${n} ${X} ${S(top)} = ${S(all)}. Now there are ${fHow(F)}. ${S(all)} − ${S(fT(F))} = ${S(A)}.`, fpic(c, F));
};
/** 10.3.2: first the missing frequency, then the things. */
const f1: Maker = (rnd) => {
  const g = grp(rnd), P = tab(rnd, 12), i = int(rnd, 1, P.xs.length - 1), x = P.from + i, k = P.xs[i], o = N(P) - k, r = k * x;
  return wn(rnd, L, `The frequency table shows the ${g.os} ${g.at}. There are ${N(P)} ${g.es} in all. How many ${g.os} are ${g.in} all the ${g.es} with ${x} ${g.os} together?`, r, [
    [k, `That is the missing frequency, the number of ${g.es}.`], [o * x, `That multiplies the other frequencies by ${x}.`], [o, `That is the number of the other ${g.es}.`], [N(P) * x, `Not all ${N(P)} ${g.es} have ${x} ${g.os}.`], [k + x, "That adds the two numbers. Multiply them."], [(k + 1) * x, `That is one ${g.e} too many.`], [(k - 1) * x, `That is one ${g.e} too few.`],
  ], `The other frequencies make ${o}, and ${N(P)} − ${o} = ${k} ${g.es}. ${k} ${X} ${x} = ${r}.`, { u: 1, pic: freqPic(g, P, i) });
};
/** 10.3.3: every group is filled up to t things. */
const f2x: Maker = (rnd) => {
  const { P, t, r } = re(() => { const P = tab(rnd, 9), t = P.from + int(rnd, 2, P.xs.length - 1); return { P, t, r: sum(vals(P).filter((x) => x < t).map((x) => at2(P, x) * (t - x))) }; }), g = grp(rnd, (g) => !["game", "nest"].includes(g.e)), low = vals(P).filter((x) => x < t), ng = sum(low.map((x) => at2(P, x))), { head, ex } = tSrc(g, P);
  return wn(rnd, L, `${head} ${form(rnd, `Every ${g.e} should have at least ${t} ${g.os}. How many ${g.os} must be added in all?`, `More ${g.os} come, until no ${g.e} has fewer than ${t}. How many ${g.os} is that at least?`)}`, r, [
    [ng, `That is the number of ${g.es} that need more, not the number of ${g.os}.`], [sum(low.map((x) => t - x)), `That fills only one ${g.e} of each kind.`], [ng * t, `Those ${g.es} have some ${g.os} already.`], [sum(low.map((x) => at2(P, x) * x)), `That is how many ${g.os} these ${g.es} have now.`], [Math.abs(N(P) * t - T(P)), `The ${g.es} with more than ${t} ${g.os} keep them. They do not help the others.`],
  ], `${low.map((x) => `${at2(P, x)} ${X} ${t - x}`).join(" + ")} = ${r}.`, { u: 1, pic: ex.pic as never });
};
/** 10.3.4: until every number comes equally often. */
const fcx: Maker = (rnd) => {
  const g = grp(rnd), P = small5(rnd), l = listW(rnd, P), m = Math.max(...P.xs), r = P.xs.length * m - N(P);
  return wn(rnd, L, `${LH(g, l)} Make a frequency table with ${P.xs.length} numbers. More ${g.es} come, and then each of these numbers has the same frequency. How many ${g.es} come at least?`, r, [
    [P.xs.length * m, `That is how many ${g.es} there are at the end.`], [m, "That is the greatest frequency."], [m - Math.min(...P.xs), "That is only for the number with the least frequency."], [N(P), `That is how many ${g.es} there are now.`], [r + P.xs.length, `Then each frequency is ${m + 1}. But ${m} is enough.`], [Math.abs(r - 1) || 1, `That is one ${g.e} too few.`], [P.xs.length * Math.ceil(N(P) / P.xs.length) - N(P) || r + 2, `One number is in the list ${m} times already, so all must come ${m} times.`],
  ], `The frequencies are ${P.xs.join(", ")}. The greatest one is ${m}, so ${P.xs.length} ${X} ${m} = ${P.xs.length * m} ${g.es} are needed. ${P.xs.length * m} − ${N(P)} = ${r}.`, { u: 1 });
};
/** 10.4.1: some are emptied into the others. Metric and US. */
const cr: Maker = (rnd) => {
  const ok = (F: Fp) => cols(F).filter((t) => { const a = cols(F).filter((x) => x > t), n = sum(a.map((x) => kAt(F, x))), o = fN_(F) - n, s: R = [sum(a.map((x) => x * kAt(F, x))), F.q * o]; return n > 0 && o > 1 && n !== o && den(s) <= 48 && !whole(s); });
  const c = re(() => { const c = fc(rnd); return c.e === "jug" || c.e === "can" || c.e === "bag" || c.e === "box" ? c : undefined; }), F = fplot(rnd, 5, 9, (F) => ok(F).length > 0), t = pick(rnd, ok(F)), up = cols(F).filter((x) => x > t), n = sum(up.map((x) => kAt(F, x))), o = fN_(F) - n, tot: R = [sum(up.map((x) => x * kAt(F, x))), F.q], A = mul(tot, [1, o]);
  return f2(rnd, L, `${FH(c)} All the ${c.es} with more than ${amt(c, [t, F.q])} are emptied equally into the other ${c.es}. How many ${c.us} more does each of the others get?`, A, [
    [tot, `That is the ${c.st} that is moved. Now share it.`], [mul(tot, [1, n]), `That shares it among the ${n} ${c.es} that are emptied, not among the others.`], [mul(tot, [1, fN_(F)]), `Only the other ${o} ${c.es} get some of it, not all ${fN_(F)}.`], [mul(sub(fT(F), tot), [1, o]), `That is how much the others have on average before. The question asks what they get.`], [mul(fT(F), [1, o]), "That is how much is in each of them at the end, if they have the same."], [mul([sum(up), F.q], [1, o]), "That counts each mark only once. Add every X."],
  ], `More than ${V(F, t)}: ${fHow(F, up)} in ${n} ${c.es}. There are ${fN_(F)} − ${n} = ${o} others. ${S(tot)} ${D} ${o} = ${S(A)}.`, fpic(c, F));
};
export const EXTRA10 = { wh, mk, ci, f1, f2: f2x, fc: fcx, cr };

// ======================= the levels' own third questions =======================
const E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const;
/** the one mark with the most X's */
const mode = (F: Fp): number | undefined => { const m = Math.max(...F.xs), l = cols(F).filter((t) => kAt(F, t) === m); return l.length === 1 ? l[0] : undefined; };
const mkE: Maker = (rnd) => {
  const c = fc(rnd), F = fplot(rnd, 7, 9, (F) => cols(F).length >= 4 && mode(F) !== undefined), t = mode(F)!;
  return tt(rnd, E1, `${FL(c, who(rnd), fN_(F), listF(rnd, F))} Make a line plot. ${form(rnd, "Over which mark are the most X's?", "Which mark gets the most X's?")}`, V(F, t), sh(rnd, cols(F).filter((x) => x !== t)).slice(0, 3).map((x): TCand => [V(F, x), `This amount is in the list only ${times(kAt(F, x))}.`]), `This amount is in the list ${times(kAt(F, t))}. Equal fractions go over the same mark.`);
};
const mkM: Maker = (rnd) => {
  const { q, a, b } = re(() => { const q = pick(rnd, [3, 4, 5, 6, 8]), a = int(rnd, 0, 3) * q + int(rnd, 0, 1) * int(rnd, 1, q - 1), b = a + int(rnd, 4, 15); return b % q ? { q, a, b } : undefined; }), r = b - a + 1, u = sys.us ? "yard" : "meter";
  return wn(rnd, M1, form(rnd, `The smallest measurement in a list is ${S([a, q])} ${u}${a > q ? "s" : ""}, and the greatest one is ${S([b, q])} ${u}${b > q ? "s" : ""}. Your number line goes from one to the other, with a mark every 1/${q} ${u}. How many marks does it have, both ends included?`, `A number line goes from ${S([a, q])} to ${S([b, q])}. There is a mark every 1/${q}, also at both ends. How many marks are that?`), r, [[r - 1, "That counts the spaces between the marks. There is one mark more."], [r - 2, "That leaves out both ends."], [q, "That is the number of spaces in 1 whole."], [b, `That counts the spaces from 0, not from ${S([a, q])}.`], [b + 1, `That counts the marks from 0, not from ${S([a, q])}.`], [Math.ceil(b / q) - Math.floor(a / q), "That counts only the whole numbers."]], `From ${S([a, q])} to ${S([b, q])} there are ${b - a} spaces of 1/${q}. ${b - a} spaces have ${r} marks.`, { u: 1 });
};
const mkH: Maker = (rnd) => {
  const u = sys.us ? "yard" : "meter", { q, k, t, a, W } = re(() => { const q = pick(rnd, sys.us ? [3, 4, 6, 8] : [4, 5, 8, 10]), k = int(rnd, 3, 6), t = int(rnd, 3, 4 * q), a = int(rnd, 2, 3 * q), W = k * t + a; return W % q === 0 && a !== t && t % q && W / q <= 20 ? { q, k, t, a, W: W / q } : undefined; }), A: R = [t, q], o: R = [a, q], P = who(rnd), pl = (r: R) => `${S(r)} ${u}${v(r) > 1 ? "s" : ""}`;
  return f2(rnd, H1, `${P} cuts a ribbon of ${W} ${u}s. The first piece is ${pl(o)} long, and the rest is cut into ${k} equal pieces. ${form(rnd, `A line plot shows all the pieces. Over which mark do the ${k} X's for the equal pieces go?`, `In the line plot of all the pieces, over which mark are the X's of these ${k} pieces?`)}`, A, [[mul(K(W), [1, k]), `The first piece must be taken away before you share.`], [mul(sub(K(W), o), [1, k + 1]), `The rest is cut into ${k} pieces. The first piece is not one of them.`], [o, "That is the first piece."], [sub(K(W), o), "That is the whole rest. Now share it."], [mul(K(W), [1, k + 1]), "That is as if all the pieces had the same length."]], `The rest is ${W} − ${S(o)} = ${S(sub(K(W), o))}. ${S(sub(K(W), o))} ${D} ${k} = ${S(A)}.`);
};
const ciE: Maker = (rnd) => {
  const c = fc(rnd), F = fplot(rnd, 7, 11, (F) => cols(F).length >= 4 && cols(F).some((t) => cols(F).filter((x) => kAt(F, x) === kAt(F, t)).length === 1)), t = pick(rnd, cols(F).filter((t) => cols(F).filter((x) => kAt(F, x) === kAt(F, t)).length === 1)), k = kAt(F, t);
  return tt(rnd, E1, `${FH(c)} ${form(rnd, `Which amount ${k === 1 ? "does" : "do"} exactly ${k === 1 ? `1 ${c.e}` : `${k} ${c.es}`} have? Give it in ${c.us}.`, `How many ${c.us} are in each ${c.e}, if exactly ${k} ${k === 1 ? c.e : c.es} ${k === 1 ? "has" : "have"} this amount?`)}`, V(F, t), sh(rnd, cols(F).filter((x) => x !== t)).slice(0, 3).map((x): TCand => [V(F, x), `Over this mark ${kAt(F, x) === 1 ? "is 1 X" : `are ${kAt(F, x)} X's`}, not ${k}.`]), `Only over this mark ${k === 1 ? "is exactly 1 X" : `are exactly ${k} X's`}.`, fpic(c, F));
};
const ciM: Maker = (rnd) => {
  const ok = (F: Fp) => cols(F).filter((t) => kAt(F, t) >= 2 && (t * kAt(F, t)) / F.q > 1.5), c = fc(rnd), F = fplot(rnd, 5, 10, (F) => ok(F).length > 0), t = pick(rnd, ok(F)), k = kAt(F, t), p: R = [t * k, F.q], g = re((): R | undefined => { const d = pick(rnd, [2, 3, 4, 5]), r: R = [int(rnd, 1, 3) * d + int(rnd, 1, d - 1), d]; return v(r) < v(p) - 0.2 && den(sub(p, r)) <= 40 ? r : undefined; }), A = sub(p, g);
  return f2(rnd, M1, `${FH(c)} ${who(rnd)} takes all the ${of(c, F, t)} and uses ${amt(c, g)} of ${c.st}. How many ${c.us} of it are left?`, A, [[p, "That is what was there before. Some of it is used."], [add(p, g), "That adds. What is used must be taken away."], [sub(K(Math.ceil(v(p))), g), "That rounds the amount first. Use the exact amount."], [add(A, [t, F.q]), `That counts one ${c.e} too many.`], [sub(A, [t, F.q]), `That counts one ${c.e} too few.`], [sub(fT(F), g), `That takes all the ${c.es}, not only those with ${amt(c, [t, F.q])}.`]], `${k} ${X} ${V(F, t)} = ${S(p)}, and ${S(p)} − ${S(g)} = ${S(A)}.`, fpic(c, F));
};
const ciH: Maker = (rnd) => {
  const c = re(() => { const c = fc(rnd); return c.e !== "piece" ? c : undefined; }), { F, w } = re(() => { const F = fplot(rnd, 5, 10), w = int(rnd, 2, 4), t = v(fT(F)); return t > w + 1 && t % 1 !== 0 && t % w > 0.1 ? { F, w } : undefined; }), tot = fT(F), b = Math.floor(v(tot) / w), A = sub(tot, K(b * w));
  return f2(rnd, H1, `${FH(c)} All the ${c.st} is put together and filled into buckets of ${w} ${c.us}. As many buckets as possible are full. How many ${c.us} are left over?`, A, [[tot, `That is all the ${c.st}. Take away what is in the full buckets.`], [sub(tot, K(w)), "That fills only one bucket."], [sub(K(w), A), "That is what is missing in the last bucket."], [K(b * w), "That is what is in the full buckets."], [add(A, K(w)), "One more bucket can be filled."], [K(b), "That is the number of full buckets."]], `All together: ${fHow(F)}. ${b} ${b > 1 ? "buckets are" : "bucket is"} full, that is ${b * w}. ${S(tot)} − ${b * w} = ${S(A)}.`, fpic(c, F));
};
const f1H: Maker = (rnd) => {
  const { g, P, head, ex } = FT(rnd, undefined, (P) => P.xs.slice(1).some((k) => k >= 5)), i = pick(rnd, P.xs.map((_, i) => i).filter((i) => i > 0 && P.xs[i] >= 5)), x = P.from + i, m = int(rnd, 2, P.xs[i] - 2), a = P.xs[i - 1], r = a + m;
  const s = g.e === "game" ? `One goal in ${m} of the games with ${x} goals does not count after all.` : g.e === "nest" ? `In ${m} of the nests with ${x} eggs, 1 chick hatches, so each of them has 1 egg fewer.` : `Somebody takes 1 ${g.o} from ${m} of the ${g.es} with ${x} ${g.os}.`;
  return wn(rnd, H1, `${head} ${s} What is the new frequency of ${x - 1}?`, r, [[a, `Now the ${m} ${g.es} have ${x - 1} ${g.os}, too.`], [P.xs[i] - m, `That is the new frequency of ${x}.`], [P.xs[i], `That is the old frequency of ${x}.`], [a + 1, `There are ${m} such ${g.es}, not one.`], [a - m > 0 ? a - m : a + P.xs[i], `These ${g.es} come to ${x - 1}. They do not go away from it.`], [a + P.xs[i], `Not all the ${g.es} with ${x} ${g.os} change.`]], `The ${m} ${g.es} now have ${x - 1} ${g.os}: ${a} + ${m} = ${r}.`, { u: 1, pic: ex.pic as never });
};
const fcE: Maker = (rnd) => {
  const g = grp(rnd), { l, n } = re(() => { const a = int(rnd, 2, 30), l = Array.from({ length: int(rnd, 9, 13) }, () => a + int(rnd, 0, 8)), n = new Set(l).size; return n >= 4 && n <= 7 ? { l, n } : undefined; }), lo = Math.min(...l), hi = Math.max(...l);
  return wn(rnd, E1, `${LH(g, l)} ${form(rnd, "How many different numbers does the frequency table of this list need?", "In a frequency table every different number stands only once. How many different numbers are there?")}`, n, [[l.length, "That counts the whole list. Equal numbers stand only once in the table."], [hi - lo + 1, `Not every number from ${lo} to ${hi} is in the list.`], [l.filter((x) => l.indexOf(x) === l.lastIndexOf(x)).length, "Numbers that come more than once are in the table, too."], [n - 1, "One number of the list is missing then."], [n + 1, "One number was counted twice."]], `The different numbers are ${[...new Set(l)].sort((a, b) => a - b).join(", ")}.`, { u: 1 });
};
const fcM: Maker = (rnd) => {
  const g = grp(rnd), P = re(() => { const P = small5(rnd), m = Math.max(...P.xs); return P.xs.filter((k) => k === m).length === 1 ? P : undefined; }), m = Math.max(...P.xs), t = P.from + P.xs.indexOf(m), l = listW(rnd, P);
  return wn(rnd, M1, `${LH(g, l)} ${form(rnd, "Which number gets the greatest frequency in the table?", "Make a frequency table. Under which number is the greatest frequency?")}`, t, P.xs.map((k, i): [number, string] => [P.from + i, `${P.from + i} is in the list only ${times(k)}.`]).filter(([x]) => x !== t), `${t} is in the list ${times(m)}, more often than every other number.`, { u: 1 });
};
const crE: Maker = (rnd) => {
  const c = fc(rnd), w = pick(rnd, ["more than", "less than", "at least", "at most"] as const), ok = (F: Fp) => cols(F).filter((t) => { const k = cols(F).filter((x) => hits(w, x, t)).reduce((s, x) => s + kAt(F, x), 0); return k > 0 && k < fN_(F); }), F = fplot(rnd, 6, 12, (F) => ok(F).length > 0), t = pick(rnd, ok(F)), n = fN_(F), h = (q: typeof w) => sum(cols(F).filter((x) => hits(q, x, t)).map((x) => kAt(F, x))), k = h(w), o = h(({ "more than": "at least", "at least": "more than", "less than": "at most", "at most": "less than" } as const)[w]), cl = cols(F);
  return f2(rnd, E1, `${FH(c)} What part of the ${c.es} have ${w} ${amt(c, [t, F.q])}?`, [k, n], [[[o, n], w.startsWith("at") ? `"${w[0].toUpperCase()}${w.slice(1)}" counts ${V(F, t)}, too.` : `"${w[0].toUpperCase()}${w.slice(1)}" does not count ${V(F, t)} itself.`], [[n - k, n], "That is the part of the others."], [[kAt(F, t), n], `That is only the part with exactly ${V(F, t)}.`], [[cl.filter((x) => hits(w, x, t)).length, cl.length], "That counts the marks, not the X's."], [[k, 9], "That divides by the number of marks on the line."]], `${k} of the ${n} X's: ${k}/${n}${S([k, n]) === `${k}/${n}` ? "" : ` = ${S([k, n])}`}.`, fpic(c, F));
};
const crM: Maker = (rnd) => {
  const c = fc(rnd), ok = (F: Fp) => cols(F).slice(0, -1).filter((t) => { const a = sum(cols(F).filter((x) => x > t).map((x) => x * kAt(F, x))); return Math.abs(2 * a - sum(cols(F).map((x) => x * kAt(F, x)))) > 1; }), F = fplot(rnd, 5, 10, (F) => ok(F).length > 0), t = pick(rnd, ok(F)), up: R = [sum(cols(F).filter((x) => x > t).map((x) => x * kAt(F, x))), F.q], lo = sub(fT(F), up), A = v(up) > v(lo) ? sub(up, lo) : sub(lo, up), a = cols(F).filter((x) => x > t), b = cols(F).filter((x) => x <= t), e: R = [t * kAt(F, t), F.q], d2 = v(add(up, e)) > v(sub(lo, e)) ? sub(add(up, e), sub(lo, e)) : sub(sub(lo, e), add(up, e));
  return f2(rnd, M1, `${FH(c)} One group is all the ${c.es} with more than ${amt(c, [t, F.q])}. The other group is all the rest. What is the difference between the amounts of ${c.st} in the two groups, in ${c.us}?`, A, [[d2, `"More than" does not count ${V(F, t)} itself.`], [up, "That is only the amount in the first group."], [lo, "That is only the amount in the other group."], [fT(F), "That is both groups together."], [[Math.abs(sum(a) - sum(b)), F.q], "That counts each mark only once. Add every X."]], `More than ${V(F, t)}: ${fHow(F, a)}. The rest: ${fHow(F, b)}. The difference is ${S(A)}.`, fpic(c, F));
};
export const THIRD10: Partial<Record<keyof typeof EXTRA10, Thirds>> = { mk: { easy: mkE, medium: mkM, hard: mkH }, ci: { easy: ciE, medium: ciM, hard: ciH }, f1: { hard: f1H }, fc: { easy: fcE, medium: fcM }, cr: { easy: crE, medium: crM } };
