// Grown-up corner: first-time setup, PIN, routines, voice studio, hero, history and settings.
import { iconSvg, ICONS, ICON_ORDER } from "./icons.js";
import { HERO_LOOK_OPTIONS, DEFAULT_LOOK, PLANNED_THEMES } from "./theme-hero.js";
import { VOICE_CATEGORIES, micAllowed, recorderMime, probeAudio } from "./audio.js";
import { saveClipBytes, deleteClipBytes, loadClipBytes, blobToBase64 } from "./store.js";
import { BADGES, REWARD_ICONS, rewardIcon, badgeSvg, itemPicture } from "./collection.js";
import { companionSvg, COMPANION_KINDS, COMPANION_COLORS } from "./companion.js";
import { esc, newId, defaultProgress, DAY_NAMES, dateKey, todaysRoutine, fmtDuration, hashPin, defaultState, builtinClips, MAX_CLIP_SECONDS, MAX_CLIP_BYTES } from "./state.js";

const $ = (s, r = document) => r.querySelector(s);
let A = null; // the app
let tab = "today";

// ================= shell =================
function shell(inner, { title = "Grown-up corner", close = true } = {}) {
  const p = $("#parent");
  p.hidden = false;
  p.innerHTML = `<div class="p-wrap">
    <header class="p-head"><h1>${esc(title)}</h1>${close ? `<button class="p-btn ghost" data-p="exit">Back to kid mode</button>` : ""}</header>
    ${inner}</div>`;
  document.body.classList.add("parent-open");
  const f = p.querySelector("h1"); f && f.setAttribute("tabindex", "-1"); f && f.focus();
}
function exitParent() {
  const p = $("#parent"); p.hidden = true; p.innerHTML = "";
  document.body.classList.remove("parent-open");
  A.refreshScene(); A.renderHome();
}
function modal(html) {
  const m = $("#modal"); m.innerHTML = `<div class="m-box" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false;
  const f = m.querySelector("input, select, button"); f && f.focus();
  return m;
}
function closeModal() { const m = $("#modal"); m.hidden = true; m.innerHTML = ""; }
function confirmBox(text, yes = "Yes", danger = false) {
  return new Promise((res) => {
    const m = modal(`<p class="m-text">${esc(text)}</p><div class="m-actions"><button class="p-btn ghost" data-c="no">Cancel</button><button class="p-btn ${danger ? "danger" : ""}" data-c="yes">${esc(yes)}</button></div>`);
    m.onclick = (e) => { const b = e.target.closest("[data-c]"); if (!b) return; m.onclick = null; closeModal(); res(b.dataset.c === "yes"); };
  });
}

// ================= PIN =================
export function askPin(app) {
  A = app;
  if (!app.state.pin) return Promise.resolve(true);
  return new Promise((resolve) => {
    let entry = "", fails = 0, lockedUntil = 0;
    const draw = (msg = "") => {
      const m = modal(`<h2 class="m-title">Grown-ups only</h2><p class="m-text">Enter your 4 digit PIN.</p>
        <div class="pin-dots" aria-live="polite" aria-label="${entry.length} of 4 digits">${[0, 1, 2, 3].map((i) => `<span class="${i < entry.length ? "on" : ""}"></span>`).join("")}</div>
        <p class="pin-msg" role="alert">${esc(msg)}</p>
        <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join("")}<button data-k="back" aria-label="Delete">&#9003;</button><button data-k="0">0</button><button data-k="cancel" aria-label="Cancel">&#10005;</button></div>
        <button class="text-btn" data-k="forgot">Forgot your PIN?</button>`);
      m.onclick = async (e) => {
        const b = e.target.closest("[data-k]"); if (!b) return;
        const k = b.dataset.k;
        if (k === "cancel") { m.onclick = null; closeModal(); return resolve(false); }
        if (k === "forgot") { m.onclick = null; return forgotPin(resolve); }
        if (Date.now() < lockedUntil) return draw("Too many tries. Wait 30 seconds.");
        if (k === "back") entry = entry.slice(0, -1); else if (entry.length < 4) entry += k;
        if (entry.length === 4) {
          const ok = (await hashPin(entry, app.state.pin.salt)) === app.state.pin.hash;
          if (ok) { m.onclick = null; closeModal(); return resolve(true); }
          fails++; entry = "";
          if (fails >= 5) { lockedUntil = Date.now() + 30000; fails = 0; return draw("Too many tries. Wait 30 seconds."); }
          return draw("That PIN did not match. Try again.");
        }
        draw();
      };
    };
    draw();
  });
}
function forgotPin(resolve) {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  const m = modal(`<h2 class="m-title">Reset your PIN</h2><p class="m-text">Answer this grown-up question to set a new PIN. What is ${a} times ${b}?</p>
    <label class="field"><span>Answer</span><input id="fpA" inputmode="numeric" autocomplete="off"></label><p class="pin-msg" role="alert"></p>
    <div class="m-actions"><button class="p-btn ghost" data-f="cancel">Cancel</button><button class="p-btn" data-f="ok">Continue</button></div>`);
  m.onclick = (e) => {
    const x = e.target.closest("[data-f]"); if (!x) return;
    if (x.dataset.f === "cancel") { m.onclick = null; closeModal(); return resolve(false); }
    if (parseInt($("#fpA").value, 10) === a * b) { m.onclick = null; closeModal(); A.state.pin = null; resolve(true); setTimeout(() => { tab = "settings"; renderTab(); A.toast("Set a new PIN in Settings."); }, 50); }
    else m.querySelector(".pin-msg").textContent = "That is not right. Try again.";
  };
}
async function setPin(pin) {
  const salt = newId("s");
  A.state.pin = { salt, hash: await hashPin(pin, salt) };
}
function pinFields(prefix = "") {
  return `<div class="row2"><label class="field"><span>New 4 digit PIN</span><input id="${prefix}pin1" inputmode="numeric" maxlength="4" autocomplete="off" pattern="[0-9]{4}"></label>
  <label class="field"><span>Type it again</span><input id="${prefix}pin2" inputmode="numeric" maxlength="4" autocomplete="off" pattern="[0-9]{4}"></label></div>`;
}
function readPin(prefix = "") {
  const a = $("#" + prefix + "pin1").value.trim(), b = $("#" + prefix + "pin2").value.trim();
  if (!/^\d{4}$/.test(a)) return { err: "Use exactly 4 numbers." };
  if (a !== b) return { err: "The two PINs do not match." };
  return { pin: a };
}

// ================= first-time setup =================
export function openSetup(app) {
  A = app;
  let step = 0;
  const draft = { name: app.state.child.name, look: { ...app.state.child.look } };
  const steps = [
    () => `<section class="p-card setup">
      <h2>Welcome to Morning Mission</h2>
      <p>Your child becomes a hero who powers up by finishing real morning tasks. The app shows one mission at a time. Your child leaves the screen to do it, then comes back to press the big Done button and celebrate.</p>
      <ul class="ticks"><li>No ads, no purchases inside the game, no lost streaks and no penalties.</li><li>Your voice can guide every mission. Your family's original recordings are already included.</li><li>You can change everything later in the grown-up corner.</li></ul>
      <p class="note">${esc(A.storeNote)}</p>
      <div class="m-actions"><button class="p-btn" data-s="next">Let's set up</button></div></section>`,
    () => `<section class="p-card setup">
      <h2>Your hero</h2>
      <label class="field"><span>Child's first name or nickname (optional)</span><input id="sName" maxlength="20" value="${esc(draft.name)}" autocomplete="off"></label>
      <p class="note">Only used so the game can greet your child. No last names, birthdays or photos are ever needed.</p>
      ${lookEditor(draft.look)}
      <div class="m-actions"><button class="p-btn ghost" data-s="back">Back</button><button class="p-btn" data-s="next">Next</button></div></section>`,
    () => `<section class="p-card setup">
      <h2>Your routines</h2>
      <p>We started you with two routines. School mornings keeps the seven steps from your original Ready Race Morning page. On the last screen you can make them your own: put the steps in your order, rename them, add more steps or build a new routine.</p>
      ${A.state.routines.map((r) => `<div class="r-sum"><b>${esc(r.name)}</b> <span>${r.days.map((d) => DAY_NAMES[d]).join(", ")}</span><ul class="mini-list">${r.missions.map((m) => `<li>${iconSvg(m.icon)}${esc(m.title)}</li>`).join("")}</ul></div>`).join("")}
      <p class="note">Your child can also switch between routines from the home screen.</p>
      <div class="m-actions"><button class="p-btn ghost" data-s="back">Back</button><button class="p-btn" data-s="next">Next</button></div></section>`,
    () => `<section class="p-card setup">
      <h2>Grown-up PIN</h2><p>The PIN keeps little fingers out of the settings. It is a child lock, not a password for your account.</p>
      ${pinFields("s")}<p class="pin-msg" role="alert"></p>
      <div class="m-actions"><button class="p-btn ghost" data-s="back">Back</button><button class="p-btn" data-s="pin">Save PIN</button></div></section>`,
    () => `<section class="p-card setup">
      <h2>All set</h2>
      <ul class="ticks"><li>Stand the tablet or phone where your child can reach it.</li><li>To come back here, tap Grown-ups in the top corner and enter your PIN.</li><li>Add your own voice for each mission in the Voice studio.</li></ul>
      <div class="m-actions"><button class="p-btn ghost" data-s="finish">Open Hero HQ</button><button class="p-btn" data-s="customize">Set up my routines</button></div></section>`,
  ];
  const draw = () => { shell(steps[step](), { title: `Set up (${step + 1} of ${steps.length})`, close: false }); bindLook(draft.look); };
  draw();
  $("#parent").onclick = async (e) => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    const s = b.dataset.s;
    if (step === 1 && $("#sName")) draft.name = $("#sName").value.trim().slice(0, 20);
    if (s === "back") { step--; return draw(); }
    if (s === "next") { step++; return draw(); }
    if (s === "pin") {
      const r = readPin("s");
      if (r.err) { $(".pin-msg").textContent = r.err; return; }
      await setPin(r.pin); step++; return draw();
    }
    if (s === "finish" || s === "customize") {
      A.state.child.name = draft.name; A.state.child.look = draft.look; A.state.setupDone = true;
      try { await A.saveState(); } catch (err) { return; }
      $("#parent").onclick = null;
      if (s === "customize") { A.refreshScene(); A.renderHome(); openParent(A, "routines"); }
      else exitParent();
    }
  };
}

// ================= hero look editor =================
function lookEditor(look) {
  const sw = (key, label) => `<fieldset class="swatches"><legend>${label}</legend>${HERO_LOOK_OPTIONS[key].map((c, i) => `<button type="button" class="sw ${look[key] === c ? "on" : ""}" data-look="${key}" data-v="${c}" style="--c:${c}" aria-label="${label} ${i + 1}" aria-pressed="${look[key] === c}"></button>`).join("")}</fieldset>`;
  return `<div class="look"><div class="look-preview" id="lookPrev">${A.theme.heroSvg(look, "prevHero")}</div><div class="look-opts">
    ${sw("suit", "Suit")}${sw("cape", "Cape and mask")}${sw("skin", "Skin")}${sw("hair", "Hair color")}
    <fieldset class="swatches"><legend>Hair style</legend>${HERO_LOOK_OPTIONS.hairStyle.map((h) => `<button type="button" class="chip ${look.hairStyle === h ? "on" : ""}" data-look="hairStyle" data-v="${h}" aria-pressed="${look.hairStyle === h}">${h}</button>`).join("")}</fieldset>
  </div></div>`;
}
function bindLook(look) {
  const box = $(".look"); if (!box) return;
  const prev = () => { $("#lookPrev").innerHTML = A.theme.heroSvg(look, "prevHero"); A.theme.setGear($("#prevHero"), 5); };
  prev();
  box.onclick = (e) => {
    const b = e.target.closest("[data-look]"); if (!b) return;
    look[b.dataset.look] = b.dataset.v;
    box.querySelectorAll(`[data-look="${b.dataset.look}"]`).forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    prev();
  };
}

// ================= parent center =================
export function openParent(app, start = "today") {
  A = app; tab = start; editing = null;
  renderTab();
  $("#parent").onclick = onParentClick;
  $("#parent").onchange = onParentChange;
}
const TABS = [["today", "Today"], ["routines", "Routines"], ["voice", "Voice studio"], ["hero", "Hero"], ["rewards", "Rewards"], ["settings", "Settings"]];
function renderTab() {
  const body = { today: tabToday, routines: tabRoutines, voice: tabVoice, hero: tabHero, rewards: tabRewards, settings: tabSettings }[tab]();
  shell(`<nav class="tabs" role="tablist">${TABS.map(([k, n]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? "on" : ""}" data-p="tab" data-t="${k}">${n}</button>`).join("")}</nav><div class="p-body" id="pBody">${body}</div>`);
  if (tab === "hero") bindLook(heroDraft);
  if (tab === "today") loadHistory();
  $("#parent").onclick = onParentClick;
  $("#parent").onchange = onParentChange;
}

// ---------- Today ----------
function tabToday() {
  const s = A.state, r = todaysRoutine(s), run = A.run;
  let status = "Not started yet.";
  if (run && run.finishedAt) status = `Finished at ${new Date(run.finishedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. ${fmtDuration((run.finishedAt - run.startedAt - run.pausedTotal) / 1000)} in all.`;
  else if (run && run.startedAt) status = `${run.done.length} of ${(s.routines.find((x) => x.id === run.routineId) || r).missions.length} missions done${run.pausedAt ? ", paused" : ""}.`;
  return `<section class="p-card"><h2>Today</h2>
    <p><b>${esc(run ? (s.routines.find((x) => x.id === run.routineId) || r).name : r.name)}</b>. ${esc(status)}</p>
    <label class="field"><span>Routine for today</span><select data-p="override">${s.routines.map((x) => `<option value="${x.id}" ${x.id === r.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>
    <div class="m-actions left"><button class="p-btn" data-p="edit" data-id="${esc((run ? s.routines.find((x) => x.id === run.routineId) || r : r).id)}">Edit this routine</button><button class="p-btn ghost" data-p="restart">Restart today's missions</button></div>
  </section>
  <section class="p-card"><h2>Progress</h2>
    <div class="stats"><div><b>${s.stats.routines}</b><span>routines completed</span></div><div><b>${s.stats.stars}</b><span>power stars</span></div></div>
    <div id="hist"><p class="note">Loading history...</p></div></section>
  <p class="note store-note">${esc(A.storeNote)}</p>`;
}
async function loadHistory() {
  const y = new Date().getFullYear();
  const [a, b] = await Promise.all([A.store.get("hist-" + y).catch(() => null), A.store.get("hist-" + (y - 1)).catch(() => null)]);
  const runs = [...(b ? b.runs : []), ...(a ? a.runs : [])].sort((x, z) => z.start - x.start);
  const el = $("#hist"); if (!el) return;
  if (!runs.length) { el.innerHTML = `<p class="note">Completed routines will show here with how long each one took.</p>`; return; }
  const byR = {};
  runs.forEach((r) => { (byR[r.routineId] = byR[r.routineId] || []).push(r); });
  const avgs = Object.values(byR).map((list) => {
    const last = list.slice(0, 10), avg = last.reduce((t, r) => t + r.dur, 0) / last.length;
    return `<li><b>${esc(list[0].routineName)}</b>: average ${fmtDuration(avg)} over the last ${last.length} ${last.length === 1 ? "time" : "times"}</li>`;
  }).join("");
  el.innerHTML = `<ul class="avg">${avgs}</ul>
  <table class="hist"><caption>Recent mornings</caption><thead><tr><th>Day</th><th>Routine</th><th>Time taken</th></tr></thead><tbody>
  ${runs.slice(0, 14).map((r) => `<tr><td>${new Date(r.start).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</td><td>${esc(r.routineName)}</td><td>${fmtDuration(r.dur)}</td></tr>`).join("")}</tbody></table>`;
}

// ---------- Routines ----------
let editing = null; // a draft copy of the routine being edited
function tabRoutines() {
  if (editing) return routineEditor();
  return `${A.state.routines.map((r) => `<section class="p-card r-card"><div><h2>${esc(r.name)}</h2>
      <p class="note">${r.days.length ? r.days.map((d) => DAY_NAMES[d]).join(", ") : "No days picked"}. ${r.missions.length} missions. ${timerLabel(r.timer)}</p>
      <ul class="mini-path small">${r.missions.map((m) => `<li>${iconSvg(m.icon)}</li>`).join("")}</ul></div>
      <div class="m-actions"><button class="p-btn" data-p="edit" data-id="${r.id}">Edit steps and order</button></div></section>`).join("")}
    <div class="m-actions left"><button class="p-btn ghost" data-p="newroutine">Build a new routine</button></div>
    <p class="note">When two routines share a day, the one higher in this list is used. You can also pick today's routine on the Today tab.</p>`;
}
const timerLabel = (t) => !t || t.mode === "off" ? "No timer." : t.mode === "elapsed" ? "Shows time so far." : `Gentle ${t.minutes} minute sunrise timer.`;

function routineEditor() {
  const r = editing;
  return `<section class="p-card"><h2>${r._new ? "New routine" : "Edit routine"}</h2>
    <label class="field"><span>Routine name</span><input data-e="name" maxlength="30" value="${esc(r.name)}"></label>
    <fieldset class="days"><legend>Days</legend>${DAY_NAMES.map((d, i) => `<button type="button" class="chip ${r.days.includes(i) ? "on" : ""}" data-p="day" data-d="${i}" aria-pressed="${r.days.includes(i)}">${d}</button>`).join("")}</fieldset>
    <div class="row2"><label class="field"><span>Timer</span><select data-e="timer">
      <option value="off" ${r.timer.mode === "off" ? "selected" : ""}>No timer</option>
      <option value="elapsed" ${r.timer.mode === "elapsed" ? "selected" : ""}>Show time so far</option>
      <option value="sunrise" ${r.timer.mode === "sunrise" ? "selected" : ""}>Gentle sunrise timer</option></select></label>
      <label class="field"><span>Sunrise minutes</span><select data-e="minutes" ${r.timer.mode !== "sunrise" ? "disabled" : ""}>${[5, 10, 15, 20, 25, 30, 40, 45, 60].map((n) => `<option ${r.timer.minutes === n ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>
    <p class="note">The sunrise timer only shows the sun climbing. Nothing happens when it runs out, so there is no pressure.</p>
    <h3>Missions, in order</h3>
    <p class="note">Drag the dotted handle, or use the arrows, to change the order. Tap a picture to change it, type to rename a step, and add up to 12 steps.</p>
    <ol class="m-edit" id="mEdit">${r.missions.map((m, i) => `<li data-mid="${m.id}">
      <button type="button" class="handle" aria-label="Drag to reorder" data-drag>&#8942;&#8942;</button>
      <button type="button" class="pick-ic" data-p="pickicon" data-i="${i}" aria-label="Change picture for ${esc(m.title)}">${iconSvg(m.icon)}</button>
      <input data-e="mtitle" data-i="${i}" maxlength="40" value="${esc(m.title)}" aria-label="Mission name">
      <select data-e="mmin" data-i="${i}" aria-label="Mission timer"><option value="0">No ring</option>${[1, 2, 3, 5, 10].map((n) => `<option value="${n}" ${m.minutes === n ? "selected" : ""}>${n} min ring</option>`).join("")}</select>
      <span class="ord"><button type="button" data-p="up" data-i="${i}" aria-label="Move up" ${i === 0 ? "disabled" : ""}>&#9650;</button><button type="button" data-p="down" data-i="${i}" aria-label="Move down" ${i === r.missions.length - 1 ? "disabled" : ""}>&#9660;</button></span>
      <button type="button" class="del" data-p="mdel" data-i="${i}" aria-label="Remove ${esc(m.title)}">&#10005;</button></li>`).join("")}</ol>
    <div class="m-actions left"><button class="p-btn" data-p="madd" ${r.missions.length >= 12 ? "disabled" : ""}>Add a mission</button></div>
    <p class="pin-msg" role="alert" id="rErr"></p>
    <div class="m-actions">${!r._new && A.state.routines.length > 1 ? `<button class="p-btn danger ghost" data-p="rdel">Delete routine</button>` : ""}<span class="grow"></span><button class="p-btn ghost" data-p="rcancel">Cancel</button><button class="p-btn" data-p="rsave">Save routine</button></div></section>`;
}
function syncEditorInputs() {
  if (!editing) return;
  document.querySelectorAll("[data-e=mtitle]").forEach((inp) => { editing.missions[+inp.dataset.i].title = inp.value; });
  const n = $("[data-e=name]"); if (n) editing.name = n.value;
}
function iconPicker(i) {
  const m = modal(`<h2 class="m-title">Pick a picture</h2><div class="icon-grid">${ICON_ORDER.map((k) => `<button data-ic="${k}" class="${editing.missions[i] && editing.missions[i].icon === k ? "on" : ""}">${iconSvg(k)}<span>${esc(ICONS[k].label)}</span></button>`).join("")}</div><div class="m-actions"><button class="p-btn ghost" data-ic="_cancel">Cancel</button></div>`);
  m.onclick = (e) => {
    const b = e.target.closest("[data-ic]"); if (!b) return;
    m.onclick = null; closeModal();
    if (b.dataset.ic === "_cancel") return;
    const k = b.dataset.ic;
    if (i === -1) editing.missions.push({ id: newId("m-"), title: ICONS[k].label, icon: k, minutes: k === "teeth" ? 2 : 0 });
    else { const old = editing.missions[i]; if (old.title === (ICONS[old.icon] || {}).label) old.title = ICONS[k].label; old.icon = k; }
    renderTab();
  };
}

// drag and drop reordering of missions (pointer events, works with touch and mouse)
let drag = null;
document.addEventListener("pointerdown", (e) => {
  const h = e.target.closest("[data-drag]"); if (!h || !editing) return;
  e.preventDefault();
  syncEditorInputs();
  const li = h.closest("li"), list = li.parentElement;
  drag = { li, list, y0: e.clientY };
  li.classList.add("dragging");
  h.setPointerCapture && h.setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const { li, list } = drag;
  const others = [...list.children].filter((x) => x !== li);
  const before = others.find((x) => { const r = x.getBoundingClientRect(); return e.clientY < r.top + r.height / 2; });
  if (before) { if (li.nextSibling !== before) list.insertBefore(li, before); } else if (list.lastElementChild !== li) list.appendChild(li);
});
document.addEventListener("pointerup", () => {
  if (!drag) return;
  const order = [...drag.list.children].map((x) => x.dataset.mid);
  drag.li.classList.remove("dragging"); drag = null;
  editing.missions.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  renderTab();
});

async function saveRoutine() {
  syncEditorInputs();
  const r = editing, err = $("#rErr");
  r.name = r.name.trim();
  r.missions.forEach((m) => { m.title = m.title.trim().slice(0, 40); });
  if (!r.name) return (err.textContent = "Give the routine a name.");
  if (!r.missions.length) return (err.textContent = "Add at least one mission.");
  if (r.missions.some((m) => !m.title)) return (err.textContent = "Every mission needs a name.");
  const clean = { id: r.id, name: r.name, days: [...r.days].sort(), timer: r.timer, missions: r.missions.map(({ id, title, icon, minutes }) => ({ id, title, icon, minutes: +minutes || 0 })) };
  const list = A.state.routines, i = list.findIndex((x) => x.id === r.id);
  if (i >= 0) list[i] = clean; else list.push(clean);
  // an in-progress run whose missions changed keeps only missions that still exist
  if (A.run && A.run.routineId === r.id) { A.run.done = A.run.done.filter((id) => clean.missions.some((m) => m.id === id)); if (!A.run.finishedAt) await A.saveRun(); }
  await A.saveState();
  editing = null; renderTab(); A.toast("Routine saved.");
}

// ---------- Voice studio ----------
function tabVoice() {
  const s = A.state, mic = micAllowed();
  const allMissions = s.routines.flatMap((r) => r.missions.map((m) => ({ ...m, routine: r.name })));
  const missionName = (id) => { const m = allMissions.find((x) => x.id === id); return m ? `${m.title} (${m.routine})` : "a removed mission"; };
  return `<section class="p-card"><h2>Voice studio</h2>
    <p>Your voice makes each mission feel personal. When a moment has more than one recording, they take turns.</p>
    <p class="note">${mic ? "You can record right here, or add a file from your phone's recorder app." : "Recording directly inside this page is not available here. Record a short message with your phone's voice recorder app (Voice Memos on iPhone, Recorder or Sound Recorder on Android), then choose the file with Add a recording."}</p>
    <label class="toggle"><input type="checkbox" data-p="defaultVoice" ${s.prefs.defaultVoice !== false ? "checked" : ""}><span>When there is no recording, read the words aloud with the device voice</span></label>
    <div class="m-actions left"><button class="p-btn ghost" data-p="testtts">Hear the device voice</button>${s.clips.some((c) => c.builtin && c.hidden) ? `<button class="p-btn ghost" data-p="restore">Restore original clips</button>` : ""}</div></section>
    ${VOICE_CATEGORIES.map((c) => {
      const clips = s.clips.filter((x) => x.cat === c.key && !x.hidden);
      return `<section class="p-card"><div class="cat-head"><div><h3>${esc(c.name)}</h3><p class="note">${esc(c.hint)}</p></div><button class="p-btn" data-p="addclip" data-cat="${c.key}">Add a recording</button></div>
      ${clips.length ? `<ul class="clips">${clips.map((x) => `<li class="${x.enabled === false ? "off" : ""}">
        <button class="play" data-p="playclip" data-id="${x.id}" aria-label="Play ${esc(x.label)}">&#9654;</button>
        <div class="c-info"><b>${esc(x.label)}</b><span>${x.missionId ? "For " + esc(missionName(x.missionId)) : c.perMission ? "Any mission" : ""}${x.dur ? " · " + Math.round(x.dur) + " sec" : ""}${x.builtin ? " · from your original page" : ""}</span></div>
        <label class="mini-toggle"><input type="checkbox" data-p="clipon" data-id="${x.id}" ${x.enabled !== false ? "checked" : ""}><span>On</span></label>
        ${x.builtin ? "" : `<button class="p-btn ghost sm" data-p="replaceclip" data-id="${x.id}">Replace</button>`}
        <button class="p-btn ghost sm danger" data-p="delclip" data-id="${x.id}">${x.builtin ? "Remove" : "Delete"}</button></li>`).join("")}</ul>` : `<p class="note empty">No recordings yet. The device voice will be used${s.prefs.defaultVoice === false ? " (turned off, so this moment stays quiet)" : ""}.</p>`}</section>`;
    }).join("")}`;
}

function clipForm(cat, existing = null) {
  const c = VOICE_CATEGORIES.find((x) => x.key === cat);
  const mic = micAllowed();
  const missions = A.state.routines.flatMap((r) => r.missions.map((m) => ({ id: m.id, label: `${m.title} (${r.name})` })));
  let blob = null, dur = 0, rec = null, chunks = [], stream = null, recTimer = 0;
  const m = modal(`<h2 class="m-title">${existing ? "Replace recording" : "Add a recording"}: ${esc(c.name)}</h2>
    ${c.perMission ? `<label class="field"><span>Mission</span><select id="cfM">${cat === "praise" ? `<option value="">Any mission</option>` : ""}${missions.map((x) => `<option value="${x.id}" ${existing && existing.missionId === x.id ? "selected" : ""}>${esc(x.label)}</option>`).join("")}</select></label>` : ""}
    <label class="field"><span>Name for this recording</span><input id="cfL" maxlength="40" value="${esc(existing ? existing.label : "")}" placeholder="For example: Mom, silly voice"></label>
    <div class="rec-box">
      ${mic ? `<button class="p-btn" id="cfRec" type="button">Record</button><span class="rec-time" id="cfT" aria-live="polite"></span>` : ""}
      <label class="p-btn ghost file-btn">Choose an audio file<input id="cfF" type="file" accept="audio/*,.m4a,.mp3,.wav,.aac,.ogg,.webm"></label>
    </div>
    <p class="note">${mic ? "" : "Tip: record in your phone's voice recorder app, then pick the file here. "}Keep it under ${MAX_CLIP_SECONDS} seconds. Recordings are stored privately with your other settings.</p>
    <div class="rec-ready" id="cfReady" hidden><button class="p-btn ghost" id="cfPlay" type="button">&#9654; Listen</button><span id="cfInfo"></span></div>
    <p class="pin-msg" role="alert" id="cfErr"></p>
    <div class="m-actions"><button class="p-btn ghost" id="cfCancel" type="button">Cancel</button><button class="p-btn" id="cfSave" type="button" disabled>Save recording</button></div>`);
  const err = (t) => { $("#cfErr").textContent = t; };
  const accept = async (b) => {
    err(""); $("#cfSave").disabled = true; $("#cfReady").hidden = true;
    if (b.size > MAX_CLIP_BYTES) return err("That file is too large. Please use a recording under 30 seconds.");
    try { dur = await probeAudio(b); } catch (e) { return err("This browser could not play that file. Try an MP3 or M4A recording."); }
    if (dur > MAX_CLIP_SECONDS + 1) return err(`That recording is ${Math.round(dur)} seconds. Please keep it under ${MAX_CLIP_SECONDS} seconds.`);
    if (dur < 0.3) return err("That recording seems empty. Try again.");
    blob = b; $("#cfReady").hidden = false; $("#cfInfo").textContent = `${dur.toFixed(1)} seconds`; $("#cfSave").disabled = false;
  };
  $("#cfF").onchange = (e) => { const f = e.target.files && e.target.files[0]; if (f) accept(f); };
  if (mic) $("#cfRec").onclick = async () => {
    if (rec && rec.state === "recording") { rec.stop(); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { return err("The microphone is not available. Check your browser's microphone permission, or choose a file instead."); }
    const type = recorderMime(); chunks = [];
    rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = () => { clearInterval(recTimer); stream.getTracks().forEach((t) => t.stop()); $("#cfRec").textContent = "Record again"; $("#cfRec").classList.remove("danger"); accept(new Blob(chunks, { type: rec.mimeType || type || "audio/webm" })); };
    const t0 = Date.now(); rec.start(250); $("#cfRec").textContent = "Stop"; $("#cfRec").classList.add("danger");
    recTimer = setInterval(() => { const s = (Date.now() - t0) / 1000; $("#cfT").textContent = `Recording ${s.toFixed(0)} s`; if (s >= MAX_CLIP_SECONDS) rec.stop(); }, 250);
  };
  $("#cfPlay").onclick = async () => {
    if (!blob) return;
    const url = URL.createObjectURL(blob); const a = new Audio(url); a.onended = () => URL.revokeObjectURL(url); a.play().catch(() => err("Could not play it here."));
  };
  $("#cfCancel").onclick = () => { try { rec && rec.state === "recording" && rec.stop(); } catch (e) {} closeModal(); };
  $("#cfSave").onclick = async () => {
    if (!blob) return;
    $("#cfSave").disabled = true; $("#cfSave").textContent = "Saving...";
    const missionId = c.perMission ? ($("#cfM").value || null) : null;
    const label = $("#cfL").value.trim().slice(0, 40) || `${c.name} ${A.state.clips.filter((x) => x.cat === cat).length + 1}`;
    try {
      const clip = existing || { id: newId("c"), cat, enabled: true, created: Date.now() };
      if (existing) { await deleteClipBytes(A.store, existing); A.voice.forget(existing.id); }
      clip.chunks = await saveClipBytes(A.store, clip.id, blob);
      Object.assign(clip, { missionId, label, type: blob.type || "audio", bytes: blob.size, dur });
      if (!existing) A.state.clips.push(clip);
      await A.saveState();
      closeModal(); renderTab(); A.toast("Recording saved.");
    } catch (e) {
      err(e && e.code === "quota_exceeded" ? "Storage is full. Delete a few recordings first." : "Could not save the recording. Check your connection and try again.");
      $("#cfSave").disabled = false; $("#cfSave").textContent = "Save recording";
    }
  };
}

// ---------- Hero ----------
let heroDraft = null;
function tabHero() {
  heroDraft = { ...A.state.child.look };
  return `<section class="p-card"><h2>Hero</h2>
    <label class="field"><span>Child's first name or nickname (optional)</span><input id="hName" maxlength="20" value="${esc(A.state.child.name)}" autocomplete="off"></label>
    <p class="note">Used only for greetings. Please do not enter a full name.</p>
    ${lookEditor(heroDraft)}
    <div class="m-actions"><button class="p-btn" data-p="herosave">Save hero</button></div></section>
    ${buddyEditor()}
    <section class="p-card"><h2>Adventure theme</h2><p><b>Superhero Headquarters</b> is active.</p><p class="note">More themes are being built: ${PLANNED_THEMES.join(", ")}.</p></section>`;
}

// ---------- Buddy (companion) ----------
function buddyEditor() {
  const c = A.state.companion;
  return `<section class="p-card"><h2>Buddy</h2>
    <p class="note">A friendly companion who cheers during missions. Your child can also change the buddy in My treasures.</p>
    <div class="buddy-edit"><div class="buddy-prev">${companionSvg(c, "pBuddy", A.state.outfit.pet)}</div>
    <div class="buddy-fields">
      <label class="field"><span>Buddy's name</span><input id="bName" maxlength="16" value="${esc(c.name)}" autocomplete="off"></label>
      <div class="field"><span>Kind of buddy</span><div class="kind-row">${COMPANION_KINDS.map((k) => `<button class="kind-btn ${c.kind === k.key ? "on" : ""}" data-p="bkind" data-k="${k.key}" aria-pressed="${c.kind === k.key}">${companionSvg({ ...c, kind: k.key }, "pk-" + k.key)}<span>${esc(k.name)}</span></button>`).join("")}</div></div>
      <div class="field"><span>Color</span><div class="sw-row">${COMPANION_COLORS.map((col, i) => `<button class="sw ${c.color === col ? "on" : ""}" style="--c:${col}" data-p="bcolor" data-c="${col}" aria-pressed="${c.color === col}" aria-label="Color ${i + 1}"></button>`).join("")}</div></div>
      <label class="toggle"><input type="checkbox" data-p="pref" data-k="buddy" ${A.state.prefs.buddy !== false ? "checked" : ""}><span>Show the buddy on the child's screens</span></label>
    </div></div>
    <div class="m-actions"><button class="p-btn" data-p="buddysave">Save buddy name</button></div></section>`;
}

// ---------- Rewards and achievements ----------
const MAX_REWARDS = 6;
function tabRewards() {
  const s = A.state, t = A.theme, n = s.stats.routines;
  const rewards = s.rewards.map((r) => `<li class="rw ${r.ready ? "ready" : ""}"><span class="rw-ic">${rewardIcon(r.icon)}</span>
      <div class="rw-main"><b>${esc(r.name)}</b><span class="note">${r.ready ? "Ready to give" : `${r.progress} of ${r.goal} finished routines`}${r.given ? ` · given ${r.given} ${r.given === 1 ? "time" : "times"}` : ""}</span>
      <i class="t-prog"><em style="width:${Math.round((r.progress / r.goal) * 100)}%"></em></i></div>
      <div class="rw-act">${r.ready ? `<button class="p-btn sm" data-p="rgiven" data-id="${esc(r.id)}">Mark as given</button>` : ""}<button class="p-btn ghost sm" data-p="redit" data-id="${esc(r.id)}">Edit</button></div></li>`).join("");
  const badges = BADGES.map((b) => {
    const at = s.progress.badges[b.id], have = Math.min(b.goal, b.have(s));
    return `<li class="bd ${at ? "got" : ""}"><span class="bd-ic">${badgeSvg(b)}</span><div><b>${esc(b.name)}</b><span class="note">${esc(b.desc)} ${at ? "Earned " + new Date(at).toLocaleDateString() : `${have} of ${b.goal}`}</span></div></li>`;
  }).join("");
  const unlocks = t.unlocks.map((u) => `<li class="ul ${s.progress.items[u.id] ? "got" : ""}"><span class="ul-ic">${itemPicture(u, A)}</span><div><b>${esc(u.name)}</b><span class="note">${s.progress.items[u.id] ? "Unlocked" : `After ${u.at} ${u.at === 1 ? "morning" : "mornings"} (${Math.max(0, u.at - n)} to go)`}</span></div></li>`).join("");
  return `<section class="p-card"><h2>Real-world rewards</h2>
    <p class="note">Pick something your family already enjoys, and how many finished routines it takes. Every finished routine moves each reward forward by one. A routine replayed on the same day does not count twice, and progress never goes backwards.</p>
    ${s.rewards.length ? `<ul class="rw-list">${rewards}</ul>` : `<p class="empty">No rewards yet.</p>`}
    <div class="m-actions left"><button class="p-btn" data-p="radd" ${s.rewards.length >= MAX_REWARDS ? "disabled" : ""}>Add a reward</button>${s.rewards.length >= MAX_REWARDS ? `<span class="note">Up to ${MAX_REWARDS} rewards at a time.</span>` : ""}</div></section>
  <section class="p-card"><h2>Treasures</h2>
    <p><b>${n}</b> ${n === 1 ? "routine" : "routines"} finished · <b>${s.stats.stars}</b> power stars · <b>${Object.keys(s.progress.badges).length}</b> of ${BADGES.length} badges</p>
    <label class="toggle"><input type="checkbox" data-p="pref" data-k="treasures" ${s.prefs.treasures !== false ? "checked" : ""}><span>Show My treasures and new badges to my child</span></label>
    <p class="note">Badges and closet items are earned only by adding up finished routines. Nothing is bought, nothing is random and nothing is ever taken away for a missed day.</p>
    <h3>Badges</h3><ul class="bd-list">${badges}</ul>
    <h3>Hero closet unlocks</h3><ul class="bd-list">${unlocks}</ul>
    <div class="m-actions left"><button class="p-btn danger ghost" data-p="treset">Start treasures over</button></div></section>`;
}
function rewardForm(existing = null) {
  const r = existing || { id: newId("rw-"), name: "", icon: "gift", goal: 5, progress: 0, ready: false, given: 0, lastGiven: 0 };
  let icon = r.icon;
  const m = modal(`<h2 class="m-title">${existing ? "Edit reward" : "Add a reward"}</h2>
    <label class="field"><span>What is the reward?</span><input id="rwName" maxlength="30" value="${esc(r.name)}" placeholder="Park trip on Saturday" autocomplete="off"></label>
    <div class="field"><span>Picture</span><div class="icon-grid small">${Object.entries(REWARD_ICONS).map(([k, v]) => `<button data-ri="${k}" class="${k === icon ? "on" : ""}" aria-pressed="${k === icon}">${rewardIcon(k)}<span>${esc(v.label)}</span></button>`).join("")}</div></div>
    <label class="field"><span>Finished routines needed</span><select id="rwGoal">${Array.from({ length: 30 }, (_, i) => i + 1).map((g) => `<option value="${g}" ${g === r.goal ? "selected" : ""}>${g === 1 ? "Every routine" : g + " routines"}</option>`).join("")}</select></label>
    <p class="pin-msg" role="alert" id="rwErr"></p>
    <div class="m-actions">${existing ? `<button class="p-btn danger ghost" data-rw="del">Delete</button>` : ""}<button class="p-btn ghost" data-rw="cancel">Cancel</button><button class="p-btn" data-rw="save">Save reward</button></div>`);
  m.onclick = async (e) => {
    const ib = e.target.closest("[data-ri]");
    if (ib) { icon = ib.dataset.ri; m.querySelectorAll("[data-ri]").forEach((x) => { x.classList.toggle("on", x === ib); x.setAttribute("aria-pressed", String(x === ib)); }); return; }
    const b = e.target.closest("[data-rw]"); if (!b) return;
    const s = A.state, act = b.dataset.rw;
    if (act === "cancel") return closeModal();
    if (act === "del") {
      closeModal();
      if (!(await confirmBox(`Delete the reward "${r.name}"?`, "Delete", true))) return;
      s.rewards = s.rewards.filter((x) => x.id !== r.id);
    } else {
      const name = $("#rwName").value.trim().slice(0, 30);
      if (!name) { $("#rwErr").textContent = "Give the reward a short name."; return; }
      const goal = Math.max(1, Math.min(30, +$("#rwGoal").value || 5));
      const next = { ...r, name, icon, goal };
      if (next.progress >= goal) { next.progress = goal; next.ready = true; } else next.ready = false;
      s.rewards = existing ? s.rewards.map((x) => (x.id === r.id ? next : x)) : [...s.rewards, next].slice(0, MAX_REWARDS);
      closeModal();
    }
    try { await A.saveState(); A.toast("Rewards saved."); } catch (err) {}
    renderTab();
  };
}

// ---------- Settings ----------
function tabSettings() {
  const p = A.state.prefs;
  return `<section class="p-card"><h2>Sound and motion</h2>
    <label class="toggle"><input type="checkbox" data-p="pref" data-k="voice" ${p.voice !== false ? "checked" : ""}><span>Spoken voice (recordings and device voice)</span></label>
    <label class="toggle"><input type="checkbox" data-p="pref" data-k="sound" ${p.sound !== false ? "checked" : ""}><span>Sound effects</span></label>
    <label class="field"><span>Volume</span><input type="range" min="0.2" max="1.5" step="0.1" value="${p.volume ?? 1}" data-p="prefnum" data-k="volume"></label>
    <label class="field"><span>Device voice speed</span><select data-p="prefsel" data-k="rate"><option value="0.85" ${p.rate == 0.85 ? "selected" : ""}>Slower</option><option value="1" ${p.rate == 1 ? "selected" : ""}>Normal</option><option value="1.15" ${p.rate == 1.15 ? "selected" : ""}>Faster</option></select></label>
    <label class="field"><span>Animations</span><select data-p="prefsel" data-k="motion"><option value="full" ${p.motion === "full" ? "selected" : ""}>Full celebrations</option><option value="calm" ${p.motion === "calm" ? "selected" : ""}>Calm (less movement)</option></select></label>
  </section>
  <section class="p-card"><h2>${A.state.pin ? "Change PIN" : "Set a PIN"}</h2>${pinFields("c")}<p class="pin-msg" role="alert" id="pinErr"></p><div class="m-actions left"><button class="p-btn" data-p="pinsave">Save PIN</button></div></section>
  <section class="p-card"><h2>Your data</h2><p class="note">${esc(A.storeNote)}</p>
    <label class="toggle"><input type="checkbox" id="exAudio"><span>Include voice recordings in the export (larger file)</span></label>
    <div class="m-actions left"><button class="p-btn ghost" data-p="export">Export my data</button><button class="p-btn danger" data-p="wipe">Delete all data</button></div>
    <div id="exOut"></div></section>
  <p class="note">Morning Mission development version 0.3 (Phase 2).</p>`;
}

async function exportData() {
  const withAudio = $("#exAudio").checked;
  const names = await A.store.names();
  const history = [];
  for (const n of names.filter((n) => n.startsWith("hist-"))) { const h = await A.store.get(n); if (h) history.push(...h.runs); }
  const { pin, ...safe } = A.state;
  const out = { app: "Morning Mission", exportedAt: new Date().toISOString(), settings: safe, history };
  if (withAudio) {
    out.recordings = {};
    for (const c of A.state.clips.filter((c) => !c.builtin)) {
      try { out.recordings[c.id] = { type: c.type, base64: await blobToBase64(new Blob([await loadClipBytes(A.store, c)])) }; } catch (e) {}
    }
  }
  const text = JSON.stringify(out, null, 2), filename = `morning-mission-${dateKey()}.json`;
  const box = $("#exOut");
  const fallback = (why) => { box.innerHTML = `<p class="note">${esc(why)} Copy the text below and keep it somewhere safe.</p><textarea class="ex-text" readonly rows="8" aria-label="Exported data">${esc(text)}</textarea>`; };
  if (window.claude) {
    const d = await window.claude.use("downloads").catch(() => null);
    if (!d) return fallback("Downloads are not available here.");
    box.innerHTML = `<p class="note">Your file is ready. If your browser asks, confirm the download.</p>`;
    try { await d.save({ filename, data: text }); box.innerHTML = `<p class="note">Export saved as ${esc(filename)}.</p>`; }
    catch (e) { fallback("The download did not go through."); }
    return;
  }
  try {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = filename; a.click();
    box.innerHTML = `<p class="note">Export saved as ${esc(filename)}.</p>`;
  } catch (e) { fallback("Downloads are not available here."); }
}

async function wipeAll() {
  const m = modal(`<h2 class="m-title">Delete all data</h2><p class="m-text">This deletes the hero, routines, history, PIN and every recording you added, everywhere this account stores them. It cannot be undone. Type DELETE to confirm.</p>
    <label class="field"><span>Type DELETE</span><input id="wipeT" autocomplete="off"></label><div class="m-actions"><button class="p-btn ghost" data-w="no">Cancel</button><button class="p-btn danger" data-w="yes">Delete everything</button></div>`);
  m.onclick = async (e) => {
    const b = e.target.closest("[data-w]"); if (!b) return;
    if (b.dataset.w === "no") { m.onclick = null; return closeModal(); }
    if ($("#wipeT").value.trim().toUpperCase() !== "DELETE") { $("#wipeT").focus(); return (m.querySelector(".m-text").textContent = "Type the word DELETE in the box to confirm. This cannot be undone."); }
    m.onclick = null; b.disabled = true; b.textContent = "Deleting...";
    try { const names = await A.store.names(); for (const n of names) await A.store.del(n); } catch (err) {}
    closeModal();
    A.state = defaultState(); A.run = null; A.voice.buffers.clear();
    $("#parent").onclick = null; $("#parent").onchange = null;
    openSetup(A);
  };
}

// ---------- events ----------
async function onParentClick(e) {
  const b = e.target.closest("[data-p]"); if (!b || b.disabled) return;
  const s = A.state, act = b.dataset.p;
  if (["pref", "clipon", "defaultVoice", "override", "prefsel", "prefnum"].includes(act)) return; // handled on change
  switch (act) {
    case "exit": editing = null; return exitParent();
    case "tab": syncEditorInputs(); if (editing && !(await confirmBox("Leave without saving this routine?", "Leave"))) return; editing = null; tab = b.dataset.t; return renderTab();
    case "restart": if (!(await confirmBox("Restart today's missions from the beginning?", "Restart"))) return; A.run = null; await A.saveRun(); A.toast("Today's missions start fresh."); return renderTab();
    case "edit": editing = JSON.parse(JSON.stringify(s.routines.find((r) => r.id === b.dataset.id))); tab = "routines"; return renderTab();
    case "newroutine": editing = { id: newId("r-"), _new: true, name: "", days: [], timer: { mode: "off", minutes: 20 }, missions: [] }; return renderTab();
    case "day": { syncEditorInputs(); const d = +b.dataset.d; editing.days = editing.days.includes(d) ? editing.days.filter((x) => x !== d) : [...editing.days, d]; return renderTab(); }
    case "pickicon": syncEditorInputs(); return iconPicker(+b.dataset.i);
    case "madd": syncEditorInputs(); return iconPicker(-1);
    case "up": case "down": { syncEditorInputs(); const i = +b.dataset.i, j = act === "up" ? i - 1 : i + 1; const ms = editing.missions; [ms[i], ms[j]] = [ms[j], ms[i]]; renderTab(); const btn = $(`[data-p="${act}"][data-i="${j}"]`); btn && !btn.disabled && btn.focus(); return; }
    case "mdel": syncEditorInputs(); editing.missions.splice(+b.dataset.i, 1); return renderTab();
    case "rcancel": editing = null; return renderTab();
    case "rsave": return saveRoutine();
    case "rdel": {
      if (!(await confirmBox(`Delete the routine "${editing.name}"?`, "Delete", true))) return;
      s.routines = s.routines.filter((r) => r.id !== editing.id);
      if (A.run && A.run.routineId === editing.id) { A.run = null; await A.saveRun(); }
      editing = null; await A.saveState(); return renderTab();
    }
    case "addclip": return clipForm(b.dataset.cat);
    case "replaceclip": { const c = s.clips.find((x) => x.id === b.dataset.id); return c && clipForm(c.cat, c); }
    case "playclip": { const c = s.clips.find((x) => x.id === b.dataset.id); if (c && !(await A.voice.previewClip(c))) A.toast("This browser could not play that recording."); return; }
    case "delclip": {
      const c = s.clips.find((x) => x.id === b.dataset.id); if (!c) return;
      if (!(await confirmBox(c.builtin ? `Remove "${c.label}"? You can restore original clips later.` : `Delete "${c.label}"? This cannot be undone.`, c.builtin ? "Remove" : "Delete", true))) return;
      if (c.builtin) c.hidden = true; else { await deleteClipBytes(A.store, c); s.clips = s.clips.filter((x) => x !== c); }
      A.voice.forget(c.id); await A.saveState(); return renderTab();
    }
    case "restore": {
      const orig = builtinClips();
      orig.forEach((o) => { const have = s.clips.find((x) => x.id === o.id); if (have) have.hidden = false; else s.clips.push(o); });
      await A.saveState(); return renderTab();
    }
    case "testtts": A.voice.stop(); return A.voice.speak(A.theme.line("greeting", { name: A.childName() }), A.voice.token);
    case "herosave": {
      s.child.name = $("#hName").value.trim().slice(0, 20); s.child.look = { ...heroDraft };
      await A.saveState(); A.toast("Hero saved."); return renderTab();
    }
    case "pinsave": { const r = readPin("c"); if (r.err) { $("#pinErr").textContent = r.err; return; } await setPin(r.pin); await A.saveState(); A.toast("PIN saved."); return renderTab(); }
    case "bkind": s.companion.kind = b.dataset.k; await A.saveState(); return renderTab();
    case "bcolor": s.companion.color = b.dataset.c; await A.saveState(); return renderTab();
    case "buddysave": s.companion.name = ($("#bName").value.trim() || "Buddy").slice(0, 16); await A.saveState(); A.toast("Buddy saved."); return renderTab();
    case "radd": return rewardForm();
    case "redit": { const r = s.rewards.find((x) => x.id === b.dataset.id); return r && rewardForm(r); }
    case "rgiven": {
      const r = s.rewards.find((x) => x.id === b.dataset.id); if (!r) return;
      r.progress = 0; r.ready = false; r.given = (r.given || 0) + 1; r.lastGiven = Date.now();
      await A.saveState(); A.toast(`${r.name}: marked as given. It starts again from zero.`); return renderTab();
    }
    case "treset": {
      if (!(await confirmBox("Start the treasures over? Power stars, badges, closet items and the outfit go back to the beginning. Routine history and grown-up rewards stay.", "Start over", true))) return;
      s.progress = { ...defaultProgress(), lastDone: s.progress.lastDone };
      s.stats.routines = 0; s.stats.stars = 0;
      s.outfit = { cape: "plain", head: "none", pet: "none" };
      await A.saveState(); A.toast("Treasures reset."); return renderTab();
    }
    case "export": return exportData();
    case "wipe": return wipeAll();
  }
}
async function onParentChange(e) {
  const t = e.target, s = A.state;
  if (editing && t.dataset.e) {
    const k = t.dataset.e;
    if (k === "timer") { syncEditorInputs(); editing.timer.mode = t.value; return renderTab(); }
    if (k === "minutes") editing.timer.minutes = +t.value;
    if (k === "mmin") editing.missions[+t.dataset.i].minutes = +t.value;
    return;
  }
  const act = t.dataset.p;
  if (act === "pref") { s.prefs[t.dataset.k] = t.checked; }
  else if (act === "prefnum") { s.prefs[t.dataset.k] = +t.value; }
  else if (act === "prefsel") { s.prefs[t.dataset.k] = t.dataset.k === "rate" ? +t.value : t.value; if (t.dataset.k === "motion") document.documentElement.dataset.motion = t.value; }
  else if (act === "defaultVoice") { s.prefs.defaultVoice = t.checked; }
  else if (act === "clipon") { const c = s.clips.find((x) => x.id === t.dataset.id); if (c) c.enabled = t.checked; t.closest("li").classList.toggle("off", !t.checked); }
  else if (act === "override") {
    s.todayOverride = { date: dateKey(), routineId: t.value };
    if (A.run && A.run.routineId !== t.value) { A.run = null; await A.saveRun(); }
  } else return;
  try { await A.saveState(); A.toast("Saved."); } catch (err) {}
  if (act === "override") renderTab();
}
