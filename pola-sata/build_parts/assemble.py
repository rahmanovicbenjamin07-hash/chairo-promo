# joins build_parts/*.js into lib/strip2d.js (edit the parts, then run this)
R = lambda f: open('build_parts/' + f, encoding='utf8').read()
hdr = '''/* lib/strip2d.js: "Pola sata", one comic page with eight panels; the camera flies from panel to panel and pushes into them.
   Every panel is a window (clip + ink frame) onto its own layers at depths: local camera = page camera - panel centre.
       screen = (540, 960) + k * (p - (cx, cy)),   k = 1000 / (Z - cz)
   People: lib/people2d.js with an ink line around them (CSS filter #ink). Seek-safe: renderAt(t) is a pure function of t.
   GENERATED from build_parts/ by build_parts/assemble.py. */
'''
parts = ['a_helpers.js', 'b_host.js', 'c_clock.js', 'q1_look.js', 'd_chair.js', 'e_cape.js', 'g_arms.js', 'h_cam.js', 'q2_panels.js', 'q3_pose.js', 'q4_shot.js', 'i_bub.js']
src = {p: (R(p) if p != 'b_host.js' else '  const host = () => byId("w2d");\n') for p in parts}
a = src['a_helpers.js']; src['a_helpers.js'] = a[a.index('  const Z = window.Z'):]
out = hdr + '(function () {\n' + '\n'.join(src[p] for p in parts) + '''
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.ke, "#F3A6A0"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
'''
open('lib/strip2d.js', 'w', encoding='utf8').write(out)
