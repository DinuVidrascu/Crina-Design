import React from 'react';
import { Link } from 'react-router-dom';
import { LANGS, localizePath, useI18n } from '../i18n';

const LanguageSwitcher = () => {
  const { lang, basePath, t } = useI18n();

  return (
    <div role="group" aria-label={t.nav.languages} className="flex items-center text-xs tracking-widest">
      {LANGS.map((l) => (
        <Link
          key={l}
          to={localizePath(l, basePath)}
          lang={l}
          hrefLang={l}
          aria-current={l === lang ? 'true' : undefined}
          className={`relative px-2.5 py-3 uppercase rounded transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-white ${l === lang ? 'text-white' : 'text-gray-400'}`}
        >
          {l}
          <span
            aria-hidden="true"
            className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent transition-opacity duration-300 ${l === lang ? 'opacity-100' : 'opacity-0'}`}
          />
        </Link>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
