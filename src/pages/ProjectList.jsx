import React from 'react';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';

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

  return (
  <div className="bg-[#1F1C1B] text-white flex-grow flex flex-col">

    <motion.main
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex-grow p-8 max-w-6xl mx-auto"
    >
      <motion.h1
        variants={itemVariants}
        className="text-4xl md:text-4xl font-extrabold mb-6 pb-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-200 text-center md:text-left"
      >
        {t.portfolio.heading}
      </motion.h1>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.slug} 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={itemVariants}
            transition={{ duration: 0.5, delay: (idx % 3) * 0.15 }}
            whileHover={{ scale: 1.03 }}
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
