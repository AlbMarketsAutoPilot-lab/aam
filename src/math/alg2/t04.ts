// Algebra 2 Topic 4: rational functions. The questions are in t04a.ts (Lessons 4.1 to 4.3) and t04b.ts (4.4 and 4.5).
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA04 } from "./extra04";
import { INTRO04 } from "./intro04";
import type { Gen } from "./shared";
import { QA } from "./t04a";
import { QB } from "./t04b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA), ...q6(QB) }, ...INTRO04, extra: EXTRA04, stride: () => (J = (J % 10) + 1) });
export const CHAPTERS: GkChapter[] = [
  CU("4.1.1", "iv"), CH("4.2.1", "ar"), CH("4.3.1", "sr"), CH("4.3.2", "md"), CH("4.4.1", "ad"),
  CU("4.5.1", "rq"), CH("4.5.2", "e1"), CH("4.5.3", "e2"),
];
