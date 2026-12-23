// LANTERN SLIPSTREAM GP — original pseudo-3D kart racer.
// Offline static game in game/. Copies game/ and screenshots/ to /output,
// writes dossier.json with buildDossier from vendor/makefun-game.ts
// (copied from the kit unchanged).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const required of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, required))) {
    console.error(`main.ts: missing ${required} beside main.ts — nothing handed in.`);
    process.exit(1);
  }
}
mkdirSync(out, { recursive: true });
for (const folder of ['game', 'screenshots'] as const) {
  cpSync(join(here, folder), join(out, folder), { recursive: true });
}
const shotCount = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).length;
console.log(`LANTERN SLIPSTREAM GP: game/ + ${shotCount} screenshot(s) copied to ${out}`);

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
