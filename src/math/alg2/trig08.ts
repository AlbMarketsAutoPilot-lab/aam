// Ten slots per chapter. The six base questions, the three level-specific additions and
// the last challenge all use the same conventions for rounding, pictures and feedback.
import type { Level, Question } from "../course";
import type { Rnd } from "../gk";
import { bq } from "../g5/build";
import { de, rd } from "./log06";
import { type NC, type XY, nb } from "./shared";
import type { Argand } from "../../render/art-complex";

export type Skill = (r: Rnd, l: Level, slot: number) => Question | undefined;
export const turn = (a: number) => ((a % 360) + 360) % 360;
export const plane = (points: XY[], path?: XY[], step = 1): Argand =>
  ({ kind: "argand", points, step, ...(path ? { path } : {}) });
export const tenths = (n: number) => de(rd(n, 1));
export const measure = (r: Rnd, l: Level, question: string, value: number, unit: string, slips: NC, why: string, pic?: Question["pic"]) => {
  const a = rd(value, 1), valid = (n: number) => n > 0 && (unit !== "°" || n < 180);
  if (!valid(a)) return;
  const show = (n: number) => nb(tenths(n) + unit);
  const errors: NC = slips.map(([v, t]): [number, string] => [rd(v, 1), t]).filter(([v]) => valid(v) && Number.isFinite(v));
  return bq(r, l, question + " Round to the nearest tenth.", a, show, errors, why,
    k => valid(a + k) ? [a + k, `That is ${Math.abs(k)}${unit} too ${k > 0 ? "high" : "low"}. Keep the full calculator value until the last step.`] : undefined, pic);
};
