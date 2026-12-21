import React from 'react';
import { useI18n } from '../i18n';
import partners from '../data/partners';

const TILE = 'flex items-center justify-center w-full h-28 px-6 rounded-3xl bg-[#262322] text-center font-semibold text-gray-300';

const Partners = () => {
  const { t } = useI18n();
  if (partners.length === 0) return null;

  return (
    <section>
      <h2 className="text-3xl sm:text-4xl font-medium text-gray-100 text-center">{t.services.partnersHeading}</h2>
      <p className="mt-3 mb-10 text-gray-300 text-center">{t.services.partnersIntro}</p>
      <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {partners.map(({ name, logo, url }) => {
          const content = logo
            ? <img src={logo} alt={name} className="max-h-14 max-w-full object-contain" loading="lazy" />
            : name;
          return (
            <li key={name} className="w-[calc(50%-0.5rem)] sm:w-56">
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className={`${TILE} transition-colors duration-500 ease-in-out hover:bg-[#332f2d] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}>
                  {content}
                </a>
              ) : (
                <div className={TILE}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Partners;
