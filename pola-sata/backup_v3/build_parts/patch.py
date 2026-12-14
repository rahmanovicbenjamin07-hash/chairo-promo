# one-off: people2d (the stretched cap, the boing mop), film.js (no held pushes), the bubble's own top, the ink filter
p = 'lib/people2d.js'; s = open(p, encoding='utf8').read()
a = '    none: () => "",\n'; assert a in s
s = s.replace(a, a + '''    /* pola-sata: the cap is too small for what is under it: tufts stick out at the sides and under the brim */
    capt: (c) => `<g fill="${c}"><circle cx="18" cy="108" r="18"/><circle cx="142" cy="108" r="18"/><circle cx="14" cy="132" r="13"/><circle cx="146" cy="132" r="13"/><circle cx="24" cy="92" r="16"/><circle cx="136" cy="92" r="16"/></g><path d="M14 98 Q-8 92 -14 78 M146 98 Q168 92 174 78 M8 120 Q-10 124 -16 118" stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M40 84 Q46 104 56 88 Q64 102 74 88 Z" fill="${c}"/><path d="M14 84 Q0 -24 80 -32 Q160 -24 146 84Z" fill="#F8C93B"/><path d="M36 18 V70 M62 -4 V70 M90 -6 V70 M120 12 V70" stroke="#C9971A" stroke-width="5" fill="none"/><rect x="8" y="66" width="144" height="26" rx="12" fill="#FFE08A"/><path d="M8 79 H152" stroke="rgba(0,0,0,.10)" stroke-width="3"/><circle cx="80" cy="-36" r="16" fill="#FFFFFF"/>`,
    shagB: (c) => `<g class="boing">${HAIR.shag(c)}<path d="M18 66 Q-14 50 -22 26 M142 66 Q174 50 182 26 M46 14 Q34 -14 16 -18 M114 14 Q126 -14 146 -16 M14 112 Q-10 116 -20 106 M146 112 Q170 116 180 106" stroke="${c}" stroke-width="11" stroke-linecap="round" fill="none"/></g>`,
''')
open(p, 'w', encoding='utf8').write(s)
f = open('lib/film.js', encoding='utf8').read()
i = f.index('  /* ================= B. the two pushes'); j = f.index('  /* ================= the END card')
f = f[:i] + f[j:]
f = f.replace('"Ko je Mirela?": the DOM layer over the drawn world (lib/mirela2d.js)', '"Pola sata": the DOM layer over the comic page (lib/strip2d.js)')
open('lib/film.js', 'w', encoding='utf8').write(f)
b = open('build_parts/i_bub.js', encoding='utf8').read()
a = 'if (B.who === "up") { B.Tp = 290; B.Bm = B.Tp + H; continue; }'; assert a in b
b = b.replace(a, 'if (B.who === "up") { B.Tp = B.Tp || 290; B.Bm = B.Tp + H; continue; }')
open('build_parts/i_bub.js', 'w', encoding='utf8').write(b)
h = open('index.html', encoding='utf8').read()
a = '</style>'; assert h.count(a) == 1
h = h.replace(a, '      #w2d .pp > svg, #w2d .pp { overflow: visible } #w2d .pp { filter: url(#ink) }\n    </style>')
open('index.html', 'w', encoding='utf8').write(h)
