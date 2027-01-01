// Algebra 2 Topic 6: Exponential and Logarithmic Functions. The introductions stand in intro06.ts, the extra hard questions in
// extra06.ts, and the questions in t06a.ts (Lessons 6.1 to 6.4) and t06b.ts (Lessons 6.5 to 6.7).
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA06 } from "./extra06";
import { INTRO06 } from "./intro06";
import type { Gen } from "./shared";
import { QA } from "./t06a";
import { QB } from "./t06b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA), ...q6(QB) }, ...INTRO06, extra: EXTRA06, stride: () => (J = (J % 10) + 1) });

export const CHAPTERS: GkChapter[] = [
  CH("6.1.1", "mg"), CU("6.1.2", "gd"),
  CH("6.2.1", "ci"), CH("6.2.2", "cc"),
  CH("6.3.1", "l1"), CH("6.3.2", "l2"), CH("6.3.3", "el"), CH("6.3.4", "nf"), CH("6.3.5", "nl"),
  CH("6.4.1", "dl"), CH("6.4.2", "gl"),
  CH("6.5.1", "ip"), CH("6.5.2", "pr"), CH("6.5.3", "cb"), CH("6.5.4", "pp"), CH("6.5.5", "qp"), CH("6.5.6", "wp"), CH("6.5.7", "ev"),
  CH("6.6.1", "s1"), CH("6.6.2", "s2"), CH("6.6.3", "q1"), CH("6.6.4", "q2"),
  CH("6.7.1", "gt"), CH("6.7.2", "rf"), CU("6.7.3", "gs"), CH("6.7.4", "er"), CH("6.7.5", "sn"),
];
