import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTelegramPlane, FaViber, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';
import { composeUrl, usesMailApp } from '../utils/email';

// Used for WhatsApp, Viber and Telegram
const CHAT_NUMBER = '37360535665'; // international format, digits only
const CHAT_BUTTON = 'btn w-full !px-3 text-sm';

const Contact = () => {
  const { t } = useI18n();
  usePageMeta({ title: t.contact.metaTitle, description: t.contact.metaDescription });
  const location = useLocation(); // a package chosen on the Services page fills in the message
  const [form, setForm] = useState({ name: '', message: location.state?.message ?? '' });
  const [textCopied, setTextCopied] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const chatText = (formElement) => {
    const { name, message } = formElement.elements;
    if (!name.reportValidity() || !message.reportValidity()) return null;
    return t.contact.chatMessage(form);
  };

  // Opens the app with the message filled in; the visitor sends it from there.
  // Some versions ignore the prefilled text, so it is also copied for pasting.
  const openChat = (e, buildUrl, target = '_blank') => {
    const text = chatText(e.currentTarget.form ?? e.currentTarget);
    if (!text) return;
    // Start copying before opening: afterwards this page may lose focus
    navigator.clipboard?.writeText(text).then(
      () => setTextCopied(true),
      () => setTextCopied(false)
    );
    window.open(buildUrl(encodeURIComponent(text), text), target, target === '_blank' ? 'noopener,noreferrer' : undefined);
  };

  const handleWhatsApp = (e) => openChat(e, (text) => `https://wa.me/${CHAT_NUMBER}?text=${text}`);
  const handleTelegram = (e) => openChat(e, (text) => `https://t.me/+${CHAT_NUMBER}?text=${text}`);
  const handleViber = (e) =>
    openChat(e, (text) => `viber://chat?number=%2B${CHAT_NUMBER}&draft=${text}`, '_self');

  const handleGmail = (e) => {
    e.preventDefault();
    const subject = t.contact.emailSubject(form);
    openChat(e, (_, body) => composeUrl({ subject, body }), usesMailApp() ? '_self' : '_blank');
  };

  return (
    <div className="bg-[#1F1C1B] text-white flex-grow flex flex-col">
      <main className="flex-grow flex items-center justify-center py-16 px-4">
        <motion.div
          className="bg-[#2b2b2b] backdrop-blur-sm bg-opacity-50 rounded-3xl  max-w-lg w-full p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <motion.h1
            className="text-3xl sm:text-4xl text-balance font-medium mb-4 pb-[0.2em] text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
          >
            {t.contact.heading}
          </motion.h1>
          <motion.form
            onSubmit={handleGmail}
            className="space-y-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-1">
                {t.contact.name}
              </label>
              <motion.input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-transparent border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition"
                placeholder={t.contact.namePlaceholder}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-1">
                {t.contact.message}
              </label>
              <motion.textarea
                id="message"
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full bg-transparent border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition resize-none"
                placeholder={t.contact.messagePlaceholder}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              />
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <p id="chat-lead" className="mb-2 text-sm font-semibold text-gray-300">{t.contact.chatLead}</p>
              <div role="group" aria-labelledby="chat-lead" className="grid grid-cols-2 gap-3">
                <button type="button" onClick={handleWhatsApp} className={CHAT_BUTTON}>
                  <FaWhatsapp aria-hidden="true" className="text-xl" />
                  WhatsApp
                </button>
                <button type="button" onClick={handleViber} className={CHAT_BUTTON}>
                  <FaViber aria-hidden="true" className="text-xl" />
                  Viber
                </button>
                <button type="button" onClick={handleTelegram} className={CHAT_BUTTON}>
                  <FaTelegramPlane aria-hidden="true" className="text-xl" />
                  Telegram
                </button>
                <button type="submit" className={CHAT_BUTTON}>
                  <SiGmail aria-hidden="true" className="text-xl" />
                  Gmail
                </button>
              </div>
              <p role="status" className="mt-2 text-xs text-center text-gray-400">
                {textCopied ? t.contact.textCopied : t.contact.chatHint}
              </p>
            </motion.div>
          </motion.form>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
