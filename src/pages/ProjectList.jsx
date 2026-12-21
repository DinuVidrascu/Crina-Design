import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';

// Only the categories that have projects
const CATEGORIES = [...new Set(projects.map((p) => p.category))];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};


const ProjectList = () => {
  const { t } = useI18n();
  usePageMeta({ title: t.portfolio.metaTitle, description: t.portfolio.metaDescription });
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('categorie');
  const category = CATEGORIES.includes(requested) ? requested : null;
  const shown = category ? projects.filter((p) => p.category === category) : projects;

  return (
  <div className="bg-[#1F1C1B] text-white flex-grow flex flex-col">

    <motion.main
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-grow w-full px-4 py-8 sm:p-8 max-w-6xl mx-auto"
    >
      <motion.h1
        variants={itemVariants}
        className="text-4xl sm:text-5xl font-medium mb-6 pb-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200 text-center md:text-left"
      >
        {t.portfolio.heading}
      </motion.h1>

      <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-8">
        {[null, ...CATEGORIES].map((c) => (
          <button
            key={c ?? 'all'}
            type="button"
            aria-pressed={c === category}
            onClick={() => setSearchParams(c ? { categorie: c } : {}, { replace: true })}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${c === category ? 'bg-gray-100 border-gray-100 text-[#1f1f1f]' : 'border-gray-600 text-gray-300 hover:border-gray-300 hover:text-white'}`}
          >
            {c ? t.projectCategories[c] : t.portfolio.all}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-8 sm:gap-y-12">
        {shown.map((project, idx) => (
          <motion.div 
            key={project.slug} 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={itemVariants}
            transition={{ duration: 0.5, delay: (idx % 2) * 0.15 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </motion.main>

    <Footer />
  </div>
  );
};

export default ProjectList;
