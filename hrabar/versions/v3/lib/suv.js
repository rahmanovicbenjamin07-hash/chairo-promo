/* lib/suv.js: the boss's big black car ("Hrabar"). Side view, nose to the left, no badge, no plate, dark glass, nobody to be seen. True scale next to people2d: 440 high (Kenan is 440), wheel 190.
   Local x: nose 0 … tail 1180, y = 0 on the road.   SUV.svg(id) → markup   ·   SUV.pose(id, { x, y, roll, dive })   x, y = nose / road in the world, roll = metres of the wheels in units, dive = degrees the nose goes down */
(function () {
  const R = 95, W1 = 222, W2 = 936, B = "#1A1B1F", B2 = "#101114", HI = "#3B3F47", HI2 = "#5A606A", GL = "#0B0D10";
  const wheel = (id, x) => `<circle cx="${x}" cy="${-R}" r="${R}" fill="#141518"/><circle cx="${x}" cy="${-R}" r="${R - 7}" fill="none" stroke="#26282D" stroke-width="5"/><g id="${id}"><circle cx="${x}" cy="${-R}" r="62" fill="#8E979D"/><circle cx="${x}" cy="${-R}" r="55" fill="#2B2E34"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M${x - 8} ${-R - 10} L${x - 13} ${-R - 57} H${x + 13} L${x + 8} ${-R - 10}Z" fill="#C9CED3" transform="rotate(${a} ${x} ${-R})"/>`).join("")}<circle cx="${x}" cy="${-R}" r="15" fill="#C9CED3"/><circle cx="${x}" cy="${-R}" r="6" fill="#8E979D"/></g>`;
  const arch = (x) => `L${x + 117} -62 A117 117 0 0 0 ${x - 117} -62 `;
  const BODY = `M12 -128 Q4 -186 20 -224 Q32 -252 92 -261 L300 -278 L1122 -284 Q1162 -284 1170 -240 L1180 -124 Q1180 -70 1150 -64 ${arch(W2)}${arch(W1)}L44 -66 Q14 -72 12 -128Z`;
  const CAB = "M296 -276 L402 -416 Q414 -430 438 -431 L1006 -434 Q1034 -434 1048 -414 L1130 -282Z";
  const WIN = ["M336 -284 L420 -402 Q427 -411 440 -411 H590 V-286Z", "M610 -286 V-411 H822 V-287Z", "M842 -287 V-411 H996 Q1012 -411 1020 -399 L1084 -288Z"];
  const svg = (id) => `<g id="${id}"><ellipse cx="585" cy="2" rx="610" ry="15" fill="rgba(25,25,35,.34)"/>
    <path d="M110 -120 H1050 V-40 H110Z" fill="#08090B"/>${wheel(id + "a", W1)}${wheel(id + "b", W2)}
    <g id="${id}B"><path d="M470 -434 H980" stroke="${HI}" stroke-width="7" stroke-linecap="round"/><path d="M500 -440 V-430 M720 -440 V-430 M950 -440 V-430" stroke="${HI}" stroke-width="9"/><path d="M470 -441 H980" stroke="${HI2}" stroke-width="6" stroke-linecap="round"/>
      <path d="${CAB}" fill="${B}"/><path d="M306 -282 L410 -416 Q420 -427 440 -427 L1006 -430" stroke="${HI}" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${WIN.map((d) => `<path d="${d}" fill="${GL}"/>`).join("")}<path d="M500 -411 H556 L466 -286 H404Z M700 -411 H730 L660 -286 H628Z M930 -411 H964 L896 -288 H862Z" fill="#9FC3D2" opacity=".16"/>
      <path d="${BODY}" fill="${B}"/><path d="M24 -150 L1176 -150 L1180 -124 Q1180 -70 1150 -64 ${arch(W2)}${arch(W1)}L44 -66 Q14 -72 12 -128Z" fill="${B2}"/>
      <path d="M94 -255 L300 -271 L1122 -277" stroke="${HI2}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M250 -214 Q640 -232 1160 -218" stroke="${HI}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M358 -278 Q346 -190 372 -76 M600 -282 V-76 M832 -282 V-150 Q826 -120 806 -100" stroke="#050506" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="520" y="-250" width="60" height="13" rx="6" fill="${HI2}"/><rect x="752" y="-250" width="60" height="13" rx="6" fill="${HI2}"/>
      <path d="M${W1 + 117} -62 A117 117 0 0 0 ${W1 - 117} -62 M${W2 + 117} -62 A117 117 0 0 0 ${W2 - 117} -62" stroke="${HI}" stroke-width="8" fill="none"/><path d="M356 -64 H802" stroke="${HI2}" stroke-width="13" stroke-linecap="round"/>
      <path d="M20 -222 Q30 -246 78 -252 L112 -232 Q100 -208 60 -206 L18 -204Z" fill="#DCE8EE"/><path d="M34 -224 Q48 -238 84 -240" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M10 -190 H52 M9 -170 H50 M9 -150 H48" stroke="${HI2}" stroke-width="6" stroke-linecap="round"/><rect x="18" y="-112" width="46" height="15" rx="7" fill="${HI2}"/>
      <rect x="1146" y="-262" width="24" height="70" rx="8" fill="#8E2F28"/><path d="M352 -292 L330 -300" stroke="${B}" stroke-width="12" stroke-linecap="round"/><rect x="296" y="-338" width="56" height="44" rx="14" fill="${B}"/><path d="M304 -331 H342" stroke="${HI2}" stroke-width="5" stroke-linecap="round"/></g></g>`;
  const A = (i, v) => { const e = document.getElementById(i); if (e && e.getAttribute("transform") !== v) e.setAttribute("transform", v); };
  function pose(id, s) { const a = (s.roll || 0) / R * 57.3; A(id, `translate(${s.x.toFixed(2)} ${(s.y || 0).toFixed(2)})`); A(id + "a", `rotate(${a.toFixed(1)} ${W1} ${-R})`); A(id + "b", `rotate(${a.toFixed(1)} ${W2} ${-R})`); A(id + "B", `rotate(${(-(s.dive || 0)).toFixed(3)} 936 -60)`); }
  window.SUV = { svg, pose, W1, R };
})();
