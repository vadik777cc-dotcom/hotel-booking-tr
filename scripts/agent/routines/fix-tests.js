import { spawnSync } from 'child_process';
console.log('[agent:routine:fix-tests] running e2e...');
const r = spawnSync('npx', ['playwright', 'test'], { stdio: 'inherit', shell: true });
process.exit(r.status ?? 1);
