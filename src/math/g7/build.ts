// Grade 7: how a chapter is put together and the questions of the extra makers, both as in Grade 6 (src/math/g6/build.ts). New: every
// text goes through `tidy` (an amount stays beside its unit, 1 has the singular), also in the chapters' own questions.
import { builder as b5 } from "../g5/build";
import type { Question } from "../course";
import { setUS } from "../g6/shared";
import { C, tidy } from "./shared";

export * from "../g6/build";
const after = (q: Question): Question => ({ ...q, question: tidy(q.question), answer: tidy(q.answer), right: tidy(q.right), wrong: q.wrong.map((w) => ({ ...w, option: tidy(w.option), text: tidy(w.text) })), ...(q.optionPics ? { optionPics: Object.fromEntries(Object.entries(q.optionPics).map(([k, p]) => [tidy(k), p])) } : {}) });
export const builder = <K extends string>(p: Omit<Parameters<typeof b5<K>>[0], "C" | "setUS" | "after">) => b5<K>({ ...p, C, setUS, after });
