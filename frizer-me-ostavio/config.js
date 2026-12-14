/* config.js — THE source of truth for "Frizer me ostavio" (round 1, 2026-12-14). Built on ja-sam-prvi's code (drawn 2D world,
   lib/people2d.js figures, the red-tape headline, bubbles, whips, punch-ins); the story is SPEC.md / NARACIJA.md.
   The browser loads it with <script src="config.js">; tools/build.mjs loads it with vm (plain JS, no imports).
     npm run build → speaks the lines (edge-tts stand-ins), writes timing.js, mixes assets/audio/mix.wav (synth music + sfx)

   Story: Emir (25, shaggy) has been "na seen" from his barber Leo for three weeks; at night in his dark-blue room he watches Leo's
   storiju (Leo laughing with another client) → his 9 DMs, Seen → a voice message at 03:12 → Tarik with a döner bag → Kemo: spot
   tomorrow at 10 → other barbers full → Tarik pauses the storiju: the corner sticker "DM NE GLEDAM. ZAKAZIVANJE PREKO LINKA ↓" +
   link sticker "ZAKAŽI TERMIN", on every storiju since October → the real web booking (chairo.app/book) → Leo's push "Novi termin"
   → 08:30 in Leo's chair → Leo's inbox: 412 → Kemo's spot, Emir's sharp fade → glass quick CTA.
   Dates: tonight Monday 14.12.2026; booking Tuesday 15.12. 08:30; the spot Tuesday 10:00. */
window.Z = {
  /* ---------- 1. the voices ---------- edge-tts stand-ins ONLY (memory 2026-12-13: no ElevenLabs until the owner asks).
     Emir = bs-BA-GoranNeural; Tarik = hr-HR-SreckoNeural; Leo = hr-HR-SreckoNeural pitched down (deeper, calmer: a clearly
     different man from Tarik, who is never in the shop). Natural rate; config.squeeze trims dead air, never tempo. */
  voice: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%" },
  voices: {
    emir: { provider: "edge", id: "bs-BA-GoranNeural", rate: "+10%" },
    tarik: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+12%" },
    leo: { provider: "edge", id: "hr-HR-SreckoNeural", rate: "+4%", pitch: "-10Hz" },
  },
  squeeze: { thr: -40, maxPause: 0.12, keep: 0.1, head: 0.02, tail: 0.05 },
  captions: false,
  headline: null,

  /* ---------- 2. the script (NARACIJA.md, word for word) ----------  gap = silence BEFORE the line (negative = overlap).
     line.af = an ffmpeg filter on that line only (v04 = a voice message heard from the phone: band-limited) */
  vo: [
    { id: "v01", who: "emir", gap: 0.0, say: "Frizer me ostavio, i sad ga gledam na storiju kako šiša drugog." },
    { id: "v02", who: "emir", gap: 0.06, say: "Smije se s njim. Meni se nikad nije tako smijao." },
    { id: "v03", who: "emir", gap: 0.06, say: "Devet poruka, sve pročito, nijednu odgovorio." },
    { id: "v04", who: "emir", gap: 0.08, say: "Leo, šta sam ti uradio?", af: "highpass=f=320,lowpass=f=3400,equalizer=f=1500:t=q:w=1:g=4,volume=1.2" },
    { id: "v05", who: "tarik", gap: 0.06, say: "Brate, to je frizer, nije Amina." },
    { id: "v06", who: "emir", gap: 0.06, say: "A sutra u deset sam u Keminom spotu." },
    { id: "v07", who: "emir", gap: 0.05, say: "Svi ostali puni do ponedjeljka." },
    { id: "v08", who: "tarik", gap: -0.08, say: "Daj to. Čitaj ovo.", speak: "Daj to! Čitaj ovo!" },
    { id: "v09", who: "emir", gap: 0.06, say: "Od kad to stoji?" },
    { id: "v10", who: "tarik", gap: 0.05, say: "Od oktobra. Ti preskačeš tekst ko uslove korištenja.", speak: "Od oktobra. Ti preskačeš tekst ko-uslove korištenja." },
    { id: "v11", who: "emir", gap: 0.08, say: "Kliknem link, sutra u pola devet." },
    /* NARACIJA line 11 is split in two (same words): the real web flow runs in the pause, "Ima me!" lands on "Termin je zakazan" */
    { id: "v11b", who: "emir", gap: 1.2, say: "Ima me!" },
    { id: "v12", who: "leo", gap: 1.75, say: "Eto ga." }   /* fix-1: +0.9 so the push banner reads ≥ ~1.2 s before the move to Leo */,
    { id: "v13", who: "emir", gap: 0.45, say: "Tri sedmice, Leo." },
    { id: "v14", who: "leo", gap: 0.06, say: "Nisam te ja ostavio, brate. Imaš još četiristo ljudi ispred sebe u inboxu.", speak: "Nisam te ja ostavio, brate. Imaš još četiristo ljudi ispred sebe u inboksu." },
    { id: "v15", who: "emir", gap: 0.08, say: "Leo i ja smo opet zajedno." },
    { id: "v16", who: "emir", gap: 0.06, say: "Pošalji ovo svom frizeru. A ti napiši, koliko te dugo držao na seen?", speak: "Pošalji ovo svom frizeru. A ti napiši, koliko te dugo držao na sin?" },
  ],

  maxLength: 46,
  endHold: 0.6,
  fadeOut: 0.25,
  endSeconds: 0,

  /* ---------- 3. music ---------- synthesized in tools/build.mjs (style "seen"): moody lo-fi R&B (~92 BPM: Rhodes chords, soft
     kick + rim snare, no vinyl) from frame 0 → cues.drop ("Termin je zakazan") → a clean boom-bap beat (same tempo, punchy kick,
     snare, hats, a bass line) through the shop, the chair and the spot; never a dead stop; ducked under the voice. */
  music: { synth: true, style: "seen", bpm: 92, volume: 0.5, floorDb: -34 },
  sea: { volume: 0 },
  snowSfx: { carve: 0, crunch: 0, brake: 0, land: 0 },
  xmas: { jingle: 0, bells: 0 },

  /* ---------- 4. cues: every picture/sound moment, computed from the voice ---------- */
  cues: (L) => {
    const c = {}, mx = Math.max, mn = Math.min;
    /* ACT 1 — the bedroom (night). v01: frame 0 = Emir on the bed, sitting up against the wall, face lit by his phone (held, in
       the scene), the headline TRI SEDMICE / NA SEEN. complete; "storiju" → push in over his shoulder onto the storiju */
    c.hook = 0;
    c.storyIn = L.w("v01", "storiju") - 0.1;
    c.hookOff = L.w("v01", "šiša") - 0.05;          // the headline leaves as we reach the phone (≥ 2 s on screen)
    /* v02: punch into the storiju: Leo cracking up with the client; "Meni" → cut back to Emir's face, wounded */
    c.punchStory = L.s("v02") - 0.08;
    c.wounded = L.w("v02", "Meni") - 0.08;
    /* v03: the DM thread with Leo: his 9 messages climb one per beat, "Seen" lands on "pročito" */
    c.dm = L.s("v03") - 0.1;
    c.dmMsgs = []; { const a = c.dm + 0.12, b = L.w("v03", "pročito") - 0.12; for (let i = 0; i < 9; i++) c.dmMsgs.push(+(a + (b - a) * i / 8).toFixed(3)); }
    c.seen = L.w("v03", "pročito") + 0.05;
    /* fix-1: reaction punch-in on Emir's face on "nijednu odgovorio" (the room shot then moves on to the clock + Emir, 03:12) */
    c.faceN = L.w("v03", "nijednu") - 0.06;
    /* v04: 03:12 (the room clock flips), hoodie up, he holds the mic button: the voice-message bubble records */
    c.clock312 = L.s("v04") - 0.14;
    c.micDown = L.s("v04") - 0.04;
    c.micUp = L.e("v04") + 0.02;
    /* v05: the door opens: Tarik with the döner bag, deadpan (bubble) */
    c.door = L.s("v05") - 0.22;
    /* fix-1: TIME JUMP. 02:47 / 03:12 were an EARLIER night of the three weeks; on the whip into Tarik's entrance the wall clock
       spins forward (one smooth spin) to 21:40 = tonight, Monday 14.12. From here every clock / status bar reads 21:4x */
    c.jump0 = c.door; c.jump1 = c.door + 1.35;
    c.bub5a = L.s("v05") - 0.04; c.bub5b = L.e("v05") + 0.05;
    /* v06: ting: Kemo "Spot sutra u 10. Dođi uredan." on Emir's phone */
    c.kemo = L.w("v06", "sutra") - 0.12;
    /* fix-1: reaction punch-in: Emir's face on "Keminom spotu" (shocked: tomorrow, with THIS hair) */
    c.faceK = L.w("v06", "Keminom") - 0.08;
    /* v07: quick DMs to two other barbers, the replies land */
    c.others = L.s("v07") - 0.08;
    c.reply1 = L.w("v07", "puni") - 0.1;
    c.reply2 = L.w("v07", "ponedjeljka") + 0.05;
    /* v08: Tarik grabs the phone (on "Daj"), holds the storiju on pause, zooms into the corner sticker on "Čitaj" */
    c.grab = L.w("v08", "Daj") - 0.04;
    c.pause = c.grab + 0.3;
    c.zoom = L.w("v08", "Čitaj") - 0.06;
    c.bub8a = L.s("v08") - 0.04; c.bub8b = L.e("v08") + 0.05;
    /* v09: close on Emir's face (bubble) */
    c.face9 = L.s("v09") - 0.1;
    c.bub9a = L.s("v09") - 0.04; c.bub9b = L.e("v09") + 0.05;
    /* v10: Tarik taps back through the stories: the same sticker on every one (taps on the words) */
    c.back = L.s("v10") - 0.06;
    c.backTaps = [L.w("v10", "oktobra"), L.w("v10", "preskačeš"), L.w("v10", "tekst")].map((x) => +(x - 0.05).toFixed(3));
    /* fix-1: the burn lands on Emir: a two-shot (Tarik deadpan, Emir sheepish) from "ko uslove", the phone back in Emir's hand */
    c.face10 = L.w("v10", "tekst") + 0.27;
    c.bub10a = L.s("v10") - 0.04; c.bub10b = L.e("v10") + 0.05;
    /* v11: the link sticker → the real web booking (bsaas-landing book.ts copy): Leo → Fade → Utorak 15. → 08:30 → Tvoji podaci
       (browser autofill) → Upiši kod iz emaila → "Termin je zakazan" on "Ima me!" (= the drop) */
    c.tapLink = L.w("v11", "Kliknem") - 0.02;
    c.phoneBack = c.tapLink - 0.3;                  // back to the phone (Emir's hand) just before the tap
    c.web0 = c.tapLink + 0.04;
    {
      const a = c.web0 + 0.5, z = L.s("v11b") - 0.05, n = 6, st = (z - a) / n;
      c.tapBarber = a; c.tapService = a + st; c.tapDay = a + 2 * st; c.tapTime = a + 2.6 * st;
      c.tapDetails = a + 3.6 * st; c.codeType = a + 4.4 * st; c.tapConfirm = a + 5.4 * st;
      c.done = mx(z, c.tapConfirm + 0.18);
    }
    c.drop = c.done;
    /* v12: whip to Leo's shop (closing time): his phone on the station lights up: the push; Leo smiles, bubble "Eto ga." */
    c.shop = mx(L.e("v11b") + 0.04, c.done + 0.6);
    c.push = c.shop + 0.06;                          // fix-1: the phone wakes as we arrive (no black phone)
    c.leoMove = L.s("v12") - 0.28;                   // the camera leaves the banner for Leo; "Eto ga." lands on the word
    c.bub12a = L.s("v12") - 0.04; c.bub12b = L.e("v12") + 0.05;
    /* v13: morning: Emir in Leo's chair, the clock 08:30 (bubble) */
    c.chair = L.s("v13") - 0.16;
    c.bub13a = L.s("v13") - 0.04; c.bub13b = L.e("v13") + 0.05;
    /* v14: Leo turns his phone to Emir: the DM inbox, the "412" badge punch-in on "četiristo" (bubble, two parts) */
    c.turnPhone = L.s("v14") + 0.05;
    c.badge = L.w("v14", "četiristo") - 0.1;
    c.bub14a = L.s("v14") - 0.04; c.bub14m = L.w("v14", "Imaš") - 0.06; c.bub14b = L.e("v14") + 0.05;
    /* v15: Kemo's spot: the light rig, Kemo in sunglasses + chain, Emir sharp in the background; Kemo glances at the fade */
    c.spot = L.s("v15") - 0.14;
    c.glance = L.w("v15", "opet") - 0.05;
    /* v16: the glass quick CTA over the still-playing spot, all at once; the film ends ~0.6 s after the last word */
    c.cta = L.s("v16") - 0.04;
    c.filmEnd = L.e("v16") + 0.6;
    c.brand = c.filmEnd;
    /* lists for the sounds */
    c.whooshes = [c.dm, c.door, c.shop, c.chair, c.spot];
    c.tings = [c.kemo, c.reply1, c.reply2];
    c.taps = [c.micDown, c.pause, c.tapLink, c.tapBarber, c.tapService, c.tapDay, c.tapTime, c.tapDetails, c.tapConfirm, ...c.backTaps];
    c.pops = [c.bub5a, c.bub8a, c.bub12a, c.bub14a];
    c.pings = [c.push];
    return c;
  },

  /* ---------- 5. sound effects ---------- [cue, file, offset (s), volume, peak (s into the file), maxDur]  QUIET, one per beat */
  sfx: [
    ["door", "assets/sfx/es/doorbell-cut.wav", 0.0, 0.0, 0.0],
    ["door", "assets/sfx/x/flap-light.wav", 0.0, 0.12, 0.02],
    ["seen", "tick.wav", 0.0, 0.05, 0.0],
    ["clock312", "tick.wav", 0.0, 0.05, 0.0],
    ["grab", "flip-a.mp3", 0.0, 0.1, 0.02],
    ["badge", "pop.mp3", 0.0, 0.03, 0.012],
    ["glance", "shutter.wav", 0.0, 0.06, 0.02],
  ],
  ambience: [],
  sfxLists: [
    ["taps", "click-soft.mp3", 0.06, 0.0],
    ["whooshes", "whoosh-short.mp3", 0.02, 0.0],
    ["tings", "ting.wav", 0.035, 0.0],
    ["pops", "pop.mp3", 0.02, 0.012],
    ["pings", "ting.wav", 0.045, 0.0],
  ],
  ringback: null,
  clipper: null,
  buzzSfx: { msg: ["ting.wav", 0.1], call: ["ting.wav", 0.1], ping: null },
  buzzGain: [],
  cards: [],

  /* ---------- 6. look + copy ---------- */
  colors: { ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151" },
  phone: { sc: 1.8, x: 540, y: 960 },
  hookText: ["TRI SEDMICE", "NA SEEN."],   // red tape + gold label (ja-sam-prvi .hk .tape / .lab)
  /* the glass quick CTA (memory: glass blur + dark over the still-playing scene, no logo, no counter, whole block at once) */
  endCta: { lines: ["Pošalji ovo svom frizeru.", "Koliko te dugo frizer držao na seen?"], ask: "Napiši u komentar", barber: "Frizeri: Chairo je besplatan · link u biu" },
  /* Leo's push (app truth: barber push title "Novi termin", body "Ime: usluga, dan dd.mm. u hh:mm") */
  push: { app: "Chairo", title: "Novi termin", body: "Emir: Fade, uto 15.12. u 08:30", lockDate: "Ponedjeljak, 14. decembar", lockTime: "21:47" },
  /* the generic messenger / story copy on Emir's phone (no IG / WhatsApp marks) */
  phoneTime: "02:47", phoneTime2: "03:12",
  /* fix-1: tonight (after the time jump): Emir's status bar per beat (Kemo · the chat list · the taps back · the booking = 21:47) */
  phoneTonight: ["21:41", "21:43", "21:46", "21:47"],
  story: { handle: "leo.barber", ago: "2 h", sticker: ["DM NE GLEDAM.", "ZAKAZIVANJE PREKO LINKA ↓"], link: "ZAKAŽI TERMIN", count: 6 },
  dm: {
    name: "Leo", handle: "leo.barber", seen: "Seen",
    msgs: ["Brate ima li šta ove sedmice?", "Leo?", "Može i kasno, nije bitno", "Samo fade", "Halo??", "Vidim da si online", "Ok ništa", "Leo", "Jesmo li mi dobro?"],
    voice: "0:03",
  },
  kemo: { name: "Kemo", text: "Spot sutra u 10. Dođi uredan." },
  others: [{ name: "Studio Fade", ask: "Imaš li termin sutra ujutro?", reply: "Puno do ponedjeljka." }, { name: "Barber Dino", ask: "Imaš li šta sutra?", reply: "Javi se sutra." }],
  inbox: { title: "Poruke", unread: "412", rows: ["Imaš li termin danas?", "Brate može fade?", "Kad si slobodan?", "Ima li mjesta sutra", "Samo pitam…", "Može 10 min?"] },
  /* the WEB booking page chairo.app/book/<code> (bsaas-landing src/content/book.ts `bs`, word for word; look from
     components/auth-card.tsx + booking/*, Geist; kako-radi round 13 built the same page). Emir has never used the link, so the
     email is NOT remembered: details are filled by the browser's autofill, then the email code step, then done. */
  web: {
    url: "chairo.app/book/leo", progress: (s, n) => `Korak ${s} od ${n}`, back: "Nazad",
    barberTitle: "Izaberi frizera", serviceTitle: "Izaberi uslugu", timeTitle: "Izaberi dan i vrijeme",
    barbers: ["Leo"], services: [["Fade", "30 min", "15 KM"], ["Fade + brada", "45 min", "20 KM"]], pickService: 0,
    month: "decembar 2026.",
    days: [["uto", "15", "utorak, 15. decembar"], ["sri", "16", "srijeda, 16. decembar"], ["čet", "17", "četvrtak, 17. decembar"], ["pet", "18", "petak, 18. decembar"]], pickDay: 0,
    times: ["08:30", "13:00", "17:30"], pickTime: "08:30",
    detailsTitle: "Tvoji podaci", detailsBody: "Salon ih vidi uz termin. Na email ti šaljemo kod i potvrdu termina.",
    fields: [["Ime", "Emir"], ["Prezime", "Hodžić"], ["Email", "emir@email.com"], ["Broj telefona", "+387 61 234 567"]], submitDetails: "Nastavi",
    codeTitle: "Upiši kod iz emaila", codeBody: "Poslali smo šestocifreni kod na emir@email.com. Kod važi 10 minuta. Ako ga ne vidiš, pogledaj i u neželjenu poštu.",
    codeLabel: "Kod", code: "482916", submitCode: "Potvrdi termin",
    doneTitle: "Termin je zakazan", doneBody: "Potvrdu s linkom za otkazivanje poslali smo na emir@email.com.",
    reference: "Broj rezervacije", ref: "L8Q3TZ", when: "Kada", whenValue: "utorak, 15. decembar 2026. u 08:30", barber: "Frizer", service: "Usluga", shop: "Salon", shopName: "Leo's Barbershop",
  },
  booking: { appFont: "Plus Jakarta Sans", statusTime: "02:47", barbers: [], days: [], timesPick: [], done: { rows: [] } },
};
window.CHAIRO = { colors: { bg: "#141414", bgDeep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", black: "#000" }, booking: window.Z.booking };
