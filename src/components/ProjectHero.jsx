import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import ProjectDetails from './ProjectDetails';
import { useI18n } from '../i18n';
import { galleryThumb, photoRatio, photoSrcSet } from '../utils/thumbs';

const ProjectHero = ({ project }) => {
  const { t, to } = useI18n();
  const photo = project.images[(project.hero ?? 1) - 1];
  // The photo fills the height too, so on phones it is wider than the screen
  const sizes = `max(100vw, ${Math.round(75 * photoRatio(photo))}vh)`;

  return (
    <header className="relative h-[75vh] min-h-[26rem] max-h-[54rem] overflow-hidden bg-[#262322]">
      <motion.img
        key={photo}
        src={`${galleryThumb(photo)}-800.webp`}
        srcSet={photoSrcSet(photo)}
        sizes={sizes}
        alt=""
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1f1c1b] via-[#1f1c1b]/40 via-45% to-transparent" />
      <div className="relative h-full max-w-6xl mx-auto px-6 py-6 sm:px-8 sm:py-8 flex flex-col justify-between items-start">
        <Link to={to('/proiecte')} className="btn !px-6 text-sm !border-white/40 bg-[#1f1c1b]/70 backdrop-blur-sm">
          <FiChevronLeft aria-hidden="true" className="text-base" />
          {t.project.back}
        </Link>
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h1 className="text-4xl sm:text-6xl font-medium text-white">{project.title}</h1>
          <ProjectDetails project={project} className="mt-3 gap-x-5 gap-y-1 !text-gray-200 sm:text-lg" />
        </motion.div>
      </div>
    </header>
  );
};

export default ProjectHero;
