// Grade 8: the pictures of the introductions, by plain numbers (no import from a Topic, because its introductions are made first).
import type { CountPic } from "../../render/art-count";
import { dec } from "./build";
export { pg, pts as lat } from "../g7/t02";

export type XY = [number, number];
/** a table of two rows; a text is shown as it is */
export const tab = (xs: (number | string)[], ys: (number | string)[], heads: [string, string] = ["x", "y"]): CountPic => ({ kind: "rtab", heads, rows: [xs, ys].map((l) => l.map((v) => (typeof v === "number" ? dec(v) : v))), xy: true });
/** lines in the plane of four quadrants, each by its points */
export const q4 = (lns: { p: XY[]; n?: string }[], x = 5, y = 3, more: object = {}): CountPic => ({ kind: "quad4", x, y, pts: [], lns, ...more });
export const seg = (...p: XY[]) => q4([{ p }]);
