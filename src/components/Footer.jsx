import React from 'react';
import { FaInstagram, FaBehance, } from 'react-icons/fa';
import { useI18n } from '../i18n';
import { EMAIL, composeUrl, usesMailApp } from '../utils/email';

const Footer = () => {
  const { t } = useI18n();
  const emailTarget = usesMailApp() ? {} : { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <footer className="bg-[#1f1f1f] text-gray-300 py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">

        {/* Social media */}
        <div className="flex  space-x-6 text-2xl">
          <a
            href="https://www.instagram.com/crina_vidrascu?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 hover:text-accent transition transform hover:scale-110"
          >
            <FaInstagram aria-hidden="true" />
          </a>
          <a
            href="https://www.behance.net/crinahirjau"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            className="p-2 hover:text-accent transition transform hover:scale-110"
          >
            <FaBehance aria-hidden="true" />
          </a>
        </div>

        {/* Contact info */}
        <div className="flex flex-col md:flex-row text-sm leading-relaxed md:space-x-6 text-center md:text-left">
          <p>
            {t.footer.email}: <a href={composeUrl()} {...emailTarget} className="hover:text-accent">{EMAIL}</a>
          </p>
          <p>
            {t.footer.phone}: <a href="tel:+37360535665" className="hover:text-accent">+373 60 535 665</a>
          </p>
        </div>

        {/* Copyright */}
        <div className="text-sm">
          &copy; {new Date().getFullYear()} Vidrașcu Crina. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
