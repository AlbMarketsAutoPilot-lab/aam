// Algebra 1 Topic 1: the extra hard questions (src/math/alg1/extra01.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, sn, SV } from "../g6/num";
import { clean, ev, gcd, ints, ofPic, ofWords, sameSet, setOf, solve } from "./check01";

type Ray = Parameters<typeof ofPic>[0];
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7, pic = (q: Question) => ofPic(q.pic as unknown as Ray), Z = (n: number) => String(n).replace("-", "−");
/** the value of k that makes both sides equal */
const find = (e: string, v: string, more: Record<string, number> = {}) => { const [l, r] = e.split(/ [=<>≤≥] /), g = (x: number) => ev(l, { ...more, [v]: x }) - ev(r, { ...more, [v]: x }); return -g(0) / (g(1) - g(0)); };
/** the ends of a graph, and a test of the whole graph */
const endsOf = (p: Ray) => { const d = p.den ?? 1; return [p.at / d, ...(p.to ? [p.to[0] / d] : []), ...(p.or ? [p.or.at / d] : [])]; };
const fits = (q: Question, t: string) => { if (!sameSet(t, pic(q))) throw new Error(`${t} is not ${pic(q)}`); };
const min = (t: string) => { const [h, m] = t.split(":").map(Number); return 60 * h + m; };

export const X: Checks = {
  "1.1.1": (q, t) => { const A = /\{(.+?)\}/.exec(t)![1].split(", ").map(SV), [a, b] = sn(t.split("?")[0].split("How many")[1]); let n = 0; for (let k = 0; k < 2 ** A.length; k++) { const s = A.filter((_, i) => k & (1 << i)); if (s.includes(a) && !s.includes(b)) n++; } return only(q, n); },
  "1.1.2": (q, t) => { const m = /(−?\d*)√(\d+) \+ k√(\d+)/.exec(t)!, s = / − \d*√\d+ \+ k/.test(t) ? -1 : 1, a = s * (m[1] === "" ? 1 : m[1] === "−" ? -1 : SV(m[1])); return onlyS(q, Math.round((-a * Math.sqrt(Number(m[2]))) / Math.sqrt(Number(m[3])))); },
  "1.1.3": (q, t) => { const d = Number(/k\/(\d+)/.exec(t)![1]), [a, b] = /between (\S+) and (\S+) /.exec(t)!.slice(1).map(SV); let n = 0; for (let k = -99; k < 99; k++) if (k / d > a && k / d < b && gcd(Math.abs(k), d) === 1) n++; return only(q, n); },
  "1.1.4": (q, t) => { const l = [...t.matchAll(/ = (.+?)(?:,| and |\.)/g)].map((m) => SV(m[1])); if (l.length !== 3) throw new Error(t); return onlyS(q, (l[0] + l[1] + l[2]) / 2); },
  "1.1.5": (q, t) => { const [a, b, c] = /by (.+?)\. .* by (.+?)\. .* is (.+?)\. /.exec(t)!.slice(1).map(SV); return pred(q, (o) => near((SV(o) * a) / b, c)); },
  "1.1.6": (q, t) => { const [b, , , N] = [...clean(t).matchAll(/√(\d+)/g)].map((m) => Number(m[1])); let n = 0; for (let k = b; k <= N; k += b) if (Number.isInteger(Math.sqrt(k))) n++; return only(q, n); },
  "1.2.1": (q, t) => { const [a, b] = t.split(" and "), x = solve(clean(a)) as number, e = clean(b.split(" have ")[0]); return onlyS(q, find(e, "k", { x })); },
  "1.2.2": (q, t) => { const [s, w, c, left] = /has \$(\d+) .* (\d+) weeks.* \$(\d+) of.* \$(\d+) is left/.exec(t)!.slice(1).map(Number); return only(q, ((left + c) * 2 - s) / w); },
  "1.2.3": (q, t) => { const m = /of (.+?) is (\d+) (greater|less) than the solution of (.+?)\. /.exec(t)!, y = solve(clean(m[4])) as number; return onlyS(q, find(clean(m[1]), "a", { x: y + (m[3] === "less" ? -1 : 1) * Number(m[2]) })); },
  "1.2.4": (q) => { const [l, r] = (q.pic as unknown as { rows: string[][] }).rows.map((w) => { const n = (k: string) => w.filter((x) => x === k).length; return [n("x") - n("−x"), n("1") - n("−1")]; }), x = (r[1] - l[1]) / (l[0] - r[0]); return onlyS(q, l[0] * x + l[1]); },
  "1.3.1": (q, t) => { const m = /value of (.+?) exactly (\d+) (greater|less) than the value of (.+?)\?/.exec(t)!; return onlyS(q, find(`${m[1]} = ${m[4]} ${m[3] === "less" ? "−" : "+"} ${m[2]}`, "x")); },
  "1.3.2": (q, t) => { const e = /in (.+?)\. Which/.exec(t)![1], [l, r] = e.split(" = "), cnt = (k: number) => { const g = (x: number) => ev(l, { k, x }) - ev(r, { k, x }), b = g(0), a = g(1) - b; return near(a, 0) ? (near(b, 0) ? "every number x" : "no number x") : "exactly one number x"; }; return pred(q, (o) => { const m = /^For k = (\S+) (.+?), for every other k (.+)$/.exec(o)!, k = SV(m[1]); return cnt(k) === m[2] && [-30.5, -3, 0, 1, 2, 7.5, 44].filter((j) => j !== k).every((j) => cnt(j) === m[3]); }); },
  "1.3.3": (q, _, n) => { const [k, y] = n; return only(q, (k * y) / (k - 2)); },
  "1.3.4": (q, t) => onlyS(q, find(/solves (.+?)\?/.exec(t)![1], "x")),
  "1.3.5": (q, t) => { const e = t.split(" is true")[0], [l, r] = e.split(" = "), f = (x: number, a: number, b: number) => ev(l, { x, a }) - ev(r, { x, b }), a = -(f(1, 0, 0) - f(0, 0, 0)) / (f(1, 1, 0) - f(0, 1, 0) - f(1, 0, 0) + f(0, 0, 0)), b = f(0, a, 0); if (!near(f(5, a, b), 0) || !near(f(-3, a, b), 0)) throw new Error("not true"); return onlyS(q, a + b); },
  "1.3.6": (q, t) => { const [, a, b] = clean(t).split("\n"); return onlyS(q, find(a.slice(8).replace("?", "k"), "k", { x: solve(b.slice(8)) as number })); },
  "1.4.1": (q, t) => { const f = /y = (.+?) for x/.exec(t)![1]; return pred(q, (o) => [2.3, -1.7, 5.1].every((x) => near(ev(o.slice(4), { y: ev(f, { x }) }), x))); },
  "1.4.2": (q, t) => { const m = /are ([\d,]+) .* at (\d+:\d+) in the morning .* at (\d+) .* at (\d+:\d+) .* at (\d+) /.exec(t)!, d = SV(m[1]), v = Number(m[3]), w = Number(m[5]); return pred(q, (o) => near((v * (min(o) - min(m[2])) + w * (min(o) - min(m[4]))) / 60, d)); },
  "1.5.1": (q, t) => { const s = setOf(/solutions of (.+?)\?/.exec(t)![1]); let n = 0; for (let x = 1; x < 500; x++) if (!s.f(x)) n++; return only(q, n); },
  "1.5.2": (q, t) => { const e = /graph of (.+?)\. Which/.exec(t)![1], [x] = endsOf(q.pic as unknown as Ray), k = find(e, "k", { x }); fits(q, e.replace(/^kx/, `${Z(k)}x`).replace(/^(−?)1x/, "$1x")); return onlyS(q, k); },
  "1.5.3": (q, _, n) => { const [a, f, b, B] = n, most = (c: (k: number) => number) => { let k = 0; while (c(k + 1) <= B) k++; return k; }; return only(q, most((k) => f + b * k) - most((k) => a * k)); },
  "1.5.4": (q, t) => { const m = /Exactly (\d+) .* of (.+?)\. What is the (greatest|least)/.exec(t)!, ok: number[] = []; for (let a = -200; a < 200; a++) { let n = 0; for (let x = 1; x < 40; x++) { const [l, r] = m[2].split(" ≥ "); if (ev(l, { x, a }) >= ev(r, {})) n++; } if (n === Number(m[1])) ok.push(a); } return onlyS(q, m[3] === "greatest" ? Math.max(...ok) : Math.min(...ok)); },
  "1.5.5": (q, t) => { const m = /graph of (.+?)\. Now .*: (.+?)\. At/.exec(t)!, [x] = endsOf(q.pic as unknown as Ray), c = find(m[1], "c", { x }); fits(q, m[1].replace("c", Z(c))); return onlyS(q, find(m[2], "x", { c })); },
  "1.6.1": (q, t) => { const m = /a ≤ (.+?) ≤ b\. Which number is ([ab])/.exec(t)!, v = endsOf(q.pic as unknown as Ray).map((x) => ev(m[1], { x })); return onlyS(q, m[2] === "a" ? Math.min(...v) : Math.max(...v)); },
  "1.6.2": (q, t) => { const p = setOf(/Solve (.+)\.$/.exec(t)![1]); return pred(q, (o) => { const s = setOf(o), at = [...p.at, ...s.at, 0].sort((a, b) => a - b); return [-99, ...at, ...at.map((x) => x + 0.01), ...at.map((x) => x - 0.01), 99].every((x) => p.f(x) === s.f(x)); }); },
  "1.6.3": (q, t) => { const p = setOf(/solutions of (.+?)\?/.exec(t)![1]); return pred(q, (o) => { const s = setOf(ofWords(o)), g = setOf(ofPic(q.optionPics![o] as unknown as Ray)); for (let x = -20; x <= 20; x += 0.5) if (s.f(x) !== g.f(x)) throw new Error("picture"); for (let x = -20; x <= 20; x += 0.5) if (p.f(x) === s.f(x)) return false; return true; }); },
  "1.6.4": (q, t) => { const s = setOf(pic(q)), c = ints(/satisfy (.+?)\?/.exec(t)![1]); return only(q, c.filter((x) => s.f(x)).length); },
  "1.7.1": (q, t) => { const [l, r] = /Solve (.+)\.$/.exec(t)![1].split(" = "), d = (x: number) => ev(l, { x }) - ev(r, { x }); return pred(q, (o) => { const v = [...o.matchAll(/x = (\S+)/g)].map((m) => SV(m[1])); return v.length === 2 && v.every((x) => near(d(x), 0)) && v[0] !== v[1]; }); },
  "1.7.2": (q, t) => only(q, ints(/satisfy (.+?)\?/.exec(t)![1]).length),
  "1.7.3": (q, t) => { const P = /\|(\d*x) \+ a\|/.exec(t)![1], v = endsOf(q.pic as unknown as Ray), a = -ev(P, { x: (v[0] + v[1]) / 2 }), b = Math.abs(ev(P, { x: v[1] }) + a); fits(q, `|${P} ${a < 0 ? "−" : "+"} ${Math.abs(a)}| = ${b}`); return onlyS(q, a + b); },
  "1.7.4": (q, t) => { const e = /solutions of (.+?)\. Which/.exec(t)![1], v = endsOf(q.pic as unknown as Ray), a = find(e, "a", { x: v[0] }); fits(q, e.replace("+ a", `${a < 0 ? "−" : "+"} ${Math.abs(a)}`)); return onlyS(q, a); },
};
