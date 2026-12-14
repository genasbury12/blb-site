// The child's treasure room: hero closet, buddy, badges and grown-up rewards. Every tile speaks when tapped,
// so a child who cannot read yet can explore it.
import { esc } from "./state.js";
import { companionSvg, COMPANION_KINDS, COMPANION_COLORS } from "./companion.js";
import { BADGES, badgeSvg, rewardIcon, itemPicture, evaluate } from "./collection.js";
import { sfx } from "./audio.js";

const $ = (s, r = document) => r.querySelector(s);
const say = (app, text) => app.voice.sequence([{ cat: "_none", text }]);
const lock = `<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="#1F1A4A"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#1F1A4A" stroke-width="3"/></svg>`;
const sun = `<svg class="sun-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" fill="#FFD23F" stroke="#1F1A4A" stroke-width="2"/></svg>`;

export function renderTreasures(app) {
  const s = app.state, t = app.theme, keep = $(".t-panels") ? $(".t-panels").scrollTop : 0;
  const owned = (u) => !!s.progress.items[u.id];
  const slotRow = (slot, label) => {
    const items = t.unlocks.filter((u) => u.slot === slot);
    const none = slot === "cape" ? "plain" : "none";
    const noneBtn = `<button class="t-item ${s.outfit[slot] === none ? "on" : ""}" data-act="tr-wear" data-slot="${slot}" data-v="${none}" aria-pressed="${s.outfit[slot] === none}" aria-label="${slot === "cape" ? "Plain cape" : slot === "head" ? "No hat" : "No buddy outfit"}">
      <span class="t-pic">${slot === "cape" ? t.capeIcon("plain", s.child.look.cape) : slot === "head" ? t.headIcon("none", s.child.look) : companionSvg(s.companion, "tn-" + slot, "none")}</span></button>`;
    return `<h3>${esc(label)}</h3><div class="t-items">${noneBtn}${items.map((u) => owned(u)
      ? `<button class="t-item ${s.outfit[slot] === u.value ? "on" : ""}" data-act="tr-wear" data-slot="${slot}" data-v="${u.value}" data-id="${u.id}" aria-pressed="${s.outfit[slot] === u.value}" aria-label="${esc(u.name)}"><span class="t-pic">${itemPicture(u, app)}</span></button>`
      : `<button class="t-item locked" data-act="tr-locked" data-id="${u.id}" aria-label="${esc(u.name)}, locked. ${u.at - s.stats.routines} more mornings"><span class="t-pic">${itemPicture(u, app)}</span><span class="t-need">${lock}<b>${u.at - s.stats.routines}</b>${sun}</span></button>`).join("")}</div>`;
  };
  const badges = BADGES.map((b) => {
    const got = !!s.progress.badges[b.id], have = Math.min(b.goal, b.have(s));
    return `<button class="t-badge ${got ? "got" : ""}" data-act="tr-badge" data-id="${b.id}" aria-label="${esc(b.name)}${got ? ", earned" : `, ${have} of ${b.goal}`}">${badgeSvg(b)}<span>${esc(b.name)}</span>${got ? "" : `<i class="t-prog"><em style="width:${Math.round((have / b.goal) * 100)}%"></em></i>`}</button>`;
  }).join("");
  const rewards = s.rewards.map((r) => `<button class="t-reward ${r.ready ? "ready" : ""}" data-act="tr-reward" data-id="${esc(r.id)}" aria-label="${esc(r.name)}${r.ready ? ", ready" : `, ${r.progress} of ${r.goal} mornings`}">
      <span class="t-ric">${rewardIcon(r.icon)}</span><span class="t-rtext"><b>${esc(r.name)}</b>${r.ready ? `<span class="t-ready">Ready! Ask a grown-up.</span>` : `<span class="t-dots">${Array.from({ length: r.goal }, (_, i) => `<i class="${i < r.progress ? "on" : ""}"></i>`).join("")}</span>`}</span></button>`).join("");
  const earned = Object.keys(s.progress.badges).length;

  $("#screen").innerHTML = `<section class="treasures" aria-labelledby="trT">
    <header class="t-top">
      <button class="icon-btn" data-act="home" aria-label="Back to ${esc(t.words.home)}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 23L24 8l18 15M11 20v19h26V20" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="27" width="8" height="12" fill="currentColor"/></svg></button>
      <h1 id="trT">My treasures</h1>
      <p class="stars-chip small" aria-label="${s.stats.routines} mornings finished">${sun}<b>${s.stats.routines}</b></p>
    </header>
    <div class="t-body">
      <div class="t-stage"><div class="t-hero">${t.heroSvg(app.look(), "tHero")}</div><div class="t-buddy">${companionSvg(s.companion, "tBuddy", s.outfit.pet)}<p class="t-name">${esc(s.companion.name || "Buddy")}</p></div></div>
      <div class="t-panels">
        ${s.rewards.length ? `<section class="t-card"><h2>Grown-up rewards</h2><div class="t-rewards">${rewards}</div></section>` : ""}
        <section class="t-card"><h2>Hero closet</h2>${Object.entries(t.slots).map(([k, n]) => slotRow(k, n)).join("")}</section>
        <section class="t-card"><h2>My buddy</h2>
          <div class="t-items">${COMPANION_KINDS.map((k) => `<button class="t-item ${s.companion.kind === k.key ? "on" : ""}" data-act="tr-kind" data-kind="${k.key}" aria-pressed="${s.companion.kind === k.key}" aria-label="${esc(k.name)}"><span class="t-pic">${companionSvg({ ...s.companion, kind: k.key }, "tk-" + k.key)}</span></button>`).join("")}</div>
          <div class="t-colors">${COMPANION_COLORS.map((c, i) => `<button class="sw ${s.companion.color === c ? "on" : ""}" data-act="tr-color" data-c="${c}" style="--c:${c}" aria-pressed="${s.companion.color === c}" aria-label="Buddy color ${i + 1}"></button>`).join("")}</div></section>
        <section class="t-card"><h2>Badges <span class="t-count">${earned} of ${BADGES.length}</span></h2><div class="t-badges">${badges}</div></section>
      </div>
    </div></section>`;
  app.theme.setGear($("#tHero"), app.theme.gear.length);
  const p = $(".t-panels"); if (p) p.scrollTop = keep;
}

async function save(app) { try { await app.saveState(); } catch (e) {} }

export const treasureActions = (app, b) => ({
  "tr-wear": async () => {
    const s = app.state, slot = b.dataset.slot, v = b.dataset.v;
    s.outfit[slot] = v;
    if (b.dataset.id) s.progress.styled = true;
    const news = evaluate(s, app.theme);
    await save(app);
    renderTreasures(app);
    sfx("gear", s.prefs, app.theme);
    const u = app.theme.unlocks.find((x) => x.id === b.dataset.id);
    const lines = [u ? `${u.name} on!` : "Back to the classic look."];
    news.badges.forEach((x) => lines.push(`New badge: ${x.name}!`));
    if (news.badges.length) app.toast(`New badge: ${news.badges.map((x) => x.name).join(", ")}!`);
    say(app, lines.join(" "));
  },
  "tr-locked": () => {
    const u = app.theme.unlocks.find((x) => x.id === b.dataset.id); if (!u) return;
    const n = u.at - app.state.stats.routines;
    say(app, `Finish ${n} more ${n === 1 ? "morning" : "mornings"} to unlock the ${u.name.toLowerCase()}.`);
  },
  "tr-badge": () => {
    const x = BADGES.find((y) => y.id === b.dataset.id); if (!x) return;
    say(app, app.state.progress.badges[x.id] ? `You earned the ${x.name} badge! ${x.desc}` : `${x.name}. ${x.desc}`);
  },
  "tr-reward": () => {
    const r = app.state.rewards.find((y) => y.id === b.dataset.id); if (!r) return;
    const n = r.goal - r.progress;
    say(app, r.ready ? `Your ${r.name} is ready! Ask a grown-up.` : `${n} more ${n === 1 ? "morning" : "mornings"} until ${r.name}.`);
  },
  "tr-kind": async () => { app.state.companion.kind = b.dataset.kind; await save(app); renderTreasures(app); sfx("done", app.state.prefs, app.theme); },
  "tr-color": async () => { app.state.companion.color = b.dataset.c; await save(app); renderTreasures(app); },
});
