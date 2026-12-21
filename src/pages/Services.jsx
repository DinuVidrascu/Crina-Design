import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBox, FiCheck, FiEdit3, FiFileText, FiMessageCircle } from 'react-icons/fi';
import FaqItem from '../components/FaqItem';
import Footer from '../components/Footer';
import Partners from '../components/Partners';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';
import { thumbSrcSet } from '../utils/thumbs';

// Price in euro per square metre, just the number: 25. null shows "price on request".
// All texts are in src/i18n/services.js
const PACKAGES = [
  { key: 'essential', price: null },
  { key: 'comfort', price: null },
  { key: 'complete', price: null },
];

const PHOTO = '/thumbs/project/vd-38-interior-2024/8';
const STEP_ICONS = [FiMessageCircle, FiEdit3, FiBox, FiFileText];
const HEADING = 'text-3xl sm:text-4xl font-medium text-gray-100 text-center';

const Services = () => {
  const { t, to } = useI18n();
  const s = t.services;
  usePageMeta({ title: s.metaTitle, description: s.metaDescription });

  return (
    <div className="bg-[#1F1C1B] text-white flex-grow flex flex-col">
      <motion.main
        className="flex-grow w-full px-4 py-8 sm:p-8 max-w-6xl mx-auto space-y-20 sm:space-y-28"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Services */}
        <section>
          <h1 className="text-4xl sm:text-5xl font-medium mb-2 pb-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200 text-center md:text-left">
            {s.heading}
          </h1>
          <p className="mb-10 text-lg text-gray-300 text-center md:text-left">{s.intro}</p>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="flex flex-col gap-4 sm:gap-6">
              {s.offers.map(({ title, text, points }) => (
                <article key={title} className="flex-1 rounded-3xl bg-[#262322] p-6 sm:p-7">
                  <h2 className="text-2xl font-medium mb-2">{title}</h2>
                  <p className="mb-4 text-gray-400 leading-relaxed">{text}</p>
                  <ul className="space-y-1.5 text-sm text-gray-300">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="relative min-h-[22rem] overflow-hidden rounded-3xl bg-[#2b2b2b]">
              <img
                src={`${PHOTO}-800.webp`}
                srcSet={thumbSrcSet(PHOTO)}
                sizes="(max-width: 768px) 100vw, 540px"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link to={`${to('/proiecte')}?categorie=residential`} className="btn">{s.residential}</Link>
            <Link to={`${to('/proiecte')}?categorie=commercial`} className="btn">{s.commercial}</Link>
          </div>
        </section>

        {/* Process */}
        <section>
          <h2 className={`${HEADING} mb-12`}>{s.processHeading}</h2>
          <ol className="max-w-2xl mx-auto">
            {s.process.map(({ title, text }, idx) => {
              const Icon = STEP_ICONS[idx];
              const last = idx === s.process.length - 1;
              return (
                <li key={title} className={`relative flex gap-5 sm:gap-7 ${last ? '' : 'pb-10'}`}>
                  {!last && <span aria-hidden="true" className="absolute left-7 top-14 bottom-0 w-px bg-gray-600" />}
                  <span className="flex items-center justify-center w-14 h-14 shrink-0 rounded-full border border-gray-600 bg-[#262322]">
                    <Icon aria-hidden="true" className="text-xl text-accent" />
                  </span>
                  <div className="pt-1">
                    <h3 className="text-xl font-medium mb-1">{title}</h3>
                    <p className="text-gray-400 leading-relaxed">{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Packages */}
        <section>
          <h2 className={HEADING}>{s.packagesHeading}</h2>
          <p className="mt-3 mb-10 text-gray-300 text-center">{s.packagesIntro}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {PACKAGES.map(({ key, price }) => {
              const { name, points } = s.packages[key];
              return (
                <article
                  key={key}
                  className="group relative flex flex-col rounded-3xl p-7 bg-[#262322] transition-all duration-500 ease-in-out hover:-translate-y-1 hover:bg-gray-100 hover:text-[#1f1f1f] focus-within:bg-gray-100 focus-within:text-[#1f1f1f]"
                >
                  <h3 className="font-montserrat text-sm font-semibold uppercase tracking-wider">{name}</h3>
                  <p className="mt-3 mb-6 font-display lining-nums text-3xl font-medium">{price ? `${price} ${s.priceUnit}` : s.priceOnRequest}</p>
                  <ul className="mb-8 space-y-2.5 text-sm text-gray-300 transition-colors duration-500 ease-in-out group-hover:text-gray-700 group-focus-within:text-gray-700">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-accent transition-colors duration-500 group-hover:text-accent-dark group-focus-within:text-accent-dark" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {/* after:inset-0 stretches the link over the whole card */}
                  <Link
                    to={to('/contact')}
                    state={{ message: s.orderMessage(name) }}
                    aria-label={`${s.order}: ${name}`}
                    className="mt-auto px-6 py-3 rounded-full border border-gray-400 text-center font-semibold text-white transition-colors duration-500 ease-in-out after:absolute after:inset-0 after:rounded-3xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-white focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-[#1F1C1B] group-hover:bg-[#1f1f1f] group-hover:border-[#1f1f1f] group-focus-within:bg-[#1f1f1f] group-focus-within:border-[#1f1f1f]"
                  >
                    {s.order}
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Questions */}
        <section>
          <h2 className={`${HEADING} mb-10`}>{s.faqHeading}</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {s.faq.map(({ q, a }) => (
              <FaqItem key={q} question={q} answer={a} />
            ))}
          </div>
        </section>

        <section className="text-center">
          <h2 className="mb-5 text-2xl sm:text-3xl font-medium">{s.question}</h2>
          <Link to={to('/contact')} className="btn">{s.cta}</Link>
        </section>

        <Partners />
      </motion.main>

      <Footer />
    </div>
  );
};

export default Services;
