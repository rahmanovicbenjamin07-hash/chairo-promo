/* stills of lib/cars.js: node tools/cars-snap.cjs [name,name…] → snaps/cars/<name>.png (1080 wide) and <name>-300.png (the same view at 300 px) */
const os = require("os").homedir(), path = require("path"), pp = require(os + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), DIR = path.join(__dirname, "..");
(async () => {
  const b = await pp.launch({ executablePath: os + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); await p.setViewport({ width: 1080, height: 800 }); await p.goto("file://" + DIR + "/tools/cars-test.html");
  const sil = await p.evaluate(() => CARS.POST_ON_ROOF(0)); console.log("POST_ON_ROOF(0) =", sil);
  const wide = { w: 1080, h: 420, x0: -650, y0: -245, k: 1.5 }, both = { w: 1080, h: 420, x0: -1200, y0: -400, k: 0.82 }, S = { x: 0, vx: -640, post: { x: 60, tilt: 0 } };
  const SH = {
    clean: [wide, { ...S, vx: -900, post: { x: 900 } }], blink: [wide, { ...S, vx: -900, post: { x: 900 }, blink: 1 }],
    hit1: [{ ...wide, x0: -690 }, { ...S, vx: -622, hit1: 1, lightX: -640, lightY: -9, lightR: 14, post: { x: 900 }, vshake: 0 }], hits: [{ ...wide, x0: -650, y0: -245 }, { ...S, x: 0, vx: -900, hit1: 1, hit2: 1, lightX: -628, lightY: -9, lightR: 190, post: { x: -10, tilt: -6 } }],
    push: [both, { ...S, x: 0, vx: -579, hit1: 1, vrock: -1.6, rock: 0.6, lightX: -640, lightY: -9, vlamp: 1, senad: { mood: "push", look: 6 } }], bonk: [both, { ...S, vx: -760, hit1: 1, hit2: 1, lightX: -648, lightY: -9, roof: 1, post: { x: -10, tilt: sil - 1.5 }, senad: { mood: "oops", look: 6 } }],
    street: [both, { ...S, vx: -650, senad: { mood: "calm", look: 5 } }], van: [{ w: 1080, h: 640, x0: -560, y0: -340, k: 1.8 }, { x: 1400, vx: 0, post: { x: 900 }, senad: { mood: "push", look: 6 } }],
    vanc: [{ w: 1080, h: 640, x0: -260, y0: -310, k: 3.4 }, { x: 1400, vx: 0, post: { x: 900 }, senad: { mood: "calm", look: 6 } }], vano: [{ w: 1080, h: 640, x0: -260, y0: -310, k: 3.4 }, { x: 1400, vx: 0, post: { x: 900 }, senad: { mood: "oops", look: 6 } }],
    nose: [{ w: 1080, h: 640, x0: -260, y0: -190, k: 3.6 }, { ...S, vx: -900, post: { x: 900 } }], tail: [{ w: 1080, h: 640, x0: -620, y0: -190, k: 3.6 }, { ...S, vx: -1200, post: { x: 900 } }],
    nose2: [{ w: 1080, h: 640, x0: -260, y0: -190, k: 3.6 }, { ...S, vx: -1200, hit2: 1, post: { x: -10, tilt: -6 } }], tail2: [{ w: 1080, h: 640, x0: -660, y0: -190, k: 3.6 }, { ...S, vx: -1200, hit1: 1, lightX: -630, lightY: -9, lightR: 170, post: { x: 900 } }],
    mid: [wide, { ...S, vx: -900, hit1: 0.5, hit2: 0.5, post: { x: -4, tilt: -3 } }],
  };
  for (const n of (process.argv[2] || Object.keys(SH).join(",")).split(",")) { const [v, q] = SH[n]; for (const small of [0, 1]) { const s = small ? 300 / v.w : 1, o = { ...v, w: Math.round(v.w * s), h: Math.round(v.h * s), k: v.k * s }; await p.setViewport({ width: o.w, height: o.h }); await p.evaluate((o, q) => window.shot({ ...o, q }), o, q); await p.screenshot({ path: `${DIR}/snaps/cars/${n}${small ? "-300" : ""}.png` }); } }
  await b.close(); console.log("ok");
})();
