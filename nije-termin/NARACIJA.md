# NARACIJA: Nije bio termin (as built, v3)

Cast (free edge-tts stand-ins, no ElevenLabs):
- **Kenan**: bs-BA-GoranNeural +14% +2Hz
- **Amra**: hr-HR-GabrijelaNeural (+12% +8Hz; "samo vrhove" −4% +4Hz; ★ +4% −2Hz)
- **Lejla**: bs-BA-VesnaNeural +18% +28Hz, −4 dB
- **Ajla**: bs-BA-VesnaNeural +12% −14Hz, −4 dB

| id | who | line | time (s) |
|---|---|---|---|
| a1 | Amra | Jesi slobodan u petak? | 0.05–1.53 |
| k1 | Kenan | Jesam, dođi u 8. | 1.65–2.94 |
| k2 | Kenan | Šta radimo, malo sa strane? | 7.19–8.68 |
| a2 | Amra | …samo vrhove. | 10.78–11.73 |
| f1 | Lejla | ŠIŠA TE?? | 12.48–13.29 |
| f2 | Ajla | Rekla si da je spoj!! | 13.39–14.50 |
| a3 | Amra | Jesi slobodan u petak? | 19.85–21.33 |
| k3 | Kenan | Zakaži se u Chairu. (TTS: "Čeiru") | 21.45–22.57 |
| a4 | Amra ★ | Ne za šišanje, budalo. | 23.02–24.35 |
| cta | Kenan | Koliko tebi dnevno stigne „jesi slobodan”? | 25.40–27.58 |
| cta2 | Kenan | Pošalji ovo frizeru kojem treba aplikacija. | 27.70–29.96 |

Whisper (`transcribe.mjs --free`) heard every line in order. Quirks: "Samovrhove", "zašišanje", "čeiru", "frizer u", and an extra "i" before "jesi slobodan" in the CTA.
