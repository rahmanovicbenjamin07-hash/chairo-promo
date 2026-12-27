/* stills of lib/phone.js: node tools/phone-snap.cjs → snaps/phone-sheet.jpg (all states at 390 px, then 300 px and 620 px, then the flip).
   node tools/phone-snap.cjs one "t,t,…" width [turn] [scale] outdir → single PNGs. Prints the measured text widths. */
const os = require("os").homedir(), path = require("path"), pp = require(os + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), DIR = path.join(__dirname, ".."), A = process.argv.slice(2);
(async () => {
  const b = await pp.launch({ executablePath: os + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); p.on("requestfailed", (r) => console.log("MISSING", r.url())); await p.setViewport({ width: 1200, height: 1200 }); await p.goto("file://" + DIR + "/tools/phone-test.html");
  await p.evaluate(async () => { one(1, 390); await Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 20px ChInter`)).concat([600, 700, 800].map((w) => document.fonts.load(`${w} 20px "Plus Jakarta Sans"`, "Aščž…")))); await document.fonts.ready; });
  console.log(JSON.stringify(await p.evaluate(() => fits())));
  const shot = async ([w, h], file, k = 1) => { await p.setViewport({ width: Math.ceil(w), height: Math.ceil(h), deviceScaleFactor: k }); await p.screenshot({ path: file, ...(file.endsWith("jpg") ? { type: "jpeg", quality: 88 } : {}) }); };
  if (A[0] === "one") { for (const t of A[1].split(",").map(Number)) await shot(await p.evaluate((t, w, turn) => one(t, w, { turn }), t, +A[2], +(A[3] || 0)), `${A[5]}/one-${t}-${A[2]}${+A[3] ? "-" + A[3] : ""}.png`, +(A[4] || 1)); }
  else await shot(await p.evaluate(() => { const S = states().map((s) => ({ ...s, w: 390 })), at = (l, w) => ({ ...S.find((s) => s.label === l), w }), T = (turn, t = Z.T.cues.slow + 1.2) => ({ t, w: 300, turn, label: turn + "°" });
    return sheet([S.slice(0, 7), S.slice(7, 13), S.slice(13), ["kontakt", "ton 1", "HALO", "u zraku", "Harise…", "kraj", "1/3", "2/3", "3/3"].map((l) => at(l, 300)), ["kontakt", "linija", "Zakaži", "Zakazano"].map((l) => at(l, 620)), [0, 25, 50, 75, 90, 105].map((d) => T(d)), [...[130, 180, 230, 270, 300, 335].map((d) => T(d)), { ...at("Pozivanje", 1), t: Z.T.cues.ring2 + 0.4, w: 300, label: "u ruci", hand: 1 }]]); }), DIR + "/snaps/phone-sheet.jpg");
  await b.close(); console.log("ok");
})();
