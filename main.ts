// Ember Cup — Floodlight Final: hand-in program (Node 22, standard library only).
// The game itself is the static site under game/ (one self-contained index.html that plays
// offline in desktop Chrome). This program copies game/ and screenshots/ from beside itself
// into the grader's /output (MAKEFUN_OUTPUT_DIR stands in outside the grader) and writes
// /output/dossier.json with the vendored make.fun library, which summarises the entry for
// the judge. It clears the output directory's contents child by child — never removing the
// directory itself, which an unprivileged grader user may not be able to delete — so a
// second run never leaves stale files behind, and it refuses loudly, listing every cap an
// entry breaks, instead of handing in something the scorer would reject.
import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: four screenshots of at most 256 KiB, game/ at most 993 entries and
// 48 MiB, no path under game/ longer than 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'));
  console.log(`Ember Cup handed in: game/ + ${shots.length} screenshots, dossier ${dossier.length} bytes.`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  // Name the usual suspects so a local run shows what to fix before submitting.
  const shotsDir = join(out, 'screenshots');
  if (existsSync(shotsDir)) {
    for (const name of readdirSync(shotsDir)) {
      const size = lstatSync(join(shotsDir, name)).size;
      if (size > 262144) console.error(`  screenshots/${name} is ${size} bytes (max 262144)`);
    }
  }
  process.exitCode = 1;
}
