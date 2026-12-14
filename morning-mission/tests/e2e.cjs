// Morning Mission end-to-end test: a parent's first setup through a child's completed morning.
// Run:  NODE_PATH=$(npm root -g) node tests/e2e.cjs [baseUrl] [preset]
// preset: tablet (1180x820, default), portrait (820x1180), phone (390x844)
// Serve the app folder first, for example: python3 -m http.server 8765 -d app
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const BASE = process.argv[2] || "http://localhost:8765/";
const PRESET = process.argv[3] || "tablet";
const SIZES = { tablet: { width: 1180, height: 820 }, portrait: { width: 820, height: 1180 }, phone: { width: 390, height: 844 } };
const OUT = process.env.SHOTS || path.join(__dirname, "shots");
const AUDIO = path.join(__dirname, "..", "app", "audio", "original");
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const check = (ok, what) => { results.push({ ok: !!ok, what }); console.log(`${ok ? "PASS" : "FAIL"}  ${what}`); };

(async () => {
  const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
  const ctx = await browser.newContext({ viewport: SIZES[PRESET], hasTouch: PRESET !== "tablet", acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/fonts\.g/.test(m.text())) errors.push("console: " + m.text()); });
  const shot = (n) => page.screenshot({ path: path.join(OUT, `${PRESET}-${n}.png`) });
  const wait = (ms) => page.waitForTimeout(ms);
  const text = (sel) => page.locator(sel).first().innerText().catch(() => "");
  const idbKeys = () => page.evaluate(() => new Promise((res) => {
    const r = indexedDB.open("morning-mission", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("docs");
    r.onsuccess = () => { const q = r.result.transaction("docs").objectStore("docs").getAllKeys(); q.onsuccess = () => { res(q.result); r.result.close(); }; };
    r.onerror = () => res(null);
  }));
  const idbGet = (k) => page.evaluate((k) => new Promise((res) => {
    const r = indexedDB.open("morning-mission", 1);
    r.onsuccess = () => { const q = r.result.transaction("docs").objectStore("docs").get(k); q.onsuccess = () => { res(q.result); r.result.close(); }; };
  }), k);
  const gear = (sel) => page.$$eval(`${sel} [data-gear].on`, (els) => new Set(els.map((e) => e.dataset.gear)).size).catch(() => -1);
  const voiceLog = () => page.evaluate(() => (window.__mmVoiceLog || []).slice());
  const clearVoiceLog = () => page.evaluate(() => { window.__mmVoiceLog = []; });
  const openGrownups = async () => { await page.click('[data-act="grownup"]'); };
  const typePin = async (pin) => { for (const d of pin) { await page.click(`#modal [data-k="${d}"]`); await wait(60); } };
  const clickP = (act, extra = "") => page.click(`#parent [data-p="${act}"]${extra}`);
  const confirmYes = async () => { await page.click('#modal [data-c="yes"]'); await wait(200); };
  const tabTo = async (t) => { await clickP("tab", `[data-t="${t}"]`); await wait(250); };

  try {
    // ---------- 1. first visit: setup ----------
    await page.goto(BASE); await wait(1200);
    check(/Welcome to Morning Mission/.test(await text("#parent")), "first visit opens the setup welcome");
    check(/Saved on this device only/.test(await text("#parent")), "setup states where data is stored (device storage outside Claude)");
    await shot("01-setup-welcome");
    await page.click('[data-s="next"]'); await wait(200);
    await page.fill("#sName", "Kai");
    await page.click('[data-look="suit"] >> nth=2');
    await page.click('[data-look="hairStyle"][data-v="puffs"]');
    await wait(150); await shot("02-setup-hero");
    check(await gear("#prevHero") === 5, "hero preview shows all five gear pieces");
    await page.click('[data-s="next"]'); await wait(150);
    check(/School mornings/.test(await text("#parent")) && /Weekend mornings/.test(await text("#parent")), "setup lists the two starter routines");
    await page.click('[data-s="next"]'); await wait(150);
    await page.fill("#spin1", "1234"); await page.fill("#spin2", "1235"); await page.click('[data-s="pin"]'); await wait(150);
    check(/do not match/.test(await text(".pin-msg")), "mismatched PINs are rejected");
    await page.fill("#spin1", "12a4"); await page.fill("#spin2", "12a4"); await page.click('[data-s="pin"]'); await wait(150);
    check(/exactly 4 numbers/.test(await text(".pin-msg")), "non-numeric PIN is rejected");
    await page.fill("#spin1", "1234"); await page.fill("#spin2", "1234"); await page.click('[data-s="pin"]'); await wait(300);
    check(/All set/.test(await text("#parent")), "PIN saved and setup reaches the last step");
    check(await page.locator('[data-s="customize"]').count() === 1, "setup offers Set up my routines");
    await page.click('[data-s="customize"]'); await wait(500);
    check(/Edit steps and order/.test(await text("#parent")) && /Build a new routine/.test(await text("#parent")), "Set up my routines opens the routine list straight from setup");
    await clickP("exit"); await wait(500);

    // ---------- 2. home ----------
    check((await text("#hTitle")) === "Good morning, Kai!", "home greets the child by nickname");
    check(await gear("#homeHero") === 0, "hero starts with no gear on a new morning");
    await shot("03-home");
    const saved = await idbGet("app");
    check(saved && saved.setupDone && saved.child.name === "Kai" && saved.pin && saved.pin.hash && !("1234" in saved.pin), "settings saved with a hashed PIN only");

    // ---------- 3. grown-up corner behind the PIN ----------
    check(/Grown-ups/.test(await text('[data-act="grownup"]')), "the Grown-ups button is labeled on the home screen");
    await openGrownups(); await wait(300);
    check(/Grown-ups only/.test(await text("#modal")), "tapping Grown-ups opens the PIN keypad");
    await typePin("0000"); await wait(400);
    check(/did not match/.test(await text("#modal")), "wrong PIN is refused");
    await typePin("1234"); await wait(500);
    check(await page.locator("#parent").isVisible() && /Today/.test(await text("#parent .tabs")), "correct PIN opens the grown-up corner");
    await shot("04-parent-today");

    // today override to the school routine (the test may run on a weekend)
    check(await page.locator('#parent [data-p="edit"]').count() === 1, "Today has an Edit this routine button");
    await page.selectOption('#parent [data-p="override"]', "r-school"); await wait(400);
    check(/School mornings/.test(await text("#parent .p-card")), "today's routine can be switched to School mornings");

    // ---------- 4. routine editor ----------
    await tabTo("routines");
    await shot("05-parent-routines");
    await page.click('#parent [data-p="edit"][data-id="r-school"]'); await wait(250);
    const titles = () => page.$$eval("#mEdit [data-e=mtitle]", (els) => els.map((e) => e.value));
    check((await titles()).join(",") === "Underwear on,Shirt on,Pants on,Socks on,Shoes on,Brush teeth,Coat on", "school routine keeps the original seven steps in order");
    await clickP("madd"); await wait(250);
    await page.click('#modal [data-ic="hands"]'); await wait(250);
    let t = await titles();
    check(t.length === 8 && t[7] === "Wash hands", "add a mission from the illustrated picker");
    await page.click('#parent [data-p="up"][data-i="7"]'); await wait(200);
    t = await titles();
    check(t[6] === "Wash hands" && t[7] === "Coat on", "move a mission up with the arrow button");
    // drag the first mission below the second with the handle
    await page.locator("#mEdit li >> nth=0").evaluate((e) => e.scrollIntoView({ block: "center" })); await wait(150);
    const h0 = await page.locator("#mEdit li >> nth=0 >> [data-drag]").boundingBox();
    const li2 = await page.locator("#mEdit li >> nth=1").boundingBox();
    await page.mouse.move(h0.x + h0.width / 2, h0.y + h0.height / 2); await page.mouse.down();
    await page.mouse.move(h0.x + h0.width / 2, li2.y + li2.height * 0.8, { steps: 8 }); await page.mouse.up(); await wait(250);
    t = await titles();
    check(t[0] === "Shirt on" && t[1] === "Underwear on", "drag and drop reorders missions");
    await page.fill('#mEdit li >> nth=6 >> [data-e=mtitle]', "Scrub hands");
    await page.click('#parent [data-p="mdel"][data-i="6"]'); await wait(200);
    t = await titles();
    check(t.length === 7 && !t.includes("Scrub hands"), "remove a mission");
    await page.fill("[data-e=name]", ""); await clickP("rsave"); await wait(200);
    check(/needs? a name|Give the routine a name/.test(await text("#rErr")), "a routine without a name is not saved");
    await page.fill("[data-e=name]", "School mornings");
    await page.fill('#mEdit li >> nth=1 >> [data-e=mtitle]', "Underwear");
    await page.selectOption('#mEdit li >> nth=1 >> [data-e=mmin]', "1");
    await shot("06-parent-routine-editor");
    await clickP("rsave"); await wait(400);
    check(/Routine saved/.test(await text("#toast")), "routine saved");
    await page.click('#parent [data-p="edit"][data-id="r-school"]'); await wait(250);
    t = await titles();
    check(t.join(",") === "Shirt on,Underwear,Pants on,Socks on,Shoes on,Brush teeth,Coat on", "saved order and renamed mission persist in the editor");
    await clickP("rcancel"); await wait(200);

    // ---------- 5. voice studio ----------
    await tabTo("voice");
    check(/record right here/.test(await text("#parent")), "voice studio offers in-page recording where the microphone is allowed");
    await shot("07-parent-voice");
    // record a greeting in the page (fake microphone)
    await page.click('#parent [data-p="addclip"][data-cat="greeting"]'); await wait(200);
    await page.fill("#cfL", "Test hello");
    await page.click("#cfRec"); await wait(1600); await page.click("#cfRec");
    await page.waitForSelector("#cfSave:not([disabled])", { timeout: 6000 }).catch(() => {});
    check(!(await page.locator("#cfSave").isDisabled()), "an in-page recording can be made and is ready to save");
    await page.click("#cfPlay"); await wait(300);
    check(!(await text("#cfErr")), "the new recording previews");
    await page.click("#cfSave"); await wait(800);
    check(/Recording saved/.test(await text("#toast")), "in-page recording saved");
    let keys = await idbKeys();
    const greet = (await idbGet("app")).clips.find((c) => c.label === "Test hello");
    check(greet && keys.some((k) => k.startsWith("clip-" + greet.id + "-")), "recording bytes stored privately in the app's own storage");
    // replace it with a file (the path used inside Claude, where the microphone is blocked)
    await page.click(`#parent [data-p="replaceclip"][data-id="${greet.id}"]`); await wait(200);
    await page.setInputFiles("#cfF", path.join(AUDIO, "gold.mp3"));
    await page.waitForSelector("#cfSave:not([disabled])", { timeout: 6000 }).catch(() => {});
    check(/seconds/.test(await text("#cfInfo")), "a chosen audio file is measured before saving");
    await page.click("#cfSave"); await wait(800);
    const greet2 = (await idbGet("app")).clips.find((c) => c.id === greet.id);
    check(greet2 && /mpeg|mp3/.test(greet2.type), "replace swaps the recording for the uploaded file");
    // add an encouragement clip from a file, then delete it
    await page.click('#parent [data-p="addclip"][data-cat="encourage"]'); await wait(200);
    await page.fill("#cfL", "Cheer");
    await page.setInputFiles("#cfF", path.join(AUDIO, "silver.mp3"));
    await page.waitForSelector("#cfSave:not([disabled])", { timeout: 6000 }).catch(() => {});
    await page.click("#cfSave"); await wait(800);
    const cheer = (await idbGet("app")).clips.find((c) => c.label === "Cheer");
    check(!!cheer, "encouragement clip added from a file");
    await page.click(`#parent [data-p="playclip"][data-id="${cheer.id}"]`); await wait(400);
    check(!/could not play/.test(await text("#toast")), "a saved recording plays from the list");
    await page.click(`#parent [data-p="delclip"][data-id="${cheer.id}"]`); await wait(200); await confirmYes(); await wait(400);
    keys = await idbKeys();
    check(!(await idbGet("app")).clips.some((c) => c.id === cheer.id) && !keys.some((k) => k.startsWith("clip-" + cheer.id)), "deleting a recording removes it and its stored bytes");
    // switch a built-in clip off and on, remove and restore one
    await page.uncheck('#parent [data-p="clipon"][data-id="orig-coat"]'); await wait(400);
    check((await idbGet("app")).clips.find((c) => c.id === "orig-coat").enabled === false, "a recording can be switched off");
    await page.check('#parent [data-p="clipon"][data-id="orig-coat"]'); await wait(400);
    await page.click('#parent [data-p="delclip"][data-id="orig-socks"]'); await wait(200); await confirmYes(); await wait(300);
    check(await page.locator('#parent [data-p="restore"]').count() === 1, "removing an original clip offers restore");
    await clickP("restore"); await wait(300);
    check(!(await idbGet("app")).clips.find((c) => c.id === "orig-socks").hidden, "original clips restore");
    // a too-short or broken file is refused
    await page.click('#parent [data-p="addclip"][data-cat="halfway"]'); await wait(200);
    await page.setInputFiles("#cfF", { name: "broken.mp3", mimeType: "audio/mpeg", buffer: Buffer.from("not audio at all") });
    await wait(800);
    check(/could not play|empty/.test(await text("#cfErr")) && await page.locator("#cfSave").isDisabled(), "a file that is not audio is refused");
    await page.click("#cfCancel"); await wait(200);

    // ---------- 6. hero and settings ----------
    await tabTo("hero");
    await shot("08-parent-hero");
    await page.click('[data-look="cape"] >> nth=1'); await clickP("herosave"); await wait(300);
    check(/Hero saved/.test(await text("#toast")), "hero look saved");
    await tabTo("settings");
    await shot("09-parent-settings");
    await page.selectOption('#parent [data-k="rate"]', "0.85"); await wait(300);
    check((await idbGet("app")).prefs.rate === 0.85, "voice speed preference saved");

    // ---------- 6b. buddy and grown-up rewards (Phase 2) ----------
    await tabTo("hero");
    await clickP("bkind", '[data-k="kitty"]'); await wait(300);
    await page.fill("#bName", "Mo"); await clickP("buddysave"); await wait(300);
    let st = await idbGet("app");
    check(st.companion.kind === "kitty" && st.companion.name === "Mo", "the grown-up can choose and name the buddy");
    await tabTo("rewards");
    check(/No rewards yet/.test(await text("#parent")) && /0 of 12 badges/.test(await text("#parent")), "the Rewards tab starts empty, with the badge list");
    await clickP("radd"); await wait(300);
    await page.click('#modal [data-rw="save"]'); await wait(200);
    check(/short name/.test(await text("#rwErr")), "a reward needs a name");
    await page.fill("#rwName", "Park trip"); await page.click('#modal [data-ri="park"]'); await page.selectOption("#rwGoal", "1");
    await page.click('#modal [data-rw="save"]'); await wait(400);
    await clickP("radd"); await wait(300);
    await page.fill("#rwName", "Movie night"); await page.click('#modal [data-ri="movie"]'); await page.selectOption("#rwGoal", "5");
    await page.click('#modal [data-rw="save"]'); await wait(400);
    st = await idbGet("app");
    check(st.rewards.length === 2 && st.rewards[0].name === "Park trip" && st.rewards[0].goal === 1 && st.rewards[1].icon === "movie", "grown-up rewards are added with a picture and a goal");
    await clickP("redit", `[data-id="${st.rewards[1].id}"]`); await wait(300);
    await page.fill("#rwName", "Family movie night"); await page.click('#modal [data-rw="save"]'); await wait(400);
    check((await idbGet("app")).rewards[1].name === "Family movie night", "a reward can be edited");
    await shot("09b-parent-rewards");
    await clickP("exit"); await wait(400);

    // ---------- 7. a full morning ----------
    check(/School mornings/.test(await text(".routine-pick")), "home shows today's chosen routine");
    await page.click('[data-act="pickroutine"]'); await wait(300);
    check(await page.locator('#overlay [data-act="setroutine"]').count() === 2, "the child can see every routine from the home screen");
    await shot("09b-routine-picker");
    await page.click('#overlay [data-act="setroutine"][data-id="r-weekend"]'); await wait(400);
    check(/Weekend mornings/.test(await text(".routine-pick")) && await page.locator(".mini-path li").count() === 5, "choosing a routine on the home screen switches to it");
    await page.click('[data-act="pickroutine"]'); await wait(300);
    await page.click('#overlay [data-act="setroutine"][data-id="r-school"]'); await wait(400);
    check(/School mornings/.test(await text(".routine-pick")), "switching back works");
    await clearVoiceLog();
    await page.click('[data-act="start"]'); await wait(600);
    check((await text("#mTitle")) === "Shirt on", "first mission is shown on its own");
    check(await page.locator('.m-hero .buddy-spot svg[data-kind="kitty"]').count() === 1, "the chosen buddy joins the mission screen");
    check(await page.locator(".timer.sunrise").count() === 1, "gentle sunrise timer is visible");
    await page.waitForFunction(() => (window.__mmVoiceLog || []).some((x) => x.cat === "instruction"), null, { timeout: 15000 }).catch(() => {});
    let log = await voiceLog();
    check(log[0] && log[0].cat === "greeting" && log[0].by === "clip", "the parent's greeting recording plays first");
    check(log.some((x) => x.cat === "instruction"), "mission instruction is spoken");
    await shot("10-mission-1");
    await clearVoiceLog(); await page.click('[data-act="replay"]'); await wait(300);
    check((await voiceLog()).some((x) => x.cat === "instruction"), "Hear again replays the instruction");
    await page.click('[data-act="help"]'); await wait(300);
    check(/Need help with shirt on/.test(await text("#overlay")), "help explains the mission and points to a grown-up");
    await shot("11-help");
    await page.click('[data-act="closehelp"]'); await wait(200);
    await page.click('[data-act="pause"]'); await wait(300);
    check(/Missions paused/.test(await text("#overlay")), "pause works");
    await shot("12-paused");
    await page.click('[data-act="resume"]'); await wait(300);
    check((await text("#mTitle")) === "Shirt on", "resume returns to the same mission");

    // done, then undo
    await page.click('[data-act="done"]'); await wait(400);
    check(/Mission complete/.test(await text("#celebrate")), "Done shows a celebration");
    check(await gear("#mHero") === 1, "first mission equips the first gear piece");
    await shot("13-celebrate");
    await page.click('[data-act="undo"]'); await wait(400);
    check((await text("#mTitle")) === "Shirt on" && await gear("#mHero") === 0, "Oops undoes the last mission");
    await wait(1000);

    const gearSeen = [];
    const doneAndNext = async (expectTitle) => {
      await page.click('[data-act="done"]'); await wait(300);
      gearSeen.push(await gear("#mHero"));
      if (expectTitle) await page.waitForFunction((t) => { const h = document.querySelector("#mTitle"); return h && h.textContent === t; }, expectTitle, { timeout: 15000 }).catch(() => {});
    };
    await page.dblclick('[data-act="done"]'); await wait(300);
    gearSeen.push(await gear("#mHero"));
    await page.waitForFunction(() => document.querySelector("#mTitle") && document.querySelector("#mTitle").textContent === "Underwear", null, { timeout: 15000 }).catch(() => {});
    const runAfterDouble = await idbGet("run");
    check(runAfterDouble && runAfterDouble.done.length === 1, "a double tap on Done counts once");
    check(await page.locator(".m-icon .ring").count() === 1, "a mission with a ring timer shows its ring");
    await doneAndNext("Pants on");
    await clearVoiceLog();
    await doneAndNext("Socks on");

    // refresh mid-routine and carry on
    await page.reload(); await wait(1200);
    check(/Keep going/.test(await text('[data-act="start"]')), "after a refresh the routine offers Keep going");
    check(await page.locator(".mini-path li.done").count() === 3, "progress survives a refresh");
    await page.click('[data-act="start"]'); await wait(500);
    check((await text("#mTitle")) === "Socks on", "Keep going resumes at the right mission");
    await doneAndNext("Shoes on");
    await doneAndNext("Brush teeth");
    await doneAndNext("Coat on");
    log = await voiceLog();
    check(log.some((x) => x.cat === "halfway"), "halfway celebration is spoken");
    check(log.some((x) => x.cat === "lastone" && x.by === "clip"), "the original 'one more' clip plays before the last mission");
    check(log.some((x) => x.cat === "praise" && x.by === "clip"), "the original per-mission praise clips play");
    check(JSON.stringify(gearSeen) === JSON.stringify([1, 2, 3, 3, 4, 4]), `gear builds up mission by mission (${gearSeen.join(",")})`);
    await shot("14-last-mission");
    await page.click('[data-act="done"]'); await wait(800);
    check(/All missions complete/.test(await text("#fTitle")), "the last mission opens the finale");
    check(await gear("#fHero") === 5, "the hero is fully powered up at the end");
    await shot("15-finale");
    await clearVoiceLog();
    await page.click('[data-act="openchest"]'); await wait(1200);
    check(await page.locator("#prize").isVisible() && /7 power stars today/.test(await text("#prize")), "the treasure chest opens with the day's stars");
    const newsText = await text(".news");
    check(/Star cape/.test(newsText) && /Fully powered/.test(newsText) && /First mission/.test(newsText), `the chest shows the new closet item and badges (${newsText.replace(/\s+/g, " ").slice(0, 90)})`);
    check(/Park trip/.test(newsText) && /Ask a grown-up/.test(newsText) && !/movie/i.test(newsText), "a grown-up reward that is now ready appears in the chest");
    await wait(2500);
    check((await voiceLog()).some((x) => x.cat === "final" && x.by === "clip"), "a final celebration recording plays");
    await shot("16-chest-open");
    await page.click('[data-act="home"]'); await wait(400);
    check(/Missions complete/.test(await text("#hTitle")) && await page.locator('[data-act="chest"]').count() === 1 && await page.locator('[data-act="again"]').count() === 1, "home shows the morning is done, with Play again and the chest to revisit");
    check(/7/.test(await text(".stars-chip b")), "power stars are added to the collection");
    check(/1/.test(await text(".treasure-btn .dot")), "My treasures shows that one reward is ready");
    await shot("17-home-done");

    // ---------- 7b. the treasure room (Phase 2) ----------
    await page.click('[data-act="treasures"]'); await wait(500);
    check(/My treasures/.test(await text("#trT")), "My treasures opens from the home screen");
    check(await page.locator(".t-reward.ready").count() === 1 && await page.locator(".t-reward:not(.ready)").count() === 1, "the treasure room shows one ready reward and one in progress");
    check(await page.locator('.t-item:not(.locked)[data-id="cape-stars"]').count() === 1 && await page.locator(".t-item.locked").count() === 10, "one closet item is unlocked and the rest show how far away they are");
    await clearVoiceLog();
    await page.click('.t-item.locked[data-id="pet-scarf"]'); await wait(400);
    check((await voiceLog()).some((x) => x.cat === "_none"), "tapping a locked item says how many more mornings it needs");
    await page.click('.t-item[data-id="cape-stars"]'); await wait(500);
    check(await page.locator('#tHero[data-cape="stars"]').count() === 1, "the child can put on the star cape");
    st = await idbGet("app");
    check(st.outfit.cape === "stars" && st.progress.badges.style, "wearing a closet item is saved and earns the Hero style badge");
    check(await page.locator(".t-badge.got").count() === 3, "three badges are shown as earned");
    await page.click('[data-act="tr-kind"][data-kind="robot"]'); await wait(400);
    check(await page.locator('#tBuddy[data-kind="robot"]').count() === 1 && (await idbGet("app")).companion.kind === "robot", "the child can change the buddy");
    await page.click('[data-act="tr-color"] >> nth=2'); await wait(300);
    await shot("17b-treasures");
    await page.click('[data-act="home"]'); await wait(400);
    check(await page.locator('#homeHero[data-cape="stars"]').count() === 1 && await page.locator('#homeBuddy[data-kind="robot"]').count() === 1, "the home screen shows the new cape and buddy");
    await clearVoiceLog();
    await page.click('.home [data-act="buddy"]'); await wait(400);
    check((await voiceLog()).some((x) => x.cat === "_none"), "tapping the buddy makes it talk");
    await page.reload(); await wait(1200);
    check(/Missions complete/.test(await text("#hTitle")), "the finished morning survives a refresh");

    // ---------- 8. history, export and delete ----------
    await openGrownups(); await wait(300); await typePin("1234"); await wait(600);
    await wait(500);
    check(/School mornings/.test(await text("#hist")) && /average/.test(await text("#hist")), "history shows the completed morning and an average");
    check(/Finished at/.test(await text("#parent")), "today's status shows the finish time");
    await shot("18-parent-history");
    // play again after a finished morning
    await clickP("exit"); await wait(400);
    await page.click('[data-act="again"]'); await wait(600);
    check((await text("#mTitle")) === "Shirt on" && await gear("#mHero") === 0, "Play again starts a fresh run at the first mission");
    for (const next of ["Underwear", "Pants on", "Socks on", "Shoes on", "Brush teeth", "Coat on", null]) {
      await page.click('[data-act="done"]'); await wait(300);
      if (next) await page.waitForFunction((t) => { const h = document.querySelector("#mTitle"); return h && h.textContent === t; }, next, { timeout: 15000 }).catch(() => {});
    }
    await wait(600);
    await page.click('[data-act="openchest"]'); await wait(800);
    st = await idbGet("app");
    check(/Practice run/.test(await text("#prize")) && st.stats.stars === 7 && st.stats.routines === 1 && st.rewards[1].progress === 1, "playing again on the same day is a practice run: no extra stars or reward progress");
    await shot("17c-practice-run");
    await page.click('[data-act="home"]'); await wait(400);
    await page.click('[data-act="again"]'); await wait(600);
    await page.click('[data-act="done"]'); await wait(600);
    await page.click('[data-act="pause"]'); await wait(300); await page.click('[data-act="tohome"]'); await wait(400);
    // the next day starts fresh on its own
    await page.evaluate(() => new Promise((res) => {
      const r = indexedDB.open("morning-mission", 1);
      r.onsuccess = () => { const st = r.result.transaction("docs", "readwrite").objectStore("docs"); const q = st.get("run");
        q.onsuccess = () => { const run = q.result; run.date = "2000-01-01"; st.put(run, "run").onsuccess = () => { r.result.close(); res(); }; }; };
    }));
    await page.reload(); await wait(1200);
    check(/Start missions/.test(await text('[data-act="start"]')) && await page.locator(".mini-path li.done").count() === 0, "a new day starts with fresh missions");
    await openGrownups(); await wait(300); await typePin("1234"); await wait(600);
    // grown-up reward handed over, treasures switched off, then started over
    await tabTo("rewards");
    st = await idbGet("app");
    await clickP("rgiven", `[data-id="${st.rewards[0].id}"]`); await wait(400);
    st = await idbGet("app");
    check(st.rewards[0].ready === false && st.rewards[0].progress === 0 && st.rewards[0].given === 1, "Mark as given hands the reward over and starts it again");
    check(/Earned/.test(await text("#parent .bd-list")), "the grown-up sees which badges were earned and when");
    await page.uncheck('#parent [data-p="pref"][data-k="treasures"]'); await wait(400);
    await clickP("exit"); await wait(400);
    check(await page.locator('[data-act="treasures"]').count() === 0, "switching treasures off hides My treasures from the child");
    await openGrownups(); await wait(300); await typePin("1234"); await wait(600);
    await tabTo("rewards");
    await page.check('#parent [data-p="pref"][data-k="treasures"]'); await wait(300);
    await clickP("treset"); await wait(200); await confirmYes(); await wait(400);
    st = await idbGet("app");
    check(st.stats.stars === 0 && Object.keys(st.progress.badges).length === 0 && st.outfit.cape === "plain" && st.rewards.length === 2, "Start treasures over clears stars, badges and outfit but keeps rewards");
    await tabTo("settings");
    await page.check("#exAudio");
    const dl = page.waitForEvent("download", { timeout: 8000 }).catch(() => null);
    await clickP("export");
    const d = await dl;
    let exp = null;
    if (d) { const p = await d.path(); exp = JSON.parse(fs.readFileSync(p, "utf8")); }
    check(exp && exp.history.length === 2 && !exp.settings.pin && exp.recordings && Object.keys(exp.recordings).length === 1, "export downloads history, settings without the PIN, and the parent's recording");
    await clickP("wipe"); await wait(200);
    await page.fill("#wipeT", "nope"); await page.click('#modal [data-w="yes"]'); await wait(200);
    check(await page.locator("#modal").isVisible(), "delete needs the word DELETE");
    await page.fill("#wipeT", "DELETE"); await page.click('#modal [data-w="yes"]'); await wait(1200);
    check(/Welcome to Morning Mission/.test(await text("#parent")), "after deleting, setup starts again");
    keys = await idbKeys();
    check(keys.length === 0, `no stored data is left (${keys.length} items)`);
    await page.reload(); await wait(1200);
    check(/Welcome to Morning Mission/.test(await text("#parent")), "after a reload the app is still fresh");
  } catch (e) {
    check(false, "test stopped: " + e.message.split("\n")[0]);
    await shot("zz-stopped").catch(() => {});
  }
  check(errors.length === 0, `no page errors${errors.length ? ": " + errors.slice(0, 5).join(" | ") : ""}`);
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${PRESET}: ${results.length - failed.length} passed, ${failed.length} failed`);
  fs.writeFileSync(path.join(OUT, `${PRESET}-results.json`), JSON.stringify({ preset: PRESET, size: SIZES[PRESET], results }, null, 2));
  await browser.close();
  process.exit(failed.length ? 1 : 0);
})();
