// Grade 5 Topic 2: the extra hard questions and the levels' own third ones (src/math/g5/extra02.ts), every answer worked out
// again from the words and the picture, every other option checked to be wrong. Values are whole numbers of thousandths;
// nothing of the generators is used here.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";

/** a number (or dollars) in thousandths */
const th = (s: string) => { expect(s).toMatch(/^\$?\d+(\.\d+)?$/); return Math.round(Number(s.replace("$", "")) * 1000); };
const nums = (t: string) => [...t.matchAll(/\d+(?:\.\d+)?/g)].map((m) => th(m[0]));
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0);
/** The right answer fits and no other option does. */
const pred = (q: Question, f: (o: string) => boolean) => { expect(f(q.answer), `${q.question}: ${q.answer}`).toBe(true); for (const w of q.wrong) expect(f(w.option), `${q.question}: ${w.option} fits, too`).toBe(false); return true; };
const only = (q: Question, v: number) => pred(q, (o) => th(o) === v);
/** an expression of +, − and parentheses, in thousandths */
const ev = (e: string): number => { const s = e.replace(/−/g, "-"); expect(s).toMatch(/^[\d.+\-() ]+$/); return Math.round((Function(`return (${s});`)() as number) * 1000); };
/** the number for the hole */
const hole = (eq: string) => { const f = (x: number) => { const [l, r] = eq.replace("___", String(x)).split(" = "); return ev(l) - ev(r); }, a = f(1), b = f(2); return Math.round(1000 - (a * 1000) / (b - a)); };
const whole = (v: number) => Math.floor(v / 1000 + 0.5) * 1000;
const bench = (v: number) => Math.floor(v / 250 + 0.5) * 250;
const pic = (q: Question) => q.pic as unknown as { ks: number[]; k2?: number[]; x?: number[] };

const X2: Record<string, (q: Question, t: string, n: number[]) => boolean> = {
  "2.1.1": (q, t) => { const n = nums(t), T = th(/([\d.]+) points in all/.exec(t)![1]); expect(n.length).toBe(4); return only(q, 2 * T - sum(n)); },
  "2.1.2": (q, t) => { const p = th(/for (\S+) each/.exec(t)![1]), B = th(/(?:with a|has) (\$\d+) /.exec(t)![1]); expect(t).toContain("buys 3 "); return only(q, B - 3 * p); },
  "2.1.3": (q, t) => {
    if (/NOT/.test(t)) return pred(q, (o) => { const [l, r] = o.split(" = "); return ev(l) !== ev(r); });
    return only(q, hole(t.split("? ")[1]));
  },
  "2.2.1": (q, t, n) => {
    if (/^\w+ rounds two numbers/.test(t)) return pred(q, (o) => whole(th(o)) + whole(n[1]) === n[0]);
    expect(n.length).toBe(3); return only(q, Math.abs(sum(n.map(whole)) - sum(n)));
  },
  "2.2.2": (q, t, n) => {
    if (/benchmarks\. Whose/.test(t)) {
      const m = /^(\w+) and (\w+) estimate ([\d.]+) \+ ([\d.]+)\. (\w+) rounds .* (\w+) uses/.exec(t)!, l = [th(m[3]), th(m[4])], w = Math.abs(sum(l.map(whole)) - sum(l)), b = Math.abs(sum(l.map(bench)) - sum(l));
      expect([m[5], m[6]]).toEqual([m[1], m[2]]); expect(w).not.toBe(b);
      return pred(q, (o) => o === `${b < w ? m[2] : m[1]}'s, ${Math.min(b, w) / 1000} away`);
    }
    expect(n.length).toBe(3); return pred(q, (o) => bench(n[1]) + bench(n[2]) + bench(th(o)) === n[0]);
  },
  "2.3.1": (q, t) => { const p = pic(q), T = Math.round(th(/(?:to have \$|show )([\d.]*\d)/.exec(t)![1]) / 10); expect(p.ks.length * 100).toBeGreaterThanOrEqual(T); return pred(q, (o) => Number(o) === T - sum(p.ks) - sum(p.k2!)); },
  "2.3.2": (q) => { const p = pic(q); return pred(q, (o) => Number(o) === sum(p.ks) / 2 - sum(p.x!)); },
  "2.4.1": (q, t, n) => {
    if (/three places/.test(t)) { const x = th(/(?:write|does) ([\d.]+\d|\d+)(?:\?| become\?)$/.exec(t)![1]); expect(t).toContain(` ${x / 1000} + `); return pred(q, (o) => /\.\d{3}$/.test(o) && th(o) === x); }
    if (/skateboard/.test(t)) return only(q, sum(n));
    expect(n.length).toBe(/week 1/.test(t) ? 3 : 2); return only(q, 3 * n[0] + 3 * n[1]);
  },
  "2.4.2": (q, t, n) => {
    if (/ \+ /.test(t)) { expect(n[0] + n[1]).toBe(n[2]); return only(q, n[2] - n[3]); }
    return pred(q, (o) => { const [a, b] = nums(o); return a + b === n[0] && Math.abs(a - b) === n[1]; });
  },
  "2.4.3": (q, t) => {
    if (/___/.test(t)) { const v = hole(/[\d.]+ \+ ___ = [\d.]*\d/.exec(t)![0]); return pred(q, (o) => hole(o) === v); }
    const p = /A \+ ([\d.]+) = ([\d.]*\d)/.exec(t)!, T = /(?:A \+ B|B \+ A) = ([\d.]*\d)/.exec(t)!; return only(q, th(T[1]) - (th(p[2]) - th(p[1])));
  },
  "2.5.1": (q, t, n) => { if (/three times|once more/.test(t)) { const [W, b] = /^Start/.test(t) ? n : [n[1], n[0]]; return only(q, W - 3 * b); } expect(n.length).toBe(3); return only(q, n[0] - n[1] - (n[1] - n[2])); },
  "2.5.2": (q, t, n) => { const m = /(more|less) than \w+'s\. .*? (more|less) than/.exec(t)!, s = (w: string) => (w === "more" ? 1 : -1); return only(q, Math.abs(s(m[1]) * n[0] - s(m[2]) * n[1])); },
  "2.5.3": (q, t, n) => { expect(n[0]).toBe(n[1]); return only(q, /wants to subtract .* adds/.test(t) ? n[2] - 2 * n[0] : n[2] + 2 * n[0]); },
  "2.5.4": (q, t) => { const m = /(?:is|between) ([\d(].+) (?:than|and) (.+)\?$/.exec(t)!; return only(q, ev(m[1]) - ev(m[2])); },
  "2.6.1": (q, t, n) => {
    if (/three days|Three dogs/.test(t)) return only(q, n[0] - n[1] - n[2]);
    expect(n.length).toBe(3); return only(q, n[0] - n[1] - (n[1] + (/ less than that/.test(t) ? -1 : 1) * n[2]));
  },
};
export const checkExtra2 = (q: Question, id: string): boolean => { const k = id.slice(3).replace("/us", ""); return X2[k](q, q.question, nums(q.question)); };
