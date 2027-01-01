// Algebra 2 Topic 5: Rational Exponents and Radical Functions. The introductions stand in intro05.ts, the extra hard questions in
// extra05.ts, and the questions in t05a.ts (Lessons 5.1 to 5.4) and t05b.ts (Lessons 5.5 and 5.6).
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA05 } from "./extra05";
import { INTRO05 } from "./intro05";
import type { Gen } from "./shared";
import { QA } from "./t05a";
import { QB } from "./t05b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA), ...q6(QB) }, ...INTRO05, extra: EXTRA05, stride: () => (J = (J % 10) + 1) });

export const CHAPTERS: GkChapter[] = [
  CH("5.1.1", "ri"), CH("5.1.2", "rq"), CH("5.1.3", "rx"),
  CH("5.2.1", "mr"), CH("5.2.2", "qr"), CH("5.2.3", "ar"), CH("5.2.4", "cj"), CH("5.2.5", "vr"),
  CH("5.3.1", "dr"),
  CU("5.4.1", "se"), CH("5.4.2", "ep"),
  CH("5.5.1", "fo"), CH("5.5.2", "c1"), CH("5.5.3", "c2"), CH("5.5.4", "c3"), CU("5.5.5", "c4"),
  CH("5.6.1", "ii"), CH("5.6.2", "ig"), CH("5.6.3", "fi"), CH("5.6.4", "gi"), CH("5.6.5", "it"),
];
