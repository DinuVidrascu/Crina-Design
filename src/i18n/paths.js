export const LANGS = ['ro', 'ru', 'en'];
export const DEFAULT_LANG = 'ro'; // served without a URL prefix

// localizePath('ru', '/proiecte') -> '/ru/proiecte'
export const localizePath = (lang, path) => {
  if (lang === DEFAULT_LANG) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
};
