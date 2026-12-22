/* Finds a secret (e.g. ELEVENLABS_API_KEY): the shell environment first, then a .env file in this
   project or the repo root (both gitignored). A .env line looks like:  ELEVENLABS_API_KEY=sk_...  */
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function secret(name) {
  if (process.env[name]) return process.env[name];
  for (const f of [path.join(ROOT, ".env"), path.join(ROOT, "..", ".env")]) {
    if (!existsSync(f)) continue;
    const m = new RegExp(`^\\s*${name}\\s*=\\s*"?([^"\\n]+)"?`, "m").exec(readFileSync(f, "utf8"));
    if (m) return m[1].trim();
  }
  return "";
}

export function needKey() {
  const k = secret("ELEVENLABS_API_KEY");
  if (!k) throw new Error("ELEVENLABS_API_KEY not found. Put it in the repo-root .env (ELEVENLABS_API_KEY=sk_...) or export it.");
  return k;
}
