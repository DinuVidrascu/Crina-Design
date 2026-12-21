import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../i18n';

const SLIDE = { duration: 1.4, ease: [0.76, 0, 0.24, 1] };
const DOOR = 'absolute inset-y-0 w-1/2 overflow-hidden bg-[#1f1c1b]';
// Twice the door's width = the full screen, so both doors centre the same text
const TEXT = 'absolute inset-y-0 w-[200%] flex items-center justify-center whitespace-nowrap';

// Full-screen greeting made of two sliding doors. Each door shows its half of
// the same centred text, so the greeting parts along with the doors.
const WelcomeScreen = ({ opening, onOpen, onDone }) => {
  const { t } = useI18n();
  const buttonRef = useRef(null);

  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  // Scrolling is locked only while the doors are closed
  useEffect(() => {
    if (opening) return undefined;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [opening]);

  useEffect(() => {
    if (!opening) return undefined;
    const timer = setTimeout(onDone, SLIDE.duration * 1000 + 100);
    return () => clearTimeout(timer);
  }, [opening]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onOpen}
      aria-label={`${t.welcome.text}. ${t.welcome.enter}`}
      className={`group fixed inset-0 z-[2000] w-full overflow-hidden text-white font-display text-[clamp(1.5rem,7vw,5rem)] leading-none focus:outline-none ${opening ? 'pointer-events-none' : 'cursor-pointer'}`}
    >
      <motion.span
        className={`${DOOR} left-0 border-r border-white/10`}
        initial={false}
        animate={{ x: opening ? '-101%' : '0%' }}
        transition={SLIDE}
      >
        <span className={`${TEXT} left-0`}>{t.welcome.text}</span>
      </motion.span>
      <motion.span
        className={`${DOOR} right-0`}
        initial={false}
        animate={{ x: opening ? '101%' : '0%' }}
        transition={SLIDE}
      >
        <span className={`${TEXT} right-0`}>{t.welcome.text}</span>
      </motion.span>
      <span
        className={`absolute inset-x-0 bottom-[18%] flex justify-center transition-opacity duration-300 ${opening ? 'opacity-0' : 'opacity-100'}`}
      >
        <span className="bg-[#1f1c1b] px-4 py-2 font-montserrat text-xs uppercase tracking-[0.3em] text-gray-400 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
          {t.welcome.enter}
        </span>
      </span>
    </button>
  );
};

export default WelcomeScreen;
