/* Direction C · "Strip": a comic-book / heist-poster page. Red sunburst, every figure with a thick ink outline, the leader in a
   close-up aiming his dryer straight down the lens, the crew behind him, the line in HIS speech bubble; Senad in an inset panel,
   hands up under the cape. Frame 0. */
const F = window.Flat;
const INK = "#141414", CREAM = "#F2EFE6", RED = "#C8312B", RED2 = "#A82722";
let s = `<defs>
  <filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/>
    <feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <!-- screenprint: every figure posterised to three inks (ink, deep red, cream), then the ink outline -->
  <filter id="duo" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
    <feColorMatrix type="matrix" values=".3 .59 .11 0 0  .3 .59 .11 0 0  .3 .59 .11 0 0  0 0 0 1 0" result="g"/>
    <feComponentTransfer in="g" result="p"><feFuncR type="discrete" tableValues="0.078 0.55 0.949"/><feFuncG type="discrete" tableValues="0.078 0.16 0.937"/><feFuncB type="discrete" tableValues="0.078 0.15 0.902"/></feComponentTransfer>
    <feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="o"/>
    <feMerge><feMergeNode in="o"/><feMergeNode in="p"/></feMerge></filter>
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="5" fill="${RED2}"/></pattern>
  <clipPath id="inset"><rect x="56" y="1170" width="380" height="320"/></clipPath>
</defs>`;
// page: red with Ben-Day dots + a sunburst from behind the leader
s += `<rect width="1080" height="1920" fill="${RED}"/><rect width="1080" height="1920" fill="url(#dots)" opacity=".55"/>`;
const cx = 540, cy = 860;
for (let i = 0; i < 24; i += 2) { const a0 = (i / 24) * Math.PI * 2, a1 = ((i + 1) / 24) * Math.PI * 2, R = 2400;
  s += `<path d="M${cx} ${cy} L${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R} Z" fill="${RED2}" opacity=".55"/>`; }
// the crew behind (smaller), then the leader in close-up
const crew = [
  { x: 170, y: 760, s: 0.72, color: "#4a5238", dark: "#363c28", dryer: "#E9A5B8", btn: "#222", arm: 1, dir: -1, lx: 0.5, angry: true, skin: "#D09A78" },
  { x: 750, y: 700, s: 0.6, color: "#2c3550", dark: "#1f263b", dryer: "#B8322F", btn: "#d9d2c2", arm: -1, dir: 1, angry: true, skin: "#C89070" },
  { x: 910, y: 770, s: 0.72, color: "#5b5f66", dark: "#43464c", dryer: "#A9ADB5", btn: "#222", arm: -1, dir: 1, lx: -0.5, angry: true, skin: "#B98060" },
];
crew.forEach((o) => (s += `<g filter="url(#ink)">${F.robber(o)}</g>`));
s += `<g filter="url(#ink)">${F.robber({ x: 470, y: 800, s: 1.42, color: "#2b2d33", dark: "#1e2024", dryer: "#EFECE4", btn: "#141414", arm: 1, fx: 70, fy: 270, front: true, dir: -1, angry: true, open: true, skin: "#C48C68" })}</g>`;
// speech bubble (the line is the leader's), tail to his mouth hole
s += `<g filter="url(#ink)"><path d="M120 280 Q120 236 170 236 L910 236 Q960 236 960 280 L960 560 Q960 604 910 604 L560 604 L480 680 L500 604 L170 604 Q120 604 120 560 Z" fill="${CREAM}"/></g>`;
// inset panel: Senad under the cape, hands up (cream shop wall, mirror edge)
s += `<g filter="url(#ink)"><rect x="56" y="1170" width="380" height="320" fill="#B3C6A6"/></g>
  <g clip-path="url(#inset)"><rect x="56" y="1170" width="380" height="320" fill="#B3C6A6"/><rect x="300" y="1170" width="140" height="320" fill="#cfdccb"/>
  ${F.senad({ x: 240, y: 1350, s: 0.55 })}</g>
  <rect x="56" y="1170" width="380" height="320" fill="none" stroke="${INK}" stroke-width="12"/>`;
document.getElementById("art").innerHTML = s;
window.__done = true;
