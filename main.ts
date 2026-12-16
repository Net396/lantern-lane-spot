// Lantern Lane — make.fun entry packager.
// Copies game/ and screenshots/ into $MAKEFUN_OUTPUT_DIR (default /output)
// and writes dossier.json built with the vendored makefun-game helper.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(root, { text_max_bytes: 1024 * 1024 });
writeFileSync(join(out, 'dossier.json'), dossier);

// Final log line confirms where the game, screenshots, and dossier landed.
console.log(`Lantern Lane packaged to ${out} — game/ + screenshots/ copied, dossier.json written (${dossier.length} bytes)`);
