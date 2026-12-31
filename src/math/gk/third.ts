// Math mode, Kindergarten: the 3rd question of the levels whose maker has only 2 (docs/PLAN.md, step 4). All use questions that
// have their voice clip already.
import type { Thing } from "../../render/art-count";
import { cap, card, count, int, many, missing, NOUN, next, row10, seedOf, two, W, whichPic, type Rnd, type Thirds } from "./shared";
import { numSentences } from "./t02";
import { partOf } from "./t03";
import { awayPic, subQ } from "./t07";
import { count20, rows20 } from "./t09";
import { countGroups, rowsOf } from "./t11";
import { buildCount, faceLike } from "./t13";

type Range = [number, number];
/** Identify numbers: count the hearts, in a row or anywhere on the card. */
const tells = ([a, b]: Range, [c, d]: Range, up: number): Thirds => ({
  easy: (rnd) => { const n = int(rnd, a, b); return count(rnd, "easy", "Which number tells how many hearts there are?", NOUN.heart, n, row10("heart", n), 1, up); },
  medium: (rnd) => { const n = int(rnd, c, d); return count(rnd, "medium", "Which number tells how many hearts there are?", NOUN.heart, n, card([many(n, "heart")], seedOf(rnd)), 1, up); },
});
/** Choose the number that you hear: the voice says a number, the answers are pictures. */
const heard = (rnd: Rnd, level: "easy" | "medium", t: Thing, n: number, up: number) => {
  const q = whichPic(rnd, level, `Listen, then choose the picture with that many ${NOUN[t][1]}.`, NOUN[t], n, (k) => row10(t, k), 1, up, "picture", { say: `n-${n}`, speak: `${cap(W(n))}.` });
  return { ...q, wrong: q.wrong.map((w) => ({ ...w, text: w.text.replace(/ You need \d+\./, ` The voice said ${W(n)}.`) })) };
};
const hears = (easy: Range, medium: Range, up: number): Thirds => ({ easy: (rnd) => heard(rnd, "easy", "square", int(rnd, ...easy), up), medium: (rnd) => heard(rnd, "medium", "circle", int(rnd, ...medium), up) });

export const THIRDS: Record<string, Thirds> = {
  "gk-1.3.1": tells([1, 3], [1, 3], 4),
  "gk-1.3.2": hears([1, 3], [1, 3], 4),
  "gk-1.6.1": tells([1, 3], [3, 5], 5),
  "gk-1.6.2": hears([1, 3], [3, 5], 5),
  "gk-3.2.1": tells([4, 7], [5, 7], 7),
  "gk-3.2.2": hears([4, 7], [5, 7], 7),
  "gk-3.4.1": tells([6, 9], [7, 9], 9),
  "gk-3.4.2": hears([6, 9], [7, 9], 9),
  "gk-3.6.1": tells([7, 10], [8, 10], 10),
  "gk-3.6.2": hears([7, 10], [8, 10], 10),
  "gk-2.5.4": { easy: (rnd) => numSentences(rnd, "easy", ...two(rnd, 1, 3)) },
  // every lantern is taken away: 0 are left
  "gk-7.1.1": { easy: (rnd) => { const n = int(rnd, 2, 3); return subQ(rnd, "easy", "How many lanterns are left?", n, n, "all the lanterns", "the lanterns crossed out", { pic: awayPic("lantern", n, n) }); } },
  "gk-8.4.4": { easy: (rnd) => { const s = int(rnd, 2, 3); return partOf(rnd, "easy", s, int(rnd, 1, s - 1)); }, medium: (rnd) => partOf(rnd, "medium", 4, int(rnd, 1, 3)) },
  "gk-1.7.1": { medium: (rnd) => whichPic(rnd, "medium", "Which picture shows 0 mooncakes?", NOUN.mooncake, 0, (k) => card([[...many<Thing>(k, "mooncake"), "coin", "coin"]]), 0, 3) },
  "gk-1.9.1": { easy: (rnd) => next(rnd, "easy", 1, 1, 1, 5), medium: (rnd) => missing(rnd, "medium", 1, 3, 1, 1, 5) },
  "gk-9.4.5": { easy: (rnd) => { const n = int(rnd, 11, 14); return count20(rnd, "easy", "Which number tells how many hearts there are?", NOUN.heart, n, rows20("heart", n, true), "rows", [1, 20]); } },
  "gk-11.3.4": { easy: (rnd) => { const n = int(rnd, 1, 3); return countGroups(rnd, "easy", "How many stars are there?", NOUN.star, n, rowsOf("star", 10 * n), "rows"); } },
  "gk-12.5.4": { hard: (rnd) => faceLike(rnd, "hard", "square", "cube") },
  "gk-12.5.5": { hard: (rnd) => faceLike(rnd, "hard", "circle", "cone") },
  "gk-12.5.6": { hard: (rnd) => faceLike(rnd, "hard", "circle", "cylinder") },
  "gk-13.7.1": { hard: 
    // two rows, one on the other: 3 and 2, 3 and 3, or 4 and 3
    (rnd) => { const n = int(rnd, 5, 7), low = Math.ceil(n / 2); return buildCount(rnd, "hard", n, Array.from({ length: n }, (_, i) => (i < low ? [i, 0, 0] : [i - low, 0, 1]))); } },
};
