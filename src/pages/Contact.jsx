import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import { FaTelegramPlane, FaViber, FaWhatsapp } from 'react-icons/fa';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';

// Used for WhatsApp, Viber and Telegram
const CHAT_NUMBER = '37360535665'; // international format, digits only
const CHAT_BUTTON = 'w-full py-3 flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-gray-500 to-gray-600 hover:opacity-90 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

const Contact = () => {
  const { t } = useI18n();
  usePageMeta({ title: t.contact.metaTitle, description: t.contact.metaDescription });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [messageSent, setMessageSent] = useState(false);
  const [textCopied, setTextCopied] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // The email field isn't needed for chat apps, so only name and message are checked
  const chatText = (formElement) => {
    const { name, message } = formElement.elements;
    if (!name.reportValidity() || !message.reportValidity()) return null;
    return t.contact.chatMessage(form);
  };

  // Opens the app with the message filled in; the visitor sends it from there.
  // Some versions ignore the prefilled text, so it is also copied for pasting.
  const openChat = (e, buildUrl, target = '_blank') => {
    const text = chatText(e.currentTarget.form);
    if (!text) return;
    // Start copying before opening: afterwards this page may lose focus
    navigator.clipboard?.writeText(text).then(
      () => setTextCopied(true),
      () => setTextCopied(false)
    );
    window.open(buildUrl(encodeURIComponent(text)), target, target === '_blank' ? 'noopener,noreferrer' : undefined);
  };

  const handleWhatsApp = (e) => openChat(e, (text) => `https://wa.me/${CHAT_NUMBER}?text=${text}`);
  const handleTelegram = (e) => openChat(e, (text) => `https://t.me/+${CHAT_NUMBER}?text=${text}`);
  const handleViber = (e) =>
    openChat(e, (text) => `viber://chat?number=%2B${CHAT_NUMBER}&draft=${text}`, '_self');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSendFailed(false);

    try {
      // emailjs.send throws synchronously when the config is missing
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_USER_ID
      );
      setMessageSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setMessageSent(false), 3000);
    } catch (error) {
      console.error('EmailJS error', error);
      setSendFailed(true);
    } finally {
      setIsSubmitting(false);
    }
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
            className="text-4xl font-extrabold mb-4 pb-[0.2em] text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-400 to-gray-200"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
          >
            {t.contact.heading}
          </motion.h1>
          <motion.form
            onSubmit={handleSubmit}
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
                className="w-full bg-transparent border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200 transition"
                placeholder={t.contact.namePlaceholder}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-1">
                {t.contact.email}
              </label>
              <motion.input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200 transition"
                placeholder={t.contact.emailPlaceholder}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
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
                className="w-full bg-transparent border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200 transition resize-none"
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
              <div role="group" aria-labelledby="chat-lead" className="grid grid-cols-3 gap-2 sm:gap-3">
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
              </div>
              <p role="status" className="mt-2 text-xs text-center text-gray-400">
                {textCopied ? t.contact.textCopied : t.contact.chatHint}
              </p>
            </motion.div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 flex justify-center items-center rounded-xl font-semibold text-white transition-all ${isSubmitting ? 'bg-gray-600 opacity-70 cursor-not-allowed' : 'border border-gray-600 hover:border-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {t.contact.sending}
                </>
              ) : (
                t.contact.send
              )}
            </motion.button>
          </motion.form>

          {sendFailed && (
            <p role="alert" className="mt-4 text-center text-red-400">
              {t.contact.failed}{' '}
              <a href="mailto:crinavidrascu1907@gmail.com" className="underline hover:text-white">
                crinavidrascu1907@gmail.com
              </a>
              .
            </p>
          )}

          {/* Message sent confirmation */}
          {messageSent && (
            <motion.div
              role="status"
              className="mt-4 text-center text-green-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {t.contact.sent}
            </motion.div>
          )}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
