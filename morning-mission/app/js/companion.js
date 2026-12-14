// The virtual companion: a small friend who cheers the hero on. Theme independent. Original art.
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));

const N = "#1F1A4A";
export const COMPANION_KINDS = [
  { key: "pup", name: "Puppy" },
  { key: "kitty", name: "Kitty" },
  { key: "dragon", name: "Baby dragon" },
  { key: "robot", name: "Robot" },
];
export const COMPANION_COLORS = ["#FF9F43", "#8A5CFF", "#2EC4B6", "#FF6B8A", "#3FA9FF", "#9BD14B", "#B8BCD6"];
export const DEFAULT_COMPANION = { kind: "pup", color: "#FF9F43", name: "Buddy" };

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
  return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => ch(v).toString(16).padStart(2, "0")).join("");
}
const st = (w = 5) => `stroke="${N}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

function back(kind, c, dk) {
  switch (kind) {
    case "pup": return `<path class="tail" d="M112 124 Q140 110 136 88" fill="none" stroke="${N}" stroke-width="16" stroke-linecap="round"/><path class="tail" d="M112 124 Q140 110 136 88" fill="none" stroke="${dk}" stroke-width="7" stroke-linecap="round"/>`;
    case "kitty": return `<path class="tail" d="M112 140 Q150 136 142 102" fill="none" stroke="${N}" stroke-width="16" stroke-linecap="round"/><path class="tail" d="M112 140 Q150 136 142 102" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
    case "dragon": {
      const w = `<path d="M46 108 Q12 84 8 112 Q20 110 20 124 Q32 116 44 128 Z" fill="${dk}" ${st(4)}/>`;
      return `${w}<g transform="translate(160 0) scale(-1 1)">${w}</g><path class="tail" d="M112 132 Q146 138 146 112 l9 -4 -3 13 Q150 150 110 146 Z" fill="${c}" ${st(4)}/>`;
    }
    default: return "";
  }
}
function ears(kind, c, dk) {
  switch (kind) {
    case "pup": return `<ellipse cx="42" cy="66" rx="13" ry="25" transform="rotate(18 42 66)" fill="${dk}" ${st()}/><ellipse cx="118" cy="66" rx="13" ry="25" transform="rotate(-18 118 66)" fill="${dk}" ${st()}/>`;
    case "kitty": return `<path d="M46 48 L50 14 L76 32 Z" fill="${c}" ${st()}/><path d="M114 48 L110 14 L84 32 Z" fill="${c}" ${st()}/><path d="M53 38 L55 24 L66 32 Z M107 38 L105 24 L94 32 Z" fill="#FFB3C4"/>`;
    case "dragon": return `<path d="M60 32 L54 10 L72 28 Z" fill="#FFD23F" ${st(4)}/><path d="M100 32 L106 10 L88 28 Z" fill="#FFD23F" ${st(4)}/>`;
    case "robot": return `<path d="M80 26 V10" ${st(5)}/><circle cx="80" cy="8" r="7" fill="#FFD23F" ${st(4)}/><circle cx="34" cy="62" r="7" fill="${dk}" ${st(4)}/><circle cx="126" cy="62" r="7" fill="${dk}" ${st(4)}/>`;
    default: return "";
  }
}
function face(kind) {
  const eyes = `<ellipse cx="66" cy="64" rx="7" ry="9" fill="${N}"/><ellipse cx="94" cy="64" rx="7" ry="9" fill="${N}"/><circle cx="68.5" cy="60.5" r="2.6" fill="#fff"/><circle cx="96.5" cy="60.5" r="2.6" fill="#fff"/>`;
  const cheeks = `<circle cx="54" cy="80" r="6" fill="#FF7A8A" opacity=".45"/><circle cx="106" cy="80" r="6" fill="#FF7A8A" opacity=".45"/>`;
  switch (kind) {
    case "pup": return `${eyes}${cheeks}<ellipse cx="80" cy="78" rx="8" ry="5.5" fill="${N}"/><path d="M71 85 Q80 93 89 85" fill="none" ${st(4)}/><path d="M77 89 q3 8 7 0" fill="#FF7A8A" ${st(3)}/>`;
    case "kitty": return `${eyes}${cheeks}<path d="M76 76 h8 l-4 5 z" fill="#FF8FA8" ${st(3)}/><path d="M72 86 Q76 90 80 86 Q84 90 88 86" fill="none" ${st(3)}/><path d="M44 78 h-16 M44 84 l-14 4 M116 78 h16 M116 84 l14 4" ${st(3)}/>`;
    case "dragon": return `${eyes}${cheeks}<circle cx="74" cy="80" r="2.4" fill="${N}"/><circle cx="86" cy="80" r="2.4" fill="${N}"/><path d="M68 86 Q80 96 92 86" fill="none" ${st(4)}/>`;
    case "robot": return `<rect x="48" y="44" width="64" height="40" rx="12" fill="#DFF7FF" ${st(4)}/><circle cx="66" cy="62" r="6" fill="${N}"/><circle cx="94" cy="62" r="6" fill="${N}"/><path d="M70 73 Q80 80 90 73" fill="none" ${st(3.5)}/>`;
    default: return eyes;
  }
}
// Buddy outfits unlocked in the hero closet.
function petBack(pet) {
  return pet === "cape" ? `<path d="M50 98 Q80 92 110 98 L126 158 Q80 170 34 158 Z" fill="#E5484D" ${st(4)}/>` : "";
}
function petFront(pet) {
  switch (pet) {
    case "scarf": return `<path d="M44 96 Q80 112 116 96 L114 108 Q80 124 46 108 Z" fill="#E5484D" ${st(4)}/><path d="M96 108 L104 134 L116 128 L108 104 Z" fill="#E5484D" ${st(4)}/><path d="M60 104 l4 6 M80 108 l2 7 M100 104 l-2 7" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
    case "partyhat": return `<path d="M90 30 L112 -8 L124 34 Z" fill="#3FA9FF" ${st(4)}/><path d="M96 22 L118 14 M102 10 L114 6" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/><circle cx="112" cy="-10" r="7" fill="#FF6B8A" ${st(3)}/>`;
    case "bow": return `<path d="M54 30 L34 16 L36 44 Z M54 30 L74 16 L72 44 Z" fill="#FF6B8A" ${st(4)}/><circle cx="54" cy="30" r="7" fill="#FFD23F" ${st(3)}/>`;
    case "cape": return `<path d="M50 96 Q80 106 110 96" fill="none" stroke="#FFD23F" stroke-width="7" stroke-linecap="round"/>`;
    default: return "";
  }
}

export function companionSvg(c = DEFAULT_COMPANION, id = "buddy", pet = "none") {
  const C = { ...DEFAULT_COMPANION, ...(c || {}) };
  const col = C.color, dk = shade(col, -0.22), lt = shade(col, 0.55);
  const robot = C.kind === "robot";
  const body = robot
    ? `<rect x="46" y="96" width="68" height="54" rx="16" fill="${col}" ${st()}/><circle cx="80" cy="122" r="11" fill="#FFD23F" ${st(4)}/><path d="M76 122 h8 M80 118 v8" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`
    : `<ellipse cx="80" cy="122" rx="38" ry="31" fill="${col}" ${st()}/><ellipse cx="80" cy="128" rx="22" ry="17" fill="${lt}"/>`;
  const head = robot ? `<rect x="34" y="26" width="92" height="74" rx="24" fill="${col}" ${st()}/>` : `<circle cx="80" cy="64" r="40" fill="${col}" ${st()}/>`;
  const spikes = C.kind === "dragon" ? `<path d="M70 26 l5 -10 5 10 5 -10 5 10" fill="#FFD23F" ${st(3.5)}/>` : "";
  return `<svg class="buddy" id="${id}" viewBox="0 -18 160 188" role="img" aria-label="${esc(C.name || "Buddy")}, your companion" data-kind="${C.kind}" data-pet="${pet}">
  <ellipse cx="80" cy="162" rx="44" ry="6" fill="#000" opacity=".18"/>
  <g class="b-body">
    ${back(C.kind, col, dk)}${petBack(pet)}
    <ellipse cx="62" cy="152" rx="15" ry="9" fill="${dk}" ${st(4)}/><ellipse cx="98" cy="152" rx="15" ry="9" fill="${dk}" ${st(4)}/>
    ${body}
    ${C.kind === "pup" ? head + ears(C.kind, col, dk) : ears(C.kind, col, dk) + spikes + head}${face(C.kind)}${petFront(pet)}
  </g>
</svg>`;
}
