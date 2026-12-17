/* free edge-tts takes, one per line → assets/vo-takes/raw/<id>.mp3: node tools/edge-takes.mjs [id …] */
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
mkdirSync("assets/vo-takes/raw", { recursive: true });
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural", V = "bs-BA-VesnaNeural";
const N = [V, "+24%", "+2Hz"], K = [G, "+14%", "-8Hz"], A = [S, "+8%", "-22Hz"], D = [S, "+30%", "+12Hz"], F = [G, "+26%", "+30Hz"], H = [S, "+12%", "+34Hz"],
  T = [G, "+20%", "+12Hz"], DI = [S, "+22%", "-4Hz"], M = [S, "+22%", "+24Hz"];
const L = [
  ["n1", N, "Zamisli da imaš tri frizera i sva trojica traže slobodno istu subotu."],
  ["a2", A, "Svadba."], ["d2", D, "Svadba."], ["f2", F, "Svadba brate!"], ["k3", K, "Čija svadba?"], ["h4", H, "Moja."],
  ["k5", [G, "+8%", "-8Hz"], "A mene kad si mislio zvati?"], ["h6", H, "Pa, neko mora raditi."], ["n7", N, "I svaki kaže da je tražio prvi."],
  ["a8", A, "Rekao sam ti na stepenicama!"], ["d9", D, "Ja sam ti pisao!"], ["f10", F, "Ja još u oktobru!"], ["n11", N, "A ti to nisi nigdje zapisao."],
  ["k12", K, "Dogovorite se."], ["n13", N, "Dođe subota. Dogovorili su se."], ["t14", T, "Ja sam kod Amara u deset."], ["i15", [S, "+8%", "-4Hz"], "Ja, kod Adnana."], ["m16", [S, "+8%", "+24Hz"], "Ja, kod Faruka."],
  ["k17", K, "Svi u deset?"], ["t17", T, "Svi."], ["i17", [S, "+0%", "-4Hz"], "Svi."], ["m17", M, "Svi."], ["n18", N, "Sa Čeirom slobodan dan traže u aplikaciji."],
  ["n19", N, "Ti vidiš sva tri zahtjeva. Ko je tražio prvi prvi je na listi."], ["f20", [G, "+10%", "+30Hz"], "Jesam rekao?!"], ["k21", K, "Faruk može. Adnan može. Amare, ti radiš."],
  ["a22", A, "Što baš ja?!"], ["k22", [G, "+2%", "-8Hz"], "Zadnji si tražio."], ["n23", N, "A kod njih dvojice tu subotu niko ne može zakazati."], ["n24", N, "Subota, deset sati."],
  ["t25", T, "Ja sam kod Amara u deset."], ["a25", A, "Sjedi brate."], ["k26", K, "A mene niko nije zvao."], ["a27", A, "Neko mora raditi."],
  ["cta", N, "Hoćeš ovo u svoj salon? Napiši frizer u komentar i dobiješ besplatno."],
];
const only = process.argv.slice(2);
for (const [id, [v, r, p], t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/raw/${id}.mp3`, `assets/vo-takes/raw/${id}.tts.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); }
