/* lib/cast/cast.js: the cast of "Kenan nije tu". Hair = lib/kosa.js, redrawn per frame into .kB (behind the face) and .kF (over the face). */
(function () {
  const S = P2.SKIN;
  Object.assign(P2.MOOD, { nervous: ["eyesO", "browS", "mW"], cool: ["eyesO", "lidK", "browK", "mK"], calm: ["eyesO", "browN", "mF"], warm: ["eyesO", "browN", "mS"], flat2: ["eyesO", "lidK", "browN", "mF"], annoyed: ["eyesO", "lidK", "browS", "mD"], yell2: ["eyesO", "browU", "mT"], worry: ["eyesO", "browS", "mD"] });
  P2.HAIR.kosa = () => `<g class="kB"></g>`;
  const tanK = `<path d="M31 104 Q31 82 54 82 H106 Q129 82 129 104 Q129 126 106 126 Q92 126 87 116 Q80 110 73 116 Q68 126 54 126 Q31 126 31 104Z" fill="#F3CFAF"/><path d="M22 98 L32 100 M138 98 L128 100" stroke="#F3CFAF" stroke-width="7"/>`;
  P2.HAIR.kenTan = (c) => tanK + P2.HAIR.quiff(c);
  const k = (o, extra = "") => ({ hair: "kosa", headTop: `<g class="kF"></g>${extra}`, belt: false, browW: 6, ...o });
  const kapa = `<g class="kapa"><path d="M20 72 Q14 30 80 24 Q146 30 140 72 Q80 58 20 72Z" fill="#F4F6F8"/><path d="M20 72 Q80 56 140 72 L139 84 Q80 70 21 84Z" fill="#1E3557"/><path d="M34 82 Q80 70 126 82 Q118 94 80 92 Q42 94 34 82Z" fill="#141a24"/><circle cx="80" cy="50" r="9" fill="#E7C266"/><circle cx="80" cy="50" r="4.5" fill="#1E3557"/></g>`;
  const vest = { shirt: "#1E3557", top: "shirt", acc2: "#1E3557", pants: "#17263F" };
  window.CAST = { LOOK: {
    haris: k({ shirt: "#3F74C4", top: "puffer", pants: "#2B2B33", skin: S.b, browC: "#2E1A0E" }),
    dino: k({ shirt: "#B0483A", top: "puffer", pants: "#33405E", skin: S.a, browC: "#8A5528" }),
    emir: k({ shirt: "#6E8B5B", top: "hoodie", acc2: "#556E45", pants: "#33405E", skin: S.a, browC: "#4A2D18", browW: 8 }),
    zena: { shirt: "#7B5AA6", top: "coat", acc2: "#E9E4D8", pants: "#3A3350", hair: "lady", hairC: "#3A2216", browC: "#3A2216", browW: 4.5, lashes: 1, lipC: "#B8434F", skin: S.a, belt: false },
    tv: k({ shirt: "#8C2F45", top: "coat", acc2: "#F4EEE2", pants: "#2B2B33", skin: S.a, browC: "#6E3520", browW: 4.5, lashes: 1, lipC: "#B8434F" }),
    skare: { shirt: "#7F9FB5", top: "tee", acc2: "#5F8096", pants: "#33405E", hair: "botched", hairC: "#3A2212", browC: "#2E1A0E", skin: S.b, belt: false },
    cop: k(vest, kapa), gol: k({ shirt: "#2FA36B", top: "sweater", acc2: "#F2EFE6", pants: "#141414", skin: S.b, browC: "#211A1A" }, `<g class="lopta" opacity="0"></g><g class="kF2"></g>`),
    kenan: { hairC: "#2A1D15", skin: "#A9663C", browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "sweater", acc2: "#F2EFE6", hair: "kenTan", pants: "#2B2B33" },
  },
  /* one frame of somebody's hair */
  hair(id, o, F2) { const b = document.getElementById(id), key = JSON.stringify(o); if (b.__h === key) return; b.__h = key; const r = KOSA.head(o); b.querySelector(".kB").innerHTML = r.back; b.querySelector(".kF").innerHTML = r.front; } };
})();
