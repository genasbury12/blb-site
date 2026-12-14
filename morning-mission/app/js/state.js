// App data model, defaults and small helpers. Only a first name or nickname is ever asked for.
import { DEFAULT_LOOK } from "./theme-hero.js";
import { DEFAULT_COMPANION } from "./companion.js";

export const DATA_VERSION = 2;
export const MAX_CLIP_SECONDS = 30;
export const MAX_CLIP_BYTES = 2_500_000;

export const newId = (p = "") => p + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const mission = (id, title, icon, minutes = 0) => ({ id, title, icon, minutes });

// The first routine keeps the original Ready Race Morning steps, in the same order.
function defaultRoutines() {
  return [
    {
      id: "r-school", name: "School mornings", days: [1, 2, 3, 4, 5],
      timer: { mode: "sunrise", minutes: 20 },
      missions: [
        mission("m-undies", "Underwear on", "undies"),
        mission("m-shirt", "Shirt on", "shirt"),
        mission("m-pants", "Pants on", "pants"),
        mission("m-socks", "Socks on", "socks"),
        mission("m-shoes", "Shoes on", "shoes"),
        mission("m-teeth", "Brush teeth", "teeth", 2),
        mission("m-coat", "Coat on", "coat"),
      ],
    },
    {
      id: "r-weekend", name: "Weekend mornings", days: [0, 6],
      timer: { mode: "off", minutes: 30 },
      missions: [
        mission("m-w-potty", "Use the potty", "potty"),
        mission("m-w-dressed", "Get dressed", "dressed"),
        mission("m-w-breakfast", "Eat breakfast", "breakfast"),
        mission("m-w-teeth", "Brush teeth", "teeth", 2),
        mission("m-w-toys", "Tidy your toys", "toys"),
      ],
    },
  ];
}

// The family's original recordings from Ready Race Morning, kept as built-in clips.
export function builtinClips() {
  const praise = ["undies", "shirt", "pants", "socks", "shoes", "teeth", "coat"].map((k) => ({
    id: "orig-" + k, cat: "praise", missionId: "m-" + k, label: `Original clip: ${k === "undies" ? "underwear" : k === "teeth" ? "teeth" : k}`,
    builtin: true, src: `audio/original/${k}.mp3`, enabled: true,
  }));
  return [
    ...praise,
    { id: "orig-onemore", cat: "lastone", missionId: null, label: "Original clip: one more", builtin: true, src: "audio/original/onemore.mp3", enabled: true },
    { id: "orig-gold", cat: "final", missionId: null, label: "Original clip: gold finish", builtin: true, src: "audio/original/gold.mp3", enabled: true },
    { id: "orig-silver", cat: "final", missionId: null, label: "Original clip: every step", builtin: true, src: "audio/original/silver.mp3", enabled: true },
  ];
}

export const defaultProgress = () => ({ missions: 0, weekdays: [], routineIds: [], lastDone: {}, badges: {}, items: {}, styled: false });

export function defaultState() {
  return {
    v: DATA_VERSION, setupDone: false, theme: "hero",
    child: { name: "", look: { ...DEFAULT_LOOK } },
    pin: null,
    routines: defaultRoutines(),
    todayOverride: null, // {date, routineId} when a grown-up picks a different routine for today
    prefs: { voice: true, defaultVoice: true, sound: true, motion: "full", volume: 1, rate: 1, treasures: true },
    clips: builtinClips(),
    stats: { routines: 0, stars: 0 }, // finished mornings and power stars, counted once per routine per day
    companion: { ...DEFAULT_COMPANION },
    outfit: { cape: "plain", head: "none", pet: "none" },
    progress: defaultProgress(),
    rewards: [], // grown-up's real-world rewards: {id, name, icon, goal, progress, ready, given, lastGiven}
  };
}

// Fill gaps in saved data from older versions without touching what the family set.
export function upgrade(saved) {
  const d = defaultState();
  const s = { ...d, ...saved };
  s.child = { ...d.child, ...(saved.child || {}), look: { ...d.child.look, ...((saved.child || {}).look || {}) } };
  s.prefs = { ...d.prefs, ...(saved.prefs || {}) };
  s.stats = { ...d.stats, ...(saved.stats || {}) };
  if (!Array.isArray(s.routines) || !s.routines.length) s.routines = d.routines;
  if (!Array.isArray(s.clips)) s.clips = d.clips;
  s.companion = { ...d.companion, ...(saved.companion || {}) };
  s.outfit = { ...d.outfit, ...(saved.outfit || {}) };
  s.progress = { ...d.progress, ...(saved.progress || {}) };
  if (!saved.progress && s.stats.routines > 0) s.progress.missions = s.stats.stars; // earlier versions: mornings already finished count
  if (!Array.isArray(s.rewards)) s.rewards = [];
  s.v = DATA_VERSION;
  return s;
}

export function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function todaysRoutine(state, now = new Date()) {
  const o = state.todayOverride;
  if (o && o.date === dateKey(now)) {
    const r = state.routines.find((x) => x.id === o.routineId);
    if (r) return r;
  }
  return state.routines.find((r) => r.days.includes(now.getDay())) || state.routines[0];
}

export function fmtDuration(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m ? `${m} min ${s ? s + " sec" : ""}`.trim() : `${s} sec`;
}
export const fmtClock = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

// PIN: a child lock, not a security boundary. Stored salted and hashed, never in plain text.
export async function hashPin(pin, salt) {
  const text = salt + ":" + pin;
  if (crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return "f" + (h >>> 0).toString(16);
}
