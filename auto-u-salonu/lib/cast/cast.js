/* lib/cast/cast.js: the cast of "Auto u salonu". Kenan = the established Kenan (platio-na-maturi). Emir: his left side is done, the right side still overgrown; CAST.bulk(0..1) = how much is left.
   CAST.dust(id, 0..1): the plaster dust on somebody's head. */
(function () {
  const S = P2.SKIN, f1 = (v) => Math.round(v * 10) / 10;
  Object.assign(P2.MOOD, {
    terrified: ["eyesO", "browU", "mD"], nervous: ["eyesO", "browS", "mW"], hopeful: ["eyesO", "browU", "mS"],
    cool: ["eyesO", "lidK", "browK", "mK"], angry: ["eyesO", "browF", "mD"], laugh: ["eyesH", "browU", "mG"], joy: ["eyesO", "browU", "mG"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], proud: ["eyesH", "browU", "mS"],
    dry: ["eyesO", "lidK", "browN", "mF"], call: ["eyesO", "browN", "mT"],
  });
  P2.HAIR.emir = (c) => P2.HAIR.fade(c) + `<clipPath id="ebC" clipPathUnits="userSpaceOnUse"><rect id="ebR" x="-60" y="-80" width="300" height="240"/></clipPath><g clip-path="url(#ebC)"><g transform="translate(160 0) scale(-1 1)" fill="${c}"><path d="M86 8 L86 72 L60 84 L30 90 L20 70 L30 30 L60 8Z"/><circle cx="66" cy="24" r="20"/><circle cx="42" cy="36" r="24"/><circle cx="26" cy="64" r="22"/><circle cx="17" cy="94" r="17"/><circle cx="16" cy="120" r="13"/><circle cx="52" cy="62" r="26"/><circle cx="40" cy="82" r="12"/><circle cx="60" cy="80" r="11"/><path d="M34 34 Q46 22 62 24 M22 66 Q24 52 34 46" stroke="rgba(255,255,255,.16)" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;
  const dustG = (id, y = 0) => `<g id="${id}" opacity="0"><circle cx="80" cy="106" r="60" fill="#D8D0C4" opacity=".26"/><g fill="#EFEAE0" transform="translate(0 ${y})"><ellipse cx="60" cy="54" rx="26" ry="9"/><ellipse cx="96" cy="50" rx="22" ry="8"/><circle cx="38" cy="66" r="7"/><circle cx="120" cy="64" r="8"/><circle cx="78" cy="44" r="8"/></g><g fill="#EFEAE0" opacity=".85"><circle cx="38" cy="132" r="4"/><circle cx="118" cy="138" r="5"/><circle cx="70" cy="86" r="3"/><circle cx="106" cy="82" r="3.5"/><circle cx="52" cy="146" r="3"/><circle cx="96" cy="124" r="2.6"/></g></g>`;
  const FRECK = `<g fill="#B9774A" opacity=".75"><circle cx="40" cy="122" r="2.4"/><circle cx="48" cy="126" r="2.4"/><circle cx="120" cy="122" r="2.4"/><circle cx="112" cy="126" r="2.4"/></g>`;
  const STUB = `<path d="M26 122 Q32 164 80 165 Q128 164 134 122 Q124 146 104 150 Q80 156 56 150 Q36 146 26 122Z" fill="#1b1512" opacity=".2"/>`;
  const LOOK = {
    kenan: { hairC: "#2A1D15", skin: S.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33", headTop: dustG("kD", -16) },
    emir: { shirt: "#6E8B5B", top: "hoodie", acc2: "#556E45", pants: "#33405E", skin: S.a, hair: "emir", hairC: "#5A3418", browC: "#4A2D18", browW: 7, belt: false, faceAdd: FRECK, headTop: dustG("eD") },
    emirCar: { shirt: "#6E8B5B", top: "hoodie", acc2: "#556E45", pants: "#33405E", skin: S.a, hair: "fade", hairC: "#5A3418", browC: "#4A2D18", browW: 7, belt: false, faceAdd: FRECK },
    tarik: { shirt: "#3F6FB0", top: "tee", acc2: "#2F5890", pants: "#33405E", skin: S.a, hair: "side", hairC: "#1b1512", browC: "#1b1512", browW: 7, belt: false, faceAdd: STUB },
  };
  const at = (id, k, v) => { const e = document.getElementById(id); if (e && e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  window.CAST = { LOOK, bulk: (q) => at("ebR", "height", f1(80 + 145 * q)), dust: (id, q) => at(id, "opacity", f1(q * 10) / 10) };
})();
