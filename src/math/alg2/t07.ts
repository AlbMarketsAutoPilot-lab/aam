// Algebra 2 Topic 7: Trigonometric Functions. The introductions stand in intro07.ts, the extra hard questions in extra07.ts, and the
// questions in t07a.ts (Lessons 7.1 to 7.3) and t07b.ts (Lessons 7.4 to 7.6). 7.5.1 is a chapter of our own: the owner's list has none there.
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA07 } from "./extra07";
import { INTRO07 } from "./intro07";
import type { Gen } from "./shared";
import { QA7 } from "./t07a";
import { QB7 } from "./t07b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA7), ...q6(QB7) }, ...INTRO07, extra: EXTRA07, stride: () => (J = (J % 10) + 1) });

export const CHAPTERS: GkChapter[] = [
  CH("7.1.1", "r1"), CU("7.1.2", "sd"), CH("7.1.3", "sp"), CH("7.1.4", "rc"),
  CH("7.2.1", "cv"), CU("7.2.2", "arc"), CH("7.2.3", "cot"), CH("7.2.4", "rf"),
  CH("7.3.1", "un"), CH("7.3.2", "es"), CH("7.3.3", "ec"),
  CH("7.4.1", "se"), CH("7.4.2", "cq"), CH("7.4.3", "c1"), CH("7.4.4", "gs"), CH("7.4.5", "gc"), CH("7.4.6", "gb"), CH("7.4.7", "wp"), CH("7.4.8", "sy"),
  CH("7.5.1", "tg"),
  CH("7.6.1", "t1"), CH("7.6.2", "t2"), CH("7.6.3", "t3"),
];
