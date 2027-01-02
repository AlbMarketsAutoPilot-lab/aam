// Keep tick labels outside the grid so points on the axes remain visible, even in answer cards.
import { card } from "./art-area";
import { C, INK } from "./art-kit";

type Point = [number, number];
export type Argand = { kind: "argand"; points: Point[]; path?: Point[]; step: number };

export function argand({ points, path, step }: Argand): string {
  const text = (x: number, y: number, t: string) =>
    `<text x="${x}" y="${y}" font-size="16" font-weight="700" text-anchor="middle" fill="${INK}">${t}</text>`;
  const pos = ([x, y]: Point) => `${24 * x / step},${-24 * y / step}`;
  let grid = "";
  for (let k = -5; k <= 5; k++) {
    const d = 24 * k, label = String(k * step).replace("-", "−");
    grid += `<path d="M-120 ${-d}h240 M${d} -120v240" stroke="${k ? "#c5d2de" : INK}" stroke-width="${k ? 1 : 2}"/>`;
    if (k % 2 === 0) grid += text(d, 141, label) + text(-144, 5 - d, label);
  }
  grid += text(141, 5, "Re") + text(0, -130, "Im");
  if (path) grid += `<polyline points="${path.map(pos).join(" ")}" fill="none" stroke="${C.deep}" stroke-width="3" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    grid += `<circle transform="translate(${pos(p)})" r="6" fill="${i ? C.deep : C.red}" stroke="#fff" stroke-width="2"/>`;
  });
  return card([-164, -145, 157, 144], `Complex plane, grid spacing ${step}. Points ${points.map(p => "(" + p.join(", ") + ")").join(" and ")}`, grid);
}
