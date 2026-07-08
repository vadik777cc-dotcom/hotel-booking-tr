import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { localeMiddleware } from './middleware/locale.js';
import publicRoutes from './routes/public.js';
import apiRoutes from './routes/api.js';
import adminRoutes from './routes/admin.js';
import { seed } from './db/seed.js';
import { urlFor } from './lib/i18n.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const sessionSecret = process.env.SESSION_SECRET || (isProd ? null : 'dev-secret-change-me');

export function createApp() {
  if (isProd && !sessionSecret) {
    throw new Error('SESSION_SECRET is required in production');
  }

  seed();

  const app = express();

  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));
  app.set('trust proxy', 1);

  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https://images.unsplash.com'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
    crossOriginResourcePolicy: { policy: 'same-site' },
  }));

  app.use(express.static(path.join(__dirname, '../public')));
  app.use(express.urlencoded({ extended: true, limit: '32kb' }));
  app.use(express.json({ limit: '32kb' }));
  app.use(cookieParser());

  app.use(session({
    name: 'rk.sid',
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: isProd,
      maxAge: 8 * 60 * 60 * 1000,
    },
  }));

  app.use((req, res, next) => {
    res.locals.hotelName = process.env.HOTEL_NAME || 'Rumeli Konak';
    res.locals.switchLocaleUrl = (targetLocale, page, params = {}) =>
      urlFor(targetLocale, page, params);
    res.locals.currentYear = new Date().getFullYear();
    next();
  });

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.get('/', (_req, res) => res.redirect(302, '/tr'));

  app.use('/api', apiRoutes);
  app.use('/admin', adminRoutes);

  app.use('/:locale', localeMiddleware, publicRoutes);

  app.use((req, res) => {
    res.status(404).render('pages/404', {
      title: '404',
      locale: 'tr',
      dir: 'ltr',
      t: (k) => k,
      urlFor: (p, x) => urlFor('tr', p, x),
      page: '404',
    });
  });

  return app;
}
