# Glasovna poruka v17: every voice in ElevenLabs (no more stand-in voices)

The film has 3 voices. All of them are free Microsoft stand-ins right now:

| who | now (stand-in) | ElevenLabs voice (Voice Library, website) |
|---|---|---|
| Narrator | edge-tts Vesna | **Sara – Sharp & Professional** (already in your voices) |
| Mirza (the client's voice note) | edge-tts Goran | **Adnan – Energetic, Educational** (young, casual; search "Adnan" in Voice Library, Croatian) · backup: **Davor – Conversational, Casual** |
| Mirza's mum, far away | edge-tts Vesna, pitched | **Zlata – Calm, Narrative and Relaxed** (middle-aged, Balkan accent) · backup: **Ivana – Energetic and spirited** |

**Settings for all:** model **Eleven v3** (the [tags] only work in v3) · language Croatian (or Bosnian if offered) ·
stability **Natural (~0.5)**. Generate **in the order below** and don't rename anything; just leave the files in Downloads.
I match them by time and voice name. If a take sounds wrong, generate that one again; I'll use the newest.

(The API can't do this for us: the API account has 0 credits left and free plans can't use library voices via the API.
The website works.)

---

## 1. Narrator: Sara, ONE generation per PART (4 files)

Paste each part as it is: **one sentence per line**, so she pauses between them and I can cut at the pauses.
Every sentence starts with [playful] (that keeps her happy-sounding; never [clear]). "Čero" is spelled that way on purpose
(so it's pronounced Chairo).

**Part 1: the turn (2 sentences)**
```
[playful] [confident] Više ti ne trebaju glasovne poruke.
[playful] Pređi na Čero.
```

**Part 2: how it works (4 sentences)**
```
[playful] [warm] Umjesto glasovnih, pošalješ mu svoj link.
[playful] Izabere frizera i uslugu,
[playful] vidi samo kad si slobodan,
[playful] i sam se zakaže.
```

**Part 3: why it's better (4 sentences)**
```
[playful] [impressed] Devet sekundi, umjesto četiri minute.
[playful] [relaxed] A tebi stigne samo: novi termin.
[playful] Bez poziva, bez glasovnih.
[playful] [warm] Ti šišaš na miru.
```

**Part 4: the ask (1 sentence)**
```
[playful] [excited] Pošalji ovo svom frizeru.
```

---

## 2. Mirza's voice note: Adnan, ONE generation

He's a client rambling into his phone: relaxed, chatty, loses the thread. It doesn't have to be perfect: only the first
second ("Ćao Kenane, brate… je l' me čuješ?") is heard clearly, and the rest is the sped-up "tape" while Kenan falls asleep.
Background noise or breaths are good.

```
[casual] Ćao Kenane, brate... je l' me čuješ? [sighs] Evo, vozim se... Slušaj, ovaj... [pause] [shouting] Čekaj, mama! Evo sad ću! [casual] Nego, šta sam ono htio... Ima li šta u petak? Il' subota... ma kad god tebi. [laughs] Nego slušaj, ono od prošli put... bio sam ti kod tetke u Zenici, i ona meni kaže... [sighs] ...i još nešto...
```

---

## 3. Mirza's mum, far away: Zlata, ONE generation

Shouting from the kitchen. I'll make it sound distant (another room) in the mix.

```
[shouting] Mirza! Ručak! [annoyed] Hladi se!
```

---

That's 6 files: 4 × Sara (parts 1–4), 1 × Adnan, 1 × Zlata. Tell me when they're in Downloads. I'll cut them in, time the picture
to the new voices and render the next version.
