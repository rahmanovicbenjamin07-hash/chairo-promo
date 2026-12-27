/* stills of lib/app-screens.js: node tools/phone-snap.cjs [fits] → snaps/phones/*.png (2 px per pt) and snaps/phones-sheet.jpg (each row starts with the app repo's design frame, which is OLDER than the code: the code wins); "fits" prints every text's width and line count instead */
const os = require("os").homedir(), path = require("path"), fs = require("fs"), pp = require(os + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), DIR = path.join(__dirname, ".."), OUT = DIR + "/snaps/phones";
(async () => {
  const b = await pp.launch({ executablePath: os + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); p.on("requestfailed", (r) => console.log("MISSING", r.url())); await p.setViewport({ width: 780, height: 1688 }); await p.goto("file://" + DIR + "/tools/phone-test.html");
  await p.evaluate(() => Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 20px ChInter`)))); const c = await p.evaluate(() => Z.T.cues), f = 1 / 30;
  const S = [["1-kenan-podijeli", "kenan", c.phone], ["2a-zubar-petak", "zubar", c.k15], ["2b-petak-istaknuto", "zubar", c.full + 0.3], ["2c-okrece", "zubar", (c.roll + c.sat) / 2], ["2d-ucitava", "zubar", c.sat + 0.1], ["2e-subota", "zubar", c.ten - f], ["2f-subota-istaknuto", "zubar", c.ten + 0.3], ["2g-dodir", "zubar", c.tap + 0.02], ["2h-zakazano-dolazi", "zubar", c.ok + 0.07], ["2i-zakazano", "zubar", c.k16 - f], ["3a-sestra-prvi-kadar", "sestra", c.k16], ["3-sestra", "sestra", c.k16 + 1], ["4-covjek", "covjek", c.k17 + 1]];
  if (process.argv[2] === "fits") { for (const [n, w, t] of S.filter((s) => /^(1|2a|2d|2e|2i|3|4)/.test(s[0]))) { await p.evaluate((w, t) => at(w, t, 1), w, t); console.log("\n" + n); for (const r of await p.evaluate((w) => fits(w), w)) console.log(r[2] > 1 ? " **" : "   ", r.join(" | ")); } }
  else { fs.mkdirSync(OUT, { recursive: true }); for (const [n, w, t] of S) { await p.evaluate((w, t) => at(w, t), w, t); await p.screenshot({ path: `${OUT}/${n}.png` }); } }
  await b.close();
  if (process.argv[2] !== "fits") {
    const F = os + "/dev/personal/bsaas-app/docs/design/frames/dizajn/", o = (n) => OUT + "/" + S.find((s) => s[0].startsWith(n + (n.length > 1 ? "" : "-")))[0] + ".png", L = [F + "04-3-vrijeme.png", ...["2a", "2b", "2c", "2d", "2e", "2f"].map(o), F + "06-zakazano.png", ...["2g", "2h", "2i", "3", "4", "1"].map(o)];
    const fl = L.map((f, i) => `[${i}]${f.startsWith(F) ? "crop=780:1688:40:40," : ""}scale=390:844:flags=lanczos,pad=402:856:6:6:white[v${i}]`).join(";") + ";" + [0, 7].map((r) => L.slice(0, 7).map((_, i) => `[v${r + i}]`).join("") + `hstack=7[r${r}]`).join(";") + ";[r0][r7]vstack";
    require("child_process").execFileSync("ffmpeg", ["-v", "error", "-y", ...L.flatMap((f) => ["-i", f]), "-filter_complex", fl, "-frames:v", "1", "-q:v", "2", DIR + "/snaps/phones-sheet.jpg"]);
  }
  console.log("ok");
})();
