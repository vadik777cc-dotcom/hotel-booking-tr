import bcrypt from 'bcryptjs';
import db from '../db/index.js';

export function requireAdmin(req, res, next) {
  if (req.session?.adminId) return next();
  res.redirect('/admin/login');
}

export function requireAdminApi(req, res, next) {
  if (req.session?.adminId) return next();
  res.status(401).json({ error: 'Unauthorized' });
}

export function loginAdmin(username, password) {
  const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username);
  if (!user) return null;
  if (!bcrypt.compareSync(password, user.password_hash)) return null;
  return user;
}
