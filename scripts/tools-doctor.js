#!/usr/bin/env node
/**
 * Verify design agent toolchain for hotel-booking-tr.
 * Run: npm run tools:doctor
 */
import { existsSync, readdirSync, lstatSync, readFileSync } from 'fs';
import { execSync } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const checks = [];
let failed = 0;

function ok(name, detail) {
  checks.push({ ok: true, name, detail });
}
function bad(name, detail) {
  checks.push({ ok: false, name, detail });
  failed += 1;
}

function run(cmd) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  } catch {
    return null;
  }
}

// Skills symlinks
const agentsSkills = join(ROOT, '.agents/skills');
const cursorSkills = join(ROOT, '.cursor/skills');
const requiredSkills = [
  'impeccable',
  'design-taste-frontend',
  'emil-design-eng',
  'review-animations',
  'image-to-code',
  'redesign-existing-projects',
  'high-end-visual-design',
];

if (!existsSync(agentsSkills)) {
  bad('`.agents/skills`', 'missing — run scripts/setup-design-skills.sh');
} else {
  for (const name of requiredSkills) {
    const target = join(cursorSkills, name);
    if (existsSync(target)) ok(`skill:${name}`, 'linked in .cursor/skills');
    else bad(`skill:${name}`, 'not linked — run npm run tools:link-skills');
  }
}

// Puppeteer for impeccable detect URL
try {
  await import('puppeteer');
  ok('puppeteer', 'installed');
} catch {
  bad('puppeteer', 'missing — run npm install');
}

// Firecrawl CLI
const fc = run('firecrawl --status 2>&1');
if (fc && fc.includes('Authenticated')) ok('firecrawl CLI', 'authenticated');
else bad('firecrawl CLI', 'run `firecrawl login` or install firecrawl CLI');

// Impeccable context
const ctx = run('node .cursor/skills/impeccable/scripts/context.mjs 2>&1');
if (ctx && ctx.includes('PRODUCT.md')) ok('impeccable context', 'PRODUCT.md readable');
else bad('impeccable context', 'context.mjs failed');

// Docs alignment
if (existsSync(join(ROOT, 'docs/PRODUCT.md'))) ok('docs/PRODUCT.md', 'present');
else bad('docs/PRODUCT.md', 'missing');

// Stitch placeholder
const mcp = existsSync(join(ROOT, '.cursor/mcp.json'));
if (mcp) {
  const raw = readFileSync(join(ROOT, '.cursor/mcp.json'), 'utf8');
  if (raw.includes('YOUR_STITCH_API_KEY')) {
    bad('stitch MCP', 'placeholder key — set STITCH_API_KEY (see docs/TOOLS.md)');
  } else {
    ok('stitch MCP', 'API key set');
  }
}

// Server optional
const http = run('curl -s -o /dev/null -w "%{http_code}" "http://localhost:3847/tr"');
if (http === '200') ok('dev server', 'http://localhost:3847/tr');
else checks.push({ ok: null, name: 'dev server', detail: 'not running (npm start) — optional' });

console.log('\n=== Deniz Konağı tools:doctor ===\n');
for (const c of checks) {
  const icon = c.ok === true ? '✓' : c.ok === false ? '✗' : '○';
  console.log(`${icon} ${c.name}: ${c.detail}`);
}
console.log(failed ? `\n${failed} issue(s) need attention.\n` : '\nAll critical checks passed.\n');
process.exit(failed > 0 ? 1 : 0);
