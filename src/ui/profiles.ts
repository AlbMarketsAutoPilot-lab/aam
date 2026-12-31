// Tab 1: every nickname on this device with its points and lanterns, and the page "Math Lessons" of the current one, with
// every Topic, Lesson and Chapter of a grade. Everything is open.
import { COURSE, loadChapter, loadGrades, type ChapterEntry } from "../math/course";
import { afterQuiz, nextLesson, startLesson } from "../math/play";
import { GRADES, blockFor, findPerson, updatePerson, type MathPerson } from "../math/progress";
import { CHAPTER_TOTAL, GRADE_NAMES, LEVELS, POINTS, chapterPoints, chapterState, gradeOf, scoreOf } from "../math/records";
import { esc } from "../render/html";
import { lanternRow } from "./lantern-row";
import { lantern, mark, showQuiz } from "./quiz";
import { askLoadAgain } from "./who";

const T = {
  title: "Math Lessons",
  intro: "The math points and lanterns of each nickname on this device.",
  rule: "The lanterns light up with the share of all points won. A chapter taken again keeps its best result. Tap Math Lessons to start learning Math.",
  newLine: "Don't see your nickname? Create new:",
  newNick: "New nickname",
  noneTitle: "No math records yet.",
  none: "Tap New nickname to begin. Every math quiz wins points and lights the lanterns.",
  how: { first: "First lesson", continue: "Continue", next: "Next lesson" },
  rating: (pc: number) => `Rating: ${pc}%`,
  points: (p: number, t: number) => `Points: ${p} of ${t}`,
  nothing: "No chapter done yet. The lanterns light up after the first math quiz.",
  lessons: "Math Lessons",
  pet: "Pet",
  playing: "Playing now",
  choose: "Choose",
  back: "Back",
  prev: "Previous grade",
  next: "Next grade",
  details: `Each chapter with its answers: ${mark(true)} right, ${mark(false)} not quite. A chapter taken again keeps its best result.`,
  practice: "Practice this chapter",
  again: "Try this chapter again",
};
const pts = (n: number) => `${n} ${n === 1 ? "point" : "points"}`;

const summary = (p: MathPerson): string => {
  const sc = scoreOf(p);
  return sc.chapters.length ? `<p class="pf-rating">${T.rating(sc.percent)}</p>${lanternRow(sc.halves)}<p class="pf-points">${T.points(sc.points, sc.total)}</p>`
    : `${lanternRow(0)}<p class="pf-nothing">${T.nothing}</p>`;
};
const newButton = `<button class="pf-new">${T.newNick}</button>`;

/** The nicknames; the big button takes the current one to its latest lesson. */
export function profilesTab(people: MathPerson[], now: MathPerson | null): string {
  if (!now) return `<div class="card pf-none">${lanternRow(0)}<h2>${T.noneTitle}</h2><p>${T.none}</p>${newButton.replace("pf-new", "pf-new primary")}</div>`;
  const go = nextLesson(now);
  return (go ? `<button class="primary pf-go" data-ch="${go.entry.id}"><b>${T.how[go.how]}</b><span>${esc(GRADE_NAMES[go.entry.grade.id])} · ${esc(go.entry.number)} ${esc(go.entry.short)}</span></button>` : "")
    + `<div class="card pf-text"><h2>${T.intro}</h2><p>${T.rule}</p><div class="pf-newrow"><b>${T.newLine}</b>${newButton}</div></div>`
    + `<div class="pf-list">${people.map((p, i) => card(p, i, p.nick === now.nick)).join("")}</div>`;
}

function card(p: MathPerson, i: number, now: boolean): string {
  const go = nextLesson(p), nick = esc(p.nick);
  return `<article class="card pf-card${now ? " now" : ""}" aria-labelledby="pf-${i}"><div class="pf-top"><div><h3 id="pf-${i}">${nick}</h3><p>${esc(GRADE_NAMES[gradeOf(p)])}</p></div>`
    + (now ? `<span class="pf-now">${T.playing}</span>` : `<button class="pf-choose" data-i="${i}" aria-label="${T.choose} ${nick}">${T.choose}</button>`) + `</div>${summary(p)}`
    + (go ? `<p class="pf-last"><b>${T.how[go.how]}:</b> ${esc(go.entry.number)} ${esc(go.entry.short)}</p>` : "")
    + `<div class="pf-btns"><button class="primary pf-lessons" data-i="${i}" aria-label="${T.lessons}, ${nick}">${T.lessons}</button><button class="pf-pet" data-i="${i}" aria-label="${T.pet}, ${nick}">${T.pet}</button></div></article>`;
}

/** "Math Lessons": the grade with left and right, the rating box, the Topics. A Topic is folded, and its Lessons are only
 * put on the page when it is opened (a grade has up to 300 chapters). */
export function lessonsPage(p: MathPerson, grade: string): string {
  const gi = GRADES.indexOf(grade);
  const arrow = (dir: -1 | 1) => {
    const to = GRADES[gi + dir];
    return `<button class="ls-arrow" data-dir="${dir}" ${to ? `data-grade="${to}"` : "disabled"} aria-label="${dir < 0 ? T.prev : T.next}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${dir < 0 ? "M12.5 4L6.5 10l6 6" : "M7.5 4l6 6-6 6"}" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  };
  const topics = [...new Map(COURSE.filter((e) => e.grade.id === grade).map((e) => [e.topic.number, e.topic])).values()];
  return `<div class="ls-top"><h2 tabindex="-1">${esc(p.nick)}</h2><button class="ls-back">${T.back}</button></div>
    <div class="ls-grade">${arrow(-1)}<h3 aria-live="polite">${esc(GRADE_NAMES[grade])}</h3>${arrow(1)}</div>
    <div class="card ls-sum">${summary(p)}</div><p class="card ls-line">${T.details}</p>`
    + topics.map((t) => `<details class="card ls-topic" data-t="${esc(t.number)}"><summary>Topic ${esc(t.number)} · ${esc(t.short)}</summary><div></div></details>`).join("");
}

/** The Topic to show open: the one of the latest lesson, else the grade's first. */
export function openTopic(p: MathPerson, grade: string): string {
  const e = nextLesson(p)?.entry;
  return e?.grade.id === grade ? e.topic.number : COURSE.find((x) => x.grade.id === grade)!.topic.number;
}

/** The Lessons and Chapters of one Topic. */
export function topicBody(p: MathPerson, grade: string, topic: string): string {
  const go = nextLesson(p);
  let lesson = "", html = "";
  for (const e of COURSE.filter((x) => x.grade.id === grade && x.topic.number === topic)) {
    if (e.lesson.number !== lesson) html += `${lesson ? "</div>" : ""}<h4>Lesson ${esc(e.lesson.number)} · ${esc(e.lesson.short)}</h4><div class="ls-chapters">`;
    lesson = e.lesson.number;
    html += chapterCard(p, e, go?.entry.id === e.id ? T.how[go.how] : "");
  }
  return `${html}</div>`;
}

function chapterCard(p: MathPerson, e: ChapterEntry, tag: string): string {
  const done = chapterState(p, e) === "done" ? p.done[e.id] : "", name = `${esc(e.number)} ${esc(e.short)}`;
  return `<article class="ls-ch${tag ? " now" : ""}"><h5><b>${esc(e.number)}</b> ${esc(e.short)}${tag ? `<span class="ls-tag">${tag}</span>` : ""}</h5>`
    + (done ? `<p class="pf-points">${T.points(chapterPoints(done), CHAPTER_TOTAL)}</p><div class="ls-tiles">${[...done].map((x, i) => `<span class="${LEVELS[i]}"><span class="sr">${LEVELS[i]}, ${x === "1" ? "right" : "not quite"}, ${pts(x === "1" ? POINTS[LEVELS[i]] : 0)}. </span>${mark(x === "1")}</span>`).join("")}</div>`
      : `<div class="ls-lans" aria-hidden="true">${LEVELS.map((l) => lantern(l)).join("")}</div>`)
    + `<button class="ls-go" data-ch="${e.id}" aria-label="${done ? T.again : T.practice}: ${name}">${done ? T.again : T.practice}</button></article>`;
}

let busy = false;
/** Opens a chapter's quiz over the app and keeps its result. */
export async function takeLesson(app: HTMLElement, nick: string, chapter: string): Promise<void> {
  const e = COURSE.find((c) => c.id === chapter);
  if (!e || busy) return;
  busy = true;
  app.inert = true; // nothing behind the quiz can be reached
  app.classList.add("busy");
  try {
    while (!(await loadGrades([e]).then(() => true, () => false))) if (!(await askLoadAgain())) return;
    const p = findPerson(nick), ch = loadChapter(e);
    if (!p || !ch) return;
    updatePerson(startLesson(p, e.id));
    const r = await showQuiz(document.body, e, Math.random, blockFor(p, e.id));
    const q = findPerson(nick); // read again: another window may have changed it
    if (r?.done && q) updatePerson(afterQuiz(q, r, ch.kind));
  } finally {
    busy = false;
    app.inert = false;
    app.classList.remove("busy");
  }
}
