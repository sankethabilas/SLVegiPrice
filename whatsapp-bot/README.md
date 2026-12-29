# WhatsApp price bot

Posts a short Sinhala message to your farmers' WhatsApp group every time the website gets new prices
(the scraper checks hourly; new prices usually arrive once a day):

- Dambulla wholesale prices with 🔺/🔻 change
- Today's weather in 3-hour blocks for your location
- Rain times for today, tomorrow and the day after

It sends from **your own WhatsApp number**, linked like WhatsApp Web.

> **Risk:** this uses an unofficial WhatsApp Web client (Baileys). WhatsApp does not allow automated
> clients and can restrict or ban the number. Using a spare SIM for the bot is safer.

## Setup (once)

Needs Node.js 20+ on a computer that stays on (your PC, a Raspberry Pi or a small server).

```bash
cd whatsapp-bot
npm install
npm start
```

1. A QR code appears. On your phone: **WhatsApp → Settings → Linked devices → Link a device**, scan it.
2. In the farmers group, send: `!vegibot`
3. Share your location pin (📎 → Location → Send your current location) in the group or in
   "Message yourself". This is the place used for the weather forecast.
4. Optional: send `!test` to post the message right away.

From then on it checks the website every 10 minutes and posts once for each new set of prices.
Commands only work from your own number.

## Keep it running

- **Windows:** Task Scheduler → Create Task → Trigger "At log on" → Action: `cmd /c cd /d D:\projects\SLVegiPrice\whatsapp-bot && npm start`
- **Linux / Pi / server:** `npm install -g pm2 && pm2 start npm --name vegi-bot -- start && pm2 save && pm2 startup`

## Other commands

```bash
npm run preview -- --lat 7.86 --lon 80.65 --place දඹුල්ල   # print the message from live data, no WhatsApp
npm test                                                  # message self-check
```

## Files

- `auth/` – your WhatsApp session keys. Anyone with this folder can use your WhatsApp. Never share or commit it.
- `state.json` – the group, location and the last prices sent.
- If WhatsApp logs the bot out, delete `auth/` and run `npm start` to scan again.
