import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';

const NotFound = () => {
  const { t, to } = useI18n();
  usePageMeta({ title: t.notFound.metaTitle, notFound: true });

  return (
    <div className="bg-[#1F1C1B] text-white flex-grow flex flex-col">

      <main className="flex-grow flex items-center justify-center px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* 404 number */}
          <motion.h1
            className="text-[10rem] md:text-[14rem] font-extrabold leading-none bg-clip-text text-transparent bg-gradient-to-b from-gray-200 to-gray-600 select-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            404
          </motion.h1>

          {/* Message */}
          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-4 -mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {t.notFound.heading}
          </motion.p>

          <motion.p
            className="text-sm text-gray-400 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            {t.notFound.text}
          </motion.p>

          {/* Back home button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Link
              to={to('/')}
              className="inline-block px-8 py-3 bg-[#2b2b2b] border border-gray-600 rounded-full font-semibold text-white hover:bg-[#3a3a3a] hover:border-gray-400 transition-all duration-300"
            >
              ← {t.notFound.back}
            </Link>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
