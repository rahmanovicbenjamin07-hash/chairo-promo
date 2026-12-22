/* episodes/signature.js: the signature move alone (test clip): flash → the photo is born → shutter → bank → revolving door → hotel. */
Object.assign(window.Z, {
  vo: [],
  cues: () => {
    const c = {};
    c.look = 0.12;                              // Tarik's eyes snap to the lens, chin up
    c.press = 0.3; c.flash = 0.55;
    c.close = c.flash + 0.04; c.closed = c.close + 0.26;   // the border closes round his head; from here the photo is still
    c.seam1 = 1.5; c.seam1End = c.seam1 + 0.46;            // the counter shutter
    c.pop = c.seam1End + 0.2;                              // the colleague pops up
    c.seam2 = 2.8; c.seam2End = c.seam2 + 0.5;             // the revolving door
    c.nod = c.seam2End + 0.22;
    c.brand = 4.2; c.filmEnd = c.brand;
    return c;
  },
  /* [cue, file, offset, volume, peak, maxDur]: one real sound per event */
  sfx: [["flash", "shutter.wav", 0, 2.8, 0, 0.3], ["seam1", "assets/sfx/dl/garage.wav", 0, 1.5, 0, 0.55], ["seam2", "whoosh-short.mp3", 0, 0.75, 0]],
  sfxLists: [],
});
