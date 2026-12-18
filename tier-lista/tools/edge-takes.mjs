/* free edge-tts takes, one per line → assets/vo-takes/<id>.mp3 (+ edge word boundaries .json): node tools/edge-takes.mjs [id …]
   Tier lista cast (NARACIJA.md): Kenan Goran · Haris Srecko higher/faster · Tarik Goran pitched · Dino Srecko pitched · Faruk Srecko lower · Edin Goran pitched up.
   Spoken letters: F = "Ef", D = "De", C = "Ce", S = "Es"; "Chairo" = "Čeiro"; commas dropped where speech runs through. */
import { spawnSync } from "node:child_process";
const G = "bs-BA-GoranNeural", S = "hr-HR-SreckoNeural";
const KEN = [G, "+8%", "-4Hz"], HAR = [S, "+16%", "+14Hz"], TAR = [G, "+14%", "+22Hz"], DIN = [S, "+10%", "-14Hz"], FAR = [S, "+6%", "-24Hz"], EDI = [G, "+6%", "+34Hz"];
const L = [
  /* owner round 6: the new opening (Haris asks, Kenan tosses the trimmer and answers); "Tier" spoken as English "tir": r6 "Tir lista" (two words: local Whisper hears "Tir lista klijenata" exactly; the r3 spelling "Tirlista" came back "Tirulista kvijenata") */
  /* owner round 7: h1 without the comma before "brate" (no pause); h2 keeps r6's "Tir lista" (the comma version "…ovo, Tir lista" came back "tirulista");
     l1 "U ef ti ide…" (F spelled "ef": of 7 spellings local Whisper always writes "U FT ide" / "U Fti ide", the F is always heard) */
  ["h1", ...HAR, "Kakva su ovo slova brate?"], ["h2", ...KEN, "Eh, pazi sad ovo. Tir lista klijenata."],
  ["l1", ...KEN, "U ef ti ide ko ne dođe, ne javi, a sutra pita jesi slobodan."], ["l2", ...HAR, "Ovo je lično."], ["l3", ...KEN, "De. Dovede dijete bez najave."],
  ["l4", ...FAR, "Može i mali kad smo već tu?"], ["l5", ...TAR, "De, je gore od ef!"], ["l6", ...DIN, "Nema šanse."], ["l7", ...KEN, "De bar plati dvojicu."], ["l7b", ...DIN, "Jesam reko."],   /* owner round 9: Dino on the eto bench shot */
 
  ["l8", ...KEN, "Ce. Samo malo skrati."], ["l9", ...EDI, "Malo. Ovako."], ["l10", ...HAR, "Ja sam ti pokazao jednom."], ["l11", ...KEN, "A! Kasni pet minuta al javi."],
  ["l12", ...HAR, "To sam ja!"], ["l13", ...KEN, "Ti ne javiš."], ["l14", ...KEN, "Es. Dođe na vrijeme, plati, šuti i ostavi recenziju."], ["l15", ...HAR, "Pa to sam ja"],
  ["l16", ...KEN, "Es šuti."], ["l17", ...KEN, "Zato es ima svoju cijenu. Posebni klijenti, Mirza, minus dvadeset."], ["l18", ...TAR, "A mi ostali?"],
  ["l19", ...KEN, "Svako šesto šišanje besplatno. Ko ne dođe ne broji se."], ["l20", ...HAR, "A ja? Jesam li es?"], ["l21", ...KEN, "Sad si možda Be."],
  /* owner round 5: the owner's outro copy. "frizér" (accent): of 10 spellings the one local Whisper (medium, bs) writes as "frizer"; plain "frizer" → "frizeru" / English-forced "freezer" */
  ["cta", ...KEN, "Imaš li ti svoju listu klijenata? Napiši frizér u komentar i dobiješ aplikaciju besplatno."],
];
const only = process.argv.slice(2);
for (const [id, v, r, p, t] of L) { if (only.length && !only.includes(id)) continue;
  const o = spawnSync("python3", ["tools/tts.py", v, r, `assets/vo-takes/${id}.mp3`, `assets/vo-takes/${id}.json`, t], { encoding: "utf8", env: { ...process.env, TTS_PITCH: p } });
  if (o.status) console.log(id, o.stderr.slice(-300)); else process.stdout.write(id + " "); }
