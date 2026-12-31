// The app. Until the header, the tabs and the profiles come (step 3 of docs/PLAN.md), its start page is a plain list of
// every chapter, all open.
import "./ui/theme.css";
import "./ui/start.css";
import { COURSE } from "./math/course";
import { esc } from "./render/html";
import { showQuiz } from "./ui/quiz";

const app = document.querySelector<HTMLElement>("#app")!;
const grades = [...new Map(COURSE.map((e) => [e.grade.id, e.grade])).values()];
app.innerHTML = `<div class="st"><h1>All Ages Math</h1><label>Grade <select>${grades.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join("")}</select></label><div class="st-list"></div></div>`;
const select = app.querySelector("select")!, list = app.querySelector<HTMLElement>(".st-list")!;

function show(): void {
  let topic = "", lesson = "", html = "";
  for (const e of COURSE.filter((x) => x.grade.id === select.value)) {
    if (e.topic.number !== topic) html += `${topic ? "</details>" : ""}<details${topic ? "" : " open"}><summary>Topic ${esc(e.topic.number)} · ${esc(e.topic.short)}</summary>`;
    if (e.lesson.number !== lesson) html += `<h3>Lesson ${esc(e.lesson.number)} · ${esc(e.lesson.short)}</h3>`;
    topic = e.topic.number; lesson = e.lesson.number;
    html += `<button data-id="${e.id}"><b>${esc(e.number)}</b> ${esc(e.short)}</button>`;
  }
  list.innerHTML = `${html}</details>`;
}
select.onchange = show;
list.onclick = (ev) => {
  const b = (ev.target as Element).closest<HTMLButtonElement>("button"), e = COURSE.find((x) => x.id === b?.dataset.id);
  if (e) void showQuiz(document.body, e).then(() => b!.focus());
};
show();
