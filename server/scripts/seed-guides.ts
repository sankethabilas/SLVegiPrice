// Validates public/data/crop_guides.json, then upserts it into the crop_guides collection by id.
// Usage: npm run seed:guides (re-run after editing the JSON)
import 'dotenv/config';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { db } from '../src/auth.js';
import { GUIDE_SECTION_KEYS, type CropGuide } from '../../src/types/index.js';

const dataDir = new URL('../../public/data/', import.meta.url);
const guides: CropGuide[] = JSON.parse(readFileSync(new URL('crop_guides.json', dataDir), 'utf8'));
const vegetableIds: string[] = JSON.parse(readFileSync(new URL('prices.json', dataDir), 'utf8')).map((v: { id: string }) => v.id);

// Self-check: every listed vegetable has a guide, sections are known and filled, no pesticide doses slipped in
const dose = /\d+(\.\d+)?\s*(ml|g|l)\s*(\/|per)\s*(\d+\s*)?(l|litre|liter)\b/i;
// Sinhala rakaransaya/yansaya need a zero-width joiner (්‍ර, ්‍ය); without it the text renders broken
const missingZwj = /්[රය]/;
for (const id of vegetableIds) assert.ok(guides.some((g) => g.id === id), `missing guide for ${id}`);
for (const g of guides) {
  assert.match(g.source_url, /^https:\/\/doa\.gov\.lk\//, `${g.id}: source_url must be a DOA page`);
  assert.ok(g.sections.length > 0, `${g.id}: no sections`);
  for (const s of g.sections) {
    const where = `${g.id}.${s.key}`;
    assert.ok((GUIDE_SECTION_KEYS as readonly string[]).includes(s.key), `${where}: unknown section key`);
    assert.ok(s.en.trim() && s.si.trim(), `${where}: en and si text required`);
    assert.ok(!dose.test(s.en) && !dose.test(s.si), `${where}: looks like a pesticide dose`);
    assert.ok(!missingZwj.test(s.si), `${where}: Sinhala ර/ය joiner missing`);
  }
}

const res = await db.collection('crop_guides').bulkWrite(
  guides.map((g) => ({ replaceOne: { filter: { id: g.id }, replacement: g, upsert: true } }))
);
console.log(`crop_guides: ${guides.length} guides checked, ${res.upsertedCount} inserted, ${res.modifiedCount} updated`);
process.exit(0);
