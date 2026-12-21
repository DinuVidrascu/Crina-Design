import { useLocation } from 'react-router-dom';
import translations from './translations';
import { LANGS, DEFAULT_LANG, localizePath } from './paths';

export { LANGS, DEFAULT_LANG, localizePath };

// The language always comes from the URL, so every version has its own link.
export const useI18n = () => {
  const { pathname } = useLocation();
  const prefix = LANGS.find(
    (l) => l !== DEFAULT_LANG && (pathname === `/${l}` || pathname.startsWith(`/${l}/`))
  );
  const lang = prefix || DEFAULT_LANG;
  const rest = prefix ? pathname.slice(prefix.length + 1) : pathname;
  const basePath = rest.replace(/\/+$/, '') || '/'; // current page without the language

  return { lang, basePath, t: translations[lang], to: (path) => localizePath(lang, path) };
};
