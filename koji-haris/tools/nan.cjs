/* tools/nan.cjs: seeks every frame (and 0.011 s after it) and lists the times where the browser complains about a drawing attribute (NaN). Must be 0 before a render. node tools/nan.cjs */
const os = require("os").homedir(), pp = require(os + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), path = require("path");
(async () => {
  const b = await pp.launch({ executablePath: os + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", protocolTimeout: 600000, args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); let now = "load"; const seen = {};
  p.on("console", (m) => { const t = m.text(); if (t.startsWith("@@")) { now = t; return; } if (/Error|NaN/i.test(t)) { (seen[now] = seen[now] || []).push(t.slice(0, 160)); } });
  p.on("pageerror", (e) => console.log("PAGEERR", e.message));
  await p.goto("file://" + path.resolve(__dirname, "../index.html")); await p.evaluate(() => Promise.all(Object.values((window.__hf && window.__hf.buildReady) || {})));
  await p.evaluate(() => { const n = Math.round(window.Z.T.real * 30); const go = (t) => { console.log("@@" + t); window.__timelines.main.seek(t, false); window.dispatchEvent(new CustomEvent("hf-seek", { detail: { time: t } })); };
    for (let i = 0; i <= n + 3; i++) { go(i / 30); go(i / 30 + 0.011); } go(0); go(-0.01); });
  await new Promise((r) => setTimeout(r, 500)); const k = Object.keys(seen); console.log(k.length + " film times with invalid numbers (every frame and +0.011 s)"); for (const x of k.slice(0, 5)) console.log(x, seen[x].length, seen[x].slice(0, 3)); await b.close();
})();
