// Storage layer. One small interface over two backends:
//   "account": the artifact db, in the viewer's private data/users/<id>/ folder
//              (private even from the artifact owner, follows the Claude account across devices)
//   "device":  IndexedDB on this browser only (standalone hosting, or when db is unavailable)
// Every value is a plain JSON object stored under a short name. Writes to one name are serialized.

const DB_WAIT_MS = 9000;
const CHUNK_CHARS = 180000; // base64 characters per chunk, well under the 256 KiB document cap

function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((res) => setTimeout(() => res(null), ms))]);
}

class AccountStore {
  constructor(db, uid) {
    this.kind = "account";
    this.col = db.collection("data/users/" + uid);
    this.queues = new Map();
  }
  async get(name) {
    let snap = await this.col.doc(name).get();
    // "Nothing here" from the local cache is not proof that nothing is stored: ask again for a live answer.
    for (let i = 0; i < 3 && !snap.exists && snap.metadata && snap.metadata.fromCache; i++) {
      await new Promise((r) => setTimeout(r, 700));
      snap = await this.col.doc(name).get();
    }
    return snap.exists ? JSON.parse(JSON.stringify(snap.data())) : null;
  }
  set(name, value) { return this._queue(name, () => this.col.doc(name).set(value)); }
  del(name) { return this._queue(name, () => this.col.doc(name).delete()); }
  async names() {
    const snap = await this.col.get();
    return snap.docs.map((d) => d.id);
  }
  _queue(name, fn) {
    const prev = this.queues.get(name) || Promise.resolve();
    const next = prev.catch(() => {}).then(() => retryOnce(fn));
    this.queues.set(name, next);
    return next;
  }
}

async function retryOnce(fn) {
  try { return await fn(); } catch (e) {
    if (e && e.code === "unavailable") {
      await new Promise((r) => setTimeout(r, 400 + Math.random() * 800));
      return fn();
    }
    throw e;
  }
}

class DeviceStore {
  constructor(idb) { this.kind = "device"; this.idb = idb; }
  static open() {
    return new Promise((res, rej) => {
      const q = indexedDB.open("morning-mission", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("docs");
      q.onsuccess = () => res(new DeviceStore(q.result));
      q.onerror = () => rej(q.error);
    });
  }
  _tx(mode, fn) {
    return new Promise((res, rej) => {
      const t = this.idb.transaction("docs", mode);
      const out = fn(t.objectStore("docs"));
      t.oncomplete = () => res(out && "result" in out ? out.result : undefined);
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error);
    });
  }
  async get(name) { const v = await this._tx("readonly", (s) => s.get(name)); return v === undefined ? null : v; }
  set(name, value) { return this._tx("readwrite", (s) => { s.put(value, name); }); }
  del(name) { return this._tx("readwrite", (s) => { s.delete(name); }); }
  names() { return this._tx("readonly", (s) => s.getAllKeys()); }
}

// Opens the best available store. Returns {store, note}.
export async function openStore() {
  let db = null, uid = null;
  if (window.claude && typeof window.claude.use === "function") {
    try {
      const [d, u] = await withTimeout(Promise.all([window.claude.use("db"), window.claude.use("user")]), DB_WAIT_MS) || [];
      if (d && u) { db = d; uid = await withTimeout(u.id(), 4000); }
    } catch (e) { db = null; }
  }
  if (db && uid) {
    const store = new AccountStore(db, uid);
    try {
      // A probe read that answers proves the store is reachable for this viewer.
      const probe = await withTimeout(store.col.doc("app").get().then(() => true, () => false), DB_WAIT_MS);
      if (probe) return { store, note: "Saved privately to your Claude account. It follows you to any device where you open this page signed in." };
    } catch (e) { /* fall through to device storage */ }
  }
  try {
    const store = await DeviceStore.open();
    return { store, note: "Saved on this device only. Open it signed in to Claude to keep it across devices." };
  } catch (e) {
    return { store: new MemoryStore(), note: "This browser blocked storage. Nothing will be saved after you close the page." };
  }
}

class MemoryStore {
  constructor() { this.kind = "memory"; this.m = new Map(); }
  async get(n) { return this.m.has(n) ? JSON.parse(JSON.stringify(this.m.get(n))) : null; }
  async set(n, v) { this.m.set(n, JSON.parse(JSON.stringify(v))); }
  async del(n) { this.m.delete(n); }
  async names() { return [...this.m.keys()]; }
}

// ---- voice clip bytes, chunked as base64 across documents ----
export function blobToBase64(blob) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(",")[1] || "");
    r.onerror = () => rej(r.error);
    r.readAsDataURL(blob);
  });
}
export function base64ToBytes(b64) {
  const bin = atob(b64), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}

export async function saveClipBytes(store, clipId, blob) {
  const b64 = await blobToBase64(blob);
  const n = Math.max(1, Math.ceil(b64.length / CHUNK_CHARS));
  for (let i = 0; i < n; i++) {
    await store.set(`clip-${clipId}-${i}`, { b: b64.slice(i * CHUNK_CHARS, (i + 1) * CHUNK_CHARS) });
  }
  return n;
}
export async function loadClipBytes(store, clip) {
  let b64 = "";
  for (let i = 0; i < clip.chunks; i++) {
    const part = await store.get(`clip-${clip.id}-${i}`);
    if (!part) throw new Error("missing part of a recording");
    b64 += part.b;
  }
  return base64ToBytes(b64);
}
export async function deleteClipBytes(store, clip) {
  for (let i = 0; i < (clip.chunks || 0); i++) await store.del(`clip-${clip.id}-${i}`);
}
