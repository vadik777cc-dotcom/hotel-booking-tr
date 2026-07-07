import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localesDir = path.join(__dirname, '../src/locales');
const files = ['tr.json', 'en.json', 'ru.json', 'ar.json'];

const tr = JSON.parse(fs.readFileSync(path.join(localesDir, 'tr.json'), 'utf8'));
const trKeys = Object.keys(tr).sort();

let ok = true;
for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(localesDir, file), 'utf8'));
  const keys = Object.keys(data).sort();
  const missing = trKeys.filter(k => !keys.includes(k));
  const extra = keys.filter(k => !trKeys.includes(k));
  if (missing.length || extra.length) {
    console.error(`[check] Locale ${file}: missing=${missing.length} extra=${extra.length}`);
    if (missing.length) console.error('  missing:', missing.slice(0, 5).join(', '));
    ok = false;
  }
}

const requiredFiles = [
  'docs/PRODUCT.md',
  'docs/ARCHITECTURE.md',
  'docs/I18N.md',
  'docs/DESIGN.md',
  'docs/DEPLOY.md',
  '.impeccable.md',
  'design/tokens.json',
];

for (const f of requiredFiles) {
  if (!fs.existsSync(path.join(__dirname, '..', f))) {
    console.error(`[check] Missing ${f}`);
    ok = false;
  }
}

if (!ok) process.exit(1);
console.log('[check] All checks passed');
process.exit(0);
