import {
  getSupportedLocales,
  getDefaultLocale,
  createTranslator,
  isRtl,
  urlFor,
  ROUTE_SLUGS,
  detectPageFromPath,
} from '../lib/i18n.js';

export function localeMiddleware(req, res, next) {
  const locale = req.params.locale;
  const supported = getSupportedLocales();

  if (locale && supported.includes(locale)) {
    req.locale = locale;
    req.localePath = (req.path || '').replace(/^\//, '');
    req.page = detectPageFromPath(locale, req.localePath);
    req.t = createTranslator(locale);
    req.dir = isRtl(locale) ? 'rtl' : 'ltr';
    req.urlFor = (page, params) => urlFor(locale, page, params);
    res.locals.locale = locale;
    res.locals.locales = supported;
    res.locals.t = req.t;
    res.locals.dir = req.dir;
    res.locals.urlFor = req.urlFor;
    res.locals.routeSlugs = ROUTE_SLUGS[locale];
    return next();
  }

  return next();
}

export function rootRedirect(req, res) {
  if (req.path === '/' || req.path === '') {
    return res.redirect(302, `/${getDefaultLocale()}`);
  }
  next();
}
