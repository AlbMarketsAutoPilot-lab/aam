// Grade 5 Topic 15: the extra hard questions and the levels' own third ones (src/math/g5/extra15.ts), worked out again from the
// text and the picture, step by step.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, ev, only, pred, V } from "./kit";

type P = [number, number];
type Plane = { lns: { p: P[] }[]; tab: { rows: P[] } };
const pic = (q: Question) => q.pic as unknown as Plane;
const nb = (s: string) => s.replace(/\u00a0/g, " ");
/** the start and the step of a line, which must be straight */
const ln = (q: Question): [number, number] => { const l = pic(q).lns[0].p, a = l[0][1], d = l[1][1] - a; l.forEach(([x, y]) => expect(y).toBe(a + d * x)); return [a, d]; };
/** the two steps of a rule in words */
const go = (r: string, v: number) => { for (const s of r.split(", then ")) { const m = /(add|subtract|multiply by) (\d+)/.exec(s)!, k = Number(m[2]); v = m[1] === "add" ? v + k : m[1] === "subtract" ? v - k : v * k; } return v; };
const put = (rule: string, x: number) => ev(rule.replace(/^y = /, "").replace(/\bx\b/, String(x)));
const X: Checks = {
  "15.1.1": (q, t, n) => {
    if (/The rule is:/.test(t)) { const r = /rule is: (.+?)\. /.exec(t)![1]; return pred(q, (o) => { const l = nb(o).split(", ").map(V); return l.every((v, i) => i === 0 || v === go(r, l[i - 1])); }); }
    const m = Array.from({ length: 12 }, (_, i) => i + 1).filter((k) => go(t.slice(6, t.indexOf(".")).replace("___", String(k)), n[1]) === n[2]); expect(m.length).toBe(1);
    const r = t.slice(6, t.indexOf(".")).replace("___", String(m[0])); return only(q, go(r, go(r, n[2])));
  },
  "15.2.1": (q, t) => {
    if (/Which row/.test(t)) { const r = /rule (y = .+?)[.?]/.exec(t)![1]; return pred(q, (o) => { const m = /x = (\d+), y = (\d+)/.exec(o)!; return put(r, Number(m[1])) === Number(m[2]); }); }
    if (/Which rule/.test(t)) return pred(q, (o) => pic(q).tab.rows.every(([x, y]) => put(nb(o), x) === y));
    const [[x, y], [z]] = pic(q).tab.rows, r = /is (y = .+?)\. /.exec(t)![1], k = y / put(r.replace("___", "1"), x); return only(q, put(r.replace("___", String(k)), z));
  },
  "15.2.2": (q, t, n) => { let a = 0, b = 0; while (a + b < n[4]) { a += n[1]; b += n[3]; } expect(a + b).toBe(n[4]); return only(q, /Pattern A (have|in)/.test(t) ? a : b); },
  "15.3.1": (q, t, n) => {
    if (/next/.test(t)) return pred(q, (o) => o === `${n[1]} right and ${n[3]} up`);
    let [a, p, b, r] = n, k = 0; while (a !== b && k++ < 99) { a += p; b += r; } expect(a).toBe(b); return only(q, a);
  },
  "15.3.2": (q, t, n) => { if (/y-axis/.test(t)) { const r = /(y = .+?)(?= start|\. Which)/.exec(t)![1]; return pred(q, (o) => { const [x, y] = /\((\d+), (\d+)\)/.exec(nb(o))!.slice(1).map(Number); return x === 0 && y === put(r, 0); }); } const [a, p, r] = n; let x = a, y = a; while (x > 0) { x -= r; y -= p; } expect(x).toBe(0); return only(q, y); },
  "15.4.1": (q, t, n) => {
    const r = pic(q).tab.rows;
    if (/wrong|right there/.test(t)) { const c = r.map(([x, y]) => y / x), k = c.find((v) => c.filter((w) => w === v).length === 3)!, b = r.find(([x, y]) => y / x !== k)!; return only(q, b[0] * k); }
    const d = (r[1][1] - r[0][1]) / (r[1][0] - r[0][0]), e = r[0][1] - d * r[0][0]; expect(r[2][1]).toBe(e + d * r[2][0]); return pred(q, (o) => e + d * V(o) === n[0]);
  },
  "15.4.2": (q, t, n) => {
    const [a, d] = ln(q);
    if (/Which row|Which of these rows/.test(t)) return pred(q, (o) => { const m = /^(\d+) \w+: ([\d,]+)/.exec(o)!; return a + d * V(m[1]) === V(m[2]); });
    if (/heavier|added from|go up between/.test(t)) return only(q, d * Math.abs(n[1] - n[0]));
    if (/table shows/.test(t)) { const r = pic(q).tab.rows, e = r[0][1] / r[0][0]; r.forEach(([x, y]) => expect(y).toBe(e * x)); return only(q, Math.abs(d - e) * n[0]); }
    return pred(q, (o) => a + d * V(o) === n[0]);
  },
};
export const checkExtra15 = checker(X);
