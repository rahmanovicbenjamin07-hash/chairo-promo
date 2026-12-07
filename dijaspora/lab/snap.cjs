/* lab/snap.cjs — QA stills of lab/people-lab.html. env: PP (puppeteer-core), OUT (dir), TAG (file prefix), SHOTS (comma list, default all),
   FREE='[{"n":"x","pos":[..],"tgt":[..],"fov":24}]' extra free cameras */
const pp = require(process.env.PP || "C:/Users/Korisnik/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/puppeteer-core");
const path = require("path");
(async () => {
  const b = await pp.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", protocolTimeout: 600000,
    args: ["--allow-file-access-from-files", "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1920 });
  p.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log("CONSOLE:", m.text().slice(0, 400)); });
  const file = "file:///" + path.resolve(__dirname, "people-lab.html").replace(/\\/g, "/");
  await p.goto(file, { waitUntil: "load", timeout: 120000 });
  const ok = await p.waitForFunction(() => window.__lab && window.__lab.ready, { timeout: 120000 }).then(() => 1, () => 0);
  if (!ok) { console.log("TIMEOUT"); await b.close(); process.exit(2); }
  console.log(JSON.stringify(await p.evaluate(() => window.__lab.info())));
  const all = await p.evaluate(() => window.__lab.shots);
  const list = process.env.SHOTS ? process.env.SHOTS.split(",") : all;
  const out = process.env.OUT || path.resolve(__dirname, "shots"), tag = process.env.TAG || "r";
  for (const n of list) {
    const [w, h] = await p.evaluate((n) => window.__lab.set(n), n);
    await p.screenshot({ path: `${out}/${tag}-${n}.jpg`, type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: w, height: h } });
  }
  for (const f of JSON.parse(process.env.FREE || "[]")) {
    const [w, h] = await p.evaluate((f) => window.__lab.free(f.pos, f.tgt, f.fov || 24, f.w || 1080, f.h || 1080), f);
    await p.screenshot({ path: `${out}/${tag}-${f.n}.jpg`, type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: w, height: h } });
  }
  console.log("ok");
  await b.close();
})();
