// Phase 2 collection: badges, hero closet unlocks and real-world rewards.
// Rules that keep it kind: everything is earned by adding up finished mornings, nothing is ever taken away,
// there are no streaks, no random prizes and nothing to buy. A routine replayed on the same day is a practice
// run: it celebrates, but it does not add stars, unlocks or reward progress, so tapping Done cannot farm prizes.
import { companionSvg } from "./companion.js";

const N = "#1F1A4A";

export const BADGES = [
  { id: "first-mission", name: "First mission", desc: "Finish your first mission.", glyph: "check", color: "#22B573", goal: 1, have: (s) => s.progress.missions },
  { id: "first-morning", name: "Fully powered", desc: "Finish a whole routine.", glyph: "bolt", color: "#FF9F1C", goal: 1, have: (s) => s.stats.routines },
  { id: "mornings-3", name: "3 mornings", desc: "Finish 3 routines.", glyph: "3", color: "#3FA9FF", goal: 3, have: (s) => s.stats.routines },
  { id: "two-routines", name: "Double duty", desc: "Finish two different routines.", glyph: "2x", color: "#2EC4B6", goal: 2, have: (s) => s.progress.routineIds.length },
  { id: "style", name: "Hero style", desc: "Wear something from the hero closet.", glyph: "cape", color: "#FF6B8A", goal: 1, have: (s) => (s.progress.styled ? 1 : 0) },
  { id: "week", name: "Every day of the week", desc: "Finish a routine on all seven days of the week. Any weeks count.", glyph: "cal", color: "#8A5CFF", goal: 7, have: (s) => s.progress.weekdays.length },
  { id: "mornings-10", name: "10 mornings", desc: "Finish 10 routines.", glyph: "10", color: "#5B47D6", goal: 10, have: (s) => s.stats.routines },
  { id: "stars-100", name: "100 power stars", desc: "Collect 100 power stars.", glyph: "star", color: "#F2A81D", goal: 100, have: (s) => s.stats.stars },
  { id: "mornings-25", name: "25 mornings", desc: "Finish 25 routines.", glyph: "25", color: "#E5484D", goal: 25, have: (s) => s.stats.routines },
  { id: "mornings-50", name: "50 mornings", desc: "Finish 50 routines.", glyph: "50", color: "#1FA971", goal: 50, have: (s) => s.stats.routines },
  { id: "stars-500", name: "500 power stars", desc: "Collect 500 power stars.", glyph: "star", color: "#C8452C", goal: 500, have: (s) => s.stats.stars },
  { id: "mornings-100", name: "100 mornings", desc: "Finish 100 routines.", glyph: "100", color: "#1F1A4A", goal: 100, have: (s) => s.stats.routines },
];

export const REWARD_ICONS = {
  gift: { label: "Surprise", d: `<rect x="12" y="26" width="36" height="24" rx="3" fill="#FF6B8A" stroke="${N}" stroke-width="3.5"/><rect x="9" y="18" width="42" height="10" rx="3" fill="#FF8FA8" stroke="${N}" stroke-width="3.5"/><path d="M30 18v32" stroke="#FFD23F" stroke-width="6"/><path d="M30 18c-6-10-16-8-12-2 2 3 8 2 12 2 4 0 10 1 12-2 4-6-6-8-12 2z" fill="#FFD23F" stroke="${N}" stroke-width="3"/>` },
  park: { label: "Park trip", d: `<rect x="27" y="34" width="6" height="18" fill="#9A6238" stroke="${N}" stroke-width="3"/><circle cx="30" cy="24" r="16" fill="#33C46B" stroke="${N}" stroke-width="3.5"/><path d="M6 52h48" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/>` },
  book: { label: "Extra story", d: `<path d="M8 16q11-4 22 2v32q-11-6-22-2z" fill="#3FA9FF" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><path d="M52 16q-11-4-22 2v32q11-6 22-2z" fill="#8A5CFF" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/>` },
  treat: { label: "Special treat", d: `<path d="M14 30h32l-5 20H19z" fill="#FF9F1C" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 30q0-14 18-14t18 14z" fill="#FFB3C4" stroke="${N}" stroke-width="3.5"/><circle cx="30" cy="12" r="4" fill="#E5484D" stroke="${N}" stroke-width="2.5"/>` },
  game: { label: "Game time", d: `<rect x="10" y="10" width="40" height="40" rx="9" fill="#fff" stroke="${N}" stroke-width="3.5"/><circle cx="20" cy="20" r="4" fill="${N}"/><circle cx="40" cy="20" r="4" fill="${N}"/><circle cx="30" cy="30" r="4" fill="${N}"/><circle cx="20" cy="40" r="4" fill="${N}"/><circle cx="40" cy="40" r="4" fill="${N}"/>` },
  movie: { label: "Movie night", d: `<path d="M14 22h32l-4 30H18z" fill="#fff" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 22l1 30M30 22v30M38 22l-1 30" stroke="#E5484D" stroke-width="3.5"/><circle cx="20" cy="18" r="6" fill="#FFF2B0" stroke="${N}" stroke-width="3"/><circle cx="30" cy="14" r="7" fill="#FFF2B0" stroke="${N}" stroke-width="3"/><circle cx="40" cy="18" r="6" fill="#FFF2B0" stroke="${N}" stroke-width="3"/>` },
  art: { label: "Art time", d: `<path d="M30 8C14 8 6 20 8 32c2 12 14 20 24 18 6-1 4-8 8-10s12 0 14-8C56 20 46 8 30 8z" fill="#FFE0C7" stroke="${N}" stroke-width="3.5"/><circle cx="20" cy="24" r="4.5" fill="#E5484D"/><circle cx="30" cy="18" r="4.5" fill="#3FA9FF"/><circle cx="41" cy="22" r="4.5" fill="#33C46B"/><circle cx="20" cy="37" r="4.5" fill="#FFD23F"/>` },
  day: { label: "Special day out", d: `<rect x="8" y="12" width="44" height="40" rx="6" fill="#fff" stroke="${N}" stroke-width="3.5"/><path d="M8 24h44" stroke="${N}" stroke-width="3.5"/><path d="M18 8v8M42 8v8" stroke="${N}" stroke-width="3.5" stroke-linecap="round"/><path d="M30 46c-10-6-12-14-6-16 3-1 5 1 6 3 1-2 3-4 6-3 6 2 4 10-6 16z" fill="#FF6B8A" stroke="${N}" stroke-width="2.5"/>` },
};
export const rewardIcon = (key) => `<svg viewBox="0 0 60 60" aria-hidden="true">${(REWARD_ICONS[key] || REWARD_ICONS.gift).d}</svg>`;

function glyph(g) {
  switch (g) {
    case "check": return `<path d="M34 51l10 10 20-22" fill="none" stroke="${N}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    case "bolt": return `<path d="M54 30l-16 22h12l-8 20 20-26H50z" fill="#FFD23F" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>`;
    case "star": return `<path d="M50 28l6 13 14 2-10 10 2.5 14L50 60l-12.5 7L40 53 30 43l14-2z" fill="#FFD23F" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>`;
    case "cape": return `<path d="M38 32q12-4 24 0l10 36q-22 8-44 0z" fill="#FF6B8A" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>`;
    case "cal": return `<rect x="30" y="32" width="40" height="34" rx="5" fill="#fff" stroke="${N}" stroke-width="4"/><path d="M30 42h40" stroke="${N}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${36 + (i % 4) * 9.5}" cy="${50 + Math.floor(i / 4) * 9}" r="3" fill="${N}"/>`).join("")}`;
    default: return `<text x="50" y="${g.length > 2 ? 58 : 60}" text-anchor="middle" font-family="'Baloo 2', system-ui, sans-serif" font-weight="800" font-size="${g.length > 2 ? 22 : 28}" fill="${N}">${g}</text>`;
  }
}
export function badgeSvg(b) {
  return `<svg class="badge-svg" viewBox="0 0 100 110" aria-hidden="true">
    <path d="M32 74l-8 30 14-6 8 12 8-30z M68 74l8 30-14-6-8 12-8-30z" fill="${b.color}" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="50" cy="48" r="38" fill="${b.color}" stroke="${N}" stroke-width="5"/>
    <circle cx="50" cy="48" r="27" fill="#FFF8E6" stroke="${N}" stroke-width="3.5"/>
    <g transform="translate(0 -2)">${glyph(b.glyph)}</g></svg>`;
}

// A picture of a closet item, for the collection and the treasure chest.
export function itemPicture(item, app) {
  if (item.slot === "cape") return app.theme.capeIcon(item.value, app.state.child.look.cape);
  if (item.slot === "head") return app.theme.headIcon(item.value, app.state.child.look);
  return companionSvg(app.state.companion, "pi-" + item.id, item.value);
}

// Everything earned that is not yet in the collection. Adds it, and returns what is new.
export function evaluate(state, theme) {
  const p = state.progress, news = { badges: [], items: [] };
  for (const b of BADGES) if (!p.badges[b.id] && b.have(state) >= b.goal) { p.badges[b.id] = Date.now(); news.badges.push(b); }
  for (const u of theme.unlocks || []) if (!p.items[u.id] && state.stats.routines >= u.at) { p.items[u.id] = Date.now(); news.items.push(u); }
  return news;
}

export const isRepeat = (state, routineId, date) => (state.progress.lastDone || {})[routineId] === date;

// Called once when a routine is finished. Returns what is new for the treasure chest.
export function recordMorning(state, theme, routine, run) {
  if (isRepeat(state, routine.id, run.date)) return { repeat: true, badges: [], items: [], rewards: [] };
  const p = state.progress;
  p.lastDone[routine.id] = run.date;
  state.stats.routines += 1;
  state.stats.stars += routine.missions.length;
  const wd = new Date(run.startedAt || Date.now()).getDay();
  if (!p.weekdays.includes(wd)) p.weekdays.push(wd);
  if (!p.routineIds.includes(routine.id)) p.routineIds.push(routine.id);
  const rewards = [];
  for (const r of state.rewards) {
    if (r.ready) continue;
    r.progress = Math.min(r.goal, (r.progress || 0) + 1);
    if (r.progress >= r.goal) { r.ready = true; rewards.push({ id: r.id, name: r.name, icon: r.icon }); }
  }
  const news = evaluate(state, theme);
  return { repeat: false, badges: news.badges.map((b) => b.id), items: news.items.map((u) => u.id), rewards };
}

export const nextUnlock = (state, theme) => (theme.unlocks || []).find((u) => !state.progress.items[u.id]) || null;
