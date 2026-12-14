// Morning Mission: app core and the child experience.
import { openStore } from "./store.js";
import { Voice, sfx, audioCtx } from "./audio.js";
import { THEMES, gearFor } from "./theme-hero.js";
import { iconSvg } from "./icons.js";
import { defaultState, upgrade, todaysRoutine, dateKey, esc, fmtClock, fmtDuration } from "./state.js";
import { openParent, openSetup, askPin } from "./parent.js";
import { recordMorning, isRepeat, evaluate, badgeSvg, itemPicture, rewardIcon, BADGES } from "./collection.js";
import { companionSvg } from "./companion.js";
import { renderTreasures, treasureActions } from "./treasures.js";

const $ = (s, r = document) => r.querySelector(s);

export const app = {
  state: null, run: null, store: null, storeNote: "", voice: null,
  get theme() { return THEMES[this.state.theme] || THEMES.hero; },
  async saveState() {
    try { await this.store.set("app", this.state); }
    catch (e) { toast(e && e.code === "quota_exceeded" ? "Storage is full. Delete some recordings in the Voice studio." : "Could not save. Check your connection."); throw e; }
  },
  async saveRun() { try { this.run ? await this.store.set("run", this.run) : await this.store.del("run"); } catch (e) {} },
  childName() { return (this.state.child.name || "").trim() || "hero"; },
  // The hero as drawn: the grown-up's look plus whatever the child chose from the hero closet.
  look() { const o = this.state.outfit || {}; return { ...this.state.child.look, capeStyle: o.cape || "plain", head: o.head || "none" }; },
  renderHome: () => renderHome(),
  refreshScene: () => mountScene(),
  toast: (t) => toast(t),
};

// ---------------- boot ----------------
async function boot() {
  $("#screen").innerHTML = `<div class="loading" role="status"><div class="spinner"></div><p>Getting Hero HQ ready...</p></div>`;
  const { store, note } = await openStore();
  app.store = store; app.storeNote = note;
  let saved = null;
  try { saved = await store.get("app"); } catch (e) { saved = null; }
  app.state = saved ? upgrade(saved) : defaultState();
  try {
    const run = await store.get("run");
    app.run = run && run.date === dateKey() && app.state.routines.some((r) => r.id === run.routineId) ? run : null;
  } catch (e) { app.run = null; }
  if (app.run && app.run.finishedAt && !app.state.progress.lastDone[app.run.routineId]) app.state.progress.lastDone[app.run.routineId] = app.run.date;
  if (app.state.setupDone) {
    const caught = evaluate(app.state, app.theme);
    if (caught.badges.length || caught.items.length) { try { await store.set("app", app.state); } catch (e) {} }
  }
  app.voice = new Voice({ store, getState: () => app.state, theme: app.theme });
  document.documentElement.dataset.motion = app.state.prefs.motion;
  mountScene();
  if (!app.state.setupDone) openSetup(app);
  else renderHome();
  app.voice.preload(app.state.clips.filter((c) => c.builtin && c.enabled !== false));
}

function mountScene() {
  const t = app.theme;
  $("#scene-wrap").innerHTML = t.sceneSvg();
  setProgress(progressFraction());
}
function setProgress(p) {
  document.documentElement.style.setProperty("--p", String(Math.max(0, Math.min(1, p))));
}
function progressFraction() {
  if (!app.run) return 0;
  const r = routineOfRun();
  return r && r.missions.length ? app.run.done.length / r.missions.length : 0;
}
const routineOfRun = () => app.run && app.state.routines.find((r) => r.id === app.run.routineId);

// ---------------- home ----------------
// A morning that belongs to an earlier day is let go, so each day starts fresh.
function rollDay() {
  if (app.run && app.run.date !== dateKey()) { app.run = null; app.saveRun(); return true; }
  return false;
}

function renderHome() {
  stopTicker();
  releaseWake();
  if (app.voice) app.voice.stop();
  rollDay();
  const t = app.theme, s = app.state;
  const r = todaysRoutine(s);
  const run = app.run;
  const finished = run && run.finishedAt;
  const doneCount = run ? run.done.length : 0;
  const total = (routineOfRun() || r).missions.length;
  setProgress(finished ? 1 : run ? doneCount / total : 0);
  const name = (s.child.name || "").trim();
  $("#screen").innerHTML = `
  <section class="home" aria-labelledby="hTitle">
    ${parentButton()}
    <button class="icon-btn fs-btn" data-act="fullscreen" aria-label="Full screen" ${document.fullscreenEnabled ? "" : "hidden"}>${svgFull()}</button>
    <div class="home-hero">${t.heroSvg(app.look(), "homeHero")}${buddy("homeBuddy")}</div>
    <div class="home-panel">
      <p class="eyebrow">${esc(t.words.home)}</p>
      <h1 id="hTitle">${finished ? "Missions complete!" : `Good morning${name ? ", " + esc(name) : ""}!`}</h1>
      ${finished ? `<p class="home-sub">You are ready for the day. Great job, hero!</p>` : ""}
      ${s.routines.length > 1 ? `<button class="routine-pick" data-act="pickroutine" aria-label="Routine: ${esc((routineOfRun() || r).name)}. Change routine">${esc((routineOfRun() || r).name)}<span>Change</span></button>` : `<p class="routine-name">${esc((routineOfRun() || r).name)}</p>`}
      <ul class="mini-path" aria-hidden="true">${(routineOfRun() || r).missions.map((m) => `<li class="${run && run.done.includes(m.id) ? "done" : ""}">${iconSvg(m.icon)}</li>`).join("")}</ul>
      ${finished
        ? `<button class="big-btn go" data-act="again">${svgPlay()}<span>Play again</span></button>
           <button class="text-btn" data-act="chest">Open my treasure chest again</button>`
        : `<button class="big-btn go" data-act="start">${svgPlay()}<span>${run && run.startedAt ? "Keep going" : t.words.start}</span></button>`}
      <div class="home-foot">
        <p class="stars-chip" aria-label="Power stars collected">${svgStar()} <b>${s.stats.stars}</b> power stars</p>
        ${s.prefs.treasures !== false ? `<button class="treasure-btn" data-act="treasures" aria-label="My treasures">${svgMedal()}<span>My treasures</span>${readyCount() ? `<i class="dot" aria-hidden="true">${readyCount()}</i>` : ""}</button>` : ""}
      </div>
    </div>
  </section>`;
  t.setGear($("#homeHero"), finished ? t.gear.length : run ? gearFor(doneCount, total) : 0);
}

function pickRoutine() {
  const s = app.state, cur = (routineOfRun() || todaysRoutine(s)).id;
  overlay(`<div class="sheet kid-sheet" role="dialog" aria-modal="true" aria-labelledby="rpT">
    <h2 id="rpT">Which missions today?</h2>
    <div class="r-choices">${s.routines.map((r) => `<button class="r-choice ${r.id === cur ? "on" : ""}" data-act="setroutine" data-id="${esc(r.id)}" aria-pressed="${r.id === cur}">
      <b>${esc(r.name)}</b><ul class="mini-path small" aria-hidden="true">${r.missions.map((m) => `<li>${iconSvg(m.icon)}</li>`).join("")}</ul></button>`).join("")}</div>
    <button class="text-btn" data-act="closehelp">Keep ${esc((s.routines.find((r) => r.id === cur) || {}).name || "this one")}</button></div>`);
}
async function setRoutine(id) {
  const s = app.state;
  closeOverlay();
  const cur = (routineOfRun() || todaysRoutine(s)).id;
  if (id === cur) return;
  s.todayOverride = { date: dateKey(), routineId: id };
  // The other routine starts fresh. A finished morning stays in the history.
  if (app.run && app.run.routineId !== id) { app.run = null; await app.saveRun(); }
  try { await app.saveState(); } catch (e) {}
  renderHome();
}
async function playAgain() {
  app.run = null;
  await app.saveRun();
  start();
}

// ---------------- mission flow ----------------
async function start() {
  audioCtx();
  const r = todaysRoutine(app.state);
  if (!app.run || app.run.routineId !== r.id && !app.run.startedAt) {
    app.run = { date: dateKey(), routineId: r.id, done: [], idx: 0, startedAt: 0, pausedTotal: 0, pausedAt: null, finishedAt: null, repeat: isRepeat(app.state, r.id, dateKey()) };
  }
  const fresh = !app.run.startedAt;
  if (fresh) app.run.startedAt = Date.now();
  if (app.run.pausedAt) { app.run.pausedTotal += Date.now() - app.run.pausedAt; app.run.pausedAt = null; }
  await app.saveRun();
  requestWake();
  renderMission();
  const m = currentMission();
  const items = [];
  if (fresh) items.push({ cat: "greeting", text: app.theme.line("greeting", { name: app.childName() }) });
  if (m) items.push(instructionItem(m));
  app.voice.sequence(items);
}

function currentMission() {
  const r = routineOfRun(); if (!r) return null;
  return r.missions.find((m) => !app.run.done.includes(m.id)) || null;
}
function instructionItem(m) {
  const r = routineOfRun();
  return { cat: "instruction", missionId: m.id, text: app.theme.line("instruction", { n: r.missions.indexOf(m) + 1, title: m.title, name: app.childName() }) };
}

function renderMission() {
  const t = app.theme, r = routineOfRun(), m = currentMission();
  if (!m) return finish();
  const done = app.run.done.length, total = r.missions.length;
  setProgress(done / total);
  const timerMode = r.timer && r.timer.mode;
  $("#screen").innerHTML = `
  <section class="mission" aria-labelledby="mTitle">
    <header class="m-top">
      <button class="icon-btn" data-act="pause" aria-label="Pause">${svgPause()}</button>
      <ol class="path" aria-label="Mission ${done + 1} of ${total}">
        ${r.missions.map((x, i) => `<li class="${app.run.done.includes(x.id) ? "done" : x.id === m.id ? "now" : ""}" aria-label="${esc(x.title)}${app.run.done.includes(x.id) ? ", done" : ""}">${iconSvg(x.icon)}${app.run.done.includes(x.id) ? `<span class="pstar">${svgStar()}</span>` : ""}</li>`).join("")}
      </ol>
      <p class="stars-chip small" id="starCount" aria-label="Power stars today">${svgStar()} <b>${done}</b></p>
    </header>
    ${timerMode && timerMode !== "off" ? `<div class="timer ${timerMode}" id="timer" aria-live="off"><div class="tfill"></div><span class="ttext"></span></div>` : ""}
    <div class="m-stage">
      <div class="m-hero">${t.heroSvg(app.look(), "mHero")}${buddy("mBuddy")}<div class="pow" id="pow" aria-hidden="true"></div></div>
      <div class="m-card">
        <p class="eyebrow">${esc(t.words.mission)} ${done + 1} of ${total}</p>
        <div class="m-icon">${iconSvg(m.icon)}${m.minutes ? `<svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" class="ring-bg"/><circle cx="60" cy="60" r="54" class="ring-fg" id="ring"/></svg>` : ""}</div>
        <h1 id="mTitle">${esc(m.title)}</h1>
        <div class="m-tools">
          <button class="tool-btn" data-act="replay" aria-label="Hear the mission again">${svgSpeaker()}<span>Hear again</span></button>
          <button class="tool-btn" data-act="help" aria-label="Help">${svgHelp()}<span>Help</span></button>
        </div>
      </div>
    </div>
    <button class="done-btn" data-act="done" aria-label="${esc(m.title)} is done">${svgCheck()}<span>${esc(t.words.done)}</span></button>
  </section>`;
  t.setGear($("#mHero"), gearFor(done, total));
  app.run.missionStartedAt = app.run.missionStartedAt && app.run.currentId === m.id ? app.run.missionStartedAt : Date.now();
  app.run.currentId = m.id;
  startTicker();
}

let lastDone = 0;
async function completeMission() {
  const now = Date.now();
  if (now - lastDone < 900) return; // a double tap counts once
  lastDone = now;
  const t = app.theme, r = routineOfRun(), m = currentMission(); if (!m) return;
  const before = gearFor(app.run.done.length, r.missions.length);
  app.run.done.push(m.id);
  app.run.missionStartedAt = 0;
  const done = app.run.done.length, total = r.missions.length;
  const after = gearFor(done, total);
  app.saveRun();
  let badgeNews = [];
  if (!app.run.repeat) {
    app.state.progress.missions += 1;
    badgeNews = evaluate(app.state, t).badges;
    if (badgeNews.length) (app.run.earned = app.run.earned || []).push(...badgeNews.map((b) => b.id));
    app.saveState().catch(() => {});
  }
  try { navigator.vibrate && navigator.vibrate([40, 30, 70]); } catch (e) {}

  if (done >= total) return finish(true);

  // celebrate in place, then move on
  const hero = $("#mHero");
  t.setGear(hero, after, after > before);
  hero.classList.remove("hop"); void hero.getBoundingClientRect(); hero.classList.add("hop");
  setProgress(done / total);
  sfx(after > before ? "gear" : "done", app.state.prefs, t);
  flyStar();
  const half = Math.ceil(total / 2);
  const halfway = done === half && total >= 4;
  const newGear = after > before ? t.gear[after - 1] : null;
  showCelebration({ title: halfway ? "Halfway hero!" : "Mission complete!", sub: newGear ? newGear.name + " unlocked!" : "+1 power star" });
  cheer();
  confetti(false);

  const next = currentMission();
  const items = [{ cat: "praise", missionId: m.id, text: t.line("praise", { name: app.childName() }) }];
  if (newGear && !app.state.clips.some((c) => c.cat === "praise" && c.enabled !== false)) items.push({ cat: "_none", text: newGear.say });
  if (halfway) items.push({ cat: "halfway", text: t.line("halfway", { name: app.childName() }) });
  else if (total - done === 1) items.push({ cat: "lastone", text: t.line("lastone", { name: app.childName() }) });
  else if (done % 2 === 0) items.push({ cat: "encourage", text: t.line("encourage", { name: app.childName() }) });
  if (badgeNews.length && showTreasures()) items.push({ cat: "_none", text: badgeNews.map((b) => `New badge: ${b.name}!`).join(" ") });
  const token = ++celebrateToken;
  const minShow = new Promise((res) => setTimeout(res, 2600));
  await Promise.all([app.voice.sequence(items), minShow]);
  if (token !== celebrateToken || !$(".mission")) return;
  hideCelebration();
  renderMission();
  app.voice.sequence([instructionItem(next)]);
}
let celebrateToken = 0;

function showCelebration({ title, sub }) {
  const el = document.createElement("div");
  el.className = "celebrate"; el.id = "celebrate";
  el.setAttribute("role", "status");
  el.innerHTML = `<div class="cel-card"><div class="cel-star">${svgStar()}</div><p class="cel-title">${esc(title)}</p><p class="cel-sub">${esc(sub)}</p>
    <button class="oops" data-act="undo">Oops, not done yet</button></div>`;
  $(".mission").appendChild(el);
  setTimeout(() => { const o = el.querySelector(".oops"); if (o) o.classList.add("gone"); }, 5000);
}
function hideCelebration() { const c = $("#celebrate"); if (c) c.remove(); }

async function undoLast() {
  celebrateToken++;
  app.voice.stop();
  app.run.done.pop();
  if (!app.run.repeat) app.state.progress.missions = Math.max(0, app.state.progress.missions - 1); // badges already earned stay earned
  await app.saveRun();
  app.saveState().catch(() => {});
  hideCelebration();
  renderMission();
  toast("Okay! Let's finish that one first.");
}

async function finish(celebrate = false) {
  stopTicker();
  const t = app.theme, r = routineOfRun();
  if (!app.run.finishedAt) {
    if (app.run.pausedAt) { app.run.pausedTotal += Date.now() - app.run.pausedAt; app.run.pausedAt = null; }
    app.run.finishedAt = Date.now();
    const dur = Math.round((app.run.finishedAt - app.run.startedAt - app.run.pausedTotal) / 1000);
    const news = recordMorning(app.state, t, r, app.run);
    news.badges = [...new Set([...(app.run.earned || []), ...news.badges])];
    app.run.news = news;
    await Promise.allSettled([app.saveRun(), app.saveState(), logHistory({ date: app.run.date, routineId: r.id, routineName: r.name, start: app.run.startedAt, end: app.run.finishedAt, dur, missions: r.missions.length })]);
  }
  releaseWake();
  setProgress(1);
  renderChest(celebrate);
}

async function logHistory(entry) {
  const name = "hist-" + entry.date.slice(0, 4);
  const h = (await app.store.get(name).catch(() => null)) || { runs: [] };
  if (!h.runs.some((x) => x.start === entry.start)) h.runs.push(entry);
  await app.store.set(name, h);
}

function renderChest(celebrate) {
  const t = app.theme, r = routineOfRun();
  const news = (app.run && app.run.news) || { repeat: false, badges: [], items: [], rewards: [] };
  $("#screen").innerHTML = `
  <section class="finale" aria-labelledby="fTitle">
    <div class="f-hero flying">${t.heroSvg(app.look(), "fHero")}${buddy("fBuddy")}</div>
    <h1 id="fTitle">All missions complete!</h1>
    <button class="chest" data-act="openchest" aria-label="Open the treasure chest">${svgChest()}<span class="chest-hint">Tap the treasure chest!</span></button>
    <div class="prize" id="prize" hidden>
      ${news.repeat
        ? `<p class="prize-big">${svgStar()} Practice run!</p><p class="prize-sub">Today's power stars are already in your collection.</p>`
        : `<p class="prize-big">${svgStar()} ${r.missions.length} power stars today</p><p class="prize-sub">${app.state.stats.stars} power stars in your collection</p>`}
      ${newsTiles(news)}
      <button class="big-btn go" data-act="home">${svgHome()}<span>Back to ${esc(t.words.home)}</span></button>
    </div>
  </section>`;
  t.setGear($("#fHero"), t.gear.length);
  if (celebrate) { sfx("finale", app.state.prefs, t); confetti(true); }
}

async function openChest() {
  const t = app.theme;
  const c = $(".chest"); if (!c || c.classList.contains("open")) return;
  audioCtx();
  c.classList.add("open");
  sfx("finale", app.state.prefs, t);
  confetti(true);
  $("#prize").hidden = false;
  const items = [{ cat: "final", text: t.line("final", { name: app.childName() }) }];
  const news = (app.run && app.run.news) || {};
  if (showTreasures()) {
    for (const id of news.items || []) { const u = t.unlocks.find((x) => x.id === id); if (u) items.push({ cat: "_none", text: `You unlocked the ${u.name.toLowerCase()}! Find it in your treasures.` }); }
    const bs = (news.badges || []).map((id) => BADGES.find((b) => b.id === id)).filter(Boolean);
    if (bs.length) items.push({ cat: "_none", text: bs.length === 1 ? `New badge: ${bs[0].name}!` : `${bs.length} new badges!` });
  }
  for (const rw of news.rewards || []) items.push({ cat: "_none", text: `Your ${rw.name} is ready! Ask a grown-up.` });
  app.voice.sequence(items);
}

// What the treasure chest shows: new closet items, new badges and grown-up rewards that are now ready.
function newsTiles(news) {
  const t = app.theme, tiles = [];
  if (showTreasures()) {
    for (const id of news.items || []) { const u = t.unlocks.find((x) => x.id === id); if (u) tiles.push(`<li class="news-tile"><span class="n-pic">${itemPicture(u, app)}</span><b>${esc(u.name)}</b><em>New!</em></li>`); }
    for (const id of news.badges || []) { const b = BADGES.find((x) => x.id === id); if (b) tiles.push(`<li class="news-tile"><span class="n-pic">${badgeSvg(b)}</span><b>${esc(b.name)}</b><em>Badge</em></li>`); }
  }
  for (const rw of news.rewards || []) tiles.push(`<li class="news-tile reward"><span class="n-pic">${rewardIcon(rw.icon)}</span><b>${esc(rw.name)}</b><em>Ready! Ask a grown-up.</em></li>`);
  return tiles.length ? `<ul class="news" aria-label="New in your treasure chest">${tiles.join("")}</ul>` : "";
}
const showTreasures = () => app.state.prefs.treasures !== false;
const readyCount = () => app.state.rewards.filter((r) => r.ready).length;

// ---------------- buddy ----------------
function buddy(id) {
  if (app.state.prefs.buddy === false) return "";
  return `<button class="buddy-spot" data-act="buddy" aria-label="${esc(app.state.companion.name || "Buddy")}, your buddy">${companionSvg(app.state.companion, id, app.state.outfit.pet)}</button>`;
}
function cheer() {
  const b = $(".buddy-spot"); if (!b) return;
  b.classList.remove("cheer"); void b.getBoundingClientRect(); b.classList.add("cheer");
}
const BUDDY_LINES = {
  home: ["Hi {name}! Ready for our missions?", "I'm so happy to see you, {name}!", "Let's go, hero! I'll cheer for you."],
  mission: ["You can do it, {name}!", "I'm cheering for you!", "Go go go, hero!"],
  done: ["We did it, {name}! High five!", "Best morning ever!", "I'm so proud of you!"],
};
let buddyTurn = 0;
function buddyTalk() {
  cheer();
  sfx("done", app.state.prefs, app.theme);
  const where = $(".mission") ? "mission" : $(".finale") || (app.run && app.run.finishedAt) ? "done" : "home";
  const lines = BUDDY_LINES[where], line = lines[buddyTurn++ % lines.length].replace("{name}", app.childName());
  const nm = app.state.companion.name || "Buddy";
  app.voice.sequence([{ cat: "_none", text: buddyTurn === 1 && where === "home" ? `I'm ${nm}! ${line}` : line }]);
}

// ---------------- pause and help ----------------
function pause() {
  if (!app.run || app.run.pausedAt) return;
  app.run.pausedAt = Date.now(); app.saveRun();
  app.voice.stop(); celebrateToken++; hideCelebration();
  stopTicker();
  overlay(`<div class="sheet kid-sheet" role="dialog" aria-modal="true" aria-labelledby="pzT">
    <div class="moon">${svgPause()}</div><h2 id="pzT">Missions paused</h2><p>Take your time. Your stars are saved.</p>
    <button class="big-btn go" data-act="resume">${svgPlay()}<span>Keep going</span></button>
    <button class="text-btn" data-act="tohome">Back to ${esc(app.theme.words.home)}</button>
    <button class="text-btn small" data-act="grownup">Grown-ups</button></div>`);
}
async function resume(toHome = false) {
  closeOverlay();
  if (app.run && app.run.pausedAt) { app.run.pausedTotal += Date.now() - app.run.pausedAt; app.run.pausedAt = null; }
  if (toHome) { app.run.pausedAt = Date.now(); await app.saveRun(); return renderHome(); }
  await app.saveRun();
  renderMission();
  const m = currentMission(); if (m) app.voice.sequence([instructionItem(m)]);
}
function help() {
  const m = currentMission(); if (!m) return;
  const t = app.theme;
  overlay(`<div class="sheet kid-sheet" role="dialog" aria-modal="true" aria-labelledby="hpT">
    <div class="help-icon">${iconSvg(m.icon)}</div><h2 id="hpT">Need help with ${esc(m.title.toLowerCase())}?</h2>
    <p class="grownup">${svgGrownup()} Ask a grown-up to help you.</p>
    <button class="tool-btn wide" data-act="replay">${svgSpeaker()}<span>Hear the mission again</span></button>
    <button class="big-btn go" data-act="closehelp">${svgPlay()}<span>Back to my mission</span></button></div>`);
  app.voice.sequence([{ cat: "_help", text: t.line("help", { title: m.title.toLowerCase() }) }]);
}

// ---------------- timers ----------------
let ticker = 0;
function startTicker() { stopTicker(); tick(); ticker = setInterval(tick, 1000); }
function stopTicker() { clearInterval(ticker); ticker = 0; }
function elapsedSec() {
  const r = app.run; if (!r || !r.startedAt) return 0;
  const end = r.finishedAt || Date.now();
  return Math.max(0, (end - r.startedAt - r.pausedTotal - (r.pausedAt ? end - r.pausedAt : 0)) / 1000);
}
function tick() {
  const r = routineOfRun(); if (!r) return;
  const el = $("#timer");
  if (el) {
    const sec = elapsedSec();
    if (r.timer.mode === "elapsed") { el.querySelector(".ttext").textContent = fmtClock(sec); el.querySelector(".tfill").style.width = "0"; }
    else {
      const total = (r.timer.minutes || 20) * 60, left = Math.max(0, total - sec);
      el.querySelector(".tfill").style.width = Math.min(100, (sec / total) * 100) + "%";
      el.querySelector(".ttext").textContent = left > 0 ? `About ${Math.ceil(left / 60)} min of sunrise left` : "The sun is up! Keep going at your pace.";
    }
  }
  const ring = $("#ring"), m = currentMission();
  if (ring && m && m.minutes && app.run.missionStartedAt) {
    const f = Math.min(1, (Date.now() - app.run.missionStartedAt) / (m.minutes * 60000));
    ring.style.strokeDashoffset = String(339.3 * (1 - f));
    ring.classList.toggle("full", f >= 1);
  }
}

// ---------------- wake lock ----------------
let wake = null;
function wakeAllowed() {
  const pol = document.permissionsPolicy || document.featurePolicy;
  try { return !pol || pol.allowsFeature("screen-wake-lock"); } catch (e) { return true; }
}
async function requestWake() { try { if ("wakeLock" in navigator && !wake && wakeAllowed()) { wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => { wake = null; }); } } catch (e) { wake = null; } }
function releaseWake() { try { wake && wake.release(); } catch (e) {} wake = null; }
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if ($(".mission")) requestWake();
  else if ($(".home") && app.run && app.run.date !== dateKey()) renderHome(); // left open overnight
});

// ---------------- grown-up access ----------------
// The PIN is the child lock, so one tap is enough to reach it.
function parentButton() {
  return `<button class="parent-btn" data-act="grownup" aria-label="Grown-ups: routines, voices and settings">${svgGear()}<span>Grown-ups</span></button>`;
}

async function enterParent() {
  app.voice.stop();
  if (app.run && $(".mission") && !app.run.pausedAt) { app.run.pausedAt = Date.now(); app.saveRun(); stopTicker(); }
  const ok = await askPin(app);
  if (ok) openParent(app);
  else if ($(".mission")) resume();
}

// ---------------- actions ----------------
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
  const act = b.dataset.act;
  ({
    start, done: completeMission, undo: undoLast, pause, resume: () => resume(false), tohome: () => resume(true),
    help, closehelp: () => closeOverlay(),
    replay: () => { const m = currentMission(); if (m) app.voice.sequence([instructionItem(m)]); },
    openchest: openChest, chest: () => renderChest(true), home: () => renderHome(),
    grownup: () => { closeOverlay(); enterParent(); }, pickroutine: pickRoutine, setroutine: () => setRoutine(b.dataset.id), again: playAgain,
    treasures: () => { app.voice.stop(); renderTreasures(app); },
    buddy: buddyTalk,
    ...treasureActions(app, b),
    fullscreen: () => { const d = document.documentElement; document.fullscreenElement ? document.exitFullscreen() : d.requestFullscreen && d.requestFullscreen().catch(() => {}); },
  })[act]?.();
});

// ---------------- overlay, toast, confetti, star ----------------
export function overlay(html) {
  const o = $("#overlay"); o.innerHTML = html; o.hidden = false;
  const f = o.querySelector("button, input, select, [tabindex]"); f && f.focus();
}
export function closeOverlay() { const o = $("#overlay"); o.hidden = true; o.innerHTML = ""; }
export function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("show"), 2600); }

function flyStar() {
  if (document.documentElement.dataset.motion === "calm") return;
  const from = $(".done-btn"), to = $("#starCount"); if (!from || !to) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const s = document.createElement("div"); s.className = "fly-star"; s.innerHTML = svgStar();
  s.style.left = a.left + a.width / 2 - 30 + "px"; s.style.top = a.top + a.height / 2 - 30 + "px";
  document.body.appendChild(s);
  requestAnimationFrame(() => { s.style.transform = `translate(${b.left - a.left - a.width / 2 + 40}px, ${b.top - a.top - a.height / 2 + 10}px) scale(.45) rotate(360deg)`; s.style.opacity = ".9"; });
  setTimeout(() => { s.remove(); const c = $("#starCount b"); if (c && app.run) c.textContent = app.run.done.length; to.classList.add("bump"); setTimeout(() => to.classList.remove("bump"), 500); }, 900);
}

const cv = () => $("#confetti");
let parts = [], raf = 0;
const COLS = ["#FFD23F", "#FF6B5B", "#33C46B", "#fff", "#8A5CFF", "#3FA9FF"];
function burst(x, y, n, spread, up) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * spread, vy: -Math.random() * up - 5, s: Math.random() * 10 + 6, c: COLS[i % 6], r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 150 }); }
function confetti(big) {
  if (document.documentElement.dataset.motion === "calm") return;
  const c = cv(); c.width = innerWidth; c.height = innerHeight; const W = innerWidth, H = innerHeight;
  if (big) { burst(0, H, 120, 18, 26); burst(W, H, 120, 18, 26); burst(W / 2, H * 0.6, 140, 28, 22); setTimeout(() => burst(W / 2, H, 150, 30, 28), 900); }
  else { const h = $("#mHero"); const r = h ? h.getBoundingClientRect() : { left: W / 2, top: H / 2, width: 0, height: 0 }; burst(r.left + r.width / 2, r.top + r.height * 0.4, 70, 22, 16); }
  if (!raf) loop();
}
function loop() {
  const c = cv(), x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height);
  parts = parts.filter((p) => p.life-- > 0 && p.y < c.height + 60);
  for (const p of parts) { p.vy += 0.4; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }
  raf = parts.length ? requestAnimationFrame(loop) : 0;
  if (!raf) x.clearRect(0, 0, c.width, c.height);
}

// ---------------- small icons ----------------
const P = (d, extra = "") => `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" ${extra}>${d}</svg>`;
export const svgStar = () => P(`<path d="M24 4l6 13 14 2-10 10 2.5 14L24 36l-12.5 7L14 29 4 19l14-2z" fill="#FFD23F" stroke="#1F1A4A" stroke-width="3.5" stroke-linejoin="round"/>`);
const svgPlay = () => P(`<path d="M15 9l26 15-26 15z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>`);
const svgPause = () => P(`<rect x="11" y="9" width="9" height="30" rx="3" fill="currentColor"/><rect x="28" y="9" width="9" height="30" rx="3" fill="currentColor"/>`);
const svgCheck = () => P(`<path d="M9 25l10 10 20-22" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`);
const svgSpeaker = () => P(`<path d="M8 18h8l11-9v30l-11-9H8z" fill="currentColor"/><path d="M33 16q5 8 0 16M38 11q9 13 0 26" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`);
const svgHelp = () => P(`<circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M18 19q0-7 6.5-7t6.5 6q0 4-5 6-2 1-2 5" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="24" cy="35" r="3" fill="currentColor"/>`);
const svgHome = () => P(`<path d="M6 23L24 8l18 15M11 20v19h26V20" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="27" width="8" height="12" fill="currentColor"/>`);
const svgGear = () => P(`<path d="M24 4l4 6 7-2 1 7 7 3-3 6 3 6-7 3-1 7-7-2-4 6-4-6-7 2-1-7-7-3 3-6-3-6 7-3 1-7 7 2z" fill="currentColor"/><circle cx="24" cy="24" r="7" fill="#fff"/>`);
const svgMedal = () => P(`<path d="M15 4h8l-3 14h-6zM25 4h8l1 14h-6z" fill="#FF6B8A" stroke="#1F1A4A" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="31" r="13" fill="#FFD23F" stroke="#1F1A4A" stroke-width="3.5"/><path d="M24 23l2.5 5.5 6 .5-4.5 4 1.5 6-5.5-3.2L18.5 39l1.5-6-4.5-4 6-.5z" fill="#fff" stroke="#1F1A4A" stroke-width="2" stroke-linejoin="round"/>`);
const svgFull = () => P(`<path d="M7 17V7h10M31 7h10v10M41 31v10H31M17 41H7V31" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`);
const svgGrownup = () => P(`<circle cx="18" cy="11" r="6" fill="currentColor"/><path d="M8 44V26q0-7 10-7t10 7v18" fill="currentColor"/><circle cx="36" cy="25" r="4.5" fill="currentColor"/><path d="M29 44V36q0-6 7-6t7 6v8" fill="currentColor"/>`);
export const svgChest = () => `<svg class="chest-svg" viewBox="0 0 200 170" aria-hidden="true">
  <g class="rays"><path d="M100 70 L40 -40 L80 -40Z M100 70 L120 -40 L160 -40Z M100 70 L-30 20 L-20 50Z M100 70 L230 20 L220 50Z" fill="#FFE27A" opacity=".8"/></g>
  <rect x="22" y="78" width="156" height="80" rx="12" fill="#B9672E" stroke="#1F1A4A" stroke-width="6"/>
  <rect x="22" y="104" width="156" height="14" fill="#FFC93C" stroke="#1F1A4A" stroke-width="5"/>
  <rect x="88" y="96" width="24" height="30" rx="5" fill="#FFC93C" stroke="#1F1A4A" stroke-width="5"/>
  <g class="gems"><circle cx="70" cy="72" r="11" fill="#3FA9FF" stroke="#1F1A4A" stroke-width="4"/><path d="M100 40l8 16 18 2-13 12 3 18-16-9-16 9 3-18-13-12 18-2z" fill="#FFD23F" stroke="#1F1A4A" stroke-width="4" stroke-linejoin="round"/><circle cx="134" cy="70" r="10" fill="#FF6B8A" stroke="#1F1A4A" stroke-width="4"/></g>
  <g class="lid"><path d="M22 82 Q22 30 100 30 Q178 30 178 82 Z" fill="#D07A36" stroke="#1F1A4A" stroke-width="6" stroke-linejoin="round"/><path d="M60 34v48M140 34v48" stroke="#FFC93C" stroke-width="10"/><path d="M60 34v48M140 34v48" stroke="#1F1A4A" stroke-width="3" opacity=".3"/></g>
</svg>`;

boot().catch((e) => {
  $("#screen").innerHTML = `<div class="loading"><p>Hero HQ could not start. Please reload the page.</p></div>`;
  console.error(e);
});
