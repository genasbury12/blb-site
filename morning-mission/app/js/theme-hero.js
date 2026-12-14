// Superhero Headquarters theme. Original characters and art only: no existing heroes, logos or emblems.
// A theme supplies: words, spoken lines, gear (visible progress), a scene, a character and a sound palette.

const N = "#1F1A4A";

export const HERO_LOOK_OPTIONS = {
  suit: ["#3F6BFF", "#E5484D", "#1FA971", "#8A5CFF", "#FF8A1F", "#E04FA5", "#14B8C4"],
  cape: ["#E5484D", "#FFC93C", "#3F6BFF", "#8A5CFF", "#1FA971", "#FF8FB1", "#1F1A4A"],
  skin: ["#FFE0C7", "#F5C9A4", "#E3A97F", "#C68654", "#9A6238", "#6B4226"],
  hair: ["#2B1D14", "#5A3A22", "#A0612B", "#E8B04B", "#C8452C", "#1F1A4A"],
  hairStyle: ["short", "spiky", "curly", "long", "puffs"],
};

export const DEFAULT_LOOK = { suit: "#8A5CFF", cape: "#FFC93C", skin: "#F5C9A4", hair: "#5A3A22", hairStyle: "short" };

export const GEAR = [
  { key: "armor", name: "Hero armor", say: "You got your hero armor!" },
  { key: "suit", name: "Power suit", say: "Your power suit is glowing!" },
  { key: "speed", name: "Super speed", say: "Super speed unlocked!" },
  { key: "shield", name: "Lightning shield", say: "You got the lightning shield!" },
  { key: "boots", name: "Rocket boots", say: "Rocket boots! Ready to fly!" },
];

function hairBack(style, c) {
  if (style === "long") return `<path d="M84 128 Q78 210 104 236 L196 236 Q222 210 216 128 Z" fill="${c}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>`;
  if (style === "puffs") return `<circle cx="80" cy="92" r="30" fill="${c}" stroke="${N}" stroke-width="5"/><circle cx="220" cy="92" r="30" fill="${c}" stroke="${N}" stroke-width="5"/>`;
  return "";
}
function hairFront(style, c) {
  const st = `fill="${c}" stroke="${N}" stroke-width="5" stroke-linejoin="round"`;
  switch (style) {
    case "spiky": return `<path d="M84 124 L88 88 L100 98 L106 66 L124 86 L138 58 L152 82 L168 56 L178 84 L198 68 L196 98 L214 92 L216 124 Q186 100 150 102 Q114 100 84 124 Z" ${st}/>`;
    case "curly": return `<g ${st}>${[[92,104],[104,82],[124,68],[150,62],[176,68],[196,82],[208,104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20"/>`).join("")}</g><path d="M90 112 Q150 92 210 112" fill="none" stroke="${c}" stroke-width="16"/>`;
    case "long": return `<path d="M84 128 Q86 66 150 64 Q214 66 216 128 Q196 104 168 100 Q156 112 132 104 Q104 104 84 128 Z" ${st}/>`;
    case "puffs": return `<path d="M88 116 Q94 68 150 66 Q206 68 212 116 Q182 98 150 98 Q118 98 88 116 Z" ${st}/><path d="M78 88 h4 M218 88 h4" stroke="#FFC93C" stroke-width="8" stroke-linecap="round"/>`;
    default: return `<path d="M86 122 Q88 66 150 64 Q212 66 214 122 Q196 100 170 98 Q160 110 140 104 Q108 98 86 122 Z" ${st}/>`;
  }
}

const starPath = (cx, cy, r) => {
  let d = "";
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1); }
  return d + "Z";
};
const CAPE_D = "M108 196 Q150 186 192 196 L238 372 Q150 396 62 372 Z";

// Cape patterns from the hero closet, drawn inside the cape's outline.
function capePattern(style) {
  switch (style) {
    case "stars": return [[112, 250, 13], [172, 228, 11], [142, 300, 15], [204, 318, 12], [96, 344, 12], [162, 356, 10], [214, 268, 9]]
      .map(([x, y, r]) => `<path d="${starPath(x, y, r)}" fill="#FFF6CF" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>`).join("");
    case "stripes": return [72, 112, 152, 192, 232].map((x) => `<rect x="${x - 10}" y="180" width="20" height="220" fill="#FFFFFF" opacity=".42"/>`).join("");
    case "comet": return `<path d="M188 236 Q140 270 84 348" fill="none" stroke="#FFF6CF" stroke-width="22" stroke-linecap="round" opacity=".8"/><path d="M188 236 Q150 276 110 330" fill="none" stroke="#FFD23F" stroke-width="10" stroke-linecap="round"/><circle cx="190" cy="234" r="18" fill="#FFD23F" stroke="${N}" stroke-width="4"/>`;
    case "rainbow": return ["#FF5A5F", "#FF9F1C", "#FFD23F", "#2EC4B6", "#3F6BFF", "#8A5CFF"].map((c, i) => `<path d="M40 ${404 - i * 14} Q150 ${300 - i * 14} 260 ${404 - i * 14}" fill="none" stroke="${c}" stroke-width="14"/>`).join("");
    default: return "";
  }
}
// Headgear from the hero closet.
function headgear(style) {
  switch (style) {
    case "headband": return `<path d="M86 112 Q150 82 214 112" fill="none" stroke="${N}" stroke-width="17" stroke-linecap="round"/><path d="M86 112 Q150 82 214 112" fill="none" stroke="#FF6B8A" stroke-width="10" stroke-linecap="round"/><path d="${starPath(150, 94, 13)}" fill="#FFD23F" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>`;
    case "wings": { const w = `<path d="M84 112 Q56 70 30 86 Q44 92 40 102 Q54 100 56 112 Q70 104 84 112 Z" fill="#FFFFFF" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M46 96 Q60 98 72 106" fill="none" stroke="#B9C4E6" stroke-width="4" stroke-linecap="round"/>`;
      return `${w}<g transform="translate(300 0) scale(-1 1)">${w}</g>`; }
    case "crown": return `<path d="M108 76 L114 36 L132 56 L150 26 L168 56 L186 36 L192 76 Z" fill="#FFD23F" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><circle cx="150" cy="60" r="7" fill="#FF6B8A" stroke="${N}" stroke-width="3"/><circle cx="126" cy="64" r="5" fill="#3FA9FF" stroke="${N}" stroke-width="3"/><circle cx="174" cy="64" r="5" fill="#3FA9FF" stroke="${N}" stroke-width="3"/>`;
    default: return "";
  }
}
// Small pictures of closet items, for the collection and the treasure chest.
export function capeIcon(style, color = "#8A5CFF") {
  return `<svg viewBox="40 170 220 240" aria-hidden="true"><defs><clipPath id="ci-${style}"><path d="${CAPE_D}"/></clipPath></defs><path d="${CAPE_D}" fill="${color}"/><g clip-path="url(#ci-${style})">${capePattern(style)}</g><path d="${CAPE_D}" fill="none" stroke="${N}" stroke-width="7" stroke-linejoin="round"/></svg>`;
}
export function headIcon(style, look = DEFAULT_LOOK) {
  return `<svg viewBox="20 16 260 200" aria-hidden="true"><circle cx="150" cy="132" r="68" fill="${look.skin}" stroke="${N}" stroke-width="5"/><path d="M90 124 Q150 106 210 124 Q214 150 186 152 Q166 152 150 142 Q134 152 114 152 Q86 150 90 124 Z" fill="${look.cape}" stroke="${N}" stroke-width="5"/>${headgear(style)}</svg>`;
}

// The character. Every gear layer is present; setGear() turns layers on with an animation.
export function heroSvg(look = DEFAULT_LOOK, id = "hero") {
  const L = { ...DEFAULT_LOOK, ...look };
  return `<svg class="hero" id="${id}" viewBox="0 0 300 420" role="img" aria-label="Your hero" data-cape="${L.capeStyle || "plain"}" data-head="${L.head || "none"}">
  <defs>
    <clipPath id="${id}-cc"><path d="${CAPE_D}"/></clipPath>
    <linearGradient id="${id}-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE38A"/><stop offset="1" stop-color="#F2A81D"/></linearGradient>
    <linearGradient id="${id}-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F7FF"/><stop offset="1" stop-color="#9AA6C8"/></linearGradient>
    <radialGradient id="${id}-glow"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".55" stop-color="#FFD23F" stop-opacity=".7"/><stop offset="1" stop-color="#FFD23F" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}-flame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".45" stop-color="#FFB020"/><stop offset="1" stop-color="#FF4D2E" stop-opacity="0"/></linearGradient>
  </defs>
  <ellipse class="h-shadow" cx="150" cy="404" rx="84" ry="11" fill="#000" opacity=".22"/>
  <g class="h-body">
    <g class="gear g-boots-fire" data-gear="boots">
      <path class="flame" d="M114 384 q16 46 32 0 z" fill="url(#${id}-flame)"/>
      <path class="flame f2" d="M154 384 q16 46 32 0 z" fill="url(#${id}-flame)"/>
    </g>
    <g class="h-cape"><path d="${CAPE_D}" fill="${L.cape}"/><g clip-path="url(#${id}-cc)">${capePattern(L.capeStyle)}</g><path d="${CAPE_D}" fill="none" stroke="${N}" stroke-width="5" stroke-linejoin="round"/><path d="M84 360 Q150 380 216 360" fill="none" stroke="#0002" stroke-width="6"/></g>
    <g class="gear g-speed-lines" data-gear="speed">
      <path d="M40 250 h-34 M50 286 h-44 M44 322 h-30" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".85"/>
      <path d="M260 268 h30 M252 304 h40" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".6"/>
    </g>
    ${hairBack(L.hairStyle, L.hair)}
    <rect x="118" y="276" width="30" height="96" rx="13" fill="${L.suit}" stroke="${N}" stroke-width="5"/>
    <rect x="152" y="276" width="30" height="96" rx="13" fill="${L.suit}" stroke="${N}" stroke-width="5"/>
    <g class="gear g-speed" data-gear="speed">
      <path d="M128 290 l10 14 -8 4 12 18 -6 3 10 16" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M162 290 l10 14 -8 4 12 18 -6 3 10 16" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
    </g>
    <ellipse cx="131" cy="378" rx="23" ry="13" fill="#2B2A5C" stroke="${N}" stroke-width="5"/>
    <ellipse cx="169" cy="378" rx="23" ry="13" fill="#2B2A5C" stroke="${N}" stroke-width="5"/>
    <g class="gear g-boots" data-gear="boots">
      <path d="M108 386 q-2 -34 12 -46 h24 q10 10 10 30 v16 z" fill="url(#${id}-steel)" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M192 386 q2 -34 -12 -46 h-24 q-10 10 -10 30 v16 z" fill="url(#${id}-steel)" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M112 352 h36 M188 352 h-36" stroke="#E5484D" stroke-width="6"/>
      <path d="M108 360 l-14 14 14 4 z M192 360 l14 14 -14 4 z" fill="#E5484D" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
    </g>
    <path d="M108 212 Q82 236 78 280 M192 212 Q218 236 222 280" fill="none" stroke="${N}" stroke-width="36" stroke-linecap="round"/>
    <path d="M108 212 Q82 236 78 280 M192 212 Q218 236 222 280" fill="none" stroke="${L.suit}" stroke-width="26" stroke-linecap="round"/>
    <rect x="100" y="190" width="100" height="104" rx="36" fill="${L.suit}" stroke="${N}" stroke-width="5"/>
    <circle class="h-hand" cx="78" cy="284" r="15" fill="${L.skin}" stroke="${N}" stroke-width="5"/>
    <circle class="h-hand" cx="222" cy="284" r="15" fill="${L.skin}" stroke="${N}" stroke-width="5"/>
    <g class="gear g-armor" data-gear="armor">
      <path d="M112 204 Q150 192 188 204 L184 252 Q150 270 116 252 Z" fill="url(#${id}-gold)" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M124 214 Q150 206 176 214" fill="none" stroke="#FFF6CF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="104" cy="210" r="17" fill="url(#${id}-gold)" stroke="${N}" stroke-width="5"/>
      <circle cx="196" cy="210" r="17" fill="url(#${id}-gold)" stroke="${N}" stroke-width="5"/>
    </g>
    <g class="gear g-suit" data-gear="suit">
      <circle cx="150" cy="232" r="34" fill="url(#${id}-glow)" class="pulse"/>
      <path d="M150 212 l6 13 14 2 -10 10 3 14 -13 -7 -13 7 3 -14 -10 -10 14 -2 z" fill="#FFFFFF" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="104" y="270" width="92" height="14" rx="6" fill="#FFC93C" stroke="${N}" stroke-width="4"/>
      <rect x="140" y="268" width="20" height="18" rx="4" fill="#FFFFFF" stroke="${N}" stroke-width="4"/>
      <circle cx="78" cy="284" r="16" fill="#FFFFFF" stroke="${N}" stroke-width="5"/>
      <circle cx="222" cy="284" r="16" fill="#FFFFFF" stroke="${N}" stroke-width="5"/>
    </g>
    <g class="gear g-shield" data-gear="shield">
      <path d="M36 240 h68 v32 q0 38 -34 58 q-34 -20 -34 -58 z" fill="url(#${id}-gold)" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M48 252 h44 v20 q0 26 -22 40 q-22 -14 -22 -40 z" fill="#14B8C4" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 256 l-16 24 h12 l-8 22 20 -28 h-12 z" fill="#FFFFFF" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M44 248 q10 -4 20 -4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    </g>
    <g class="h-head">
      <circle cx="150" cy="132" r="68" fill="${L.skin}" stroke="${N}" stroke-width="5"/>
      <circle cx="82" cy="140" r="12" fill="${L.skin}" stroke="${N}" stroke-width="5"/>
      <circle cx="218" cy="140" r="12" fill="${L.skin}" stroke="${N}" stroke-width="5"/>
      ${hairFront(L.hairStyle, L.hair)}
      <path d="M90 124 Q150 106 210 124 Q214 150 186 152 Q166 152 150 142 Q134 152 114 152 Q86 150 90 124 Z" fill="${L.cape}" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      ${headgear(L.head)}
      <g class="h-eyes">
        <ellipse cx="124" cy="132" rx="13" ry="15" fill="#fff" stroke="${N}" stroke-width="4"/>
        <ellipse cx="176" cy="132" rx="13" ry="15" fill="#fff" stroke="${N}" stroke-width="4"/>
        <circle cx="126" cy="135" r="7.5" fill="${N}"/><circle cx="178" cy="135" r="7.5" fill="${N}"/>
        <circle cx="129" cy="131" r="2.8" fill="#fff"/><circle cx="181" cy="131" r="2.8" fill="#fff"/>
      </g>
      <circle cx="108" cy="166" r="9" fill="#FF7A8A" opacity=".45"/><circle cx="192" cy="166" r="9" fill="#FF7A8A" opacity=".45"/>
      <path d="M130 166 Q150 186 170 166" fill="#7A2235" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M137 168 Q150 174 163 168" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
  </g>
</svg>`;
}

export function setGear(svgEl, count, animateNewest = false) {
  if (!svgEl) return;
  GEAR.forEach((g, i) => {
    svgEl.querySelectorAll(`[data-gear="${g.key}"]`).forEach((el) => {
      const on = i < count;
      el.classList.toggle("on", on);
      el.classList.toggle("pop", on && animateNewest && i === count - 1);
    });
  });
}

// Layered sunrise city with Hero HQ. The sun climbs with progress (0..1): the morning brightens as missions are done.
export function sceneSvg() {
  const stars = Array.from({ length: 26 }, (_, i) => {
    const x = (i * 613) % 1600, y = 30 + ((i * 271) % 330), r = 1.5 + (i % 3);
    return `<circle class="tw" style="animation-delay:${(i % 7) * 0.4}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
  }).join("");
  const building = (x, w, h, base, color, win) => {
    let s = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${color}"/>`;
    if (win) for (let yy = base - h + 22; yy < base - 20; yy += 34) for (let xx = x + 14; xx < x + w - 20; xx += 30)
      if ((xx * 7 + yy * 3) % 5 < 3) s += `<rect class="win" x="${xx}" y="${yy}" width="12" height="16" rx="2" fill="#FFE08A"/>`;
    return s;
  };
  const far = [[0,140,220],[130,90,300],[210,160,180],[360,110,260],[460,180,200],[700,120,240],[820,150,320],[960,100,210],[1050,170,280],[1210,120,200],[1320,160,300],[1470,130,230]]
    .map(([x, w, h]) => building(x, w, h, 760, "#6A57B8", false)).join("");
  const near = [[-20,170,200,1],[140,120,150,1],[920,140,180,1],[1050,200,240,1],[1240,150,170,1],[1380,240,220,1]]
    .map(([x, w, h]) => building(x, w, h, 840, "#3B2F86", true)).join("");
  return `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2D2674"/><stop offset=".45" stop-color="#7A5BD3"/><stop offset=".72" stop-color="#FF9F86"/><stop offset="1" stop-color="#FFD58C"/>
    </linearGradient>
    <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4FB4FF"/><stop offset=".6" stop-color="#9BDCFF"/><stop offset="1" stop-color="#FFE9B5"/>
    </linearGradient>
    <radialGradient id="sunglow"><stop offset="0" stop-color="#FFF3B8"/><stop offset=".35" stop-color="#FFD66B" stop-opacity=".8"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#sky)"/>
  <rect class="day" width="1600" height="1000" fill="url(#sky2)"/>
  <g class="stars">${stars}</g>
  <g class="sun"><circle cx="1240" cy="640" r="260" fill="url(#sunglow)"/><circle cx="1240" cy="640" r="96" fill="#FFE27A" stroke="#FFB347" stroke-width="10"/></g>
  <g class="cloud c1"><path d="M120 250 q0-50 60-50 q20-40 70-30 q50-20 80 30 q50 0 50 50z" fill="#fff" opacity=".85"/></g>
  <g class="cloud c2"><path d="M900 180 q0-40 50-40 q20-34 60-24 q40-16 66 24 q40 0 40 40z" fill="#fff" opacity=".75"/></g>
  <g class="cloud c3"><path d="M560 330 q0-34 42-34 q16-28 50-20 q34-14 56 20 q34 0 34 34z" fill="#fff" opacity=".6"/></g>
  <g>${far}</g>
  <g class="hq">
    <rect x="560" y="330" width="170" height="520" rx="10" fill="#4A3C9E" stroke="${N}" stroke-width="6"/>
    <path d="M540 340 h210 l-30 -60 h-150 z" fill="#5A4BB8" stroke="${N}" stroke-width="6" stroke-linejoin="round"/>
    <circle class="beacon" cx="645" cy="240" r="58" fill="#FFD23F" stroke="${N}" stroke-width="8"/>
    <path d="M645 206 l10 21 23 3 -17 16 4 23 -20 -11 -20 11 4 -23 -17 -16 23 -3 z" fill="#fff" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
    ${[400, 470, 540, 610, 680, 750].map((y) => `<rect class="win" x="590" y="${y}" width="40" height="34" rx="6" fill="#FFE08A"/><rect class="win" x="660" y="${y}" width="40" height="34" rx="6" fill="#FFE08A"/>`).join("")}
    <path d="M560 300 h-40 v20 h40 M730 300 h40 v20 h-40" fill="#5A4BB8" stroke="${N}" stroke-width="5"/>
  </g>
  <g>${near}</g>
  <path d="M0 860 Q800 820 1600 860 V1000 H0 Z" fill="#2A2266"/>
  <path d="M0 872 Q800 832 1600 872" fill="none" stroke="#FFD23F" stroke-width="6" opacity=".5"/>
</svg>`;
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const heroTheme = {
  id: "hero",
  name: "Superhero Headquarters",
  words: {
    home: "Hero HQ", mission: "Mission", missions: "Missions", star: "Power star", stars: "Power stars",
    start: "Start missions", done: "Done!", chest: "Hero treasure chest",
  },
  // Default spoken lines when the family has no recording for a moment. Plain, warm, short.
  lines: {
    greeting: ["Good morning, {name}! Hero HQ is ready for today's missions.", "Rise and shine, {name}! Your hero missions are waiting.", "Good morning, hero {name}! Let's power up for the day."],
    instruction: ["Mission {n}: {title}. Come back and press the big button when you are done.", "Next mission: {title}. You can do it!"],
    praise: ["Mission complete! You earned a power star!", "Super job, {name}!", "You did it all by yourself!", "Hero power! Great work!", "Wow, that was super!"],
    encourage: ["Your hero powers are growing.", "Heroes take one step at a time.", "I believe in you, {name}!", "You are strong and brave."],
    halfway: ["Halfway there, {name}! Your hero is powering up!", "Half of your missions are done. Keep going, hero!"],
    lastone: ["Just one more mission!", "Only one mission left, {name}!"],
    final: ["All missions complete! You are ready for the day, {name}!", "Hero HQ says thank you! You did every mission!"],
    help: ["That's okay. Ask a grown-up to help you with {title}.", "Heroes ask for help too. Find a grown-up to help with {title}."],
    paused: ["Missions are paused. Take your time."],
  },
  line(kind, vars = {}) {
    const t = pick(this.lines[kind] || [""]);
    return t.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? "")).replace(/\s+([,!.])/g, "$1").replace(/,\s*!/g, "!").trim();
  },
  gear: GEAR,
  // Hero closet: cosmetic items unlocked by finished mornings (counted once per routine per day). Never lost.
  unlocks: [
    { id: "cape-stars", slot: "cape", value: "stars", name: "Star cape", at: 1 },
    { id: "pet-scarf", slot: "pet", value: "scarf", name: "Buddy scarf", at: 2 },
    { id: "head-band", slot: "head", value: "headband", name: "Hero headband", at: 3 },
    { id: "cape-stripes", slot: "cape", value: "stripes", name: "Stripe cape", at: 5 },
    { id: "pet-party", slot: "pet", value: "partyhat", name: "Buddy party hat", at: 7 },
    { id: "head-wings", slot: "head", value: "wings", name: "Hero wings", at: 10 },
    { id: "cape-comet", slot: "cape", value: "comet", name: "Comet cape", at: 14 },
    { id: "pet-bow", slot: "pet", value: "bow", name: "Buddy bow", at: 20 },
    { id: "head-crown", slot: "head", value: "crown", name: "Hero crown", at: 25 },
    { id: "cape-rainbow", slot: "cape", value: "rainbow", name: "Rainbow cape", at: 35 },
    { id: "pet-cape", slot: "pet", value: "cape", name: "Buddy hero cape", at: 50 },
  ],
  slots: { cape: "Capes", head: "Hats and wings", pet: "Buddy outfits" },
  capeIcon, headIcon,
  heroSvg, setGear, sceneSvg,
  sfx: { done: [523, 659, 784, 1047], gear: [392, 523, 659, 784, 1047], finale: [523, 659, 784, 1047, 784, 1047, 1319, 1568], wave: "triangle" },
};

export const THEMES = { hero: heroTheme };
// Planned themes (Phase 3). Not shown to families until each is fully built.
export const PLANNED_THEMES = ["Race Car Rally", "Dinosaur Discovery", "Space Explorer", "Enchanted Kingdom", "Construction Crew"];

// How many gear pieces are on after `done` of `total` missions. Spreads five pieces over any routine length.
export function gearFor(done, total) {
  if (total <= 0) return 0;
  if (done >= total) return GEAR.length;
  // Gear arrives early and often; the last piece (rocket boots) is saved for the final mission.
  return Math.min(GEAR.length - 1, Math.ceil((done / total) * GEAR.length - 1e-9));
}
