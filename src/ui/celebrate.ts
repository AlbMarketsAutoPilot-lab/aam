// Sparks, fireworks and rising lanterns, drawn on one see-through canvas over the lesson. It takes no taps and says nothing to
// screen readers. Safe for eyes sensitive to light: small dots that fade slowly, bursts at least 0.4 s apart, nothing
// that fills the screen or blinks.
import { C, INK } from "../render/art-kit";

const COLORS = ["#d8433b", "#e39a12", "#4e8c38", "#6f49b0", "#2b76b9", "#d9569a"];
interface Dot { x: number; y: number; vx: number; vy: number; r: number; color: string; age: number; life: number }
interface Rising { x: number; y: number; v: number; s: number; color: string; phase: number; wait: number }

export interface Show { stop: () => void }

/** One burst per moment in `at` (seconds); `lanterns`: how many rise. */
function run(host: HTMLElement, bursts: { at: number; x: number; y: number; n: number; speed: number; colors: string[] }[], lanterns = 0): Show {
  const cv = document.createElement("canvas"), g = cv.getContext("2d"), w = host.clientWidth, h = host.clientHeight, k = Math.min(2, devicePixelRatio || 1);
  if (!g) return { stop: () => undefined };
  cv.className = "qz-show";
  cv.setAttribute("aria-hidden", "true");
  cv.width = w * k; cv.height = h * k;
  g.scale(k, k);
  host.append(cv);
  let dots: Dot[] = [], id = 0, last = 0, t = 0;
  let up: Rising[] = Array.from({ length: lanterns }, (_, i) => ({
    x: ((i + 0.5) / lanterns) * w + (Math.random() - 0.5) * 20, y: h + 50, v: h / (3.2 + Math.random() * 1.2), s: 0.8 + Math.random() * 0.5,
    color: [C.red, "#e39a12", "#4e8c38", "#6f49b0"][i % 4], phase: Math.random() * 6, wait: ((i * 7) % lanterns) * (1.3 / lanterns),
  }));
  const left = [...bursts], stop = () => { cancelAnimationFrame(id); cv.remove(); };
  const step = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now; t += dt;
    while (left[0] && left[0].at <= t) {
      const b = left.shift()!;
      for (let i = 0; i < b.n; i++) {
        const a = (i / b.n) * Math.PI * 2 + Math.random() * 0.3, v = b.speed * (0.45 + Math.random() * 0.65);
        dots.push({ x: b.x, y: b.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 2.4, color: b.colors[i % b.colors.length], age: 0, life: 0.75 + Math.random() * 0.5 });
      }
    }
    g.clearRect(0, 0, w, h);
    for (const l of up) {
      if (t < l.wait) continue;
      l.y -= l.v * dt;
      paper(g, l.x + Math.sin(t * 1.6 + l.phase) * 9, l.y, l.s, l.color);
    }
    up = up.filter((l) => l.y > -60);
    for (const d of dots) {
      d.age += dt;
      d.vx *= 1 - 1.9 * dt; d.vy = d.vy * (1 - 1.9 * dt) + 130 * dt;
      d.x += d.vx * dt; d.y += d.vy * dt;
      g.globalAlpha = Math.max(0, 1 - (d.age / d.life) ** 2);
      g.fillStyle = d.color;
      g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    dots = dots.filter((d) => d.age < d.life);
    if (left.length || dots.length || up.length) id = requestAnimationFrame(step); else cv.remove();
  };
  id = requestAnimationFrame(step);
  return { stop };
}

/** A paper lantern with its glow. */
function paper(g: CanvasRenderingContext2D, x: number, y: number, s: number, color: string): void {
  g.save();
  g.translate(x, y); g.scale(s, s);
  const glow = g.createRadialGradient(0, 0, 4, 0, 0, 34);
  glow.addColorStop(0, "#ffd36bcc"); glow.addColorStop(1, "#ffd36b00");
  g.fillStyle = glow; g.fillRect(-34, -34, 68, 68);
  g.strokeStyle = INK; g.lineWidth = 1.8;
  g.fillStyle = color; g.beginPath(); g.ellipse(0, 0, 17, 14.5, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = "#ffffff80"; g.lineWidth = 1.2;
  for (const q of [6, 12]) { g.beginPath(); g.ellipse(0, 0, q, 14, 0, 0, 7); g.stroke(); }
  g.fillStyle = C.gold; g.strokeStyle = INK;
  for (const q of [-17, 13]) { g.beginPath(); g.rect(-6, q, 12, 4); g.fill(); g.stroke(); }
  g.beginPath(); for (const q of [-3, 0, 3]) { g.moveTo(q, 18); g.lineTo(q * 1.4, 27); }
  g.strokeStyle = "#c99a1c"; g.stroke();
  g.restore();
}

/** Around the lantern of a right answer; `size` 1 (easy) to 4 (extra hard). About a second. */
export function sparks(host: HTMLElement, from: Element, color: string, size: number): Show {
  const a = from.getBoundingClientRect(), b = host.getBoundingClientRect(), x = a.left + a.width / 2 - b.left, y = a.top + a.height / 2 - b.top;
  const one = { x, y, n: [12, 18, 28, 40][size - 1], speed: [170, 210, 270, 330][size - 1], colors: size > 2 ? [color, C.gold, "#e39a12"] : [color, "#e39a12"] };
  return run(host, size === 4 ? [{ at: 0, ...one }, { at: 0.45, ...one, colors: COLORS }] : [{ at: 0, ...one }]);
}

/** The end of a lesson, `size` as in `endWords`; `wait`: seconds until the first one. All right: lanterns rise, too. */
export function fireworks(host: HTMLElement, size: 1 | 2 | 3 | 4, wait: number): Show {
  const w = host.clientWidth, h = host.clientHeight, places = [0.25, 0.75, 0.5, 0.15, 0.85, 0.4], speed = Math.min(w, h) * 0.6;
  const n = [2, 3, 4, 5][size - 1];
  return run(host, places.slice(0, n).map((p, i) => ({ at: wait + i * 0.45, x: p * w, y: h * (0.2 + ((i * 37) % 20) / 100), n: 26 + size * 5, speed, colors: [COLORS[i % 6], COLORS[(i + 1) % 6], C.gold] })), size === 4 ? Math.max(8, Math.min(16, Math.round(w / 60))) : 0);
}
