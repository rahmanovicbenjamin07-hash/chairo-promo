/* lib/auto.js: Haris's car, copied from ../auto-u-salonu/lib/auto.js (read only there): petrol green instead of red, no dents, bigger indicators with a glow (blink 0 … 1). No plate, no badge.
     Side view, nose to the right. Local x: nose = 0, tail = -590; y = world (ground 644).
     AUTO.html(front, back) → the markup; the people sit in #aIn between the far side and the body · AUTO.pose({ x, y, rot, roll, lamp, blink, glass, bag, mir, inFront }) */
(function () {
  const RED = "#4F8F8B", RED2 = "#3C7370", RED3 = "#6FAEA8", DK = "#26282D", GL = "#BFDCE6", WF = "M-128 416 L-184 272 L-322 272 L-322 416Z", WR = "M-344 416 L-344 272 L-494 272 L-538 416Z";
  const wheel = (id, x) => `<circle cx="${x}" cy="586" r="58" fill="#1C1D21"/><g id="${id}"><circle cx="${x}" cy="586" r="35" fill="#C9CED3"/>${[0, 72, 144, 216, 288].map((a) => `<rect x="${x - 5}" y="556" width="10" height="24" rx="4" fill="#8E979D" transform="rotate(${a} ${x} 586)"/>`).join("")}<circle cx="${x}" cy="586" r="10" fill="#8E979D"/></g>`;
  const BODY = "M-8 556 L-3 486 Q-3 458 -26 448 Q-62 432 -102 426 L-170 262 Q-178 244 -204 243 L-496 243 Q-522 243 -532 262 L-572 418 Q-590 428 -590 454 L-592 556 Q-592 574 -574 574 L-530 574 A61 61 0 0 1 -410 574 L-168 574 A61 61 0 0 1 -48 574 L-22 574 Q-8 574 -8 556Z";
  const svg = (b, z) => `<svg width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible;z-index:${z}" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  function html(people, rear) {
    const slot = (id, b) => `<div id="${id}" style="position:absolute;left:-900px;top:-200px;width:1200px;height:617px;overflow:hidden;z-index:2"><div style="position:absolute;left:900px;top:200px;width:0;height:0">${b}</div></div>`;
    const back = `<ellipse cx="-296" cy="646" rx="310" ry="13" fill="rgba(40,30,25,.24)"/><path d="M-110 426 L-176 258 L-500 258 L-556 426Z" fill="#3A3D44"/><path d="M-344 430 V330 Q-344 306 -322 306 H-300 Q-286 306 -286 330 V430Z" fill="#2B2D32"/><path d="M-540 430 V340 Q-536 316 -514 316 H-496 Q-480 316 -480 340 V430Z" fill="#2B2D32"/>`;
    const bag = `<g id="aBag"><ellipse cx="-226" cy="352" rx="96" ry="74" fill="#F6F3EC"/><path d="M-296 330 Q-226 300 -158 334 M-300 372 Q-226 402 -152 368" stroke="#D9D3C6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-226 300 V404" stroke="#E4DED2" stroke-width="4"/></g>`;
    const front = `<defs><clipPath id="aWf"><path d="${WF}"/></clipPath><clipPath id="aWr"><path d="${WR}"/></clipPath></defs>
      <g clip-path="url(#aWf)"><g id="aGl"><path d="${WF}" fill="${GL}" opacity=".14"/><path d="M-214 272 H-186 L-250 416 H-284Z" fill="#fff" opacity=".3"/></g></g><g clip-path="url(#aWr)"><g id="aGr"><path d="${WR}" fill="${GL}" opacity=".32"/><path d="M-398 272 H-374 L-436 416 H-466Z" fill="#fff" opacity=".3"/></g></g>
      <path fill-rule="evenodd" d="${BODY} ${WF} ${WR}" fill="${RED}"/>
      <path d="M-590 500 L-6 500 L-8 556 Q-8 574 -22 574 L-48 574 A61 61 0 0 0 -168 574 L-410 574 A61 61 0 0 0 -530 574 L-574 574 Q-592 574 -592 556Z" fill="${RED2}"/>
      <path d="M-196 255 H-502" stroke="${RED3}" stroke-width="9" stroke-linecap="round"/><path d="M-112 440 H-560" stroke="${RED3}" stroke-width="7" stroke-linecap="round"/>
      <path d="M-333 262 V556 M-142 432 Q-150 520 -176 556 H-404" stroke="rgba(0,0,0,.2)" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="-318" y="456" width="42" height="11" rx="5" fill="${DK}"/><rect x="-520" y="456" width="42" height="11" rx="5" fill="${DK}"/>
      <path d="M-598 520 H-560 V560 H-590 Q-602 560 -602 548Z" fill="${DK}"/><g id="aBmp"><path d="M-48 520 H2 Q11 520 11 531 V557 Q11 566 2 566 H-40Z" fill="${DK}"/><path d="M-40 530 H4" stroke="#4A4D54" stroke-width="4" stroke-linecap="round"/></g><rect x="-596" y="440" width="18" height="46" rx="6" fill="#8E2F28"/>
      <path d="M-34 458 Q-66 444 -104 438" stroke="${RED3}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="-19" cy="482" rx="17" ry="22" fill="#5A5F66"/><ellipse id="aLamp" cx="-19" cy="482" rx="13" ry="18" fill="#FFE9A8"/><ellipse cx="-15" cy="476" rx="4" ry="6" fill="#fff" opacity=".75"/><rect id="aBl" x="-60" y="482" width="23" height="17" rx="5" fill="#A8642A"/>
      <path d="${WF}" fill="none" stroke="${DK}" stroke-width="7" stroke-linejoin="round"/><path d="${WR}" fill="none" stroke="${DK}" stroke-width="7" stroke-linejoin="round"/>
      <g id="aMir"><path d="M-150 418 L-128 404" stroke="${DK}" stroke-width="10" stroke-linecap="round"/><rect x="-150" y="376" width="46" height="36" rx="13" fill="${RED2}"/><rect x="-150" y="376" width="15" height="36" rx="7" fill="${DK}"/></g>
      <path id="aStub" d="M-150 418 l10 -7" stroke="${DK}" stroke-width="10" stroke-linecap="round" opacity="0"/>${wheel("aW1", -108)}${wheel("aW2", -470)}`;
    const glow = `<defs><radialGradient id="aGg"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".22" stop-color="#FFB02E" stop-opacity=".95"/><stop offset=".55" stop-color="#FF9A2E" stop-opacity=".4"/><stop offset="1" stop-color="#FF9A2E" stop-opacity="0"/></radialGradient></defs><g id="aGlow" opacity="0"><circle cx="-48" cy="490" r="92" fill="url(#aGg)"/><circle cx="-560" cy="462" r="70" fill="url(#aGg)"/></g>`;
    return `<div id="aBox" style="position:absolute;left:0;top:0;width:0;height:0;transform-origin:-296px 640px">${svg(back, 1)}${slot("aIr", rear)}${slot("aIn", people)}${svg(`<g clip-path="url(#aWc)"><defs><clipPath id="aWc"><path d="${WF}"/></clipPath></defs>${bag}</g>`, 3)}<div id="aFr" style="position:absolute;left:0;top:0;z-index:4">${svg(front + glow, 1)}</div></div>`;
  }
  const $ = (i) => document.getElementById(i), A = (i, k, v) => { const e = $(i); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  function pose(s) {
    const e = $("aBox"), tr = `translate(${s.x.toFixed(2)}px,${(s.y || 0).toFixed(2)}px) rotate(${(s.rot || 0).toFixed(3)}deg)`; if (e.__t !== tr) { e.style.transform = tr; e.__t = tr; }
    const v = s.on === false ? "none" : "block"; if (e.__v !== v) { e.style.display = v; e.__v = v; }
    A("aW1", "transform", `rotate(${(s.x / 58 * 57.3).toFixed(1)} -108 586)`); A("aW2", "transform", `rotate(${(s.x / 58 * 57.3).toFixed(1)} -470 586)`);
    A("aLamp", "fill", s.lamp ? "#FFE9A8" : "#E4E8E6"); A("aBl", "fill", s.blink > 0.3 ? "#FFB02E" : "#B9702C"); A("aGlow", "opacity", (s.blink || 0).toFixed(3));
    A("aGl", "transform", `translate(0 ${(150 * (s.glass || 0)).toFixed(1)})`); A("aGr", "transform", `translate(0 ${(150 * (s.glassR || 0)).toFixed(1)})`);
    const b = s.bag ?? 0; A("aBag", "opacity", b > 0.02 ? 1 : 0); A("aBag", "transform", `translate(${(-20 * (1 - b)).toFixed(1)} ${(82 * (1 - b)).toFixed(1)}) translate(-226 352) scale(${(0.66 + 0.34 * b).toFixed(3)} ${(0.04 + 0.96 * b).toFixed(3)}) translate(226 -352)`);
    A("aMir", "opacity", s.mir ? 1 : 0); A("aStub", "opacity", s.mir ? 0 : 1);
    [["aIn", s.inFront], ["aIr", s.inRear]].forEach(([n, f]) => { const zi = f ? "5" : "2", i = $(n); if (i.__z !== zi) { i.style.zIndex = zi; i.__z = zi; } });
    const b2 = s.bump || [0, 0, 0]; A("aBmp", "transform", `translate(${b2[0].toFixed(1)} ${b2[1].toFixed(1)}) rotate(${b2[2].toFixed(1)} -44 530)`);   /* the front bumper: hangs, then drops */
  }
  window.AUTO = { html, pose };
})();
