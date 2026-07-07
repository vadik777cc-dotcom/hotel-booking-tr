import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const css = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/css/main.css'), 'utf8');
const tokens = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../design/tokens.json'), 'utf8');
console.log('[test:visual-assets]', css.includes('--color-accent') && tokens.includes('C4704B') ? 'PASS' : 'FAIL');
