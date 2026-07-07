import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCALES_DIR = path.join(__dirname, '../locales');
const SUPPORTED = ['tr', 'en', 'ru', 'ar'];
const DEFAULT = 'tr';

const cache = {};

function loadLocale(locale) {
  if (!cache[locale]) {
    const file = path.join(LOCALES_DIR, `${locale}.json`);
    cache[locale] = JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  return cache[locale];
}

export function getSupportedLocales() {
  return SUPPORTED;
}

export function getDefaultLocale() {
  return DEFAULT;
}

export function isRtl(locale) {
  return locale === 'ar';
}

export function createTranslator(locale) {
  const primary = loadLocale(locale);
  const fallback = locale !== DEFAULT ? loadLocale(DEFAULT) : null;

  function t(key, vars = {}) {
    let value = primary[key];
    if (value === undefined && fallback) value = fallback[key];
    if (value === undefined) return key;
    return Object.entries(vars).reduce(
      (str, [k, v]) => str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v)),
      value
    );
  }

  return t;
}

export function localizedField(obj, locale, field = 'names') {
  if (!obj || !obj[field]) return '';
  return obj[field][locale] || obj[field][DEFAULT] || '';
}

export const ROUTE_SLUGS = {
  tr: { rooms: 'odalar', success: 'rezervasyon/basarili', about: 'hakkimizda' },
  en: { rooms: 'rooms', success: 'booking/success', about: 'about' },
  ru: { rooms: 'nomera', success: 'bronirovanie/uspeh', about: 'o-nas' },
  ar: { rooms: 'ghurf', success: 'hajz/najah', about: 'an-na' },
};

export function urlFor(locale, page, params = {}) {
  const slugs = ROUTE_SLUGS[locale] || ROUTE_SLUGS.tr;
  const base = `/${locale}`;
  switch (page) {
    case 'home':
      return base;
    case 'rooms':
      return `${base}/${slugs.rooms}`;
    case 'room':
      return `${base}/${slugs.rooms}/${params.slug}`;
    case 'success':
      return `${base}/${slugs.success}${params.id ? `?id=${params.id}` : ''}`;
    case 'about':
      return `${base}/${slugs.about}`;
    default:
      return base;
  }
}

export function detectPageFromPath(locale, subpath) {
  const slugs = ROUTE_SLUGS[locale];
  if (!subpath || subpath === '') return 'home';
  if (subpath === slugs.rooms) return 'rooms';
  if (subpath.startsWith(`${slugs.rooms}/`)) return 'room';
  if (subpath === slugs.success) return 'success';
  if (subpath === slugs.about) return 'about';
  return null;
}
