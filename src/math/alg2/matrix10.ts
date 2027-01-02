import type { Level, Question } from "../course";
import type { Rnd } from "../gk";
import { bq } from "../g5/build";
import { P, imp } from "./shared";

export type Skill = (r: Rnd, l: Level, j: number) => Question | undefined;
export type M = number[][];
export const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
export const scale = (a: M, k: number) => a.map((row) => row.map((x) => k * x));
export const add = (a: M, b: M, k = 1) => a.map((row, i) => row.map((x, j) => x + k * b[i][j]));
export const mul = (a: M, b: M) => a.map((row) => b[0].map((_, j) => row.reduce((s, x, i) => s + x * b[i][j], 0)));
export const det = ([[a, b], [c, d]]: M) => a * d - b * c;
export const inverse = ([[a, b], [c, d]]: M) =>
  scale(
    [
      [d, -b],
      [-c, a],
    ],
    1 / (a * d - b * c),
  );
export const trans = (a: M) => a[0].map((_, j) => a.map((row) => row[j]));
export const fmt = (a: M, mask = "") =>
  "⟦" +
  a
    .map((row, i) =>
      row
        .map((x, j) => mask[i * row.length + j] || imp(x))
        .map((x, j) => (x === "." ? imp(row[j]) : x))
        .join(", "),
    )
    .join("; ") +
  "⟧";
export const dims = (a: M) => a.length + " by " + a[0].length;
export const pair = (a: number, b: number) => `(${imp(a)}, ${imp(b)})`;
export const random = (r: Rnd, n: number) => 1 + Math.floor(r() * n);
export const signed = (r: Rnd, n: number) => random(r, n) * (r() < 0.5 ? -1 : 1);
export const array = (r: Rnd, h: number, w: number, n: number) => seq(h).map(() => seq(w).map(() => signed(r, n)));
export const dot = (a: M, b: M, i = 0, j = 0) =>
  `Row ${i + 1} against column ${j + 1} gives ${a[i].map((x, k) => `(${imp(x)}) × (${imp(b[k][j])})`).join(" + ")} = ${imp(mul(a, b)[i][j])}.`;
export const minor = ([[a, b], [c, d]]: M) =>
  `(${imp(a)}) × (${imp(d)}) − (${imp(b)}) × (${imp(c)}) = ${imp(a * d - b * c)}`;
export function ask(r: Rnd, l: Level) {
  function matrix(q: string, a: M, why: string, errors: [M, string][] = [], show = fmt) {
    const flip = a.map((row) => [...row].reverse()),
      neg = scale(a, -1);
    const slips: [M, string][] = [
      ...errors,
      [flip, "That reverses the column order."],
      [[...a].reverse(), "That interchanges the first and last rows."],
      [neg, "That changes every sign."],
      [a.map((row) => row.map(Math.abs)), "That drops the negative signs."],
      [a.map((row) => row.map((x, j) => (j ? x : -x))), "That reverses signs in the first column."],
      [a.map((row) => row.map((x, j) => (j ? -x : x))), "That reverses signs outside the first column."],
    ];
    return P(
      r,
      l,
      q,
      show(a),
      slips.map(([v, s]) => [show(v), s]),
      why,
    );
  }
  function scalar(q: string, a: number, why: string, errors: [number, string][] = [], show = imp) {
    const options: [number, string][] = [
      ...errors,
      [-a, "That reverses the sign."],
      [2 * a, "That counts the result twice."],
      [a / 2, "That halves the required value."],
      [a + 1, "That is one too high."],
      [a - 1, "That is one too low."],
    ];
    return bq(
      r,
      l,
      q,
      a,
      show,
      options.filter(([v]) => Number.isFinite(v)),
      why,
      (d) => [a + d, `That is ${Math.abs(d)} too ${d > 0 ? "high" : "low"}. Recheck the signed arithmetic.`],
      undefined,
      true,
    );
  }
  return { matrix, scalar };
}
