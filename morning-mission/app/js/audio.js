// Audio: family voice clips (rotating), default spoken voice when none exists, and small sound effects.
import { loadClipBytes } from "./store.js";

export const VOICE_CATEGORIES = [
  { key: "greeting", name: "Morning greetings", hint: "Played when your child opens Hero HQ.", perMission: false },
  { key: "instruction", name: "Mission instructions", hint: "Tells your child what to do. Record one for each mission.", perMission: true },
  { key: "praise", name: "Mission praise", hint: "Played when a mission is done. Pick a mission, or leave it for any mission.", perMission: true },
  { key: "encourage", name: "Encouragement", hint: "Short boosts played now and then between missions.", perMission: false },
  { key: "halfway", name: "Halfway celebration", hint: "Played when half the missions are done.", perMission: false },
  { key: "lastone", name: "One mission left", hint: "Played when only one mission is left.", perMission: false },
  { key: "final", name: "Final celebration", hint: "Played when every mission is done.", perMission: false },
];

let ac = null;
export function audioCtx() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    ac = new A();
  }
  if (ac.state === "suspended") ac.resume().catch(() => {});
  return ac;
}

export class Voice {
  constructor({ store, getState, theme }) {
    this.store = store; this.getState = getState; this.theme = theme;
    this.buffers = new Map(); // clip id -> AudioBuffer
    this.broken = new Set();  // clip ids that this browser cannot play
    this.last = new Map();    // rotation memory: key -> last clip id
    this.src = null; this.token = 0; this.ttsVoice = null;
    if (window.speechSynthesis) {
      const pickVoice = () => {
        const vs = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
        this.ttsVoice = vs.find((v) => /samantha|karen|female|zira|aria|jenny/i.test(v.name)) || vs[0] || null;
      };
      pickVoice();
      speechSynthesis.addEventListener?.("voiceschanged", pickVoice);
    }
  }
  get prefs() { return this.getState().prefs; }

  stop() {
    this.token++;
    if (this.src) { try { this.src.stop(); } catch (e) {} this.src = null; }
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  }

  // Clips eligible for a moment, best match first.
  candidates(cat, missionId) {
    const clips = (this.getState().clips || []).filter((c) => c.cat === cat && c.enabled !== false && !c.hidden && !this.broken.has(c.id));
    if (missionId) {
      const own = clips.filter((c) => c.missionId === missionId);
      if (own.length) return own;
    }
    return clips.filter((c) => !c.missionId);
  }

  choose(list, key) {
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    const prev = this.last.get(key);
    const pool = list.filter((c) => c.id !== prev);
    const c = pool[Math.floor(Math.random() * pool.length)];
    this.last.set(key, c.id);
    return c;
  }

  async buffer(clip) {
    if (this.buffers.has(clip.id)) return this.buffers.get(clip.id);
    const a = audioCtx(); if (!a) throw new Error("no audio");
    let bytes;
    if (clip.builtin) bytes = new Uint8Array(await (await fetch(clip.src)).arrayBuffer());
    else bytes = await loadClipBytes(this.store, clip);
    const buf = await new Promise((res, rej) => {
      const p = a.decodeAudioData(bytes.buffer.slice(0), res, rej);
      if (p && p.then) p.then(res, rej);
    });
    this.buffers.set(clip.id, buf);
    return buf;
  }
  forget(clipId) { this.buffers.delete(clipId); this.broken.delete(clipId); }

  // Warm the cache so the first play is instant.
  preload(clips) { clips.forEach((c) => this.buffer(c).catch(() => this.broken.add(c.id))); }

  playBuffer(buf, token) {
    return new Promise((res) => {
      const a = audioCtx();
      if (!a || token !== this.token) return res();
      const s = a.createBufferSource(), g = a.createGain();
      g.gain.value = 1.5 * (this.prefs.volume ?? 1);
      s.buffer = buf; s.connect(g).connect(a.destination);
      s.onended = () => res();
      this.src = s; s.start();
      setTimeout(res, buf.duration * 1000 + 1500); // safety net
    });
  }

  speak(text, token) {
    return new Promise((res) => {
      if (!text || !window.speechSynthesis || token !== this.token) return res();
      try {
        const u = new SpeechSynthesisUtterance(text);
        if (this.ttsVoice) u.voice = this.ttsVoice;
        u.rate = 0.95 * (this.prefs.rate || 1); u.pitch = 1.15; u.volume = this.prefs.volume ?? 1;
        let finished = false;
        const done = () => { if (!finished) { finished = true; res(); } };
        u.onend = done; u.onerror = done;
        speechSynthesis.speak(u);
        setTimeout(done, 1200 + text.length * 90);
      } catch (e) { res(); }
    });
  }

  // Say one moment. Family clip first; default voice if allowed; otherwise silence (the words stay on screen).
  // Returns {by: "clip"|"tts"|"none", clip}.
  async say(cat, opts = {}) {
    // A short in-memory record of what was spoken and how, used by the automated tests.
    const entry = { cat, by: "pending", clip: null, t: Date.now() };
    (window.__mmVoiceLog = window.__mmVoiceLog || []).push(entry);
    if (window.__mmVoiceLog.length > 50) window.__mmVoiceLog.shift();
    const r = await this._say(cat, { ...opts, entry });
    entry.by = r.by; entry.clip = r.clip ? r.clip.id : null;
    return r;
  }
  async _say(cat, { missionId = null, text = "", fresh = true, entry = {} } = {}) {
    if (this.prefs.voice === false) return { by: "none" };
    if (fresh) this.stop();
    const token = this.token;
    const clip = this.choose(this.candidates(cat, missionId), cat + ":" + (missionId || ""));
    if (clip) {
      try {
        const buf = await this.buffer(clip);
        entry.by = "clip"; entry.clip = clip.id;
        await this.playBuffer(buf, token);
        return { by: "clip", clip };
      } catch (e) { this.broken.add(clip.id); }
    }
    if (this.prefs.defaultVoice !== false && text) { entry.by = "tts"; await this.speak(text, token); return { by: "tts" }; }
    return { by: "none" };
  }

  // A sequence of moments, stopping early if something else interrupts.
  async sequence(items) {
    this.stop();
    const token = this.token;
    for (const it of items) {
      if (token !== this.token) return;
      await this.say(it.cat, { ...it, fresh: false });
      if (token !== this.token) return;
      await new Promise((r) => setTimeout(r, 180));
    }
  }

  async previewClip(clip) {
    this.stop();
    const token = this.token;
    try { await this.playBuffer(await this.buffer(clip), token); return true; }
    catch (e) { this.broken.add(clip.id); return false; }
  }
}

// Small synthesized sound effects (no files, no network).
export function sfx(kind, prefs, theme) {
  if (prefs && prefs.sound === false) return;
  const a = audioCtx(); if (!a) return;
  const notes = (theme && theme.sfx && theme.sfx[kind]) || [523, 659, 784];
  const t0 = a.currentTime + 0.02, step = kind === "finale" ? 0.13 : 0.09;
  notes.forEach((f, i) => {
    const o = a.createOscillator(), g = a.createGain();
    o.type = (theme && theme.sfx && theme.sfx.wave) || "triangle"; o.frequency.value = f;
    const t = t0 + i * step, len = i === notes.length - 1 ? 0.5 : 0.16;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12 * (prefs?.volume ?? 1), t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + 0.05);
  });
  if (kind === "gear" || kind === "finale") {
    const n = a.createBufferSource(), len = 0.5, buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const f = a.createBiquadFilter(), g = a.createGain();
    f.type = "bandpass"; f.frequency.setValueAtTime(400, t0); f.frequency.exponentialRampToValueAtTime(3000, t0 + len);
    g.gain.value = 0.05 * (prefs?.volume ?? 1);
    n.buffer = buf; n.connect(f).connect(g).connect(a.destination); n.start(t0);
  }
}

// In-page microphone recording works only where the page is allowed the microphone.
// Inside the Claude artifact viewer it is not, so families add a clip recorded in their phone's recorder app.
export function micAllowed() {
  try {
    const pp = document.permissionsPolicy || document.featurePolicy;
    if (pp && typeof pp.allowsFeature === "function" && !pp.allowsFeature("microphone")) return false;
  } catch (e) {}
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

export function recorderMime() {
  const opts = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
  return opts.find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || "";
}

// Decode a blob to learn its length and confirm this browser can play it.
export async function probeAudio(blob) {
  const a = audioCtx(); if (!a) throw new Error("This browser cannot play audio.");
  const bytes = await blob.arrayBuffer();
  const buf = await new Promise((res, rej) => { const p = a.decodeAudioData(bytes.slice(0), res, rej); if (p && p.then) p.then(res, rej); });
  return buf.duration;
}
