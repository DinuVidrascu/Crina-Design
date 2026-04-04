import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <div className="bg-[#1F1C1B] text-white min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-6">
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
            Pagina nu a fost găsită.
          </motion.p>

          <motion.p
            className="text-sm text-gray-500 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            URL-ul accesat nu există. Poate a fost mutat sau șters.
          </motion.p>

          {/* Back home button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Link
              to="/"
              className="inline-block px-8 py-3 bg-[#2b2b2b] border border-gray-600 rounded-full font-semibold text-white hover:bg-[#3a3a3a] hover:border-gray-400 transition-all duration-300"
            >
              ← Înapoi acasă
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default NotFound;
