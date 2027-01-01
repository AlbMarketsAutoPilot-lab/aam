// Algebra 1: the pictures of the introductions, by plain numbers (no import from a Topic, because its introductions are made first).
import type { CountPic } from "../../render/art-count";
import { cut, dot, piece, type R, type Sol, sP } from "./shared";
export { lat, pg, q4, seg, tab, type XY } from "../g8/pics";

const n = (v: number): R => [v, 1];
/** a graph on the number line from `lo` to `hi`: "> 3", "≤ −2" */
export const ray = (w: "<" | ">" | "≤" | "≥", x: number, lo: number, hi: number): CountPic => sP([cut(w, n(x))], lo, hi) as CountPic;
/** the numbers between a and b; `ao`, `bo`: open circles */
export const btw = (a: number, ao: boolean, b: number, bo: boolean, lo: number, hi: number): CountPic => sP([piece(n(a), ao, n(b), bo)], lo, hi) as CountPic;
/** two arrows outward */
export const out = (a: number, ao: boolean, b: number, bo: boolean, lo: number, hi: number): CountPic => sP([{ b: n(a), bo: ao }, { a: n(b), ao: bo }] as Sol, lo, hi) as CountPic;
export const spots = (a: number, b: number, lo: number, hi: number): CountPic => sP([dot(n(a)), dot(n(b))], lo, hi) as CountPic;
/** rows of algebra tiles: "3x −2" → three tiles with x, two with −1 */
export const tiles = (rows: [number, number][], names = ["Left", "Right"]): CountPic => ({ kind: "xbar", rows: rows.map(([a, b]) => [...Array(Math.abs(a)).fill(a < 0 ? "−x" : "x"), ...Array(Math.abs(b)).fill(b < 0 ? "−1" : "1")]), names }) as CountPic;
