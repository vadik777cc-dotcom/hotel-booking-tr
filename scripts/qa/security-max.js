const issues = [];

const secrets = ['password123', 'sk_live', 'AKIA'];
const src = await import('fs').then(fs => fs.readFileSync('src/app.js', 'utf8'));
if (src.includes('dev-secret') && process.env.NODE_ENV === 'production') {
  issues.push({ level: 'critical', msg: 'Default session secret in production' });
}

// Check admin uses bcrypt
const auth = await import('fs').then(fs => fs.readFileSync('src/middleware/auth.js', 'utf8'));
if (!auth.includes('bcrypt')) issues.push({ level: 'high', msg: 'Admin auth should use bcrypt' });

// Check helmet
if (!src.includes('helmet')) issues.push({ level: 'medium', msg: 'Missing helmet' });

const critical = issues.filter(i => i.level === 'critical');
console.log('[qa:security:max]', critical.length ? 'FAIL' : 'PASS', issues);
process.exit(critical.length ? 1 : 0);
