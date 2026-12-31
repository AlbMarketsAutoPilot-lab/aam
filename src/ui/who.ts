// The questions about a person: nickname, age, pet, delete. Each is a native dialog; Esc and "Back" leave it unanswered.
import { esc } from "../render/html";
import { NICK_MAX, PETS, addPerson, loadPeople, nickProblem, setCurrent, type MathPerson, type Pet } from "../math/progress";

const T = {
  back: "Back",
  nickTitle: "Your nickname",
  nick: "Choose a nickname. It should not be your real name. It keeps your math progress apart from everyone else's on this device.",
  nickLabel: "Nickname",
  save: "Save nickname",
  empty: "Please write a nickname.",
  bad: `Use only letters and numbers, up to ${NICK_MAX}.`,
  taken: "This nickname is already used on this device. Please choose another one.",
  ageTitle: "Your age",
  age: "How old are you? Your age only chooses the grade you see first. Every grade is open to you.",
  older: "14 or older",
  petTitle: "Your pet",
  pet: "Choose a pet to keep you company.",
  noPet: "Not now",
  delTitle: (nick: string) => `Delete ${nick}?`,
  del: "Deleting this nickname takes its math points, lanterns and pet off this device. It cannot be undone.",
  delYes: "Delete",
  delNo: "Changed my mind",
  loadTitle: "The lesson did not load",
  load: "Please check your internet connection and try again. If it still does not work, close the app and open it again: your progress is kept.",
  again: "Try again",
};
const OLDER = 14;

export const PET_NAMES: Record<Pet, string> = { dog: "Dog", cat: "Cat", panda: "Panda" };
export const ageText = (age: number): string => (age >= OLDER ? T.older : String(age));

// ---- the pets' pictures (tools/pets/make-pets.py); a pet can be chosen once its pictures are here ----
const PICS: Record<string, string> = Object.fromEntries(
  Object.entries(import.meta.glob<string>("../assets/pets/*.webp", { eager: true, query: "?url", import: "default" }))
    .map(([path, url]) => [path.slice(path.lastIndexOf("/") + 1, -5), url]),
);
const ready = PETS.filter((p) => PICS[`${p}-happy`] && PICS[`${p}-happy-face`]);
const PAW = '<svg class="paw" viewBox="0 0 40 40" aria-hidden="true"><g fill="currentColor"><ellipse cx="8.5" cy="18" rx="3.6" ry="5"/><ellipse cx="15.6" cy="10.5" rx="3.8" ry="5.4"/><ellipse cx="24.4" cy="10.5" rx="3.8" ry="5.4"/><ellipse cx="31.5" cy="18" rx="3.6" ry="5"/><path d="M20 18.5c5 0 10 6 10 10.5 0 3.5-2.8 5-5.3 5-2 0-3-1-4.7-1s-2.7 1-4.7 1c-2.5 0-5.3-1.5-5.3-5 0-4.5 5-10.5 10-10.5z"/></g></svg>';
/** The pet's head for a circle, or a paw while there is none. */
export const petFace = (pet: Pet | null): string => (pet && PICS[`${pet}-happy-face`] ? `<img src="${PICS[`${pet}-happy-face`]}" alt="" width="216" height="216">` : PAW);
/** The whole pet (always happy until step 8). */
export const petPicture = (pet: Pet): string => (PICS[`${pet}-happy`] ? `<img class="pet-pic" src="${PICS[`${pet}-happy`]}" alt="${PET_NAMES[pet]}, happy" width="538" height="640">` : "");

/** One dialog; `wire` gives its buttons their work. Resolves with what they answer, or null. */
function ask<V>(title: string, body: string, wire: (d: HTMLDialogElement, answer: (v: V | null) => void) => void): Promise<V | null> {
  return new Promise((resolve) => {
    const d = document.createElement("dialog");
    let out: V | null = null;
    d.className = "dlg";
    d.setAttribute("aria-labelledby", "dlg-t");
    d.innerHTML = `<h2 id="dlg-t">${esc(title)}</h2>${body}`;
    d.onclose = () => { d.remove(); resolve(out); };
    document.body.append(d);
    wire(d, (v) => { out = v; d.close(); });
    d.showModal();
  });
}
/** Buttons with a value; "" answers nothing (Back). */
const choose = (title: string, body: string) => ask<string>(title, body, (d, answer) =>
  d.querySelectorAll<HTMLButtonElement>("button").forEach((b) => (b.onclick = () => answer(b.value || null))));
const back = `<button type="button" value="">${T.back}</button>`;

/** One choice from a long list, which scrolls inside the dialog; it opens at the present one. */
export const askList = (title: string, items: { value: string; name: string; note?: string }[], now: string): Promise<string | null> => choose(title,
  `<div class="dlg-list">${items.map((x) => `<button value="${esc(x.value)}"${x.value === now ? ' aria-current="true" autofocus' : ""}><span>${esc(x.name)}</span>${x.note ? `<small>${esc(x.note)}</small>` : ""}</button>`).join("")}</div><div class="dlg-btns">${back}</div>`);

/** A nickname that passes `problem`, as written. */
export function askNick(now: string, problem: (raw: string) => "empty" | "bad" | "taken" | null): Promise<string | null> {
  return ask<string>(T.nickTitle, `<p id="dlg-p">${T.nick}</p><form novalidate><label>${T.nickLabel}<input value="${esc(now)}" maxlength="${NICK_MAX}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" aria-describedby="dlg-p dlg-e" autofocus></label>
    <p id="dlg-e" class="dlg-err" role="alert"></p><div class="dlg-btns">${back}<button class="primary">${T.save}</button></div></form>`, (d, answer) => {
    const input = d.querySelector("input")!;
    d.querySelector<HTMLButtonElement>("button[type=button]")!.onclick = () => answer(null);
    d.querySelector("form")!.onsubmit = (e) => {
      e.preventDefault();
      const why = problem(input.value);
      if (!why) return answer(input.value);
      d.querySelector("#dlg-e")!.textContent = T[why];
      input.setAttribute("aria-invalid", "true");
      input.focus();
    };
  });
}

export async function askAge(now: number | null): Promise<number | null> {
  let b = "";
  for (let a = 5; a <= OLDER; a++) b += `<button value="${a}"${a === OLDER ? ' class="all"' : ""} aria-pressed="${a === now}">${ageText(a)}</button>`;
  const v = await choose(T.ageTitle, `<p>${T.age}</p><div class="dlg-ages">${b}</div><div class="dlg-btns">${back}</div>`);
  return v ? Number(v) : null;
}

/** A pet, "none" (only offered to a new nickname), or null (Back). */
export async function askPet(now: Pet | null, isNew = false): Promise<Pet | "none" | null> {
  const v = await choose(T.petTitle, `<p>${T.pet}</p><div class="dlg-pets">${ready.map((p) => `<button value="${p}" aria-pressed="${p === now}"><span class="ring">${petFace(p)}</span>${PET_NAMES[p]}</button>`).join("")}</div>
    <div class="dlg-btns">${back}${isNew ? `<button value="none">${T.noPet}</button>` : ""}</div>`);
  return v as Pet | "none" | null;
}

export const confirmDelete = async (nick: string): Promise<boolean> => (await choose(T.delTitle(nick),
  `<p>${T.del}</p><div class="dlg-btns"><button value="delete">${T.delYes}</button><button class="primary" value="" autofocus>${T.delNo}</button></div>`)) === "delete";

export const askLoadAgain = async (): Promise<boolean> => (await choose(T.loadTitle,
  `<p>${T.load}</p><div class="dlg-btns">${back}<button class="primary" value="again" autofocus>${T.again}</button></div>`)) === "again";

export type Ask = "nick" | "age" | "pet";
/** A new profile: its nickname, age and pet, beginning with the one that was tapped. It becomes the current one. */
export async function newProfile(first: Ask = "nick"): Promise<MathPerson | null> {
  const steps = [first, ...(["nick", "age", "pet"] as Ask[]).filter((s) => s !== first)];
  let nick = "", age: number | null = null, pet: Pet | null = null;
  for (let i = 0; i < steps.length;) {
    let ok = true;
    if (steps[i] === "nick") { const v = await askNick(nick, (raw) => nickProblem(raw, loadPeople())); if (v === null) ok = false; else nick = v; }
    else if (steps[i] === "age") { const v = await askAge(age); if (v === null) ok = false; else age = v; }
    else { const v = await askPet(pet, true); if (v === null) ok = false; else pet = v === "none" ? null : v; }
    i += ok ? 1 : -1;
    if (i < 0) return null;
  }
  const p = addPerson(nick, age!, pet);
  if (typeof p === "string") return newProfile(); // taken by another window meanwhile: asked again
  setCurrent(p.nick);
  return p;
}
