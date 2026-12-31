// The header (pet, nickname, age), the three tabs under it, and what each tab shows.
import "./app.css";
import { currentPerson, deletePerson, loadPeople, nickProblem, renamePerson, setCurrent, updatePerson } from "../math/progress";
import { gradeOf } from "../math/records";
import { esc } from "../render/html";
import { setSetting, settings as chosen, still } from "./settings";
import { play } from "./sound";
import { firstTopic, lessonsPage, pickGrade, pickTopic, profilesTab, takeLesson } from "./profiles";
import { PET_NAMES, ageText, askAge, askNick, askPet, confirmDelete, newProfile, petFace, petPicture, type Ask } from "./who";

const T = {
  tabs: { lessons: "Math Lessons", pet: "Pet", settings: "Settings" },
  noNick: "Enter a nickname",
  noAge: "Enter your age",
  noPet: "Choose a pet",
  age: (a: string) => `Age: ${a}`,
  change: "Change",
  petLine: (pet: string) => `Your ${pet} is happy to see you!`,
  petNone: "You have no pet yet.",
  petFirst: "Enter a nickname first, then choose a pet.",
  nickname: (nick: string) => `Nickname: ${nick}`,
  sounds: "Sounds",
  shows: "Celebrations",
  full: "Full",
  small: "Small",
  still: "Your device asks for less motion, so nothing moves in the celebrations.",
  del: "Delete this nickname",
  setNone: "No nickname on this device yet.",
  newNick: "New nickname",
};
type Tab = keyof typeof T.tabs;
const TABS = Object.keys(T.tabs) as Tab[];
const PEN = '<svg class="pen" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 16.5l.8-3.6L13 4.2l2.8 2.8-8.7 8.7zM11.3 5.9l2.8 2.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>';

export function startApp(root: HTMLElement): void {
  let tab: Tab = "lessons";
  /** The grade shown on the page "Math Lessons"; null: the list of nicknames. */
  let grade: string | null = null;
  let topic = "";
  root.className = "app";
  root.innerHTML = `<header class="ap-head"></header><div class="ap-tabs" role="tablist" aria-label="All Ages Math">${TABS.map((t) => `<button role="tab" id="tab-${t}" data-tab="${t}" aria-controls="panel">${T.tabs[t]}</button>`).join("")}</div><div class="ap-panel" id="panel" role="tabpanel"></div>`;
  const head = root.querySelector<HTMLElement>(".ap-head")!, panel = root.querySelector<HTMLElement>(".ap-panel")!;
  const on = (sel: string, f: (b: HTMLButtonElement) => void) => panel.querySelectorAll<HTMLButtonElement>(sel).forEach((b) => (b.onclick = () => f(b)));
  const focus = (sel: string) => root.querySelector<HTMLElement>(sel)?.focus({ preventScroll: true });

  function header(): void {
    const p = currentPerson();
    head.innerHTML = `<div class="ap-in"><button class="ap-pet ring${p?.pet ? "" : " no"}" data-ask="pet" aria-label="${p?.pet ? `Pet: ${PET_NAMES[p.pet]}, happy. ${T.change}` : T.noPet}">${petFace(p?.pet ?? null)}</button>
      <button class="ap-nick" data-ask="nick"${p ? ` aria-label="${esc(T.nickname(p.nick))}. ${T.change}"` : ""}><span>${p ? esc(p.nick) : T.noNick}</span>${PEN}</button>
      <button class="ap-age" data-ask="age"${p ? ` aria-label="${T.age(ageText(p.age))}. ${T.change}"` : ""}><span>${p ? T.age(ageText(p.age)) : T.noAge}</span>${PEN}</button></div>`;
    head.querySelectorAll<HTMLButtonElement>("button").forEach((b) => (b.onclick = () => void change(b.dataset.ask as Ask)));
  }

  /** The nickname, the age or the pet in the header was tapped; with no profile yet, a new one begins there. */
  async function change(what: Ask): Promise<void> {
    const p = currentPerson();
    if (!p) { if (await newProfile(what)) return created(); }
    else if (what === "nick") {
      const v = await askNick(p.nick, (raw) => nickProblem(raw, loadPeople().filter((q) => q.nick !== p.nick)));
      const q = v === null ? null : renamePerson(p.nick, v);
      if (q && typeof q !== "string") setCurrent(q.nick);
    } else if (what === "age") {
      const age = await askAge(p.age);
      if (age !== null) updatePerson({ ...p, age });
    } else {
      const pet = await askPet(p.pet);
      if (pet && pet !== "none") updatePerson({ ...p, pet });
    }
    refresh();
    focus(`.ap-head [data-ask="${what}"]`);
  }
  /** After a new profile: the first tab, with its first lesson ready to start. */
  function created(): void {
    grade = null;
    go("lessons");
    focus(".pf-go");
  }

  function go(to: Tab): void {
    tab = to;
    refresh();
    scrollTo(0, 0);
  }
  function refresh(): void {
    header();
    root.querySelectorAll<HTMLElement>("[role=tab]").forEach((b) => {
      const here = b.dataset.tab === tab;
      b.setAttribute("aria-selected", String(here));
      b.tabIndex = here ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", `tab-${tab}`);
    ({ lessons: () => (grade && currentPerson() ? lessons(grade) : profiles()), pet, settings })[tab]();
  }

  function profiles(): void {
    grade = null;
    const people = loadPeople(), now = currentPerson();
    panel.innerHTML = profilesTab(people, now);
    const pick = (b: HTMLButtonElement) => setCurrent(people[Number(b.dataset.i)].nick);
    on(".pf-new", () => void newProfile().then((p) => (p ? created() : focus(".pf-new"))));
    on(".pf-go", (b) => void takeLesson(root, now!.nick, b.dataset.ch!).then(() => { refresh(); focus(".pf-go"); }));
    on(".pf-choose", (b) => { pick(b); go("lessons"); focus(".pf-go"); });
    on(".pf-lessons", (b) => { pick(b); show(gradeOf(currentPerson()!)); scrollTo(0, 0); focus(".ls-top h2"); });
    on(".pf-pet", (b) => { pick(b); go("pet"); focus("#tab-pet"); });
  }

  /** "Math Lessons" at a grade and one of its Topics. */
  function show(g: string, t = firstTopic(currentPerson()!, g)): void {
    grade = g;
    topic = t;
    refresh();
  }
  function back(): void {
    const nick = currentPerson()?.nick;
    grade = null;
    go("lessons");
    focus(`.pf-lessons[data-i="${loadPeople().findIndex((p) => p.nick === nick)}"]`);
  }
  function lessons(g: string): void {
    const p = currentPerson()!;
    panel.innerHTML = lessonsPage(p, g, topic);
    /** Another grade or Topic, with the page where it was. */
    const turn = (to: string, t?: string) => { const top = scrollY; show(to, t); scrollTo(0, top); };
    on(".ls-back", back);
    on(".ls-arrow[data-grade], .ls-arrow[data-topic]", (b) => {
      turn(b.dataset.grade ?? g, b.dataset.topic);
      const same = panel.querySelector<HTMLButtonElement>(`[data-nav="${b.dataset.nav}"]`)!;
      if (same.disabled) focus(`[data-list="${b.dataset.grade ? "grade" : "topic"}"]`); else same.focus({ preventScroll: true });
    });
    on(".ls-name", (b) => void (async () => {
      if (b.dataset.list === "grade") { const to = await pickGrade(g); if (to) turn(to); }
      else { const to = await pickTopic(p, g, topic); if (to) turn(g, to); }
      focus(`[data-list="${b.dataset.list}"]`);
    })());
    on(".ls-next", (b) => {
      show(b.dataset.grade!, b.dataset.topic);
      panel.querySelector(".ls-nav-grade")!.scrollIntoView();
      focus('[data-list="topic"]');
    });
    on(".ls-go", (b) => {
      const top = scrollY;
      void takeLesson(root, p.nick, b.dataset.ch!).then(() => { refresh(); scrollTo(0, top); focus(`.ls-go[data-ch="${b.dataset.ch}"]`); });
    });
  }

  // Tabs 2 and 3: their contents come in steps 8 and 9 of docs/PLAN.md.
  function pet(): void {
    const p = currentPerson();
    panel.innerHTML = p?.pet ? `<div class="card tb-card">${petPicture(p.pet)}<h2>${T.petLine(PET_NAMES[p.pet].toLowerCase())}</h2></div>`
      : `<div class="card tb-card"><span class="tb-paw">${petFace(null)}</span><h2>${T.petNone}</h2>${p ? "" : `<p>${T.petFirst}</p>`}<button class="primary">${p ? T.noPet : T.newNick}</button></div>`;
    on(".primary", () => void change(p ? "pet" : "nick"));
  }
  function settings(): void {
    const p = currentPerson();
    panel.innerHTML = `<div class="card tb-set"><div><span id="set-s">${T.sounds}</span><button role="switch" class="tb-switch" aria-checked="${chosen.sounds}" aria-labelledby="set-s"><i></i></button></div>
      <div role="group" aria-labelledby="set-c"><span id="set-c">${T.shows}</span><span class="tb-two">${([true, false]).map((f) => `<button class="tb-show" data-full="${f}" aria-pressed="${f === chosen.full}">${f ? T.full : T.small}</button>`).join("")}</span></div>${still() ? `<p>${T.still}</p>` : ""}</div>
      <div class="card tb-card"><h2>${p ? esc(T.nickname(p.nick)) : T.setNone}</h2><button class="${p ? "tb-del" : "primary"}">${p ? T.del : T.newNick}</button></div>`;
    on(".primary", () => void change("nick"));
    on(".tb-switch", (b) => { setSetting("sounds", !chosen.sounds); b.setAttribute("aria-checked", String(chosen.sounds)); play("good"); });
    on(".tb-show", (b) => { setSetting("full", b.dataset.full === "true"); panel.querySelectorAll<HTMLElement>(".tb-show").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); });
    on(".tb-del", () => void confirmDelete(p!.nick).then((yes) => {
      if (!yes) return focus(".tb-del");
      deletePerson(p!.nick);
      grade = null;
      const left = currentPerson();
      if (left) setCurrent(left.nick);
      go("lessons");
      focus("#tab-lessons");
    }));
  }

  const tabs = root.querySelector<HTMLElement>(".ap-tabs")!;
  tabs.onclick = (e) => {
    const t = (e.target as Element).closest<HTMLElement>("[role=tab]")?.dataset.tab as Tab | undefined;
    if (!t) return;
    if (t === tab) grade = null; // the tab already open: back to its first page
    go(t);
  };
  tabs.onkeydown = (e) => {
    const n = TABS.length, i = TABS.indexOf(tab);
    const to = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    go(TABS[to]);
    focus(`#tab-${TABS[to]}`);
  };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && tab === "lessons" && grade && !document.querySelector("dialog, .quiz")) { e.preventDefault(); back(); } });
  refresh();
}
