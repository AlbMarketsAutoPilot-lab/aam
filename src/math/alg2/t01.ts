// Algebra 2 Topic 1: linear functions and systems. The questions are in t01a.ts (Lessons 1.1 to 1.3) and t01b.ts (1.4 to 1.7).
import type { GkChapter } from "../gk";
import { Q6 } from "../alg1/shared";
import { builder } from "./build";
import { EXTRA01 } from "./extra01";
import { INTRO01 } from "./intro01";
import type { Gen } from "./shared";
import { QA } from "./t01a";
import { QB } from "./t01b";

const q6 = <K extends string>(t: Record<K, Gen[]>) => Object.fromEntries(Object.entries<Gen[]>(t).map(([k, [a, b, c, d, e, f]]) => [k, Q6(a, b, c, d, e, f)])) as Record<K, ReturnType<typeof Q6>>;
let J = 0;
const { CH, CU } = builder({ T: { ...q6(QA), ...q6(QB) }, ...INTRO01, extra: EXTRA01, stride: () => (J = (J % 10) + 1) });
export const CHAPTERS: GkChapter[] = [
  CH("1.1.1", "dr"), CH("1.1.2", "lu"), CH("1.1.3", "da"), CH("1.1.4", "sl"), CU("1.1.5", "ar"),
  CH("1.2.1", "tr"), CH("1.2.2", "re2"), CH("1.2.3", "di"), CH("1.2.4", "av"), CH("1.2.5", "ru"), CH("1.2.6", "tf"), CH("1.2.7", "de"),
  CH("1.3.1", "pw"), CH("1.4.1", "at"), CH("1.4.2", "af"), CH("1.4.3", "su"), CH("1.5.1", "sg"), CH("1.5.2", "si"), CH("1.5.3", "va"),
  CH("1.6.1", "sa"), CH("1.6.2", "s3"), CH("1.6.3", "e3"), CU("1.6.4", "w2"), CH("1.6.5", "is"), CH("1.7.1", "mx"), CU("1.7.2", "mw"),
];
