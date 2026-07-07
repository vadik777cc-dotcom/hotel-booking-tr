import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../../.agent/eval');
fs.mkdirSync(outDir, { recursive: true });

const checks = [
  fs.existsSync(path.join(__dirname, '../../public/css/main.css')),
  fs.existsSync(path.join(__dirname, '../../design/tokens.json')),
  fs.existsSync(path.join(__dirname, '../../.impeccable.md')),
];

fs.writeFileSync(path.join(outDir, 'visual.json'), JSON.stringify({
  at: new Date().toISOString(),
  passed: checks.every(Boolean),
  checks: ['main.css', 'tokens.json', 'impeccable.md'],
}, null, 2));

console.log('[agent:eval:visual]', checks.every(Boolean) ? 'PASS' : 'FAIL');
process.exit(checks.every(Boolean) ? 0 : 1);
