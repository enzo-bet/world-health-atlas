/* World Health Atlas: illustrations drawn in code for entries with no free picture.
   The drawing follows what the entry is: diseases of the heart show a heart, lung diseases show lungs, vaccines a syringe, and so on. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    virus: h => `<circle cx="110" cy="72" r="32" fill="hsl(${h} 60% 55%)" stroke="hsl(${h} 60% 30%)" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, x1 = 110 + Math.cos(a) * 32, y1 = 72 + Math.sin(a) * 32, x2 = 110 + Math.cos(a) * 46, y2 = 72 + Math.sin(a) * 46; return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="hsl(${h} 60% 30%)" stroke-width="3"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="5" fill="hsl(${(h + 40) % 360} 70% 60%)"/>`; }).join("")}<circle cx="100" cy="64" r="6" fill="#fff" opacity=".35"/>`,
    cell: h => `<path d="M70 70q4-34 40-36q40 2 44 34q4 38-40 42q-40-2-44-40z" fill="hsl(${h} 50% 70%)" stroke="hsl(${h} 50% 40%)" stroke-width="3"/><circle cx="114" cy="72" r="16" fill="hsl(${(h + 300) % 360} 45% 45%)"/><circle cx="88" cy="58" r="4" fill="hsl(${h} 50% 45%)"/><circle cx="134" cy="94" r="5" fill="hsl(${h} 50% 45%)"/>`,
    brain: h => `<path d="M76 92q-16-6-12-24q2-16 18-18q4-16 22-14q10-10 24-2q18-2 22 14q16 6 12 24q2 16-16 20q-6 12-22 8q-12 8-24 0q-18 4-24-8z" fill="#f2b8c6" stroke="#b5657c" stroke-width="3"/><path d="M110 40v74M86 62q10 6 6 16M134 62q-10 6-6 16M90 96q10-6 20 0M110 96q10-6 20 0" fill="none" stroke="#b5657c" stroke-width="2.5" stroke-linecap="round"/>`,
    heart: h => `<path d="M110 122C60 92 58 52 82 42c14-6 24 2 28 12c4-10 14-18 28-12c24 10 22 50-28 80z" fill="#d6354a" stroke="#8e1a2a" stroke-width="3"/><path d="M96 34v18M124 30v20" stroke="#8e1a2a" stroke-width="7" stroke-linecap="round"/><path d="M88 64q8-10 18-6" fill="none" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/>`,
    lungs: h => `<path d="M110 30v40M110 70l-14 10M110 70l14 10" stroke="#9aa" stroke-width="6" stroke-linecap="round"/><path d="M96 56c-30 0-36 40-34 60c2 10 12 12 22 8c12-4 14-20 14-40z" fill="#f08a96" stroke="#a84653" stroke-width="3"/><path d="M124 56c30 0 36 40 34 60c-2 10-12 12-22 8c-12-4-14-20-14-40z" fill="#f08a96" stroke="#a84653" stroke-width="3"/>`,
    kidney: h => `<path d="M92 40c-26 0-34 30-30 52c4 22 26 32 38 18c8-10-6-18 0-32c6-14 16-38-8-38z" fill="#b5524a" stroke="#6e2a25" stroke-width="3"/><path d="M128 40c26 0 34 30 30 52c-4 22-26 32-38 18c-8-10 6-18 0-32c-6-14-16-38 8-38z" fill="#b5524a" stroke="#6e2a25" stroke-width="3"/>`,
    liver: h => `<path d="M56 64q10-26 62-24q46 2 46 18q-4 26-46 44q-30 12-46 4q-22-10-16-42z" fill="#8f3b2e" stroke="#562017" stroke-width="3"/><path d="M118 42q-6 30 0 58" fill="none" stroke="#562017" stroke-width="2"/>`,
    stomach: h => `<path d="M98 30v22q-26 6-30 34q-2 30 30 38q30 6 44-14q10-16-4-26q-14-8-22 4q-6 8-14 2q-8-8 6-20v-40z" fill="#f2a28c" stroke="#a65b47" stroke-width="3"/>`,
    eye: h => `<path d="M46 74q64-60 128 0q-64 60-128 0z" fill="#fff" stroke="#6b7a8a" stroke-width="3"/><circle cx="110" cy="74" r="22" fill="hsl(${h} 50% 45%)"/><circle cx="110" cy="74" r="10" fill="#111"/><circle cx="104" cy="68" r="4" fill="#fff"/>`,
    bone: h => `<path d="M64 60a12 12 0 1 1 14-16l64 0a12 12 0 1 1 14 16a12 12 0 1 1-14 16l-64 0a12 12 0 1 1-14-16z" fill="#efe8d8" stroke="#a69c84" stroke-width="3" transform="rotate(-20 110 66)"/>`,
    skin: h => `<rect x="50" y="40" width="120" height="70" rx="10" fill="#e9b996"/><path d="M50 60h120M50 80h120" stroke="#c98e68" stroke-width="3"/><path d="M80 40v20M120 60v20M100 80v30" stroke="#c98e68" stroke-width="2"/><circle cx="140" cy="96" r="7" fill="#c75d4f" opacity=".7"/>`,
    tooth: h => `<path d="M80 40q30-14 60 0q10 20-4 46l-8 34q-6 8-10-4l-8-26l-8 26q-4 12-10 4l-8-34q-14-26-4-46z" fill="#fbfbf6" stroke="#a7a79c" stroke-width="3"/>`,
    thermo: h => `<rect x="102" y="26" width="16" height="78" rx="8" fill="#f3f5f8" stroke="#8994a3" stroke-width="3"/><circle cx="110" cy="112" r="14" fill="#d6354a" stroke="#8994a3" stroke-width="3"/><rect x="106" y="56" width="8" height="54" fill="#d6354a"/>${[40, 52, 64, 76, 88].map(y => `<path d="M118 ${y}h8" stroke="#8994a3" stroke-width="2"/>`).join("")}`,
    pill: h => `<g transform="rotate(-30 110 72)"><rect x="66" y="56" width="88" height="34" rx="17" fill="#fff" stroke="#8994a3" stroke-width="3"/><path d="M110 56h27a17 17 0 0 1 0 34h-27z" fill="hsl(${h} 70% 55%)"/></g><circle cx="80" cy="112" r="11" fill="hsl(${(h + 120) % 360} 60% 60%)"/><path d="M71 112h18" stroke="#fff" stroke-width="2"/>`,
    syringe: h => `<g transform="rotate(-35 110 72)"><rect x="60" y="62" width="80" height="22" rx="3" fill="#e9f3fb" stroke="#7d8a99" stroke-width="3"/><rect x="64" y="66" width="44" height="14" fill="hsl(${h} 60% 60%)" opacity=".8"/><path d="M140 73h30" stroke="#7d8a99" stroke-width="3"/><path d="M60 73H40M40 60v26" stroke="#7d8a99" stroke-width="5"/></g>`,
    steth: h => `<path d="M80 30v30a30 30 0 0 0 60 0V30" fill="none" stroke="#3b4a5a" stroke-width="6" stroke-linecap="round"/><path d="M110 90v18a20 20 0 0 0 40 0v-8" fill="none" stroke="#3b4a5a" stroke-width="6"/><circle cx="150" cy="96" r="12" fill="#b7c2cf" stroke="#3b4a5a" stroke-width="4"/>`,
    micro: h => `<path d="M90 120h70M110 120v-14h30v14" stroke="#3b4a5a" stroke-width="6" fill="none"/><rect x="104" y="30" width="16" height="50" rx="3" transform="rotate(-25 112 55)" fill="#5d6d7e"/><path d="M124 96q20-10 16-40" fill="none" stroke="#3b4a5a" stroke-width="6"/><rect x="96" y="84" width="40" height="6" fill="#3b4a5a"/>`,
    scalpel: h => `<g transform="rotate(-30 110 72)"><rect x="60" y="66" width="70" height="12" rx="4" fill="#8994a3"/><path d="M130 66h18q20 6 0 12h-18z" fill="#dfe6ee" stroke="#7d8a99" stroke-width="2"/></g><path d="M60 112q20-8 40 0t40 0" fill="none" stroke="#d6354a" stroke-width="3"/>`,
    hospital: h => `<rect x="54" y="40" width="112" height="84" fill="#eef2f6" stroke="#8994a3" stroke-width="3"/>${[66, 88, 132, 154].map(x => [54, 78].map(y => `<rect x="${x - 6}" y="${y}" width="12" height="12" fill="#8fb6d8"/>`).join("")).join("")}<rect x="96" y="96" width="28" height="28" fill="#5d6d7e"/><rect x="102" y="44" width="16" height="44" fill="#d6354a"/><rect x="88" y="58" width="44" height="16" fill="#d6354a"/>`,
    cap: h => `<path d="M40 64l70-30 70 30-70 30z" fill="#2c3e50"/><path d="M70 78v24q40 20 80 0V78l-40 16z" fill="#34495e"/><path d="M170 68v34" stroke="${"#d9b45a"}" stroke-width="3"/><circle cx="170" cy="104" r="5" fill="#d9b45a"/>`,
    bottle: h => `<path d="M98 26h24v18q22 10 22 36v40q0 8-8 8H84q-8 0-8-8V80q0-26 22-36z" fill="hsl(${h} 45% 30%)" stroke="#1b2a1b" stroke-width="3"/><rect x="96" y="20" width="28" height="10" rx="2" fill="#6b4a2a"/><rect x="82" y="72" width="56" height="44" rx="4" fill="#efe8d0"/><circle cx="110" cy="88" r="10" fill="#222"/><circle cx="106" cy="87" r="2.5" fill="#efe8d0"/><circle cx="114" cy="87" r="2.5" fill="#efe8d0"/><path d="M96 102l28 8M124 102l-28 8" stroke="#222" stroke-width="4" stroke-linecap="round"/>`,
    snake: h => `<path d="M60 112q20-30 50-10t50-30" fill="none" stroke="hsl(${h} 50% 40%)" stroke-width="14" stroke-linecap="round"/><circle cx="160" cy="72" r="11" fill="hsl(${h} 50% 40%)"/><circle cx="163" cy="69" r="2.5" fill="#ffd166"/><path d="M170 74l10 2-10 2" stroke="#d6354a" stroke-width="2" fill="none"/><path d="M120 104l4 10M128 102l4 10" stroke="#fff" stroke-width="3" opacity=".7"/>`,
    mushroom: h => `<path d="M64 76q4-40 46-42q42 2 46 42z" fill="#d6354a" stroke="#7a1a24" stroke-width="3"/>${[[84, 58], [110, 48], [134, 60], [100, 68], [124, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join("")}<path d="M98 76h24l4 44h-32z" fill="#efe8d8" stroke="#a69c84" stroke-width="3"/>`,
    globe: h => `<circle cx="110" cy="74" r="44" fill="#2f5d8a"/><path d="M84 52q14 6 10 18t10 16q6 10-4 20M120 36q-6 14 8 18t18 16q4 12 14 8" fill="none" stroke="#7fbf6e" stroke-width="8" stroke-linecap="round"/><g transform="translate(140 46) scale(.42)">${""}<circle r="26" fill="#d6354a"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${(Math.cos(i * .785) * 36).toFixed(1)}" cy="${(Math.sin(i * .785) * 36).toFixed(1)}" r="7" fill="#d6354a"/>`).join("")}</g>`
  };
  function organ(t) {
    if (/heart|cardi|coronary|aort|arter|vein|vascular|blood pressure|hypertens|stroke/.test(t)) return "heart";
    if (/lung|pulmon|pneum|asthma|bronch|respirat|tubercul|breath|cough/.test(t)) return "lungs";
    if (/kidney|renal|nephr|urin|bladder/.test(t)) return "kidney";
    if (/liver|hepat|cirrho|gall/.test(t)) return "liver";
    if (/stomach|gastr|intestin|bowel|colon|digest|diarrh|esophag|crohn|ulcer/.test(t)) return "stomach";
    if (/\beye|ocul|vision|retin|glaucom|cataract|blind|optic/.test(t)) return "eye";
    if (/bone|skelet|osteo|fractur|spine|vertebr|skull|femur|rib|joint|arthrit/.test(t)) return "bone";
    if (/skin|derma|eczema|psoria|acne|melanoma|rash/.test(t)) return "skin";
    if (/tooth|teeth|dental|gum/.test(t)) return "tooth";
    if (/brain|neur|alzheim|parkinson|epilep|dementia|mening|nerve|spinal cord/.test(t)) return "brain";
    return "";
  }
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "") + " " + String(x[10] || "")).toLowerCase(), o = organ(t);
    if (k === "infect") return o && o !== "brain" ? o : "virus";
    if (k === "cancer") return o || "cell";
    if (k === "mental") return "brain";
    if (k === "disease") return o || "cell";
    if (k === "symptom") return o || "thermo";
    if (k === "drug") return /vaccin/.test(t) ? "syringe" : "pill";
    if (k === "anatomy") return o || (/muscle/.test(t) ? "bone" : "heart");
    if (k === "specialty") return o || "steth";
    if (k === "procedure") return /test|scan|imaging|biopsy|exam|screen|diagnos/.test(t) ? "micro" : "scalpel";
    if (k === "poison") return /venom|snake|cobra|viper|scorpion|spider|bee |wasp|jellyfish|conotoxin|bungarotoxin/.test(t) ? "snake" : /mycotoxin|amanit|mushroom|aflatoxin|muscarine|fung/.test(t) ? "mushroom" : "bottle";
    if (k === "poisoning") return /food|mushroom|botul|salmonel|shellfish/.test(t) ? "stomach" : "bottle";
    if (k === "hospital") return "hospital"; if (k === "school") return "cap"; if (k === "outbreak") return "globe";
    if (k === "doctor") return "steth"; if (k === "scientist") return "micro";
    return "steth";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name), e = pick(k, x);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 40% 30%)" opacity=".35"/>${E[e](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#e7f4f1" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.HealthArt = { draw, E, organ };
})();
