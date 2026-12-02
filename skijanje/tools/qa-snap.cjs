const pp = require(process.env.PP);
(async () => {
  const b = await pp.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", protocolTimeout: 900000, args: ["--allow-file-access-from-files"] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  p.on("pageerror", (e) => console.log("PAGEERROR:", e.message));
  await p.goto("file:///" + process.env.DIR + "/index.html", { waitUntil: "load", timeout: 300000 });
  await new Promise((r) => setTimeout(r, 500)); console.log("loaded");
  for (const t of process.env.AT.split(",").map(Number)) {
    await p.evaluate((t) => { window.__timelines.main.seek(t, false); return 1; }, t);
    await new Promise((r) => setTimeout(r, 60));
    await p.screenshot({ path: `${process.env.OUT}/s-${t}.jpg`, type: "jpeg", quality: 80 });
  }
  console.log("ok");
  await b.close();
})();
