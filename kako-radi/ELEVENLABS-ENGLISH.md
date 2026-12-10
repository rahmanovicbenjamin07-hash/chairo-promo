# Kako radi: English narration (ElevenLabs)

Same slots as the Bosnian voice files (assets/vo/v01 … v09). One generation per line.
Voice: Sara – Sharp & Professional · Eleven v3 · English · stability Natural. In English write "Chairo" as is.
Only v02 (shop name) changes per shop (v03b too, if the code should be spoken). First shop: Young Clippers · code 12345678 (not spoken). New shop: add it to config.js shops with lang: "en" (see youngclippers).

| File | Line |
|------|------|
| v01  | `[warm] [playful] You don't have to call us anymore, or wait for us to answer your message.` |
| v02  | `[playful] [warm] You can now book your appointments at [SHOP NAME] in the Chairo app.` |
| v03a | `[curious] First time?` |
| v03b | `[playful] [friendly] Enter our code [CODE] and you're straight in with us.` — if the code must not be spoken (Young Clippers 12345678) only the code word is cut: "Enter our code" · pause, the code typed · "and you're straight in with us." |
| v04  | `[clear] On Home, tap Book appointment.` |
| v05a | `Pick your barber,` |
| v05b | `the service,` |
| v05c | `the day and time.` |
| v06  | `[satisfied] And that's it. Booked.` |
| v07  | `[reassuring] The evening before, you'll get a reminder.` |
| v08a | `[light] Can't make it?` |
| v08b | `Move or cancel it in Appointments.` |
| v09  | `[warm] See you in the chair.` |
