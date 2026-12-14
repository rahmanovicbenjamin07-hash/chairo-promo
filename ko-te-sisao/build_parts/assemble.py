# joins build_parts/*.js into lib/soap2d.js (edit the parts, then run this)
R = lambda f: open('build_parts/' + f, encoding='utf8').read()
hdr = '''/* lib/soap2d.js: "Ko te šišao?", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, a multiplane camera, people from
   lib/people2d.js, centred speech bubbles instead of mouths). NEW here: a TV soap: the triple zoom, the wind that only blows for one man, curtains, a chair that turns.
   Seek-safe: renderAt(t) is a pure function of t. GENERATED from build_parts/ by build_parts/assemble.py. */
(function () {
'''
h = R('a_helpers.js'); h = h[h.index('  const Z = window.Z'):]
parts = ['b_sets.js', 'c_clock.js', 'd_chair.js', 't1_sets.js', 'e_cape.js', 'g_arms.js', 'h_cam.js', 't2_pose.js', 't3_shot.js']
out = hdr + h + ''.join(R(p) for p in parts)
out += '''
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.bar, "#F3D9A4"); });
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK, shot, dbg: () => ({ BUBS }) };
  build();
})();
'''
open('lib/soap2d.js', 'w', encoding='utf8').write(out)
