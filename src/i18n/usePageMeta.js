import { useEffect } from 'react';
import { LANGS, DEFAULT_LANG, localizePath, useI18n } from './index';

const setMeta = (name, content) => {
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
};

const addLink = (attrs) => {
  const el = document.createElement('link');
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  document.head.appendChild(el);
  return el;
};

// Sets the page title, description, <html lang>, canonical and hreflang links.
const usePageMeta = ({ title, description, notFound = false }) => {
  const { lang, basePath } = useI18n();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = title;
    if (description) setMeta('description', description);
    setMeta('robots', notFound ? 'noindex' : 'index, follow');
    if (notFound) return undefined;

    const origin = __SITE_URL__ || window.location.origin;
    const url = (l) => origin + localizePath(l, basePath);
    const links = [
      addLink({ rel: 'canonical', href: url(lang) }),
      ...LANGS.map((l) => addLink({ rel: 'alternate', hreflang: l, href: url(l) })),
      addLink({ rel: 'alternate', hreflang: 'x-default', href: url(DEFAULT_LANG) }),
    ];
    return () => links.forEach((el) => el.remove());
  }, [lang, basePath, title, description, notFound]);
};

export default usePageMeta;
