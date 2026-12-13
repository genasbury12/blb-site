// Illustrated mission icons. Original artwork, 60x60 viewBox, thick navy outline to match the hero art.
// The first seven keep the shapes from the original Ready Race Morning page.
const N = "#1F1A4A";
const S = `stroke="${N}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

export const ICONS = {
  undies: { label: "Underwear", svg: `<path d="M8 16h44l-4 20-12 8-6-10-6 10-12-8z" fill="#3FA9FF" ${S}/><path d="M8 22h44" ${S}/>` },
  shirt: { label: "Shirt", svg: `<path d="M20 8l-14 8 6 12 6-3v27h24V25l6 3 6-12-14-8q-10 8-20 0z" fill="#FFD23F" ${S}/><circle cx="30" cy="32" r="5" fill="#FF6B5B"/>` },
  pants: { label: "Pants", svg: `<path d="M14 6h32l4 48H36l-6-30-6 30H10z" fill="#FF6B5B" ${S}/><path d="M14 13h32" ${S}/>` },
  socks: { label: "Socks", svg: `<path d="M18 6h14v26l9 7q5 5 0 11-4 4-10 1L20 44q-2-2-2-6z" fill="#fff" ${S}/><path d="M18 13h14M18 20h14" stroke="#FF6B5B" stroke-width="4"/>` },
  shoes: { label: "Shoes", svg: `<path d="M6 40q0-16 10-18l6 8q10 4 22 4 10 1 10 8v6H6z" fill="#33C46B" ${S}/><path d="M20 30l5-4M26 33l5-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M6 44h48" ${S}/>` },
  teeth: { label: "Brush teeth", svg: `<rect x="6" y="36" width="40" height="9" rx="4.5" transform="rotate(-30 26 40)" fill="#8A5CFF" ${S}/><rect x="36" y="20" width="16" height="11" rx="3" transform="rotate(-30 44 26)" fill="#fff" ${S}/><path d="M40 14v-6M46 15l3-5M34 15l-3-5" stroke="#3FA9FF" stroke-width="3.5" stroke-linecap="round"/>` },
  coat: { label: "Coat", svg: `<path d="M20 6l-12 8-4 30 8 2 2-16v26h32V30l2 16 8-2-4-30-12-8q-10 7-20 0z" fill="#3FA9FF" ${S}/><path d="M30 12v44" stroke="${N}" stroke-width="3"/><circle cx="35" cy="24" r="2.5" fill="${N}"/><circle cx="35" cy="34" r="2.5" fill="${N}"/>` },
  dressed: { label: "Get dressed", svg: `<path d="M30 6q5 0 5 5 0 3-5 6v3" fill="none" ${S}/><path d="M30 20L6 34h48z" fill="none" ${S}/><path d="M18 30l-8 6 4 8 4-2v12h24V42l4 2 4-8-8-6q-12 6-24 0z" fill="#FF8FB1" ${S}/>` },
  potty: { label: "Potty", svg: `<path d="M12 24h36l-4 14q-2 6-8 6H24q-6 0-8-6z" fill="#fff" ${S}/><ellipse cx="30" cy="24" rx="18" ry="5" fill="#BDE7FF" ${S}/><path d="M22 44l-2 10h20l-2-10" fill="#fff" ${S}/><path d="M14 8h32v12H14z" fill="#E9F6FF" ${S}/>` },
  hands: { label: "Wash hands", svg: `<path d="M14 34q-4-10 4-12l6 6V14q0-4 4-4t4 4v14l2-12q1-4 5-3 3 1 3 5l-2 14 3-6q2-3 5-1 2 2 1 5l-6 14q-4 8-14 8-10 0-14-6z" fill="#FFD7B5" ${S}/><circle cx="12" cy="14" r="4" fill="#BDE7FF" ${S}/><circle cx="48" cy="10" r="3" fill="#BDE7FF" ${S}/><circle cx="8" cy="26" r="2.5" fill="#BDE7FF"/>` },
  face: { label: "Wash face", svg: `<circle cx="30" cy="32" r="20" fill="#FFD7B5" ${S}/><circle cx="23" cy="29" r="3" fill="${N}"/><circle cx="37" cy="29" r="3" fill="${N}"/><path d="M22 39q8 7 16 0" fill="none" ${S}/><path d="M14 10q-4 6 0 9 4-3 0-9zM46 6q-4 6 0 9 4-3 0-9z" fill="#3FA9FF" stroke="${N}" stroke-width="3" stroke-linejoin="round"/>` },
  hair: { label: "Brush hair", svg: `<rect x="10" y="10" width="26" height="16" rx="6" fill="#FF8FB1" ${S}/><path d="M14 26v6M20 26v6M26 26v6M32 26v6" stroke="${N}" stroke-width="3" stroke-linecap="round"/><rect x="34" y="14" width="20" height="8" rx="4" transform="rotate(25 44 18)" fill="#8A5CFF" ${S}/><path d="M12 54q4-16 18-16t18 16" fill="#C98A4B" ${S}/>` },
  breakfast: { label: "Breakfast", svg: `<path d="M6 30h48q-2 20-24 20T6 30z" fill="#FFD23F" ${S}/><path d="M16 30q2-6 8-4 2-6 8-3 4-4 9 0 5-2 7 7" fill="#FFF3C4" ${S}/><path d="M40 20l10-14" ${S}/><ellipse cx="51" cy="6" rx="4" ry="3" fill="#C0C6D8" ${S}/>` },
  water: { label: "Drink water", svg: `<path d="M16 10h28l-4 42H20z" fill="#BDE7FF" ${S}/><path d="M18 26h24" stroke="#3FA9FF" stroke-width="4"/><path d="M19 30h22l-1.6 20H20.6z" fill="#3FA9FF" opacity=".55"/><path d="M36 10l6-8" ${S}/>` },
  bed: { label: "Make bed", svg: `<rect x="6" y="24" width="48" height="20" rx="5" fill="#8A5CFF" ${S}/><rect x="10" y="16" width="16" height="10" rx="4" fill="#fff" ${S}/><path d="M6 44v8M54 44v8" ${S}/><path d="M28 30h22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` },
  backpack: { label: "Backpack", svg: `<path d="M22 12q0-6 8-6t8 6" fill="none" ${S}/><rect x="12" y="12" width="36" height="42" rx="12" fill="#FF6B5B" ${S}/><rect x="18" y="32" width="24" height="16" rx="5" fill="#FFD23F" ${S}/><path d="M18 24h24" ${S}/>` },
  lunch: { label: "Lunchbox", svg: `<rect x="8" y="18" width="44" height="32" rx="8" fill="#33C46B" ${S}/><path d="M22 18v-6h16v6" fill="none" ${S}/><path d="M8 30h44" ${S}/><circle cx="30" cy="30" r="4" fill="#FFD23F" ${S}/>` },
  pet: { label: "Feed pet", svg: `<path d="M8 40h44l-4 12H12z" fill="#3FA9FF" ${S}/><circle cx="22" cy="38" r="4" fill="#C98A4B"/><circle cx="31" cy="36" r="4" fill="#C98A4B"/><circle cx="40" cy="38" r="4" fill="#C98A4B"/><ellipse cx="30" cy="20" rx="7" ry="6" fill="#FFD7B5" ${S}/><circle cx="18" cy="12" r="4" fill="#FFD7B5" ${S}/><circle cx="26" cy="7" r="4" fill="#FFD7B5" ${S}/><circle cx="34" cy="7" r="4" fill="#FFD7B5" ${S}/><circle cx="42" cy="12" r="4" fill="#FFD7B5" ${S}/>` },
  toys: { label: "Tidy toys", svg: `<rect x="6" y="30" width="20" height="20" rx="3" fill="#FFD23F" ${S}/><rect x="28" y="30" width="20" height="20" rx="3" fill="#3FA9FF" ${S}/><rect x="17" y="10" width="20" height="20" rx="3" fill="#FF6B5B" ${S}/><path d="M23 16v8M23 20h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` },
  sunscreen: { label: "Sunscreen", svg: `<rect x="18" y="16" width="24" height="38" rx="7" fill="#FFD23F" ${S}/><rect x="24" y="6" width="12" height="10" rx="2" fill="#FF6B5B" ${S}/><circle cx="30" cy="34" r="7" fill="#FF8A3C" ${S}/>` },
  shoesOn: { label: "Shoes by door", svg: `<rect x="34" y="6" width="20" height="48" rx="3" fill="#C98A4B" ${S}/><circle cx="39" cy="32" r="2.5" fill="${N}"/><path d="M4 50q0-10 8-11l4 5q8 3 14 3 6 0 6 3v4H4z" fill="#33C46B" ${S}/>` },
  stretch: { label: "Wake up and stretch", svg: `<circle cx="30" cy="18" r="9" fill="#FFD7B5" ${S}/><path d="M30 28v14M30 30l-14-16M30 30l14-16M30 42l-8 12M30 42l8 12" fill="none" ${S}/><path d="M6 8l4 3M54 8l-4 3M8 22H4M52 22h4" stroke="#FFB020" stroke-width="3.5" stroke-linecap="round"/>` },
  hug: { label: "Morning hug", svg: `<path d="M30 52S8 38 8 22q0-12 11-12 7 0 11 7 4-7 11-7 11 0 11 12 0 16-22 30z" fill="#FF6B8A" ${S}/><path d="M18 20q2-4 6-4" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>` },
  star: { label: "Something special", svg: `<path d="M30 6l7 15 16 2-12 11 3 16-14-8-14 8 3-16L7 23l16-2z" fill="#FFD23F" ${S}/>` },
};

export const ICON_ORDER = Object.keys(ICONS);

export function iconSvg(key, cls = "") {
  const ic = ICONS[key] || ICONS.star;
  return `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true" focusable="false">${ic.svg}</svg>`;
}
