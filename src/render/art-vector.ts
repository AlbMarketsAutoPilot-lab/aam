import { card } from "./art-area";
import { C, INK } from "./art-kit";
type V = [number, number];
export type VectorPic = { kind: "vector"; start: V; end: V; sides?: [V, V] };
export function vector({ start, end, sides }: VectorPic) {
  const pts = [start, end, ...(sides ?? [])];
  const extent = Math.max(4, ...pts.flat().map(Math.abs)),
    k = 114 / extent;
  let grid = "";
  for (let i = -extent; i <= extent; i++) {
    const d = k * i;
    grid += `<path d="M${d} -114V114 M-114 ${d}H114" stroke="${i ? "#cedbe7" : INK}" stroke-width="${i ? 1 : 1.6}"/>`;
    if (i % Math.ceil(extent / 5) === 0)
      grid += `<text x="${d}" y="130">${i}</text><text x="-131" y="${-d + 4}">${i}</text>`;
  }
  function arrow([x, y]: V, [u, v]: V, color: string) {
    const angle = (Math.atan2(y - v, u - x) * 180) / Math.PI;
    return `<path d="M${x * k} ${-y * k} L${u * k} ${-v * k}" stroke="${color}" stroke-width="3"/><circle cx="${x * k}" cy="${-y * k}" r="3" fill="${color}"/><path transform="translate(${u * k} ${-v * k}) rotate(${angle})" d="M0 0L-10 -5V5Z" fill="${color}"/>`;
  }
  let art = "";
  if (sides) {
    const [a, b] = sides,
      u = a[0] + b[0],
      v = a[1] + b[1];
    art =
      `<path d="M${a[0] * k} ${-a[1] * k} L${u * k} ${-v * k} L${b[0] * k} ${-b[1] * k}" fill="none" stroke="${INK}" stroke-dasharray="4 3" stroke-width="1.6"/>` +
      arrow([0, 0], a, C.deep) +
      arrow([0, 0], b, C.deep);
  }
  return card(
    [-144, -135, 136, 136],
    `${sides ? "Blue arrows from the origin to " + sides.join(" and ") + ". " : ""}Red arrow from ${start} to ${end}`,
    `<g fill="${INK}" font-size="13" text-anchor="middle">${grid}<text x="127" y="4">x</text><text y="-121">y</text></g>` +
      art +
      arrow(start, end, C.red),
  );
}
