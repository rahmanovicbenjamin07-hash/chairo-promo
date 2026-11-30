#!/usr/bin/env node
/* One version of the film per barbershop (round 5): build + render + final for every shop in config.shops.

     node tools/render-shops.mjs                 → every shipped shop → renders/kako-radi-<id>-final.mp4
     node tools/render-shops.mjs stefan still    → only these shops
     node tools/render-shops.mjs --snap [ids]    → no render: build + 7 key frames per shop → snaps/shops/<id>/ + snaps/shops/<id>.jpg
                                                   (the sign, the messenger, the typed code, the confirm sheet, Početna, "Gdje", the end card)
   npm run shops / npm run shops:snap do the same.

   Shipped = every config.shops entry except ids starting with "_" and entries marked `test: true` (brko, _long); name a test id
   explicitly to build it anyway. Never overwrites: an existing renders/kako-radi-<id>[-final].mp4 is first moved to
   renders/old/<name>-<its date>.mp4. At the end the project is rebuilt for config.defaultShop, so `npm run render` keeps
   giving the default version. */
import { readFileSync, existsSync, mkdirSync, renameSync, statSync, readdirSync } from "node:fs";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z;
const args = process.argv.slice(2), SNAP = args.includes("--snap"), named = args.filter((a) => !a.startsWith("--"));
const shipped = Object.keys(Z.shops).filter((id) => !id.startsWith("_") && !Z.shops[id].test);
const ids = named.length ? named : shipped;
for (const id of ids) if (!Z.shops[id]) { console.error(`no shop "${id}" in config.shops (${Object.keys(Z.shops).join(", ")})`); process.exit(1); }
const HF = ["--yes", "hyperframes@0.9.94"];
const run = (cmd, a, env) => { const r = spawnSync(cmd, a, { cwd: ROOT, stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, ...env } }); if (r.status !== 0) throw new Error(`${cmd} ${a.join(" ")} failed (${r.status})`); };
const stamp = (f) => { const d = statSync(f).mtime; const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`; };
const keepOld = (f) => { if (!existsSync(f)) return; mkdirSync(P("renders/old"), { recursive: true }); const to = P("renders/old", path.basename(f, ".mp4") + `-${stamp(f)}.mp4`); renameSync(f, to); console.log(`kept the old ${path.basename(f)} as renders/old/${path.basename(to)}`); };
// the moments that show the shop's name or code (film times; the film length does not depend on the shop)
const AT = [0.5, 2.9, 11.1, 12.3, 13.9, 24.6, 38.0];

const done = [];
try {
  for (const id of ids) {
    console.log(`\n==== ${id}: ${Z.shops[id].name} · ${Z.shops[id].code} ====`);
    run("node", ["tools/build.mjs"], { SHOP: id });
    if (SNAP) {
      const dir = P("snaps/shops", id);
      run("npx", [...HF, "snapshot", "--at", AT.join(","), "--no-end", "-o", dir, "--keep"]);
      const files = AT.map((t) => path.join(dir, `at-${String(t).replace(/\.0$/, "")}s.png`)).filter(existsSync);
      const inp = files.flatMap((f) => ["-i", f]);
      const fc = files.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(";") + ";" + files.map((_, i) => `[v${i}]`).join("") + `hstack=inputs=${files.length}`;
      execFileSync("ffmpeg", ["-v", "error", "-y", ...inp, "-filter_complex", fc, "-q:v", "3", P("snaps/shops", `${id}.jpg`)]);
      done.push(`snaps/shops/${id}.jpg`);
    } else {
      const TAG = process.env.TAG ? `-${process.env.TAG}` : ""; // TAG=v17 → kako-radi-<id>-v17.mp4 (a new name when an old file is locked open)
      const raw = P("renders", `kako-radi-${id}${TAG}.mp4`), fin = P("renders", `kako-radi-${id}${TAG}-final.mp4`);
      keepOld(raw); keepOld(fin);
      run("npx", [...HF, "render", "-o", path.relative(ROOT, raw)]);
      run("node", ["tools/final.mjs", raw]);
      done.push(path.relative(ROOT, fin));
    }
  }
} finally {
  // leave the project on the default shop
  if (ids.length !== 1 || ids[0] !== Z.defaultShop) { console.log(`\n(rebuilding the default shop: ${Z.defaultShop})`); run("node", ["tools/build.mjs"], { SHOP: Z.defaultShop }); }
}
console.log(`\ndone:\n  ${done.join("\n  ")}`);
