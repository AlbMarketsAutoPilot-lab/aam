// Algebra 2 Topic 3: polynomial functions. The questions are in t03a.ts (Lessons 3.1 to 3.4) and t03b.ts (3.5 to 3.7).
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA03 } from "./extra03";
import { INTRO03 } from "./intro03";
import type { Gen } from "./shared";
import { QA } from "./t03a";
import { QB } from "./t03b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA), ...q6(QB) }, ...INTRO03, extra: EXTRA03, stride: () => (J = (J % 10) + 1) });
export const CHAPTERS: GkChapter[] = [
  CH("3.1.1", "pv"), CH("3.1.2", "dr"), CH("3.2.1", "as"), CH("3.2.2", "mp"),
  CH("3.3.1", "cu"), CH("3.3.2", "qp"), CH("3.3.3", "bt1"), CH("3.3.4", "ptr"), CH("3.3.5", "pb"), CH("3.3.6", "bt2"),
  CH("3.4.1", "ldv"), CH("3.4.2", "sdv"), CH("3.4.3", "evs"),
  CH("3.5.1", "mg"), CH("3.5.2", "ft"), CH("3.5.3", "gvr"), CH("3.5.4", "zf"), CU("3.5.5", "so"), CH("3.5.6", "fp"), CH("3.5.7", "qi"),
  CH("3.6.1", "rr"), CH("3.6.2", "fta"), CH("3.6.3", "cjr"), CH("3.6.4", "wz"), CH("3.6.5", "cct"), CH("3.7.1", "eo"),
];
