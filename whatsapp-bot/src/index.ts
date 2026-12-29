// WhatsApp bot: posts prices + a 3-day rain outlook to one group whenever the scraper publishes new prices.
// Linked to your own WhatsApp like WhatsApp Web (scan the QR once). Unofficial: see README for the risk.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import makeWASocket, { DisconnectReason, useMultiFileAuthState, type WAMessage } from '@whiskeysockets/baileys';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import { colomboHourKey, fetchForecast, reverseGeocode } from '../../src/utils/weather';
import { buildMessage } from './message';
import { fetchMeta, fetchVegetables, priceKey } from './site';

const AUTH_DIR = fileURLToPath(new URL('../auth', import.meta.url));
const STATE_FILE = fileURLToPath(new URL('../state.json', import.meta.url));
const CHECK_EVERY_MS = 10 * 60 * 1000;

interface State {
  groupJid?: string;
  location?: { lat: number; lon: number; name: string };
  lastSentKey?: string;
}

let state: State = await readFile(STATE_FILE, 'utf8').then(JSON.parse, () => ({}));
const saveState = () => writeFile(STATE_FILE, JSON.stringify(state, null, 2));

const { state: auth, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
// autoConnect: false makes the socket reconnect by itself after drops (Baileys' default policy)
const sock = makeWASocket({ auth, logger: pino({ level: 'warn' }), autoConnect: false });
let connected = false;
const startedAt = Math.floor(Date.now() / 1000);

sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', ({ connection, qr, lastDisconnect }) => {
  if (qr) {
    console.log('\nScan this QR in WhatsApp: Settings > Linked devices > Link a device\n');
    qrcode.generate(qr, { small: true });
  }
  if (connection === 'open') {
    connected = true;
    console.log('Connected to WhatsApp.');
    if (!state.groupJid) console.log('Next: send "!vegibot" in the farmers group.');
    else if (!state.location) console.log('Next: share your location pin in the group or in "Message yourself".');
    void checkForNewPrices();
  }
  if (connection === 'close') {
    connected = false;
    const code = (lastDisconnect?.error as { output?: { statusCode?: number } } | undefined)?.output?.statusCode;
    if (code === DisconnectReason.loggedOut) {
      console.error('Logged out from WhatsApp. Delete the whatsapp-bot/auth folder and run npm start to scan again.');
      process.exit(1);
    }
    console.log(`Disconnected (${code ?? 'unknown'}), reconnecting...`);
  }
});

async function postUpdate(): Promise<void> {
  if (!state.groupJid || !state.location) return;
  const { lat, lon, name } = state.location;
  const [meta, vegetables, forecast] = await Promise.all([fetchMeta(), fetchVegetables(), fetchForecast(lat, lon)]);
  await sock.sendMessage(state.groupJid, { text: buildMessage(vegetables, meta, forecast, name, colomboHourKey()) });
  state.lastSentKey = priceKey(meta);
  await saveState();
  console.log(`Posted prices for ${meta.report_date} to the group.`);
}

async function checkForNewPrices(): Promise<void> {
  if (!connected || !state.groupJid || !state.location) return;
  try {
    const key = priceKey(await fetchMeta());
    // First run: remember the current prices instead of posting old ones
    if (state.lastSentKey === undefined) {
      state.lastSentKey = key;
      await saveState();
      return;
    }
    if (key !== state.lastSentKey) await postUpdate();
  } catch (err) {
    console.error('Price check failed:', err);
  }
}

const reply = (msg: WAMessage, text: string) => sock.sendMessage(msg.key.remoteJid!, { text }, { quoted: msg });

// Commands are only taken from your own messages, sent after the bot started
sock.ev.on('messages.upsert', async ({ messages }) => {
  for (const msg of messages) {
    const jid = msg.key.remoteJid;
    if (!msg.key.fromMe || !jid || Number(msg.messageTimestamp) < startedAt) continue;
    const text = (msg.message?.conversation ?? msg.message?.extendedTextMessage?.text ?? '').trim().toLowerCase();
    const pin = msg.message?.locationMessage;

    try {
      if (text === '!vegibot') {
        if (!jid.endsWith('@g.us')) {
          await reply(msg, 'මෙය group එකක් තුළ යවන්න.');
          continue;
        }
        state.groupJid = jid;
        await saveState();
        await reply(msg, `✅ මිල සහ කාලගුණ පණිවිඩ මෙම group එකට යවනු ලැබේ.${state.location ? '' : '\n📍 දැන් ඔබේ ස්ථානය (location) share කරන්න.'}`);
      } else if (pin?.degreesLatitude != null && pin.degreesLongitude != null) {
        const lat = pin.degreesLatitude;
        const lon = pin.degreesLongitude;
        const name = pin.name || (await reverseGeocode(lat, lon).catch(() => null)) || '';
        state.location = { lat, lon, name };
        await saveState();
        await reply(msg, `📍 කාලගුණ ස්ථානය සුරකින ලදී${name ? `: ${name}` : ''}.`);
        await checkForNewPrices();
      } else if (text === '!test') {
        if (!state.groupJid || !state.location) {
          await reply(msg, 'මුලින් group එකේ "!vegibot" යවා, ඔබේ location share කරන්න.');
          continue;
        }
        await postUpdate();
      }
    } catch (err) {
      console.error('Command failed:', err);
    }
  }
});

setInterval(() => void checkForNewPrices(), CHECK_EVERY_MS);
// A failed first attempt is retried by the reconnect policy; don't let it crash the bot
await sock.connect().catch(err => console.error('Could not connect yet:', err.message));
