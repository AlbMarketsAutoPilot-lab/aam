// Grade 5 Topic 13: the extra hard questions and the levels' own third ones (src/math/g5/extra13.ts), worked out again: the
// expressions with JavaScript's own order of operations, the stories from their numbers.
import { expect } from "vitest";
import { type Checks, checker, eq, ev, exprs, fits, only, pred, V } from "./kit";

/** from left to right only */
const l2r = (e: string) => { const t = e.replace(/(\d),(?=\d{3})/g, "$1").split(" "); let v = Number(t[0]); for (let i = 1; i < t.length; i += 2) { const b = Number(t[i + 1]); v = t[i] === "+" ? v + b : t[i] === "−" ? v - b : t[i] === "×" ? v * b : v / b; } return v; };
const WORD: Record<string, number> = { half: 2, "one third": 3, "one fourth": 4, "one fifth": 5 };
/** the least number of things of size `one` for `need` */
const enough = (need: number, one: number) => { let k = 0; while (k * one < need) k++; return k; };
const X: Checks = {
  "13.1.1": (q, t) => { const e = /^(.+? = .+?)\. /.exec(t)![1]; return pred(q, (o) => fits(e, o)); },
  "13.1.2": (q, t) => {
    if (/left to right and|from left to right\?/.test(t)) return pred(q, (o) => eq(l2r(o), ev(o)));
    if (/read one sign/.test(t)) {
      const e = exprs(t)[0], got = V(/gets ([\d,]+)/.exec(t)![1]);
      return pred(q, (o) => { const [a, b] = o.split(" read as "); return e.split(" ").some((x, i, l) => x === a && eq(ev(l.map((y, j) => (j === i ? b : y)).join(" ")), got)); });
    }
    const e = /out (.+?),/.exec(t)![1], got = V(/gets ([\d,]+)/.exec(t)![1]), b = Array.from({ length: 200 }, (_, i) => i + 1).filter((x) => eq(l2r(e.replace("___", String(x))), got));
    expect(b.length).toBe(1); return only(q, ev(e.replace("___", String(b[0]))));
  },
  "13.1.3": (q, t) => {
    if (/still has|same value as/.test(t)) { const v = ev(exprs(t)[0]); return pred(q, (o) => eq(ev(o), v)); }
    const l = exprs(t)[0].split(" "), all: number[] = [];
    for (let a = 0; a < l.length; a += 2) for (let b = a + 2; b < l.length; b += 2) all.push(ev(l.map((x, i) => (i === a ? `(${x}` : i === b ? `${x})` : x)).join(" ")));
    return only(q, Math.max(...all));
  },
  "13.2.1": (q, t) => { const m = /A is (.+) of ([\d.,]+)\. Number B is ([\d.]+) (more|less)/.exec(t)!, a = V(m[2]) / WORD[m[1]]; return only(q, m[4] === "more" ? a + V(m[3]) : a - V(m[3])); },
  "13.2.2": (q, t, n) => (/sum/.test(t) ? pred(q, (o) => n[0] * (n[1] + V(o)) === n[2]) : pred(q, (o) => (V(o) - n[0]) * n[1] === n[2])),
  "13.2.3": (q, _t, n) => { const [a, b, c, d, f] = n; return pred(q, (o) => ev(o) === a * c + a * d + b * c + b * d - f); },
  "13.3.1": (q, t, n) => { if (/Do not/.test(t)) { const [a, b] = /is (.+) than (.+)\?/.exec(t)!.slice(1).map(ev); return only(q, a - b); } return pred(q, (o) => n[0] * (V(o) + n[1]) - n[2] * (V(o) + n[3]) === n[4]); },
  "13.4.1": (q, _t, n) => pred(q, (o) => n[0] * n[1] + n[2] * V(o) + n[4] === n[3]),
  "13.4.2": (q, _t, n) => { const [a, b, c] = n, [p, k] = n.slice(-2); return only(q, (a + b + p) / (c + k)); },
  "13.4.3": (q, _t, n) => only(q, enough(n[0] * n[1] - n[2], n[3])),
};
export const checkExtra13 = checker(X);
