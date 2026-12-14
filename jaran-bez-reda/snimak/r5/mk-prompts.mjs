// builds snimak/r5/prompts.json: 4 takes per line (tags A @0.3, tags B @0.0, tags A fast @0.4 ×1.08, tags C @0.2 ×1.05)
import { writeFileSync } from "node:fs";
const L = [
  ["v01", "mihael", "Brate ubaci me jarani smo!", ["[excited] [cocky]", "[loud] [pushy] [grinning]", "[excited] [cocky]", "[playful] [warm] [pushy]"]],
  ["v02", "ivan", "Trojica zakazanih sjede a svi gledaju u mene ko da sam ih izdao.", ["[confident] [smirking]", "[sarcastic] [amused]", "[confident] [smirking]", "[cocky] [ironic]"]],
  ["v03", "martin", "Ja sam u pet brate.", ["[deadpan] [annoyed]", "[flat] [dry] [unimpressed]", "[deadpan] [annoyed]", "[annoyed] [bored]"]],
  ["v04", "mihael", "Ja sam ti prvi dao glavu kad si šišo u kupatilu!", ["[offended] [pushy]", "[outraged] [loud]", "[offended] [pushy]", "[indignant] [dramatic]"]],
  ["v05", "ivan", "A u glavi mi je bilo ovako.", ["[calm] [mischievous]", "[sly] [smirking]", "[calm] [mischievous]", "[confident] [teasing]"]],
  ["v06", "mihael", "Jarani smooo!", ["[shouting] [excited]", "[screaming] [happy]", "[shouting] [excited]", "[yelling] [cheerful]"]],
  ["v07", "ivan", "Brate zakaži se ko čovjek.", ["[calm] [cocky]", "[calm] [firm]", "[calm] [cocky]", "[deadpan] [confident]"]],
  ["v08", "mihael", "Promijenio si se otkad imaš salon.", ["[hurt] [dramatic]", "[wounded] [melodramatic]", "[hurt] [dramatic]", "[offended] [theatrical]"]],
  ["v09", "ivan", "Pet minuta kasnije u grupi neki ljudi zaborave odakle su.", ["[amused] [storytelling]", "[smirking] [ironic]", "[amused] [storytelling]", "[sarcastic] [amused]"]],
  ["v10", "ivan", "A ja šišam redom ko se zakazao u Čejru.", ["[confident] [relaxed]", "[cocky] [calm]", "[confident] [relaxed]", "[smug] [satisfied]"]],
  ["v11", "ivan", "Uveče gle ko mi se zakazao.", ["[smirking] [amused]", "[amused] [surprised]", "[smirking] [amused]", "[cocky] [playful]"]],
  ["v12", "ivan", "Jaran si al termin nisi.", ["[cocky] [smug]", "[confident] [smirking]", "[cocky] [smug]", "[playful] [cocky]"]],
  ["v13", "mihael", "A popust za jarana?", ["[sulky] [cheeky]", "[pleading] [cheeky]", "[sulky] [cheeky]", "[hopeful] [pushy]"]],
  ["v14", "ivan", "Popust ti je što nisi izletio kroz prozor.", ["[deadpan] [dry]", "[dry] [smirking]", "[deadpan] [dry]", "[calm] [sarcastic]"]],
  ["v15", "ivan", "Pošalji ovo svom frizeru. A ti napiši je li ti jaran ikad tražio preko reda?", ["[friendly] [confident]", "[warm] [cocky]", "[friendly] [confident]", "[playful] [inviting]"]],
];
const S = [{ stability: 0.3 }, { stability: 0.0 }, { stability: 0.4, speed: 1.08 }, { stability: 0.2, speed: 1.05 }];
writeFileSync(new URL("./prompts.json", import.meta.url), JSON.stringify(L.map(([id, voice, text, tags]) => ({ id, voice, say: text.replace(/[.!?,]/g, ""),
  takes: tags.map((tg, k) => ({ text: `${tg} ${text}`, ...S[k] })) })), null, 1));
