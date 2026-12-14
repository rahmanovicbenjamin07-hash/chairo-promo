/* QA stills: own headless Chrome; waits for the 3D build (window.__hf.buildReady), then per time seeks the GSAP timeline AND
   dispatches hf-seek (lib/slope3d.js renders #gl on it), like the HyperFrames runtime does. */
const pp = require(process.env.PP);
(async () => {
  const b = await pp.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", protocolTimeout: 900000,
    args: ["--allow-file-access-from-files", "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  p.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log("CONSOLE:", m.text().slice(0, 300)); });
  // works without the internet: GSAP comes from the copy inside the hyperframes package
  await p.setRequestInterception(true);
  p.on("request", (r) => { if (/gsap@[\d.]+\/dist\/gsap\.min\.js/.test(r.url())) r.respond({ status: 200, contentType: "text/javascript", headers: { "Access-Control-Allow-Origin": "*" }, body: require("fs").readFileSync("C:/Users/Korisnik/AppData/Local/npm-cache/_npx/702923228c2ce1e6/node_modules/hyperframes/dist/vendor/npm/gsap@3.14.2/dist/gsap.min.js") }); else r.continue(); });
  await p.goto("file:///" + process.env.DIR + "/index.html", { waitUntil: "load", timeout: 300000 });
  const t0 = Date.now();
  // never hang silently: a module error (it kills lib/slope3d.js before it resolves buildReady) shows as PAGEERROR above
  const ok = await p.evaluate(async () => Promise.race([Promise.all(Object.values((window.__hf && window.__hf.buildReady) || {})).then(() => 1), new Promise((r) => setTimeout(() => r(0), 120000))]));
  if (!ok) { console.log("TIMEOUT: the 3D world never finished building (see PAGEERROR / CONSOLE above)"); await b.close(); process.exit(2); }
  console.log("loaded, 3D built in", Date.now() - t0, "ms", JSON.stringify(await p.evaluate(() => window.__shop && window.__shop.info())));
  // CAM='{"pos":[x,y,z],"tgt":[x,y,z],"fov":30}' → a QA camera (lib/shop3d.js window.__camOverride); NOOV=1 hides the DOM overlays
  if (process.env.CAM) await p.evaluate((c) => { window.__camOverride = JSON.parse(c); }, process.env.CAM);
  if (process.env.NOOV) await p.addStyleTag({ content: "#overlay,#sc-cafe,#hline,#turnbrand,#sc-end{display:none!important} #glwrap{filter:none!important}" });
  // CAMS='[cam|null, …]' (one per time, v3): a QA camera per still, so several framings test in one page load; files s-<i>-<t>.jpg
  const CAMS = process.env.CAMS ? JSON.parse(process.env.CAMS) : null; let qi = 0;
  for (const t of process.env.AT.split(",").map(Number)) {
    const t1 = Date.now();
    if (CAMS) await p.evaluate((c) => { window.__camOverride = c; }, CAMS[qi]);
    await p.evaluate((t) => { window.__timelines.main.seek(t, false); window.dispatchEvent(new CustomEvent("hf-seek", { detail: { time: t } })); return 1; }, t);
    await p.screenshot({ path: `${process.env.OUT}/s-${CAMS ? qi + "-" : ""}${t}.${process.env.PNG ? "png" : "jpg"}`, ...(process.env.PNG ? { type: "png" } : { type: "jpeg", quality: 82 }) }); qi++;
    if (process.env.VERBOSE) console.log(t, Date.now() - t1, "ms");
    if (process.env.FACE) console.log(t, JSON.stringify(await p.evaluate(() => window.__shop && window.__shop.info())));
  }
  console.log("ok");
  await b.close();
})();
