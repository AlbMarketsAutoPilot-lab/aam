// Algebra 2 (docs/STEP7.md), built as Algebra 1 (src/math/alg1.ts): every chapter has a generator, its pictures are drawn from its numbers,
// and the tests work every answer out again (test/math-alg2.test.ts, test/alg2/). Each chapter goes past Algebra 1. One file per Topic:
// src/math/alg2/tNN.ts; what several Topics use is in alg2/shared.ts. data/math/alg2/ is written by tools/math/make-gk.mjs.
import type { GkChapter } from "./gk";
import { CHAPTERS as T1 } from "./alg2/t01";
import { CHAPTERS as T2 } from "./alg2/t02";
import { CHAPTERS as T3 } from "./alg2/t03";
import { CHAPTERS as T4 } from "./alg2/t04";
import { CHAPTERS as T5 } from "./alg2/t05";
import { CHAPTERS as T6 } from "./alg2/t06";
import { CHAPTERS as T7 } from "./alg2/t07";
import { CHAPTERS as T8 } from "./alg2/t08";
import { CHAPTERS as T9 } from "./alg2/t09";
import { CHAPTERS as T10 } from "./alg2/t10";
import { CHAPTERS as T11 } from "./alg2/t11";
import { CHAPTERS as T12 } from "./alg2/t12";
import { polish } from "./grammar";

export const ALG2: GkChapter[] = polish([...T1, ...T2, ...T3, ...T4, ...T5, ...T6, ...T7, ...T8, ...T9, ...T10, ...T11, ...T12]);
