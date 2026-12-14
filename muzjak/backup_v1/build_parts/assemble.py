# joins build_parts/*.js into lib/wild2d.js (edit the parts, then run this)
R = lambda f: open('build_parts/' + f, encoding='utf8').read()
hdr = '''/* lib/wild2d.js: "Mužjak", the drawn 2.5D world (engine: ko-je-mirela: flat matte layers at depths, one
   multiplane camera, people from lib/people2d.js, centred speech bubbles instead of mouths).
       screen = (540, 960) + k * (p - (cx, cy)),   k = 1000 / (Z - cz)
   Sets: FRONT (the barber's, three times of day), BUSH (the friend with the phone), SHOP, FIC; over them the leaves + the recording frame.
   Seek-safe: renderAt(t) is a pure function of t. GENERATED from build_parts/ by build_parts/assemble.py. */
(function () {
'''
h = R('a_helpers.js'); h = h[h.index('  const Z = window.Z'):]
parts = ['b_sets.js', 'c_clock.js', 'm1_look.js', 'd_chair.js', 'm2_sets.js', 'e_cape.js', 'g_arms.js', 'm3_pose.js', 'm5_date.js', 'h_cam.js', 'm4_shot.js', 'i_bub.js']
out = hdr + h + ''.join(R(p) for p in parts)
out += '''
  const portraitURL = (look, bg) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -2 180 235" width="360" height="470"><rect x="-10" y="-2" width="180" height="235" fill="${bg}"/>${P2.svg("pt", look)}</svg>`);
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { img.src = portraitURL(LOOK.edo, "#BFDDE6"); });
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
open('lib/wild2d.js', 'w', encoding='utf8').write(out)
