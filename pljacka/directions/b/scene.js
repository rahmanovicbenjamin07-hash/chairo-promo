/* Direction B · "Heist film, flat": the poziv / sletis-s-mora flat shop at eye level, warm daylight wall, the street door kicked open
   behind them. Four robbers waist-up in hoodies + black 3-hole ski masks, each aiming a hair dryer at the lens like a pistol; Senad
   in the front right under the black cape, hands up. Frame 0. */
const F = window.Flat;
let s = "";
// wall: sage with soft vertical panels, a cream trim rail, the door frame with the night street, the door hanging open
s += `<rect width="1080" height="1920" fill="#B3C6A6"/>`;
for (let x = 0; x < 1080; x += 90) s += `<rect x="${x}" y="0" width="44" height="1920" fill="#fff" opacity=".07"/>`;
s += `<rect x="360" y="560" width="400" height="1360" fill="#1b2546"/>
  <rect x="360" y="1180" width="400" height="740" fill="#2a3352"/>
  ${[[390, 700, 40, 120], [460, 760, 30, 90], [640, 690, 50, 150], [700, 780, 30, 70]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0f1630"/>`).join("")}
  ${[[400, 720], [470, 780], [655, 710], [655, 750], [715, 800]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="13" fill="#ffd27a"/>`).join("")}
  <rect x="340" y="540" width="440" height="26" fill="#F2EFE6"/><rect x="340" y="540" width="22" height="1380" fill="#F2EFE6"/><rect x="758" y="540" width="22" height="1380" fill="#F2EFE6"/>
  <path d="M362 566 L250 520 L250 1920 L362 1920 Z" fill="#6b4a33"/><path d="M340 640 L268 610 L268 1200 L340 1230 Z" fill="#8fb2d8" opacity=".5"/>
  <rect x="0" y="1260" width="1080" height="16" fill="#F2EFE6" opacity=".8"/>
  <g transform="translate(880 600)"><rect x="-28" y="0" width="56" height="230" rx="10" fill="#F2EFE6"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M-28 ${20 + i * 46} L28 ${-6 + i * 46} L28 ${12 + i * 46} L-28 ${38 + i * 46} Z" fill="${i % 2 ? "#2a4ab2" : "#b22a2a"}"/>`).join("")}
    <rect x="-34" y="-14" width="68" height="18" rx="8" fill="#515151"/><rect x="-34" y="226" width="68" height="18" rx="8" fill="#515151"/></g>`;
// robbers: three in the back row, the leader in front centre
const back = [
  { x: 175, y: 735, s: 0.78, color: "#4a5238", dark: "#363c28", dryer: "#E9A5B8", btn: "#222", arm: 1, dir: -1, lx: 0.6, angry: true, skin: "#D09A78" },
  { x: 905, y: 745, s: 0.78, color: "#5b5f66", dark: "#43464c", dryer: "#EFECE4", btn: "#515151", arm: -1, dir: 1, lx: -0.6, angry: true, skin: "#B98060" },
  { x: 700, y: 660, s: 0.66, color: "#2c3550", dark: "#1f263b", dryer: "#B8322F", arm: -1, dir: 1, lx: -0.4, angry: true, skin: "#C89070" },
];
back.forEach((o) => (s += F.robber(o)));
s += F.robber({ x: 470, y: 760, s: 1.0, color: "#2b2d33", dark: "#1e2024", dryer: "#1f1f22", arm: -1, dir: 1, angry: true, skin: "#C48C68" });
// Senad, front right, under the cape, hands up
s += F.senad({ x: 830, y: 1250, s: 0.78 });
document.getElementById("art").innerHTML = s;
window.__done = true;
