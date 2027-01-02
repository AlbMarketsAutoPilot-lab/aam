// Tab 1: every nickname on this device with its points and lanterns, and the page "Math Lessons" of the current one, with
// the Lessons and Chapters of one Topic at a time. Everything is open.
import { COURSE, loadChapter, loadGrades, type ChapterEntry } from "../math/course";
import { afterQuiz, keepOpen, nextLesson, startLesson } from "../math/play";
import { GRADES, blockFor, findPerson, updatePerson, type MathPerson } from "../math/progress";
import { GRADE_NAMES, LEVEL_NAMES, POINTS, chapterPoints, chapterState, chapterTotal, countOf, gradeOf, levelsOf, scoreOf } from "../math/records";
import { esc } from "../render/html";
import { lanternRow } from "./lantern-row";
import { lantern, mark, showQuiz } from "./quiz";
import { askList, askLoadAgain } from "./who";

const T = {
  title: "Math Lessons",
  intro: "The math points and lanterns of each nickname on this device.",
  rule: "The lanterns light up with the share of all points won. A chapter taken again keeps its best result. Tap Math Lessons to start learning Math.",
  newLine: "Don't see your nickname? Create new:",
  newNick: "New nickname",
  noneTitle: "No math records yet.",
  none: "Tap New nickname to begin. Every math lesson wins points and lights the lanterns.",
  how: { first: "First lesson", continue: "Continue", next: "Next lesson" },
  rating: (pc: number) => `Rating: ${pc}%`,
  points: (p: number, t: number) => `Points: ${p} of ${t}`,
  nothing: "No chapter done yet. The lanterns light up after the first math lesson.",
  lessons: "Math Lessons",
  pet: "Pet",
  playing: "Playing now",
  choose: "Choose",
  back: "Back",
  prev: "Previous grade",
  next: "Next grade",
  prevTopic: "Previous Topic",
  nextTopic: "Next Topic",
  allGrades: "Choose a grade",
  allTopics: "Choose a Topic",
  done: (n: number, all: number) => `${n} of ${all} ${all === 1 ? "chapter" : "chapters"} done`,
  details: `Each chapter with its answers: ${mark(true)} right, ${mark(false)} not quite. A chapter taken again keeps its best result. One you stop keeps its answers: tap Continue.`,
  practice: "Practice this chapter",
  again: "Try this chapter again",
  goOn: "Continue",
  answered: (n: number, all: number) => `${n} of ${all} questions answered`,
  best: (p: number, t: number) => `Best result: ${p} of ${t} points`,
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

type Topic = ChapterEntry["topic"];
export const topicsOf = (grade: string): Topic[] => [...new Map(COURSE.filter((e) => e.grade.id === grade).map((e) => [e.topic.number, e.topic])).values()];
const topicName = (t: Topic) => `Topic ${t.number} · ${t.short}`;

/** "Math Lessons": the rating box, the grade and under it the Topic, each with left and right and a name that opens the
 * list of them all, then the Lessons of that one Topic and the button to the next one. */
export function lessonsPage(p: MathPerson, grade: string, topic: string): string {
  const gi = GRADES.indexOf(grade), topics = topicsOf(grade), ti = topics.findIndex((t) => t.number === topic);
  const nav = (what: "grade" | "topic", name: string, list: string, ids: (string | undefined)[], words: [string, string]) => {
    const arrow = (i: 0 | 1) => `<button class="ls-arrow" data-nav="${what}${i}" ${ids[i] ? `data-${what}="${ids[i]}"` : "disabled"} aria-label="${words[i]}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${i ? "M7.5 4l6 6-6 6" : "M12.5 4L6.5 10l6 6"}" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    return `<div class="ls-nav ls-nav-${what}">${arrow(0)}<h3><button class="ls-name" data-list="${what}" aria-haspopup="dialog" aria-label="${esc(name)}. ${list}"><span>${esc(name)}</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 7.5l5.5 5.5 5.5-5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></h3>${arrow(1)}</div>`;
  };
  const next = nextTopic(grade, topic);
  return `<div class="ls-top"><h2 tabindex="-1">${esc(p.nick)}</h2><button class="ls-back">${T.back}</button></div>
    <div class="card ls-sum">${summary(p)}</div><p class="card ls-line">${T.details}</p>`
    + nav("grade", GRADE_NAMES[grade], T.allGrades, [GRADES[gi - 1], GRADES[gi + 1]], [T.prev, T.next])
    + nav("topic", topicName(topics[ti]), T.allTopics, [topics[ti - 1]?.number, topics[ti + 1]?.number], [T.prevTopic, T.nextTopic])
    + `<div class="card ls-topic">${topicBody(p, grade, topic)}</div>`
    + (next ? `<button class="primary ls-next" data-grade="${next.grade}" data-topic="${esc(next.topic.number)}"><b>${T.nextTopic}</b><span>${next.grade === grade ? "" : `${esc(GRADE_NAMES[next.grade])} · `}${esc(topicName(next.topic))}</span></button>` : "");
}

/** The Topic after this one; after a grade's last, the first of the next grade; null after the last one of all. */
export function nextTopic(grade: string, topic: string): { grade: string; topic: Topic } | null {
  const l = topicsOf(grade), t = l[l.findIndex((x) => x.number === topic) + 1], g = GRADES[GRADES.indexOf(grade) + 1];
  return t ? { grade, topic: t } : g ? { grade: g, topic: topicsOf(g)[0] } : null;
}

/** The lists behind the grade's and the Topic's name; a Topic says how many of its chapters are done. */
export const pickGrade = (now: string): Promise<string | null> => askList(T.allGrades, GRADES.map((g) => ({ value: g, name: GRADE_NAMES[g] })), now);
export const pickTopic = (p: MathPerson, grade: string, now: string): Promise<string | null> => askList(T.allTopics, topicsOf(grade).map((t) => {
  const all = COURSE.filter((e) => e.grade.id === grade && e.topic.number === t.number);
  return { value: t.number, name: topicName(t), note: T.done(all.filter((e) => chapterState(p, e) === "done").length, all.length) };
}), now);

/** The Topic to show first: the one of the latest lesson, else the grade's first. */
export function firstTopic(p: MathPerson, grade: string): string {
  const e = nextLesson(p)?.entry;
  return e?.grade.id === grade ? e.topic.number : topicsOf(grade)[0].number;
}

/** The Lessons and Chapters of one Topic. */
function topicBody(p: MathPerson, grade: string, topic: string): string {
  const go = nextLesson(p);
  let lesson = "", html = "";
  for (const e of COURSE.filter((x) => x.grade.id === grade && x.topic.number === topic)) {
    if (e.lesson.number !== lesson) {
      if (lesson) html += "</div>";
      // A standalone lesson has its own playable card with the same number.
      if (e.number !== e.lesson.number) html += `<h4>Lesson ${esc(e.lesson.number)} · ${esc(e.lesson.short)}</h4>`;
      html += '<div class="ls-chapters">';
    }
    lesson = e.lesson.number;
    html += chapterCard(p, e, go?.entry.id === e.id ? T.how[go.how] : "");
  }
  return `${html}</div>`;
}

/** A chapter: its best result, or the unfinished quiz (marks so far, lanterns for the rest), or its lanterns. */
function chapterCard(p: MathPerson, e: ChapterEntry, tag: string): string {
  const done = chapterState(p, e) === "done" ? p.done[e.id] : "", open = p.open[e.id], marks = open?.marks ?? done, name = `${esc(e.number)} ${esc(e.short)}`;
  const word = open ? T.goOn : done ? T.again : T.practice, levels = levelsOf(marks.length || countOf(e));
  const tiles = levels.map((l, i) => { const x = marks[i] ?? "-";
    return x === "-" ? `<span class="wait" aria-hidden="true">${lantern(l)}</span>`
      : `<span class="${l}"><span class="sr">${LEVEL_NAMES[l]}, ${x === "1" ? "right" : "not quite"}, ${pts(x === "1" ? POINTS[l] : 0)}. </span>${mark(x === "1")}</span>`; });
  const best: [number, number] = [chapterPoints(done), chapterTotal(done)];
  return `<article class="ls-ch${tag ? " now" : ""}"><h5><b>${esc(e.number)}</b> ${esc(e.short)}${tag ? `<span class="ls-tag">${tag}</span>` : ""}</h5>`
    + (open ? `<p class="pf-points">${T.answered(marks.replaceAll("-", "").length, marks.length)}</p>` : done ? `<p class="pf-points">${T.points(...best)}</p>` : "")
    + `<div class="ls-tiles">${tiles.slice(0, 6).join("")}<i></i>${tiles.slice(6).join("")}</div>`
    + (open && done ? `<p class="ls-best">${T.best(...best)}</p>` : "")
    + `<button class="ls-go${open ? " primary" : ""}" data-ch="${e.id}" aria-label="${word}: ${name}">${word}</button></article>`;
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
    await showQuiz(document.body, e, { saved: p.open[e.id], age: p.age, before: p.done[e.id], block: blockFor(p, e.id), keep: (state, r) => {
      const q = findPerson(nick); // read again: another window may have changed it
      if (q) updatePerson(r.done ? afterQuiz(q, r, ch.kind) : keepOpen(q, e.id, state));
    } });
  } finally {
    busy = false;
    app.inert = false;
    app.classList.remove("busy");
  }
}
