/* Measures glyph advance widths of the local fonts in headless Chrome (for lib/fit.js).
   node tools/font-widths.cjs <path to puppeteer-core> assets/fonts widths.json [chrome exe]   (chrome: npx hyperframes browser path) */
const puppeteer = require(process.argv[2]);
const path = require("path"), fs = require("fs");
const fontDir = process.argv[3], out = process.argv[4];
(async () => {
  const b = await puppeteer.launch({ executablePath: process.argv[5] || "C:/Users/Korisnik/.cache/hyperframes/chrome/chrome-headless-shell/win64-158.0.8127.88/chrome-headless-shell-win64/chrome-headless-shell.exe", args: ["--allow-file-access-from-files"] });
  const p = await b.newPage();
  const faces = [];
  for (const [fam, file, w] of [["Plus Jakarta Sans","plus-jakarta-sans",[600,700,800]],["Inter","inter",[400,500,600,700]]]) for (const wt of w) for (const sub of ["latin","latin-ext"]) {
    const f = path.join(fontDir, `${file}-${sub}-${wt}-normal.woff2`);
    faces.push(`@font-face{font-family:"${fam}";font-weight:${wt};src:url(data:font/woff2;base64,${fs.readFileSync(f).toString("base64")}) format("woff2");${sub==="latin-ext"?"unicode-range:U+0100-02AF;":""}}`);
  }
  await p.setContent(`<style>${faces.join("")}</style><div id=x></div>`);
  const chars = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~ČĆŠŽĐčćšžđ·×–—’“”…";
  const res = await p.evaluate(async (chars) => {
    const specs = [["Plus Jakarta Sans",600],["Plus Jakarta Sans",700],["Plus Jakarta Sans",800],["Inter",400],["Inter",500],["Inter",600],["Inter",700]];
    for (const [f,w] of specs) { await document.fonts.load(`${w} 100px "${f}"`, chars); }
    const c = document.createElement("canvas").getContext("2d"); const o = {};
    for (const [f,w] of specs) { c.font = `${w} 100px "${f}"`; const t = {}; for (const ch of chars) t[ch] = Math.round(c.measureText(ch).width*10)/1000; o[`${f}|${w}`] = t; }
    // sanity: whole-string vs sum
    c.font = `800 100px "Plus Jakarta Sans"`; o.check = [c.measureText("BRKO BARBER").width, c.measureText("Barbershop Gentlemen's Club").width];
    return o;
  }, chars);
  fs.writeFileSync(out, JSON.stringify(res));
  console.log(JSON.stringify(res.check), Object.keys(res));
  await b.close();
})();
