/* Shared, seek-safe helpers for every layer (the 3D room, the 2D bubbles, the overlay).
   shake(t) -> { x, y, z }: the screen shake in px (+ the zoom that hides the edges).
   The 3D post pass, the bubble canvas and the overlay all apply the same numbers,
   so the whole frame shakes as one. */
(function () {
  const C = window.OC;
  function shake(t) {
    let x = 0, y = 0;
    // every buzz: a small vibration wobble
    for (const b of C.buzzes) {
      const k = t - b;
      if (k < 0 || k > 0.38) continue;
      const e = (1 - k / 0.38) ** 2;
      x += 6 * e * Math.sin(k * 96 + b);
      y += 4.5 * e * Math.sin(k * 123 + b * 2);
    }
    // the STOP slam
    const k = t - C.stop.slam;
    if (k >= 0 && k < 0.8) {
      const e = Math.exp(-k * 6.5);
      x += 44 * e * Math.sin(k * 72);
      y += 34 * e * Math.sin(k * 57 + 0.7);
    }
    const z = 1 + 2.3 * Math.max(Math.abs(x) / 1080, Math.abs(y) / 1920);
    return { x, y, z };
  }
  window.OCFX = { shake };
})();
