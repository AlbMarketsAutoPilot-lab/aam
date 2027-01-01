// Algebra 2: how a chapter is put together and the questions of the extra makers, both as in Algebra 1 (src/math/alg1/build.ts).
import { builder as b5 } from "../g5/build";
import type { Question } from "../course";
import { setUS } from "../g6/shared";
import { tidy } from "../g7/shared";
import { C } from "./shared";

export * from "../alg1/build";
const after = (q: Question): Question => ({ ...q, question: tidy(q.question), answer: tidy(q.answer), right: tidy(q.right), wrong: q.wrong.map((w) => ({ ...w, option: tidy(w.option), text: tidy(w.text) })), ...(q.optionPics ? { optionPics: Object.fromEntries(Object.entries(q.optionPics).map(([k, p]) => [tidy(k), p])) } : {}) });
export const builder = <K extends string>(p: Omit<Parameters<typeof b5<K>>[0], "C" | "setUS" | "after">) => b5<K>({ ...p, C, setUS, after });
