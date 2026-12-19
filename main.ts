// SKYWARD RUN — Dawn Circuit, an original arcade flight game for the
// make.fun "Make the best flight game" contest
// (best-flight-game-20261219-1200). The game is this directory's game/
// folder: one self-contained static page (game/index.html, inline CSS/JS,
// procedural canvas terrain/sky/aircraft/instruments, synthesized WebAudio
// sound, no assets and no network requests) that a desktop browser plays
// offline. You thread twelve glowing rings down a dawn river valley in a
// chase view with a full instrument panel, then land on the valley strip;
// three difficulties, score/combo, and victory/crash screens.
// This program hands the entry in: it copies game/ and screenshots/ to
// /output and writes /output/dossier.json with the vendored make.fun
// library. Serve locally with `node serve.ts` (http://localhost:8080);
// outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps, as the kit starter hands them in: at most 4
// screenshots of 256 KiB each, a bounded game/ tree, and the text budget
// that shapes dossier.json.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + join(out, 'dossier.json'));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
