// Grade 6: numbers below 0 in the checkers: values, all numbers of a text with their signs, ordered pairs.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { eq, pred, V } from "../g5/kit";

/** "−3 1/2", "−$4.50", "1,200", "−20°", "15%" */
export const SV = (s: string): number => { const t = s.trim().replace(/[°%]$/, ""); return t.startsWith("−") ? -V(t.slice(1)) : V(t.replace(/^\+/, "")); };
const N = String.raw`\$?\d+(?:,\d{3})*(?:\.\d+)?(?: \d+\/\d+|\/\d+)?`;
/** all numbers; a minus sign without a space after it belongs to its number */
export const sn = (t: string) => [...t.replace(/\u00a0/g, " ").matchAll(new RegExp(`−?${N}`, "g"))].map((m) => SV(m[0]));
export const onlyS = (q: Question, v: number, unit = "") => pred(q, (o) => { if (unit) expect(o, q.question).toContain(unit); return eq(SV(o.replace(/\u00a0/g, " ").replace(unit, "")), v); });
export type Pt = [number, number];
/** the ordered pairs of a text */
export const pairs = (t: string): Pt[] => [...t.replace(/\u00a0/g, " ").matchAll(new RegExp(`\\((−?${N}), (−?${N})\\)`, "g"))].map((m) => [SV(m[1]), SV(m[2])]);
export const onlyP = (q: Question, [x, y]: Pt) => pred(q, (o) => { const [p] = pairs(o); expect(p, o).toBeDefined(); return eq(p[0], x) && eq(p[1], y); });
