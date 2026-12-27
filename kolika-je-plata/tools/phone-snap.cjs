/* stills of lib/app-screens.js: node tools/phone-snap.cjs → snaps/cars/phone-*.png (2 px per pt) and the measured widths */
const os = require("os").homedir(), path = require("path"), pp = require(os + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), DIR = path.join(__dirname, "..");
(async () => {
  const b = await pp.launch({ executablePath: os + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); p.on("requestfailed", (r) => console.log("MISSING", r.url())); await p.setViewport({ width: 780, height: 1688 }); await p.goto("file://" + DIR + "/tools/phone-test.html"); await p.evaluate(() => { at(0); return document.fonts.ready; });
  await p.evaluate(() => Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 20px ChInter`)))); console.log(JSON.stringify(await p.evaluate(() => fits())));
  for (const [n, t] of [["phone-step", 0.2], ["phone-sweep", 1.4], ["phone-tap", 1.82], ["phone-rise", 1.9], ["phone-booked", 3]]) { await p.evaluate((t) => at(t), t); await p.screenshot({ path: `${DIR}/snaps/cars/${n}.png` }); }
  await b.close(); console.log("ok");
})();
