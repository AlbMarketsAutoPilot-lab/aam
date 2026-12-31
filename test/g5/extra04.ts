// Grade 5 Topic 4: the extra hard questions and the levels' own third ones (src/math/g5/extra04.ts), every answer worked out
// again from the words, every other option checked to be wrong. Nothing of the generators is used here.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";

const NUM = String.raw`\$?\d+(?:,\d{3})*(?:\.\d+)?`;
const V = (s: string) => { expect(s).toMatch(new RegExp(`^${NUM}$`)); return Number(s.replace(/[$,]/g, "")); };
const nums = (t: string) => [...t.matchAll(new RegExp(NUM, "g"))].map((m) => V(m[0]));
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
/** The right answer fits and no other option does. */
const pred = (q: Question, f: (o: string) => boolean) => { expect(f(q.answer), `${q.question}: ${q.answer}`).toBe(true); for (const w of q.wrong) expect(f(w.option), `${q.question}: ${w.option} fits, too`).toBe(false); return true; };
const only = (q: Question, v: number) => { for (const w of q.wrong) V(w.option); return pred(q, (o) => near(V(o), v)); };
/** the same in dollars: every option is written in dollars */
const usd = (q: Question, v: number) => { for (const o of [q.answer, ...q.wrong.map((w) => w.option)]) expect(o).toMatch(/^\$\d+(,\d{3})*(\.\d\d)?$/); return only(q, v); };
const ev = (e: string): number => { const s = e.replace(/[$,]/g, "").replace(/×/g, "*").replace(/−/g, "-"); expect(s).toMatch(/^[\d\s.+\-*()]+$/); return Function(`return (${s});`)() as number; };
const hole = (eq: string) => { const f = (x: number) => { const [l, r] = eq.replace("___", String(x)).split(" = "); return ev(l) - ev(r); }, a = f(0), b = f(1); return -a / (b - a); };
const eqOf = (t: string) => /[\d$(_][^:?]*___[^:?]*$/.exec(t.replace(/^.*(?:\?|:) /, ""))![0];
const fl = Math.floor, r1 = (x: number) => fl(x + 0.5);
/** the numbers of a sentence that holds these words */
const get = (t: string, r: RegExp) => { const m = r.exec(t); expect(m, `${r} in ${t}`).not.toBeNull(); return m!.slice(1).map((x) => V(x)); };
const N = `(${NUM})`;
const R = (s: string) => new RegExp(s.replace(/#/g, N));

const X4: Record<string, (q: Question, t: string, n: number[]) => boolean> = {
  "4.1.1": (q, t) => { expect(t).toContain("1 greater"); const [a, A, b] = get(t, R("multiplies # by a power of ten and gets #\\. .* multiplies # by")); return only(q, (b * A * 10) / a); },
  "4.1.2": (q, t, n) => {
    if (/places? to the right/.test(t)) { const k = get(t, /(\d) places? to the right/)[0]; return only(q, 10 ** k); }
    if (/times as great/.test(t)) { const h = /great as (.+) is (.+)\?/.exec(t), k = /^(.+) is how many times as great as (.+)\?/.exec(t); return only(q, h ? ev(h[2]) / ev(h[1]) : ev(k![1]) / ev(k![2])); }
    if (/^One school/.test(t)) return usd(q, (n[0] - n[1]) * n[2]);
    return usd(q, n[0] * (n[1] - n[2]));
  },
  "4.1.3": (q, t, n) => {
    if (/then/.test(t)) { expect(n.length).toBe(3); return only(q, n[2] / n[0] / n[1]); }
    const [a, A, y] = n; expect(n.length).toBe(3); return only(q, (y * a) / A);
  },
  "4.2.1": (q, t, n) => {
    if (/decimal/.test(t)) { const [m, e] = n; return pred(q, (o) => { expect(Math.abs(V(o) % 1 - 0.5)).toBeGreaterThan(0.05); return r1(V(o)) * m === e; }); }
    if (/enough/.test(t)) {
      const [B, m, a] = /^\d/.test(t) ? [n[2], n[0], n[1]] : n, yes = m * a < B; expect(B % m).toBe(0); expect(r1(a) * m).toBe(B);
      return pred(q, (o) => o === (yes ? `Yes: each one costs less than $${B / m}` : `No: each one costs more than $${B / m}`));
    }
    expect(n.length).toBe(5); return usd(q, n[0] - n[1] * r1(n[2]) - n[3] * r1(n[4]));
  },
  "4.3.1": (q, t) => { const [m, a, b] = get(t, R("puts # groups of # rods and # small")); let c = m * b, r = m * a + fl(c / 10); c %= 10; const f = fl(r / 10); r %= 10; return only(q, c + r + f); },
  "4.3.2": (q, _t, n) => { const [b, a] = n, l = [fl(b / 10) * 10, b % 10], u = [fl(a), Math.round((a % 1) * 10) / 10], p = l.flatMap((x) => u.map((y) => x * y)); expect(n.length).toBe(2); return only(q, Math.max(...p) - Math.min(...p)); },
  "4.4.1": (q, t, n) => {
    if (/ \+ /.test(t)) return only(q, ev(/[\d.]+(?: \+ [\d.]+)+/.exec(t)![0]));
    if (/divide/i.test(t)) return only(q, n[0] * n[1]);
    return only(q, n[0] * n[2] - n[0] * n[1]);
  },
  "4.4.2": (q, t, n) => {
    if (/ \+ /.test(t)) return only(q, ev(/[\d.]+ × [\d.]+ \+ [\d.]+ × [\d.]+/.exec(t)![0]));
    if (/zero/.test(t)) return only(q, fl(n[0] / 10) * 9 * n[1]);
    const [x, a] = get(t, R("find # × #")), [o, a2, A] = get(t, R("(?:is|give) # × # = #")); expect([o, a2]).toEqual([x % 10, a]); expect(near(o * a, A)).toBe(true); return only(q, x * a - A);
  },
  "4.4.3": (q, t, n) => {
    if (/box/.test(t)) { expect(n.length).toBe(4); return only(q, n[3] * (n[0] * n[1] + n[2])); }
    expect(n.length).toBe(3); expect(n[1]).toBe(5); return only(q, 5 * n[0] + 2 * (n[0] + n[2]));
  },
  "4.4.4": (q, t) => {
    if (/___/.test(t)) return only(q, hole(eqOf(t)));
    const k = /^To/.test(t) ? get(t, R("find # × #, .* adds # and #\\.")) : (([m, w, P, f, m2, a]) => { expect([m2, m * w]).toEqual([m, P]); return [m, a, P, f]; })(get(t, R("that # × # = # and adds # to find # × #\\. ")));
    expect(k[2]).toBe(k[0] * fl(k[1])); expect(near(fl(k[1]) + k[3], k[1])).toBe(true); return only(q, k[0] * k[1] - k[2] - k[3]);
  },
  "4.5.1": (q, t) => { const [a, b] = get(t, /colors (\d) columns blue and then (\d) rows/); let c = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (i >= a && j >= b) c++; return only(q, c / 100); },
  "4.6.1": (q, t) => { const [b] = get(t, /squares, (\d) of the 10 rows/), [p] = get(t, R("second square is #\\. ")); const c = (p * 100) / b; expect(near(c, Math.round(c)) && c > 0.5 && c < 9.5).toBe(true); return only(q, (1 + c / 10) * (b / 10)); },
  "4.6.2": (q, _t, n) => { const [a, b, w, u, f, g] = n; expect([w, u]).toEqual([fl(a), fl(b)]); expect(near(w + f, a) && near(u + g, b)).toBe(true); return only(q, a * b - w * u - f * g); },
  "4.6.3": (q, t, n) => {
    if (/ × /.test(t)) { expect(near(n[0] * n[1], n[2])).toBe(true); expect(n[3]).toBe(n[0]); expect(near(n[4] * 10, n[1])).toBe(true); return only(q, n[3] * n[4]); }
    if (/greater/.test(t)) return only(q, n[0] * n[1] - n[0] - n[1]);
    expect(n.length).toBe(2); return only(q, n[1] * (n[0] - n[1]));
  },
  "4.7.1": (q, t, n) => {
    if (/___/.test(t)) return only(q, hole(eqOf(t)));
    if (/thousandths/.test(t)) return only(q, n[0] * n[1] * 1000);
    expect(n[2]).toBe(n[1]); return only(q, n[1] - n[0] * n[1]);
  },
  "4.8.1": (q, t) => { const m = R("^# × # = #\\.").exec(t)!; expect(near(V(m[1]) * V(m[2]), V(m[3]))).toBe(true); return only(q, hole(/[\d.]+ × ___ = [\d.,]+$/.exec(t)![0])); },
  "4.8.2": (q, t, n) => {
    if (/___/.test(t)) return usd(q, hole(eqOf(t)));
    if (/jar/.test(t)) { const c = [...t.matchAll(/(\d+) (quarter|dime|nickel)s/g)].map((m) => Number(m[1]) * { quarter: 25, dime: 10, nickel: 5 }[m[2] as "dime"]); expect(c.length).toBe(2); return usd(q, n[2] - (c[0] + c[1]) / 100); }
    const [m, a] = get(t, R("[Ww]hat is # × #\\?")), k = get(t, R("# × # = #,? and # × # cents = # cents")); expect([k[0], k[1], k[3]]).toEqual([m, fl(a), m]); expect([k[2], k[5]]).toEqual([m * k[1], m * k[4]]); expect(near(k[1] + k[4] / 100, a)).toBe(true); return usd(q, m * a);
  },
  "4.9.1": (q, t, n) => {
    if (/expression/.test(t)) return pred(q, (o) => near(ev(o), n[0] * n[1] + n[2]));
    if (/first hour/.test(t)) { const [f, r, h] = n; expect(n.length).toBe(3); return usd(q, f + (h - 1) * r); }
    const [m, a, S] = /has saved \$\d+ for/.test(t) ? [n[1], n[2], n[0]] : n; return usd(q, m * a - S);
  },
  "4.9.2": (q, t, n) => {
    if (/coupon/.test(t)) return usd(q, n[0] * n[1] - n[2]);
    if (/fair/.test(t)) { expect(n.length).toBe(4); return usd(q, Math.abs(n[0] + n[3] * n[1] - n[3] * n[2])); }
    if (/children/.test(t)) return usd(q, n[2] * n[0] + n[3] * (n[0] - n[1]));
    const [B, h, r, c, w] = n; expect(n.length).toBe(5); return usd(q, B - w * (h * r - c));
  },
};
export const checkExtra4 = (q: Question, id: string) => X4[id.slice(3).replace("/us", "")](q, q.question, nums(q.question));
