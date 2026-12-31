// Grade 5 Topic 3: the extra hard questions and the levels' own third ones (src/math/g5/extra03.ts), every answer worked out
// again from the words and the picture, every other option checked to be wrong. Nothing of the generators is used here.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { checkT3 } from "./check03";

const NUM = String.raw`\d+(?:,\d{3})*`;
const V = (s: string) => { expect(s).toMatch(new RegExp(`^\\$?${NUM}$`)); return Number(s.replace(/[$,]/g, "")); };
const nums = (t: string) => [...t.matchAll(new RegExp(NUM, "g"))].map((m) => V(m[0]));
const opts = (q: Question) => [q.answer, ...q.wrong.map((w) => w.option)];
/** The right answer fits and no other option does. */
const pred = (q: Question, f: (o: string) => boolean) => { expect(f(q.answer), `${q.question}: ${q.answer}`).toBe(true); for (const w of q.wrong) expect(f(w.option), `${q.question}: ${w.option} fits, too`).toBe(false); return true; };
const only = (q: Question, v: number) => pred(q, (o) => V(o) === v);
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** an expression of whole numbers, ×, +, − and powers of ten */
const ev = (e: string): number => { const s = e.replace(/,/g, "").replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, p: string) => `(10**${[...p].map((c) => SUP.indexOf(c)).join("")})`).replace(/×/g, "*").replace(/−/g, "-"); expect(s).toMatch(/^[\d\s+\-*()]+$/); return Function(`return (${s});`)() as number; };
const hole = (eq: string) => { const f = (x: number) => { const [l, r] = eq.replace("___", String(x)).split(" = "); return ev(l) - ev(r); }; const a = f(0), b = f(1); return Math.round(-a / (b - a)); };
const eqIn = (t: string) => t.replace(/^What number makes this true\? /, "");
const round = (n: number) => { const p = 10 ** (String(n).length - 1); return Math.floor(n / p + 0.5) * p; };
const truth = (o: string) => { const [l, r] = o.split(" = "); return ev(l) === ev(r); };
const parts = (a: number, b: number) => { const [t, o, u, v] = [Math.floor(a / 10) * 10, a % 10, Math.floor(b / 10) * 10, b % 10]; return [t * u, t * v, o * u, o * v]; };
const times = (s: string) => { const l = s.split(" × ").map(V); expect(l.length).toBe(2); return l; };
const far = (x: number, e: number) => Math.abs(x - e) / e;
/** a product with the regrouped digits forgotten */
const lost = (a: number, m: number) => [...String(a)].reduce((t, c, i) => t * 10 + (i ? (Number(c) * m) % 10 : Number(c) * m), 0);
/** every number written with these digits once each */
const perms = (l: number[]): number[] => (l.length < 2 ? l : l.flatMap((d, i) => perms(l.filter((_, k) => k !== i)).map((r) => d * 10 ** (l.length - 1) + r)));

const X3: Record<string, (q: Question, t: string, n: number[]) => boolean | null> = {
  "3.1.1": (q, t, n) => {
    if (/how many times as great/i.test(t)) { const e = [...t.matchAll(/[\d,]+ × [\d,]*\d/g)].map((m) => ev(m[0])); return only(q, Math.max(...e) / Math.min(...e)); }
    if (/equal to|with a power of ten/.test(t)) return pred(q, (o) => ev(o) === n[0] * n[1]);
    return /___/.test(t) ? only(q, hole(eqIn(t))) : null;
  },
  "3.1.2": (q, t, n) => {
    if (/___/.test(t)) return only(q, hole(eqIn(t)));
    if (/NOT true/.test(t)) return pred(q, (o) => !truth(o));
    if (/multiply/.test(t)) { expect(n[0] * n[1]).toBe(n[2]); const e = [...t.matchAll(/[\d,]+ × [\d,]*\d/g)].map((m) => ev(m[0])); return only(q, e[1] / e[0]); }
    expect(n.length).toBe(4); return only(q, n[0] * n[1] - n[2] * n[3]);
  },
  "3.1.3": (q, _t, n) => { expect(n.length).toBe(4); return only(q, n[2] - n[0] * n[1] * n[3]); },
  "3.2.1": (q, _t, n) => { expect(n.length).toBe(2); return pred(q, (o) => round(n[0]) * round(V(o)) === n[1]); },
  "3.2.2": (q, t, n) => {
    if (/laptops/.test(t)) return only(q, n[0] - round(n[1]) * round(n[2]) - round(n[3]) * round(n[4]));
    if (/and why/.test(t)) {
      const e = n[2] * n[3], x = n[0] * n[1]; expect(e).toBe(n[4]);
      const up = Math.max(n[2], n[3]) > Math.max(n[0], n[1]);
      expect([n[2], n[3]].sort((a, b) => a - b)).toEqual([round(n[0]), round(n[1])].sort((a, b) => a - b));
      expect(Math.min(n[2], n[3]) > Math.min(n[0], n[1])).toBe(up);
      return pred(q, (o) => o === `${e > x ? "More" : "Less"}, because both numbers were rounded ${up ? "up" : "down"}`);
    }
    expect(n[1]).toBe(n[2]); return only(q, n[0] / round(n[1]));
  },
  "3.3.1": (q, _t, n) => { const s = n[1] / n[0]; expect(s * n[2]).toBe(n[3]); return only(q, s * n[4]); },
  "3.3.2": (q, _t, n) => { expect(n.length).toBe(3); const b = n[0] * n[1]; return only(q, n[0] + b + b + n[2]); },
  "3.4.1": (q) => { const p = q.pic as unknown as { top: number[]; left: number[]; show: (number | null)[]; askTop: number; askLeft: number }; expect([p.askTop, p.askLeft, p.show[3]]).toEqual([0, 1, null]); const top = p.show[0]! / p.left[0], side = p.show[2]! / top; expect(p.show[1]).toBe(p.left[0] * p.top[1]); return only(q, (top + p.top[1]) * (p.left[0] + side)); },
  "3.4.2": (q, t, n) => {
    if (/NOT/.test(t)) return pred(q, (o) => !truth(o));
    const b = /^A two/.test(t) ? n[0] : n[3], l = /^A two/.test(t) ? n.slice(1) : n.slice(0, 3), ok = [...Array(100).keys()].filter((x) => { if (x < 11) return false; const p = parts(x, b); return l.every((v) => { const i = p.indexOf(v); if (i >= 0) p.splice(i, 1); return i >= 0; }); });
    expect(ok.length, t).toBe(1); return only(q, ok[0] * b);
  },
  "3.4.3": (q, t, n) => {
    if (/too (great|small)/.test(t)) { const s = Number([...String(n[1])].reverse().join("")); expect(/too great/.test(t)).toBe(s > n[1]); return only(q, n[0] * Math.abs(s - n[1])); }
    expect(n[0] * n[1]).toBe(n[2]); return only(q, n[3] * n[4]);
  },
  "3.5.1": (q, t, n) => {
    if (/two-digit number\?$/.test(t)) return pred(q, (o) => { const v = V(o); return n[0] * (v % 10) === n[1] && n[0] * (v - (v % 10)) === n[2]; });
    const w = [...t.matchAll(/the (greatest|smallest) (three|two)-digit/g)].map((m) => m[1]), f = (l: number[], g: string) => (g === "greatest" ? Math.max : Math.min)(...perms(l));
    expect([n.length, w.length]).toEqual([5, 2]); return only(q, f(n.slice(0, 3), w[0]) * f(n.slice(3), w[1]));
  },
  "3.6.1": (q, t, n) => { if (/greatest|least/.test(t)) { const v = opts(q).map(ev), top = (/greatest/.test(t) ? Math.max : Math.min)(...v); return pred(q, (o) => ev(o) === top); } expect(n.length).toBe(4); return only(q, n[0] * n[1] - n[2] * n[3]); },
  "3.7.1": (q, t, n) => {
    if (/first mistake/.test(t)) {
      const [a, b, x, y, s] = n, o = a * (b % 10), r = a * (b - (b % 10)); if (x !== o) expect(x).toBe(lost(a, b % 10));
      const k = x !== o ? "In the ones row" : y !== r ? "In the tens row" : s !== x + y ? "In the product" : "There is no mistake";
      if (k !== "In the product") expect(s).toBe(x + y); return pred(q, (z) => z === k);
    }
    if (/Which multiplication/.test(t)) return pred(q, (o) => { const [x, y] = times(o); return x === n[0] && y === (/tens row/.test(t) ? n[1] - (n[1] % 10) : n[1] % 10); });
    return pred(q, (o) => n[0] * V(o) === n[2] && n[0] * (V(o) % 10) === n[1]);
  },
  "3.7.2": (q, t, n) => {
    if (/□/.test(t)) { const s = /= ([\d,□]+)$/.exec(t)![1]; return pred(q, (o) => V(s.replace("□", o)) === n[0] * n[1]); }
    if (/___/.test(t)) return only(q, hole(eqIn(t)));
    expect(n[0]).toBe(n[2]); return only(q, n[0] * n[1] + n[2] * n[3]);
  },
  "3.8.1": (q, t, n) => (/times as many/.test(t) ? only(q, n[0] * n[1] - n[0]) : only(q, n[0] * n[1] + n[2] * n[3] - n[4])),
  "3.9.1": (q, _t, n) => {
    const [g, k] = [Math.max(n[0], n[1]), Math.min(n[0], n[1])], W = n[2]; expect(k).toBeLessThan(100); expect(far(W, round(g) * round(k))).toBeGreaterThan(0.4);
    const why = W === g * (k % 10) ? "Found only the ones row" : W === g + k ? "Added instead of multiplying" : W === g * k * 10 ? "Wrote one zero too many" : W === g * (k % 10) + g * Math.floor(k / 10) ? "Lost the zero of the tens row" : "?";
    return pred(q, (o) => o === why);
  },
  "3.9.2": (q, t, n) => {
    if (/apples/.test(t)) { const e = n[0] - round(n[1]) * round(n[2]) - round(n[3]) * round(n[4]); expect(far(V(q.answer), e)).toBeLessThan(0.25); for (const w of q.wrong) expect(far(V(w.option), e)).toBeGreaterThan(0.4); return only(q, n[0] - n[1] * n[2] - n[3] * n[4]); }
    if (/Which estimate/.test(t)) return pred(q, (o) => o.replace(/,/g, "") === `${n.map(round).slice(0, 2).join(" × ")} + ${n.map(round).slice(2).join(" × ")}`);
    if (/What does an estimate/.test(t)) { const e = round(n[0]) * round(n[1]) + round(n[2]) * round(n[3]), d = far(n[4], e); expect(d < 0.25 || d > 0.4).toBe(true); return pred(q, (o) => o === (d < 0.25 ? "It is reasonable" : n[4] > e ? "It is far too great" : "It is far too small")); }
    const e = round(n[1]) * round(n[2]) + round(n[3]) * round(n[4]); expect(n[1] * n[2] + n[3] * n[4] >= n[0]).toBe(e >= n[0]);
    return pred(q, (o) => o === `${e >= n[0] ? "Yes" : "No"}: there are about ${String(e).replace(/\B(?=(\d{3})+$)/g, ",")} sheets`);
  },
};
export const checkExtra3 = (q: Question, id: string): boolean => X3[id.slice(3)](q, q.question, nums(q.question)) ?? checkT3(q) ?? false;
