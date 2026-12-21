import React from 'react';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';
import { motion } from 'framer-motion';
import HeroImg from '../img/hero-img.webp';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';

// Projects shown on the home page, in this order
const FEATURED = ['riviera-apartment-nice-2025', 'vd-38-interior-2024', 'monochrome-interior-2024'];
const featuredProjects = FEATURED.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, when: 'beforeChildren' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Home = () => {
  const { t, to } = useI18n();
  usePageMeta({ title: t.home.metaTitle, description: t.home.metaDescription });

  return (
    <div className="bg-[#1F1C1B] text-white flex-grow flex flex-col overflow-hidden">

      {/* Hero Section */}
      <main className="flex-grow">
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-4 md:gap-12">
          
          {/* TEXT */}
          <motion.div
            className="flex-1 text-center md:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-medium mb-2 pb-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-300"
            >
              Vidrașcu Crina
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-base md:text-base mb-6 leading-relaxed"
            >
              {t.home.intro} <br /> {t.home.invite}
            </motion.p>
            <motion.div variants={itemVariants}>
              <Link
                to={to('/proiecte')}
                className="btn"
              >
                {t.home.cta}
              </Link>
            </motion.div>
          </motion.div>

          {/* IMAGE - independent motion */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6}}
          >
            {/* The square crop hides the empty strip at the bottom of the file;
                the vh limit keeps the projects in view on low screens */}
            <motion.img
              src={HeroImg}
              alt="Crina Vidrașcu"
              className="w-full max-w-[17rem] md:max-w-[min(32rem,56vh)] aspect-square object-cover object-top"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        </div>
      </section>

      {/* Selected work */}
      <section aria-labelledby="featured-heading" className="max-w-6xl mx-auto px-6 pt-4 pb-12">
        <h2 id="featured-heading" className="text-3xl sm:text-4xl font-medium mb-6 text-gray-100 text-center md:text-left">
          {t.home.featured}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} large />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to={to('/proiecte')}
            className="btn"
          >
            {t.home.allProjects}
          </Link>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
