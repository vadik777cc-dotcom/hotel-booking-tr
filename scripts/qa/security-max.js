import fs from 'fs';

const issues = [];

const appSrc = fs.readFileSync('src/app.js', 'utf8');
const apiSrc = fs.readFileSync('src/routes/api.js', 'utf8');
const adminSrc = fs.readFileSync('src/routes/admin.js', 'utf8');
const authSrc = fs.readFileSync('src/middleware/auth.js', 'utf8');

if (appSrc.includes('dev-secret') && process.env.NODE_ENV === 'production') {
  issues.push({ level: 'critical', msg: 'Default session secret in production' });
}

if (!authSrc.includes('bcrypt')) {
  issues.push({ level: 'high', msg: 'Admin auth should use bcrypt' });
}

if (!appSrc.includes('helmet')) {
  issues.push({ level: 'medium', msg: 'Missing helmet' });
}

if (!apiSrc.includes('rateLimit')) {
  issues.push({ level: 'high', msg: 'Missing rate limit on public booking API' });
}

if (!adminSrc.includes('rateLimit')) {
  issues.push({ level: 'medium', msg: 'Missing rate limit on admin login' });
}

if (!appSrc.includes('SESSION_SECRET is required')) {
  issues.push({ level: 'medium', msg: 'Production should require SESSION_SECRET' });
}

const critical = issues.filter((i) => i.level === 'critical');
const high = issues.filter((i) => i.level === 'high');
console.log('[qa:security:max]', critical.length || high.length ? 'FAIL' : 'PASS', issues);
process.exit(critical.length || high.length ? 1 : 0);
