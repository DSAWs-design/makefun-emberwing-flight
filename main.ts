// EMBERWING — Ashfall Isles: entry program for the make.fun flight-game bounty.
// Node 22, standard library only. The game itself is the static site under game/
// (a single self-contained index.html: hand-written WebGL, no libraries, no
// network requests). This program hands it in: it copies game/ and screenshots/
// into the output directory and writes dossier.json with the vendored make.fun
// library, refusing loudly if the entry would break the scorer's caps.
//
// Play locally by opening game/index.html in a desktop browser, or serve the
// folder with any static file server. Outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this bounty: at most 4 screenshots of 256 KiB each,
// game/ within 993 entries / 48 MiB / 1000-byte paths.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`EMBERWING: dossier.json written to ${join(out, 'dossier.json')}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`EMBERWING: no dossier.json written — buildDossier refused this entry: ${err.message}`);
  console.error('Check screenshots/ (3–4 PNG/JPEG, each ≤ 256 KiB) and game/ size, then run again locally.');
  process.exitCode = 1;
}
