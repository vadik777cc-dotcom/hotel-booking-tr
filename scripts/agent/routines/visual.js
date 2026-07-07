import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
spawnImport(path.join(__dirname, 'eval-visual.js'));
console.log('[agent:routine:visual] done');

function spawnImport(p) {
  import(p);
}
