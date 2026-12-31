// The quiz screen: the introduction, the questions to choose from, one question, its answer, the end. The page scrolls, so
// no text has to be short; the buttons stay in view. "Read introduction" is on every question.
import "./quiz.css";
import { countPic } from "../render/art-count";
import { A, C, INK } from "../render/art-kit";
import { esc } from "../render/html";
import { hasUnits, inUnits, loadChapter, loadGrades, type ChapterEntry, type Level, type Question } from "../math/course";
import type { OpenQuiz } from "../math/progress";
import { newSeed, restoreQuiz, seededQuiz, type Quiz } from "../math/quiz";
import { endWords, rightWords, wrongWords } from "../math/praise";
import { LEVEL_NAMES } from "../math/records";
import { loadUnits, saveUnits, type Units } from "../math/units";
import { fireworks, sparks, type Show } from "./celebrate";
import { styleArt } from "./lantern-row";
import { asked, math, rich } from "./math-text";
import { fullShow } from "./settings";
import { play, stopSounds, whileReading, type Effect } from "./sound";

const T = {
  close: "Stop the lesson",
  start: "Start the questions",
  read: "Read introduction",
  back: "Back to the questions",
  units: "Units",
  sys: { metric: "Metric", us: "US" } as Record<Units, string>,
  level: LEVEL_NAMES,
  points: (p: number, t: number) => `${p} of ${t} points`,
  listen: "Listen to the question",
  right: (lead: string, p: number) => `${lead} <span class="qz-get">You get ${pts(p)}.</span>`,
  answer: "Answer",
  next: "Choose the next question",
  notQuite: "Not quite",
  yours: "Your answer",
  rightAnswer: "Right answer",
  understand: "I understand",
  see: "See my result",
  stopTitle: "Stop the lesson?",
  stopText: "Your answers are saved. You can continue later.",
  stop: "Stop",
  go: "Continue",
  result: (r: number, n: number) => `You answered ${r} of ${n} questions right.`,
  lessons: "Back to the lessons",
};
const pts = (n: number) => `${n} ${n === 1 ? "point" : "points"}`;
const LEVELS: Level[] = ["easy", "medium", "hard", "extra"];

export interface QuizResult {
  chapter: string;
  /** Every question answered: the quiz counts. */
  done: boolean;
  points: number;
  total: number;
  /** Right or wrong per question, in the chapter's order (null: not answered). */
  right: (boolean | null)[];
}

/** The voice clips that read Kindergarten's questions aloud. */
const VOICE: Record<string, string> = Object.fromEntries(
  Object.entries(import.meta.glob<string>("../assets/voice/*.mp3", { eager: true, query: "?url", import: "default" }))
    .map(([path, url]) => [path.slice(path.lastIndexOf("/") + 1, -4), url]),
);
let voice: HTMLAudioElement | null = null;
const hush = () => { voice?.pause(); voice = null; whileReading(false); };
function say(name: string): void {
  hush();
  if (!VOICE[name]) return;
  const v = voice = new Audio(VOICE[name]), over = () => { if (voice === v) hush(); };
  whileReading(true);
  v.onended = over;
  void v.play().catch(over);
}

const LANTERN: Record<Level, [string, string]> = { easy: ["#6fb352", "#4e8c38"], medium: [C.yellow, "#c99a1c"], hard: [C.red, "#a8322b"], extra: ["#9a74d8", "#6f49b0"] };
/** The level's paper lantern on each question still to answer; its column says the level, too. */
export const lantern = (l: Level, lit = false) => {
  const [fill, rib] = LANTERN[l], x = 15, y = 1, o = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
  let ribs = "";
  for (const k of [-0.62, -0.22, 0.22, 0.62]) ribs += `<path d="M${x + k * 10} ${y + 9.8}q${k * 5.5} 7.2 0 14.4" fill="none" stroke="${rib}" stroke-width=".9"/>`;
  const glow = lit ? `<radialGradient id="qzg"><stop offset="0" stop-color="#ffd36b"/><stop offset=".55" stop-color="#ffd36b" stop-opacity=".6"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient><radialGradient id="qzc"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient>` : "";
  return `<svg class="art qz-lantern${lit ? " lit" : ""}" viewBox="0 0 30 40" aria-hidden="true">${glow ? `<defs>${glow}</defs><circle class="qz-glow" cx="${x}" cy="${y + 17}" r="21" fill="url(#qzg)"/>` : ""}<g${A("sway", { r: 7, d: 2.4, o: [x, y] })}>`
    + `<path d="M${x} ${y}v6" ${o} stroke-width="1.3"/>`
    + `<ellipse cx="${x}" cy="${y + 17}" rx="10.5" ry="8.6" fill="${fill}" ${o} stroke-width="1.5"/>${lit ? `<ellipse cx="${x}" cy="${y + 18}" rx="7.5" ry="6.5" fill="url(#qzc)"/>` : ""}${ribs}`
    + `<path d="M${x - 7.4} ${y + 14.5}q1.4-3.6 4.6-4.8" fill="none" stroke="#ffffffaa" stroke-width="1.5" stroke-linecap="round"/>`
    + `<rect x="${x - 4.5}" y="${y + 6.2}" width="9" height="3" rx="1" fill="${C.gold}" ${o} stroke-width="1.2"/>`
    + `<rect x="${x - 4.5}" y="${y + 24.8}" width="9" height="3" rx="1" fill="${C.gold}" ${o} stroke-width="1.2"/>`
    + [-2, -1, 0, 1, 2].map((k) => `<path d="M${x + k * 0.5} ${y + 28}l${k * 0.7} 6" stroke="#d9a520" stroke-width=".9" stroke-linecap="round"/>`).join("")
    + `</g></svg>`;
};
/** Right: a green check. Not right yet: an amber circle with an arrow that goes round (try again), never a red cross. */
export const mark = (ok: boolean, fresh = false) => `<svg class="qz-mark${fresh ? " qz-fresh" : ""}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${ok ? "#2f8f52" : "#c8741c"}"/>`
  + `<path d="${ok ? "M11.5 21l6 6 11.5-13" : "M28.6 22.5a9 9 0 1 1-2-8.6M27.4 8.6v6.2h-6.2"}" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/** A lantern lit by a right answer, with its check. */
const litLantern = (l: Level) => `<span class="qz-lit">${lantern(l, true)}${mark(true)}</span>`;
/** A harder question has a richer sound. */
const SOUND: Record<Level, Effect> = { easy: "good", medium: "good", hard: "six", extra: "jump-up" };
const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
const CROSS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';

/** Picture answers that are wide and low (graphs, bars, number lines): one per row, so they stay readable. */
const WIDE = new Set(["graph", "bar", "barCmp", "lplot", "bars", "sbars", "pgraph", "fbar", "fline", "ray", "ebar", "rtab", "tdia"]);
const isWide = (q: Question) => Object.values(q.optionPics ?? {}).every((p) => WIDE.has(p.kind) || (p.kind === "blocks" && p.tens >= 6));

export interface QuizOptions {
  /** The unfinished quiz to go on with; a new one when it is missing or no longer fits. */
  saved?: OpenQuiz;
  /** Called when the first question is opened and after every answer: what to save now, and the result so far. */
  keep: (state: OpenQuiz, result: QuizResult) => void;
  /** Chooses the words after an answer. */
  age: number;
  /** The best result of this chapter until now ("110111010"). */
  before?: string;
  /** The block of a word or idea chapter to give. */
  block?: number;
}

/** Shows a quiz on `entry` over `host`; resolves when it is closed (`done` is false when it was stopped). */
export async function showQuiz(host: HTMLElement, entry: ChapterEntry, { saved, keep, age, before, block }: QuizOptions): Promise<QuizResult | null> {
  await loadGrades([entry]);
  const raw = loadChapter(entry);
  if (!raw) return null;
  styleArt();
  return new Promise((resolve) => {
    const root = document.createElement("section");
    root.className = "quiz";
    root.setAttribute("aria-label", `${entry.number} ${entry.short}`);
    host.append(root);
    let units: Units = saved?.units ?? loadUnits(), seed = newSeed();
    const again = saved ? restoreQuiz(inUnits(raw, units), saved) : null;
    if (again) seed = saved!.seed; else units = loadUnits();
    const build = () => seededQuiz(inUnits(raw, units), seed, block);
    let quiz: Quiz = again ?? build();
    const result = (): QuizResult => ({ chapter: entry.id, done: quiz.done, points: quiz.points, total: quiz.total, right: quiz.slots.map((s) => s.right) });
    const save = () => keep({ seed, units, picks: quiz.picks, marks: quiz.marks, key: quiz.key }, result());
    let begun = !!again, show: Show | null = null;
    /** Every answer since the lesson was opened, in its order (a row of right answers, a right one after a wrong one). */
    const history: boolean[] = [];
    const close = () => {
      hush();
      show?.stop();
      stopSounds();
      removeEventListener("keydown", onKey);
      root.remove();
      resolve(result());
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !root.querySelector("dialog")) { e.preventDefault(); stop(); } };
    addEventListener("keydown", onKey);

    const on = (sel: string, f: (b: HTMLButtonElement) => void) => root.querySelectorAll<HTMLButtonElement>(sel).forEach((b) => (b.onclick = () => f(b)));

    function frame(body: string, buttons: string, cls = ""): void {
      hush();
      show?.stop();
      root.innerHTML = `<header class="qz-head"><div class="qz-row"><button class="qz-stop" aria-label="${T.close}">${CROSS}</button>
        <div class="qz-where"><small>${esc(entry.grade.name)} · ${esc(entry.number)}</small>${esc(entry.short)}</div>
        <div class="qz-points">${T.points(quiz.points, quiz.total)}</div></div>
        <div class="qz-steps" role="img" aria-label="${quiz.answered} of ${quiz.slots.length} questions answered">${quiz.slots.map((_, i) => `<i${i < quiz.answered ? ' class="on"' : ""}></i>`).join("")}</div></header>
        <div class="qz-body ${cls}">${body}</div><div class="qz-buttons">${buttons}</div>`;
      on(".qz-stop", () => (quiz.done ? close() : stop()));
      // the new page is read from its start, also by screen readers
      const head = root.querySelector<HTMLElement>("[data-focus]");
      if (head) { head.tabIndex = -1; head.focus({ preventScroll: true }); }
    }

    /** The introduction; `back`: the page it was opened from. The units can be changed until the first answer. */
    function intro(first: boolean, back: () => void = board): void {
      const choose = !quiz.answered && hasUnits(raw!) ? `<div class="qz-units" role="group" aria-label="${T.units}"><span>${T.units}</span>${(["metric", "us"] as Units[])
        .map((s) => `<button class="qz-sys" data-u="${s}" aria-pressed="${s === units}">${T.sys[s]}</button>`).join("")}</div>` : "";
      frame(`<article class="qz-card qz-intro" data-focus>${quiz.chapter.intro.map((p) => `<h3>${rich(p.heading)}</h3><p>${rich(p.text)}</p>`).join("")}</article>`,
        `${choose}<button class="primary qz-go">${first ? T.start : T.back}</button>`);
      on(".qz-go", back);
      on(".qz-sys", (b) => { if (b.dataset.u === units) return; units = b.dataset.u as Units; saveUnits(units); quiz = build(); if (begun) save(); intro(first, back); });
    }

    /** The questions, by level; `fresh`: the one just answered. */
    function board(fresh = -1): void {
      const has = LEVELS.filter((lv) => quiz.slots.some((s) => s.q.level === lv));
      const cols = has.map((lv) => `<div class="qz-col ${lv}-col"><h2 class="${lv === "extra" ? "sr" : "qz-lv"}">${T.level[lv]}</h2>${quiz.slots.map((s, i) => {
        if (s.q.level !== lv) return "";
        const used = s.right !== null;
        return `<button class="qz-sq ${lv}" data-i="${i}"${used ? ` aria-disabled="true" aria-label="${pts(s.q.points)}, ${s.right ? "right" : "not right"}"` : ""}>${used ? mark(!!s.right, i === fresh) : lantern(lv)}<span>${lv === "extra" ? `<b>${T.level[lv]}</b> · ` : ""}${pts(s.q.points)}</span></button>`;
      }).join("")}</div>`).join("");
      frame(`<div class="qz-board" data-focus>${cols}</div>`, `<button class="qz-read">${T.read}</button>`, "mid");
      on(".qz-sq", (b) => { const i = Number(b.dataset.i); if (quiz.slots[i].right === null) question(i); });
      on(".qz-read", () => intro(false));
    }

    function question(i: number): void {
      const { q, options } = quiz.slots[i], pics = q.optionPics, wide = !!pics && isWide(q);
      quiz.ask(i);
      if (!begun) { begun = true; save(); } // the same questions come back, also when it is closed before an answer
      frame(`<div class="qz-card"><h2 class="qz-q" data-focus><span class="sr">${T.level[q.level]}, ${pts(q.points)}. </span>${q.say ? `<button class="qz-say" aria-label="${T.listen}">${SPEAKER}</button>` : ""}<span>${asked(q.question)}</span></h2>${q.pic ? `<div class="qz-pic">${countPic(q.pic)}</div>` : ""}</div>
        <div class="qz-opts${wide ? " one" : ""}">${options.map((o, k) => pics?.[o]
          ? `<button class="qz-opt qz-optpic" data-k="${k}" aria-label="${esc(o)}">${countPic(pics[o])}</button>`
          : `<button class="qz-opt" data-k="${k}">${math(o)}</button>`).join("")}</div>`,
        `<button class="qz-read">${T.read}</button>`, `mid qz-ask${q.pic || pics ? " side" : ""}${wide ? " wide" : ""}`);
      // answers that need more than one line side by side stand one under the other
      const opts = root.querySelector<HTMLElement>(".qz-opts")!;
      if (!pics) opts.classList.toggle("one", [...opts.children].some((b) => { const r = document.createRange(); r.selectNodeContents(b); return b.scrollWidth > b.clientWidth + 1 || lines(r) > 1; }));
      // pictures get smaller, down to a size still easy to count, when that keeps the answers in view
      const body = root.querySelector<HTMLElement>(".qz-body")!;
      if (q.pic || pics) for (const f of [1, 0.88, 0.76, 0.66, 0.58]) {
        body.style.setProperty("--fit", String(f));
        if (body.scrollHeight <= body.clientHeight + 1) break;
      }
      on(".qz-read", () => intro(false, () => question(i)));
      on(".qz-say", () => say(q.say!));
      on(".qz-opt", (b) => { const ok = quiz.answer(options[Number(b.dataset.k)]) === "right", n = seed + quiz.answered;
        history.push(ok);
        save();
        if (!ok) return answered(i, ok, { lead: T.notQuite, line: wrongWords(age, n) });
        answered(i, ok, rightWords(age, q.level, history, n), true);
        play(SOUND[q.level]);
        if (fullShow()) show = sparks(root, root.querySelector(".qz-lit")!, LANTERN[q.level][1], LEVELS.indexOf(q.level) + 1);
      });
    }

    /** `fresh`: just answered, not opened again from the introduction. */
    function answered(i: number, ok: boolean, words: { lead: string; line: string }, fresh = false): void {
      const { q, picked = "" } = quiz.slots[i], pic = q.pic ?? (ok ? undefined : q.optionPics?.[picked]);
      const why = q.wrong.find((w) => w.option === picked);
      frame(`<div class="qz-say-it${fresh ? " fresh" : ""}" data-focus><h2 class="qz-title${ok ? "" : " qz-again"}">${ok ? litLantern(q.level) : mark(false)}<span>${ok ? T.right(words.lead, q.points) : words.lead}</span></h2>${words.line ? `<p class="qz-praise">${words.line}</p>` : ""}</div>
        <article class="qz-card"><p>${asked(q.question)}</p>${pic ? `<div class="qz-pic">${countPic(pic)}</div>` : ""}
          ${why ? `<div class="qz-note qz-why"><b>${T.yours}</b><p class="qz-value">${math(picked)}</p><p>${rich(why.text)}</p></div>` : ""}
          <div class="qz-note qz-good"><b>${ok ? T.answer : T.rightAnswer}</b>${ok ? `<p class="qz-value">${math(q.answer)}</p>` : `<p>${rich(q.right)}</p>`}</div></article>`,
        `<button class="qz-read">${T.read}</button><button class="primary qz-go">${quiz.done ? T.see : ok ? T.next : T.understand}</button>`, "mid");
      on(".qz-go", () => (quiz.done ? finish() : board(i)));
      on(".qz-read", () => intro(false, () => answered(i, ok, words)));
    }

    /** The end: the lanterns of the right answers light one by one while the points count up, then the fireworks. A tap shows
     * it all at once. With small celebrations it stands there from the start. */
    function finish(): void {
      const words = endWords(age, quiz.marks, before), full = fullShow(), order = LEVELS.flatMap((l) => quiz.slots.filter((s) => s.q.level === l));
      let lit = 0;
      frame(`<h2 class="qz-title" data-focus>${words.title}</h2><div class="qz-tally${full ? " one-by-one" : ""}">${order.map(({ q, right }) => `<span class="qz-tile ${q.level}"${right ? ` style="--n:${lit++}"` : ""}><span class="sr">${T.level[q.level]}, ${right ? "right" : "not right"}</span>${right ? litLantern(q.level) : mark(false)}<span>${q.level === "extra" ? `<b aria-hidden="true">${T.level.extra} · </b>` : ""}${pts(right ? q.points : 0)}</span></span>`).join("")}</div>
        <div class="qz-card qz-end"><p class="qz-total">${T.points(quiz.points, quiz.total)}</p><p>${T.result(quiz.rightCount, quiz.slots.length)}</p><p class="qz-praise">${words.line}</p></div>`, `<button class="primary qz-go">${T.lessons}</button>`, "mid");
      on(".qz-go", () => close());
      play("win");
      if (!full) return;
      const total = root.querySelector<HTMLElement>(".qz-total")!, top = root.querySelector<HTMLElement>(".qz-points")!, per = 0.17, sums = order.filter((s) => s.right).reduce<number[]>((a, s) => [...a, (a.at(-1) ?? 0) + s.q.points], [0]);
      const count = (p: number) => { total.textContent = top.textContent = T.points(p, quiz.total); };
      count(0);
      const fw = fireworks(root, words.size, 0.4 + lit * per), timers = sums.map((p, k) => window.setTimeout(() => count(p), 1000 * (0.25 + k * per)));
      const end = () => { fw.stop(); timers.forEach(clearTimeout); root.removeEventListener("pointerdown", skip); removeEventListener("keydown", skip); };
      const skip = () => { end(); count(quiz.points); root.querySelector(".qz-tally")?.classList.remove("one-by-one"); };
      root.addEventListener("pointerdown", skip);
      addEventListener("keydown", skip);
      show = { stop: end };
    }

    function stop(): void {
      const w = document.createElement("dialog");
      w.className = "qz-warn";
      w.setAttribute("aria-labelledby", "qz-warn-t");
      w.innerHTML = `<h2 id="qz-warn-t" class="qz-title">${T.stopTitle}</h2><p>${T.stopText}</p><div><button class="qz-yes">${T.stop}</button><button class="primary qz-no" autofocus>${T.go}</button></div>`;
      w.onclose = () => w.remove();
      root.append(w);
      w.showModal();
      w.querySelector<HTMLButtonElement>(".qz-no")!.onclick = () => w.close();
      w.querySelector<HTMLButtonElement>(".qz-yes")!.onclick = close;
    }

    if (again) board(); else intro(true);
  });
}

/** How many lines of text a range takes (a stacked fraction is higher than a line, but still one). */
function lines(r: Range): number {
  let n = 0, bottom = -Infinity;
  for (const b of [...r.getClientRects()].filter((x) => x.width > 1).sort((a, c) => a.top - c.top)) {
    if (b.top >= bottom - 2) n++;
    bottom = Math.max(bottom, b.bottom);
  }
  return n;
}
