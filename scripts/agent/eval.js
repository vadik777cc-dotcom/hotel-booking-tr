import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../../.agent/eval');
fs.mkdirSync(outDir, { recursive: true });

const check = spawnSync('node', ['scripts/check.js'], { encoding: 'utf8' });
const result = { at: new Date().toISOString(), check: check.status === 0 };
fs.writeFileSync(path.join(outDir, 'eval.json'), JSON.stringify(result, null, 2));
console.log('[agent:eval]', result.check ? 'PASS' : 'FAIL');
process.exit(result.check ? 0 : 1);
