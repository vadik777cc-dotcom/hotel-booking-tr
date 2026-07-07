import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = fs.readFileSync(path.join(root, 'public/css/main.css'), 'utf8');
const bad = ['#6366f1', '#8b5cf6', 'purple', 'gradient(135deg'];
const found = bad.filter(p => css.toLowerCase().includes(p));
console.log('[qa:visual:max]', found.length ? 'WARN' : 'PASS', found);
process.exit(0);
