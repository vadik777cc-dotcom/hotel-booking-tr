import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mode = process.argv[2] || 'default';

const tasks = {
  'parallel-qa': [
    ['node', ['scripts/check.js']],
    ['node', ['scripts/qa/security-max.js']],
  ],
  default: [['node', ['scripts/check.js']]],
};

const queue = tasks[mode] || tasks.default;

async function run([cmd, args]) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'inherit', shell: false });
    p.on('close', code => (code === 0 ? resolve() : reject(new Error(`${cmd} failed`))));
  });
}

(async () => {
  const results = [];
  for (const task of queue) {
    try {
      await run(task);
      results.push({ task: task.join(' '), ok: true });
    } catch (e) {
      results.push({ task: task.join(' '), ok: false, error: e.message });
    }
  }
  const outDir = path.join(__dirname, '../.agent/eval');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'latest.json'), JSON.stringify({ at: new Date().toISOString(), results }, null, 2));
  if (results.some(r => !r.ok)) process.exit(1);
})();
