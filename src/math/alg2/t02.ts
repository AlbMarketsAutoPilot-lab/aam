// Algebra 2 Topic 2: quadratic functions and equations. The questions are in t02a.ts (Lessons 2.1 to 2.3) and t02b.ts (2.4 to 2.7).
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA02 } from "./extra02";
import { INTRO02 } from "./intro02";
import type { Gen } from "./shared";
import { QA } from "./t02a";
import { QB } from "./t02b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA), ...q6(QB) }, ...INTRO02, extra: EXTRA02, stride: () => (J = (J % 10) + 1) });
export const CHAPTERS: GkChapter[] = [
  CH("2.1.1", "tp"), CH("2.1.2", "qg"), CU("2.1.3", "vp"), CH("2.2.1", "qe"), CH("2.2.2", "gv"), CH("2.2.3", "tp3"), CH("2.2.4", "gq"),
  CH("2.3.1", "fa"), CH("2.3.2", "zp"), CH("2.3.3", "sf"), CH("2.3.4", "fz"), CH("2.3.5", "mg"),
  CH("2.4.1", "sr"), CH("2.4.2", "ca"), CH("2.4.3", "cm"), CH("2.4.4", "cd"), CH("2.4.5", "cj"), CH("2.5.1", "csq"), CH("2.5.2", "sc"),
  CH("2.6.1", "qfm"), CU("2.6.2", "di"), CH("2.7.1", "lq"),
];
