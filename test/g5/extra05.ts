// Grade 5 Topic 5: the extra hard questions and the levels' own third ones (src/math/g5/extra05.ts), every answer worked out
// again from the words and the picture, every other option checked to be wrong. Nothing of the generators is used here.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";

const NUM = String.raw`\d+(?:,\d{3})*`;
const V = (s: string) => { expect(s).toMatch(new RegExp(`^\\$?${NUM}$`)); return Number(s.replace(/[$,]/g, "")); };
const nums = (t: string) => [...t.matchAll(new RegExp(NUM, "g"))].map((m) => V(m[0]));
const opts = (q: Question) => [q.answer, ...q.wrong.map((w) => w.option)];
/** The right answer fits and no other option does. */
const pred = (q: Question, f: (o: string) => boolean) => { expect(f(q.answer), `${q.question}: ${q.answer}`).toBe(true); for (const w of q.wrong) expect(f(w.option), `${q.question}: ${w.option} fits, too`).toBe(false); return true; };
const only = (q: Question, v: number) => pred(q, (o) => V(o) === v);
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** a calculation, from its signs */
const ev = (e: string): number => { const s = e.replace(/,/g, "").replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹])/g, (_, p: string) => `(10**${SUP.indexOf(p)})`).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-"); expect(s).toMatch(/^[\d\s+\-*/()]+$/); return Function(`return (${s});`)() as number; };
const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9;
/** both sides are equal with this number in the blank */
const fits = (e: string, o: string) => { const [l, r] = e.replace("___", o).split(" = "); return eq(ev(l), ev(r)); };
const equation = (t: string) => new RegExp(String.raw`(?:___|${NUM})(?: [+×÷] (?:___|${NUM}))* = (?:___|${NUM})(?: [+×÷] (?:___|${NUM}))*`).exec(t)![0];
const times = (s: string) => (s === "is divided by 10" ? 0.1 : V(/becomes (\S+) times/.exec(s)![1]));
const divs = (t: string) => [...t.matchAll(new RegExp(`(${NUM}) ÷ (${NUM})`, "g"))].map((m) => [V(m[1]), V(m[2])]);
const RR = (N: number, d: number) => `${Math.floor(N / d)}${N % d ? ` R ${N % d}` : ""}`;
const bare = (s: string) => s.replace(/,/g, "");
/** the estimate: the divisor to the nearest ten, the dividend to the nearest basic fact (up to 12) with it */
const est = (N: number, d: number) => { const d0 = Math.floor(d / 10 + 0.5) * 10; let e = 0; for (const u of [10, 100]) for (let f = 1; f <= 12; f++) if (Math.abs(d0 * f * u - N) < Math.abs(d0 * e - N)) e = f * u; return { e, d0, N0: d0 * e }; };
/** the estimate is right, and every other option is far from it and from the exact value */
const far = (q: Question, e: number, exact: number) => { for (const w of q.wrong) { expect(Math.abs(V(w.option) - e) / e, `${q.question}: ${w.option}`).toBeGreaterThan(0.2); expect(Math.abs(V(w.option) - exact), `${q.question}: ${w.option} is as good`).toBeGreaterThan(2 * Math.abs(e - exact)); } return only(q, e); };
type Pic = { kind: string; top: number[]; side: number; show: (number | null)[]; askSide?: boolean };
const all = (x: number, t: string) => { expect(Number.isInteger(x), t).toBe(true); return x; };

const X5: Record<string, (q: Question, t: string, n: number[]) => boolean> = {
  "5.1.1": (q, t) => {
    if (/power of ten/.test(t)) return pred(q, (o) => fits(equation(t), o));
    if (/10 times as great( as|\?)/.test(t)) return pred(q, (o) => eq(ev(o), 10 * ev(/[\d,]+ ÷ \d+/.exec(t)![0])));
    const m = /quotient (?:of a division is )?(\d+)\..* dividend (becomes \S+ times as great), and the divisor (.+?)\. What/.exec(t)!;
    return pred(q, (o) => eq(V(o), (V(m[1]) * times(m[2])) / times(m[3])));
  },
  "5.1.2": (q, t) => (/___/.test(t) ? pred(q, (o) => fits(equation(t), o)) : only(q, /0*$/.exec(String(ev(/[\d,]+ ÷ \d+/.exec(t)![0])))![0].length)),
  "5.1.3": (q, _t, n) => { expect(n.length).toBe(3); return only(q, n[0] / n[1] / n[2]); },
  "5.2.1": (q, t) => {
    if (/___/.test(t)) { const d = V(/÷ (\d+)/.exec(t)![1]), e = V(/(?:estimate|about) (\d+)\. Which/.exec(t)![1]); return pred(q, (o) => est(V(o), d).e === e); }
    if (/dividend/.test(t)) {
      const [N, d] = divs(t)[0], x = est(N, d); expect(t).toContain(String(x.d0));
      for (const w of q.wrong) { const f = V(w.option) / x.d0; expect(!Number.isInteger(f) || String(f).replace(/0+$/, "").length > 1 || Math.abs(V(w.option) - N) > Math.abs(x.N0 - N), `${t}: ${w.option}`).toBe(true); }
      return only(q, x.N0);
    }
    if (/is about \d/.test(t)) { const e = V(/about (\d+)/.exec(t)![1]); return pred(q, (o) => { const [N, d] = divs(o)[0]; expect(Math.abs(N / d - est(N, d).e) / est(N, d).e).toBeLessThan(0.16); return Math.abs(N / d - e) / e < 0.16; }); }
    const [N, d] = divs(t)[0], w = V(/ is (?:a little more than )?([\d,]+)\./.exec(t)![1]), { e } = est(N, d), k = w / (N / d) > 5 ? "far too great" : w / (N / d) < 0.2 ? "far too small" : "a sensible answer";
    return pred(q, (o) => o === `It is ${k}: the quotient is about ${e}`);
  },
  "5.2.2": (q, t, n) => {
    if (/packs the rest|ties the rest/.test(t)) return far(q, est(n[0] - n[1], n[2]).e, (n[0] - n[1]) / n[2]);
    expect(n.length).toBe(3); return far(q, n[2] / est(n[0], n[1]).e, n[2] / (n[0] / n[1]));
  },
  "5.3.1": (q, t) => {
    const p = q.pic as unknown as Pic, side = p.show.map((x, i) => (x === null ? null : x / p.top[i])).filter((x) => x !== null); expect(p.kind).toBe("amodel");
    for (const s of side) expect(s).toBe(p.side);
    const N = p.top.reduce((a, b) => a + b * side[0]!, 0);
    if (/Which division/.test(t)) { expect(p.askSide || p.show.includes(null)).toBe(false); return pred(q, (o) => bare(o) === `${N} ÷ ${p.side}`); }
    expect([p.askSide, side.length]).toEqual([true, 1]); return only(q, N);
  },
  "5.4.1": (q, t, n) => {
    if (/one more/.test(t)) return only(q, all(n[0] / n[1], t) - n[2] - n[3]);
    if (/Which partial/.test(t)) { const [N, d] = divs(t)[0] ?? n; return pred(q, (o) => nums(o).reduce((a, b) => a + b, 0) * d === N); }
    if (/subtracted/.test(t)) return only(q, n[1] * n[2]);
    if (/use up/.test(t)) return only(q, n[2] * n[3]);
    if (/partial quotients/.test(t)) return only(q, n[0] * (n[1] + n[2] + n[3]) + n[4]);
    return only(q, (n[0] + n[2] + n[3]) * n[1] + n[4]);
  },
  "5.5.1": (q, t) => {
    const r = V(/remainder (?:is )?(\d+)/.exec(t)![1]), d = V(/divided by (\d+)/.exec(t)![1]), l = [...Array(900)].map((_, i) => 100 + i).filter((x) => x % d === r);
    return only(q, /greatest/.test(t) ? l[l.length - 1] : l[0]);
  },
  "5.5.2": (q, _t, n) => { const [N, d, p] = n; expect(N % d).toBeGreaterThan(0); expect(q.answer[0]).toBe("$"); return only(q, Math.ceil(N / d) * p); },
  "5.6.1": (q, _t, n) => { const [d, k, r, e] = n; expect(r).toBeLessThan(d); return pred(q, (o) => bare(o) === RR(d * k + r, e)); },
  "5.6.2": (q, t, n) => {
    if (/hidden/.test(t)) { expect(n[2]).toBe(n[0] + 1); return only(q, n[0] * (n[1] + n[3]) + n[1]); }
    if (/For which division|Which division/.test(t)) { expect(n[0] * n[1]).toBe(n[2]); return pred(q, (o) => { const [N, d] = divs(o)[0]; expect(d).toBe(n[1]); return Math.floor(N / d) === n[0]; }); }
    if (/groups of/.test(t)) { const d0 = V(/groups of (\d+)/.exec(t)![1]), N = V(/fit in (\d+)/.exec(t)![1]); expect(t).toMatch(/\d+ to \d+/); return only(q, Math.floor(N / d0)); }
    // the product is some number of divisors: what is left is a remainder that, with what goes over, makes whole groups
    const [d] = n, o = n[2]; return only(q, Math.ceil(o / d) * d - o);
  },
  "5.7.1": (q, t) => {
    if (/___/.test(t)) return pred(q, (o) => fits(equation(t), o));
    const m = /A ÷ (\d+) = (\d+)/.exec(t)!, e = V(/A ÷ (\d+) = B/.exec(t)![1]); return pred(q, (o) => V(o) * e === V(m[1]) * V(m[2]));
  },
  "5.7.2": (q, _t, n) => { const [N, a, b] = n; expect(b).toBe(a + 10); return pred(q, (o) => N / V(o) > a && N / V(o) < b); },
  "5.8.1": (q, t, n) => { expect(n.length).toBe(4); return only(q, all((n[3] - n[0] * n[1]) / n[2], t)); },
  "5.8.2": (q, t, n) => {
    if (/Which calculation/.test(t)) return pred(q, (o) => eq(ev(o), n[0] / n[1]));
    if (/ together\. /.test(t)) { const s = all(n[0] / (n[1] + n[2] + 1), t); return only(q, (n[1] - n[2]) * s); }
    if (/^A (?:truck|stadium)/.test(t)) return only(q, all(n[0] / n[1], t) * n[2]);
    expect(t).toContain(" more "); return only(q, all(n[1] / (n[0] - 1), t));
  },
};
export const checkExtra5 = (q: Question, id: string): boolean => { expect(opts(q).length).toBe(4); return X5[id.slice(3)](q, q.question, nums(q.question)); };
