# one-off: people2d additions, film.js (two held pushes), index.html, config.js
p = 'lib/people2d.js'; s = open(p, encoding='utf8').read()
a = '''    none: () => "",
'''
assert a in s
s = s.replace(a, a + '''    /* ko-je-mirela: Maja's home bun: a centre-swept cap, a big loose knot on top with a scrunchie, strands by the ears */
    mbun: (c) => `<g class="mbn"><circle cx="80" cy="14" r="30" fill="${c}"/><circle cx="56" cy="22" r="16" fill="${c}"/><circle cx="105" cy="20" r="17" fill="${c}"/><path d="M62 4 Q78 -6 96 4 M66 20 Q82 10 98 20" stroke="rgba(0,0,0,.14)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M58 -6 Q50 -20 40 -20 M102 -8 Q112 -20 122 -18" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="56" y="34" width="48" height="12" rx="6" fill="#E7C266"/></g><path d="M19 112 Q12 42 80 38 Q148 42 141 112 Q138 84 122 72 Q100 66 84 54 Q66 70 40 76 Q24 86 19 112Z" fill="${c}"/><path d="M20 100 Q12 124 18 150 M140 100 Q148 124 142 150" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M84 54 Q104 62 124 74 M84 54 Q62 66 40 74" stroke="rgba(0,0,0,.12)" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    /* Mirela: a set perm, violet, high and round */
    mperm: (c) => `<g fill="${c}"><circle cx="80" cy="38" r="34"/><circle cx="48" cy="46" r="28"/><circle cx="112" cy="46" r="28"/><circle cx="26" cy="72" r="22"/><circle cx="134" cy="72" r="22"/><circle cx="18" cy="100" r="17"/><circle cx="142" cy="100" r="17"/><circle cx="60" cy="62" r="17"/><circle cx="84" cy="60" r="17"/><circle cx="106" cy="64" r="16"/><circle cx="40" cy="74" r="13"/><circle cx="122" cy="76" r="13"/></g><g fill="none" stroke="rgba(255,255,255,.28)" stroke-width="4.5" stroke-linecap="round"><path d="M64 26 Q76 14 92 20"/><path d="M36 46 Q42 32 54 34"/><path d="M106 32 Q120 34 124 46"/><path d="M20 72 Q22 62 32 60"/><path d="M76 52 Q84 46 92 52"/></g>`,
''')
a = '''<circle cx="100" cy="106" r="17"/><path d="M77 104 Q80 100 83 104 M43 102 L26 98 M117 102 L134 98"/></g>` : "";
'''
assert s.count(a) == 1
s = s.replace(a, a + '''    const shades = L.shades ? `<g class="shd"><path d="M22 96 L42 94 M118 94 L138 96" stroke="#141414" stroke-width="6"/><path d="M36 90 H76 Q78 124 56 124 Q36 124 36 90Z M84 90 H124 Q124 124 104 124 Q82 124 84 90Z" fill="#1B1B20"/><path d="M74 94 Q80 90 86 94" stroke="#141414" stroke-width="6" fill="none"/><path d="M46 98 L58 98 L48 112Z M94 98 L106 98 L96 112Z" fill="rgba(255,255,255,.22)"/></g>` : "";
''')
a = '''            ${glasses}
'''
assert s.count(a) == 1
s = s.replace(a, '''            ${glasses}${shades}
''')
a = 'const pants = L.pants || "#1F2B48", dk = "#1c1c1c", boot = L.boot || dk;'
assert s.count(a) == 1
s = s.replace(a, '''const pants = L.pants || "#1F2B48", dk = "#1c1c1c", boot = L.slip ? "#F08CA8" : L.boot || dk;
    const ears = (x) => L.slip ? `<g><ellipse cx="${x - 8}" cy="408" rx="5" ry="13" fill="#F08CA8" transform="rotate(-14 ${x - 8} 408)"/><ellipse cx="${x + 8}" cy="408" rx="5" ry="13" fill="#F08CA8" transform="rotate(14 ${x + 8} 408)"/><ellipse cx="${x}" cy="424" rx="22" ry="12" fill="#F08CA8"/><circle cx="${x - 7}" cy="422" r="2.4" fill="#1b1b1b"/><circle cx="${x + 7}" cy="422" r="2.4" fill="#1b1b1b"/><circle cx="${x}" cy="427" r="3" fill="#fff"/></g>` : "";''')
for x in (60, 100):
    a = f'<ellipse cx="{x}" cy="424" rx="22" ry="10" fill="${{boot}}"/></g>'
    assert s.count(a) == 1, x
    s = s.replace(a, a[:-4] + f'${{ears({x})}}</g>')
s = s.replace('creaseP: q("creaseP"),', 'creaseP: q("creaseP"), shd: q("shd"), mbn: q("mbn"),')
a = '    if (p.flush) setO(p.flush'
assert s.count(a) == 1
s = s.replace(a, '''    if (p.shd) setT(p.shd, `translate(0 ${f2(st.shY || 0)})`);   // ko-je-mirela: the sunglasses slide up onto the hair (negative)
    if (p.mbn) setT(p.mbn, `rotate(${f2(st.bn || 0)} 80 44)`);
''' + a)
open(p, 'w', encoding='utf8').write(s)

f = open('lib/film.js', encoding='utf8').read()
i = f.index('  /* ================= B. Zlatko'); j = f.index('  /* ================= the END card')
B = '''  /* ================= B. the two pushes: the phone held out at us by the one who found it (the face above it) ================= */
  function heldPush(rig, host, bn, pid, P, lock, wp, sk, a, p0, b) {
    const saved = window.CHAIRO.lock; window.CHAIRO.lock = Object.assign({}, saved, lock);
    const ph = IPhone.create($(host), { id: pid, time: "", battery: 100, glare: false });
    ph.content.innerHTML = `<div class="lay" style="visibility:visible">${Screens.lock()}</div>`; window.CHAIRO.lock = saved;
    ph.content.querySelector(".wp").style.background = wp;
    $(rig).insertAdjacentHTML("beforeend", `<svg class="hands" width="720" height="1120" viewBox="-360 -560 720 1120" aria-hidden="true">${[-1, 1].map((s) => [-40, 22, 84, 146].map((y) => `<rect x="${s < 0 ? -222 : 164}" y="${y - 24}" width="58" height="50" rx="25" fill="${sk}"/>`).join("")).join("")}</svg>`);
    const r0 = frameAt(195, 422, PX, 1300, 1.12), r1 = Object.assign({}, r0, { scale: 1.16, y: r0.y - 8 });
    show(rig, a); tl.fromTo(rig, { x: r0.x, y: r0.y + 900, scale: r0.scale, rotation: -5, opacity: 1 }, { y: r0.y, rotation: 0, duration: 0.24, ease: "power3.out", ...IR }, a);
    tl.fromTo(rig, { y: r0.y, scale: r0.scale }, { y: r1.y, scale: r1.scale, duration: Math.max(0.1, b - a - 0.4), ease: "sine.inOut", ...IR }, a + 0.25);
    if (p0 > a + 0.2) bake(rig, p0, p0 + 0.3, (t) => ({ rotation: 1.4 * Math.sin((t - p0) * 70) * (1 - (t - p0) / 0.3) }), 30);
    tl.fromTo(rig, { y: r1.y, rotation: 0 }, { y: r1.y + 1100, duration: 0.18, ease: "power2.in", ...IR }, b); hide(rig, b + 0.18);
    $(bn).innerHTML = `<div class="ai">${logoSvg(88, 79, 56)}</div><div class="tx"><div class="h"><span>${esc(P.app)}</span><span>${esc(P.when)}</span></div><div class="m">${esc(P.title)}</div><div class="s"><b>${esc(P.who)}</b>${esc(P.rest)}</div></div>`;
    gsap.set(bn, { x: 540, y: 1210, scale: 0.42, autoAlpha: 0 }); show(bn, p0);
    tl.fromTo(bn, { y: 1210, scale: 0.42 }, { y: 1020, scale: 1, duration: 0.26, ease: "back.out(1.5)", ...IR }, p0);
    tl.fromTo(bn, { y: 1020, scale: 1 }, { y: 1012, scale: 1.03, duration: Math.max(0.1, b - p0 - 0.28), ease: "none", ...IR }, p0 + 0.27);
    tl.fromTo(bn, { y: 1012 }, { y: 2100, duration: 0.18, ease: "power2.in", ...IR }, b); hide(bn, b + 0.18);
  }
  heldPush("#rigB", "#phB", "#bnP", "pb", Z.push, Z.lock, "#2B3F63", SK.a, c.phUp + 0.02, c.push, c.phDown);
  heldPush("#rigC", "#phC", "#bnQ", "pc", Z.push2, Z.lock2, "#C8573B", SK.a, c.home2 + 0.1, c.push2, c.ph2Down);

'''
f = f[:i] + B + f[j:]
f = f.replace('gsap.set(["#rigA", "#rigB"]', 'gsap.set(["#rigA", "#rigB", "#rigC"]').replace('"Kod njenih" v1: the DOM layer over the drawn world (lib/njenih2d.js)', '"Ko je Mirela?": the DOM layer over the drawn world (lib/mirela2d.js)')
open('lib/film.js', 'w', encoding='utf8').write(f)

h = open('index.html', encoding='utf8').read()
h = h.replace('<div class="hrig" id="rigB">', '<div class="hrig" id="rigC"><div class="hshadow"></div><div id="phC"></div></div>\n            <div class="hrig" id="rigB">')
h = h.replace('<div id="bnP" class="bn push" data-layout-ignore></div>', '<div id="bnP" class="bn push" data-layout-ignore></div>\n      <div id="bnQ" class="bn push" data-layout-ignore></div>')
open('index.html', 'w', encoding='utf8').write(h)

s = open('config.js', encoding='utf8').read()
s = s.replace('body: "Mirela, danas u 18:00"', 'who: "Mirela", rest: ", danas u 18:00"').replace('body: "Marko, sutra u 10:00"', 'who: "Marko", rest: ", sutra u 10:00"')
s = s.replace('  endCta:', '  lock2: { date: "petak, 25. decembar", time: "17:20", count: 0, messages: [] },\n  endCta:')
a = 'c.ph2Down = L.s("d6") - 0.14;\n    c.who2 = L.s("m11") - 0.12;'
assert a in s
s = s.replace(a, 'c.who2 = L.s("m11") - 0.12;\n    c.ph2Down = c.who2 - 0.04;')
s = s.replace('c.push2 = c.home2 + 0.3;', 'c.push2 = c.home2 + 0.34;').replace('gap: 1.35, say: "Ko je Marko"', 'gap: 1.75, say: "Ko je Marko"')
open('config.js', 'w', encoding='utf8').write(s)
