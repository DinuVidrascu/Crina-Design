import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from '../i18n';
import Logo from '../img/logo.webp'
const Navbar = () => {
  const { t, to: localize, basePath } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setIsOpen(false), [basePath]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const navLinks = [
    { to: '/', name: t.nav.home },
    { to: '/proiecte', name: t.nav.portfolio },
    { to: '/servicii', name: t.nav.services },
    { to: '/contact', name: t.nav.contact },
  ];

  return (
    <>
      <nav className="bg-[#1f1f1f] shadow-lg sticky top-0 z-50 transition-all duration-500">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to={localize('/')} onClick={() => setIsOpen(false)} className="flex items-center">
            <img src={Logo} alt="Vidrașcu Crina" className="h-8 w-auto object-contain" />
          </Link>

          <div className="flex items-center gap-4 md:gap-8">
          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map(({ to, name }) => (
              <Link
                key={to}
                to={localize(to)}
                className={`relative py-2 text-gray-300 transition-colors duration-200 hover:text-white ${basePath === to ? 'text-white' : ''
                  }`}
              >
                {name}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-300 ${basePath === to ? 'w-full' : 'w-0 hover:w-full'
                    }`}
                />
              </Link>
            ))}
          </div>

          <LanguageSwitcher />

          {/* Mobile Toggle */}
          <button
            aria-label={t.nav.toggle}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden flex flex-col items-center justify-center space-y-1 w-11 h-11 -mr-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span
              className={`block w-6 h-0.5 bg-gray-300 transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : ''
                }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-300 transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''
                }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-300 transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-1.5' : ''
                }`}
            />
          </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 bg-black/80 backdrop-blur-md z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-500 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        {navLinks.map(({ to, name }) => (
          <Link
            key={to}
            to={localize(to)}
            onClick={() => setIsOpen(false)}
            className={`text-2xl font-semibold hover:text-white transition-colors ${basePath === to ? 'text-accent' : 'text-gray-200'
              }`}
          >
            {name}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Navbar;
