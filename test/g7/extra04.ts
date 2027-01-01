// Grade 7 Topic 4: the extra hard questions (src/math/g7/extra04.ts), worked out again from their text and their picture. Numbers
// are found by trying, expressions are compared for several values of their letters (`ev` and `eq` of test/g7/check04.ts).
import type { Question } from "../../src/math/course";
import type { AMod, XBar } from "../../src/render/art-vol";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, sn, SV } from "../g6/num";
import { eq, ev } from "./check04";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
/** the only whole number from −to to `to` for which f is true */
const find = (f: (n: number) => boolean, to = 400) => { const l: number[] = []; for (let n = -to; n <= to; n++) if (f(n)) l.push(n); if (l.length !== 1) throw new Error(`${l.length} numbers fit: ${l.slice(0, 5)}`); return l[0]; };
const same = (q: Question, e: string) => pred(q, (o) => eq(o.replace(/\u00a0/g, " "), e));
const go = (n: number, d: number): number => (d ? go(d, n % d) : n);
export const X: Checks = {
  "4.1.1": (q, t) => { const [, v, p, e, s, , r] = /For (\w) = (−?\d+), the expression (.+) \+ c has the value (−?\d+)\. What is its value for (\w) = (−?\d+)\?/.exec(t)!; return onlyS(q, SV(s) - ev(e, { [v]: SV(p) }) + ev(e, { [v]: SV(r) })); },
  "4.1.2": (q, t) => { const [, w, y, e, s, g] = /For (\w) = (−?\d+), the value of (.+) is (−?\d+)\. What is the value of (.+)\?/.exec(t)!, v = [...e.matchAll(/[a-z]/g)].map((m) => m[0]).find((c) => c !== w)!; const x = find((n) => near(ev(e, { [w]: SV(y), [v]: n }), SV(s))); return onlyS(q, ev(g, { [w]: SV(y), [v]: x })); },
  "4.1.3": (q, t) => { const [p, k, c] = sn(t.replace(/\$/g, "")), v = /had g/.test(t) ? "g" : "c"; return pred(q, (o) => [40, 100, 260].every((n) => near(ev(o.replace(/\u00a0/g, " "), { [v]: n }), c * (n + ((/fewer/.test(t) ? -p : p) * n) / 100 + (/came, too|extra/.test(t) ? k : -k))))); },
  "4.2.1": (q, t) => { const [, l, v, c, e] = /^(.+) and b(\w) ([+−] \d+) have/.exec(t)!, at = (a: number, x: number) => ev(l, { a, [v]: x }), end = SV(c.replace(" ", "")); void e; const a = find((n) => near(at(n, 0), end)), b = at(a, 1) - end; return onlyS(q, a + b); },
  "4.2.2": (q, t) => onlyS(q, ev(/What is (.+)\?/.exec(t)![1].replace(/,/g, ""))),
  "4.3.1": (q, t) => { const T = SV(/value (−?\d+)/.exec(t)![1]), rows = (q.pic as XBar).rows.flat(); return onlyS(q, find((x) => rows.reduce((s, c) => s + ev(c, { x }), 0) === T)); },
  "4.3.2": (q, t) => { const [, v, d, c, e] = /^\(a(\w) \+ b\) ÷ \(?(−?\d+)\)? ([+−] \d+) has the simplest form (.+)\. What/.exec(t)!, f = (x: number) => (ev(e, { [v]: x }) - SV(c.replace(" ", ""))) * SV(d); return onlyS(q, f(1)); },
  "4.3.3": (q, t) => { const [, e, s, v] = /^(.+) has the value (−?\d+)\. Which number is (\w)\?/.exec(t)!; return onlyS(q, find((n) => near(ev(e, { [v]: n }), SV(s)))); },
  "4.4.1": (q, t) => { const a = q.pic as AMod, [, s, v] = /value (−?\d+)\. Which number is (\w)/.exec(t)!; return onlyS(q, find((n) => near(a.tops.reduce((z, c) => z + SV(a.side) * ev(c, { [v]: n }), 0), SV(s)))); },
  "4.4.2": (q, t) => same(q, /form of (.+)\?/.exec(t)![1]),
  "4.5.1": (q, t, [s]) => { const n = (q.pic as AMod).parts.map((p) => Math.abs(SV(p.replace(/[a-z]/, "")))); void t; return only(q, s / go(n[0], n[1])); },
  "4.5.2": (q, t) => { const [, e, s, g] = /The value of (.+) is (−?\d+)\. What is the value of (.+)\?/.exec(t)!, [v, w] = [...new Set([...e.matchAll(/[a-z]/g)].map((m) => m[0]))], at = (y: number) => { const a = ev(e, { [v]: 1, [w]: y }) - ev(e, { [v]: 0, [w]: y }); return ev(g, { [w]: y, [v]: (SV(s) - ev(e, { [v]: 0, [w]: y })) / a }); }; if (!near(at(1), at(7))) throw new Error("the value depends on the letters"); return onlyS(q, at(0)); },
  "4.5.3": (q, _t, [a, b, c]) => { let n = Math.min(a, b); while (a % n || b % n) n--; return only(q, n * c); },
  "4.5.4": (q, t) => { const [a, b] = sn(t.replace(/[a-z]+(?=[ ?])/g, "").replace(/([+−]) (?=\d)/g, "$1")).map(Math.abs); let n = 0; for (let d = 1; d <= a; d++) if (a % d === 0 && b % d === 0) n++; return only(q, n); },
  "4.6.1": (q, t) => { const [, p, a, b, v, x] = /triangle is (.+)\. Two of its sides are (.+) and (.+)\. How long is the third side for (\w) = (\d+)\?/.exec(t)!, at = (e: string) => ev(e, { [v]: Number(x) }); return only(q, at(p) - at(a) - at(b)); },
  "4.7.1": (q, t) => { const [, a, b, c, o] = /^A = (.+), B = (.+), and C = (.+)\. Which expression is A − \(B ([+−]) C\)\?/.exec(t)!; return same(q, `(${a}) − ((${b}) ${o} (${c}))`); },
  "4.8.1": (q, _t, [p, r, x]) => only(q, 100 * (1 + p / 100) * (1 - r / 100) * (1 + x / 100) - 100, "%"),
};
