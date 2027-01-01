// Grade 5 Topic 10: the extra hard questions and the levels' own third ones (src/math/g5/extra10.ts), worked out again from the
// pictures and the lists.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, eq, nums, only, pred, V } from "./kit";

const sum = (l: number[]) => l.reduce((a, b) => a + b, 0);
/** every X of the line plot, as a number */
const xs = (q: Question): number[] => { const p = q.pic as { q: number; from: number; xs: number[] }; return p.xs.flatMap((k, i) => Array.from({ length: k }, () => (p.from + i) / p.q)); };
const rows = (q: Question): [number, number, boolean][] => { const p = q.pic as { rows: [string, number][]; ask?: number }; return p.rows.map(([a, k], i) => [Number(a), k, i === p.ask]); };
/** the numbers of a list in the question, before its first full stop or question */
const list = (t: string) => nums(/: ([^:]*?)\. (?=[A-Z])/.exec(t)![1]);
const test = (t: string, x: number): boolean => { const m = /(more than|less than|at least|at most) (\d+(?: \d+\/\d+|\/\d+)?)/.exec(t)!, b = V(m[2]), e = Math.abs(x - b) < 1e-9; return m[1] === "more than" ? x > b && !e : m[1] === "less than" ? x < b && !e : m[1] === "at least" ? x > b || e : x < b || e; };
const count = (l: number[], x: number) => l.filter((y) => eq(x, y)).length;
const X: Checks = {
  "10.1.1": (q, t) => { const l = xs(q), k = Number(/(\d+) (?:of the goals|\w+ from every)/.exec(t)![1]); return only(q, sum(l) - k * l.filter((x) => test(t, x)).length); },
  "10.2.1": (q, t, n) => {
    if (q.pic) { const l = xs(q); expect(n[0], t).toBe(l.length + 2); return only(q, (n[1] - sum(l)) / 2); }
    if (/most X/.test(t)) { const l = list(t); expect(l.length).toBe(nums(/measures (\d+)/.exec(t)![1])[0]); return pred(q, (o) => l.every((x) => eq(x, V(o)) || count(l, x) < count(l, V(o))) && count(l, V(o)) > 0); }
    if (/a mark every/.test(t)) { const s = n.filter((x) => x !== 0), [a, b, u] = /from 0 to/.test(t) ? [0, ...s] : n; return only(q, Math.round((b - a) / u) + 1); }
    return only(q, (n[0] - n[1]) / n[2]);
  },
  "10.3.1": (q, t, n) => {
    const l = xs(q);
    if (/exactly/.test(t)) { const k = Number(/exactly (\d+)/.exec(t)![1]); return pred(q, (o) => count(l, V(o)) === k); }
    if (/buckets/.test(t)) { let r = sum(l); while (r > n[0] - 1e-9) r -= n[0]; return only(q, r); }
    if (/takes all the/.test(t)) return only(q, count(l, n[0]) * n[0] - n[1]);
    return only(q, sum(l.map((x) => Math.max(...l) - x)));
  },
  "10.3.2": (q, t, n) => { const r = rows(q), x = n[n.length - 1]; if (/new frequency/.test(t)) { const m = Number(/(?:[Ii]n|[Ff]rom) (\d+) of the/.exec(t)![1]), from = Number(/with (\d+) /.exec(t)![1]); expect(x).toBe(from - 1); return only(q, r.find(([a]) => a === x)![1] + m); } expect(r.find(([, , a]) => a)![0]).toBe(x); return only(q, (n[0] - sum(r.filter(([, , a]) => !a).map(([, k]) => k))) * x); },
  "10.3.3": (q, _t, n) => only(q, sum(rows(q).map(([a, k]) => k * Math.max(0, n[0] - a)))),
  "10.3.4": (q, t) => { const l = list(t), d = [...new Set(l)], m = Math.max(...d.map((x) => count(l, x))); if (/different numbers does|different numbers are/.test(t)) return only(q, d.length); if (/greatest frequency/.test(t)) return pred(q, (o) => count(l, V(o)) === m); return only(q, sum(d.map((x) => m - count(l, x)))); },
  "10.4.1": (q, t) => {
    const l = xs(q), h = l.filter((x) => test(t, x)), r = l.filter((x) => !test(t, x));
    if (/What part/.test(t)) return only(q, h.length / l.length);
    if (/two groups/.test(t)) return only(q, Math.abs(sum(h) - sum(r)));
    return only(q, sum(h) / r.length);
  },
};
export const checkExtra10 = checker(X);
