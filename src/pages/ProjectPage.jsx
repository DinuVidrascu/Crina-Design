import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import projects from '../data/projects';
import Footer from '../components/Footer';
import Modal from 'react-modal';
import Masonry from 'react-masonry-css';

Modal.setAppElement('#root');

// LazyImage with blur effect until loaded
const LazyImage = ({ src, alt, onClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    const ref = imgRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref) observer.observe(ref);
    return () => ref && observer.unobserve(ref);
  }, []);

  return (
    <div ref={imgRef} className="mb-6 relative">
      {!isVisible && (
        <div className="w-full h-[300px] bg-gray-800 rounded-xl animate-pulse" />
      )}
      {isVisible && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onClick={onClick}
          className={
            `w-full h-auto rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${loaded ? 'filter-none' : 'blur-lg'}`
          }
        />
      )}
    </div>
  );
};

// Gallery motion variants
const galleryVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, when: 'beforeChildren' }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } }
};

const ProjectPage = () => {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];
  
  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  // Scroll to top on mount or slug change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Disable background scroll when modal open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  // Keyboard nav in modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowLeft') setPhotoIndex(prev => (prev - 1 + project.images.length) % project.images.length);
      if (e.key === 'ArrowRight') setPhotoIndex(prev => (prev + 1) % project.images.length);
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, project.images.length]);

  if (!project) return <div>Proiectul nu a fost găsit.</div>;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const customStyles = {
    overlay: { backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 1000, backdropFilter: 'blur(10px)' },
    content: { inset: '0', background: 'transparent', border: 'none', padding: 0, overflow: 'hidden' }
  };

  const closeModal = () => setIsOpen(false);

  return (
    <>
      {/* Main content */}
      <div className="bg-[#1f1f1f] text-white min-h-screen">
        {/* Back link */}
        <div className="p-8 max-w-6xl mx-auto">
          <Link to="/proiecte" className="inline-flex items-center gap-2 text-sm font-medium text-white bg-[#2b2b2b] border border-gray-300 hover:bg-[#444444] rounded-xl px-6 py-3 shadow-lg transform hover:scale-105 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Go Back
          </Link>
        </div>

        {/* Title & description */}
        <div className="p-8 max-w-6xl mx-auto">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl font-bold mb-6 text-center text-gray-100">
            {project.title}
          </motion.h1>
          {project.description && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-lg text-gray-400 mb-8">
              {project.description}
            </motion.p>
          )}

          {/* Animated gallery */}
          <motion.div variants={galleryVariants} initial="hidden" animate="visible">
            <Masonry
              breakpointCols={{ default: 4, 1100: 3, 700: 2, 500: 1 }}
              className="flex w-full"
              columnClassName="masonry-column"
              style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}
            >
              {project.images.map((src, idx) => (
                <motion.div key={idx} variants={itemVariants} className="relative">
                  <LazyImage src={src} alt={`${project.title} - Imaginea ${idx + 1}`} onClick={() => { setPhotoIndex(idx); setIsOpen(true); }} />
                  <p className="text-sm text-center mt-2 text-gray-300">{project.imageTitles?.[idx]}</p>
                </motion.div>
              ))}
            </Masonry>
          </motion.div>

          {/* Modal lightbox */}
          <Modal isOpen={isOpen} onRequestClose={closeModal} style={customStyles} shouldCloseOnOverlayClick>
            <div onClick={(e) => e.target === e.currentTarget && closeModal()} className="relative w-full h-screen flex items-center justify-center">
              <button onClick={closeModal} className="absolute top-6 right-8 text-4xl text-white hover:opacity-100 z-30">&times;</button>
              <button onClick={(e) => { e.stopPropagation(); setPhotoIndex((photoIndex - 1 + project.images.length) % project.images.length); }} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-4xl bg-black/50 p-3 rounded-full hover:bg-black/70 z-30">&#8592;</button>
              <img src={project.images[photoIndex]} alt={`${project.title} - Imaginea ${photoIndex + 1}`} loading="lazy" className={`max-h-full w-auto mx-auto rounded-xl transition-transform duration-300 ${zoomed ? 'scale-150' : ''}`} onClick={(e) => { e.stopPropagation(); setZoomed(!zoomed); }} />
              <button onClick={(e) => { e.stopPropagation(); setPhotoIndex((photoIndex + 1) % project.images.length); }} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-4xl bg-black/50 p-3 rounded-full hover:bg-black/70 z-30">&#8594;</button>
              {project.imageTitles?.[photoIndex] && <p className="absolute bottom-8 w-full text-center text-sm text-white">{project.imageTitles[photoIndex]}</p>}
            </div>
          </Modal>
        </div>

        {/* Project Navigation */}
        <div className="max-w-6xl mx-auto px-8 mb-16 flex flex-col sm:flex-row justify-between items-center border-t border-gray-700 pt-8 gap-4">
          <Link to={`/project/${prevProject?.slug}`} className="group flex items-center justify-between sm:justify-start gap-4 w-full sm:w-auto p-4 bg-[#2b2b2b] hover:bg-[#3a3a3a] rounded-xl transition-all duration-300 shadow-md hover:shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:-translate-x-1 group-hover:text-white transition-all order-1 sm:order-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            <div className="flex flex-col text-right sm:text-left order-2 sm:order-none flex-grow">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold">Proiectul Anterior</span>
              <span className="font-bold text-gray-200 group-hover:text-white transition-colors truncate max-w-[200px] sm:max-w-xs">{prevProject?.title}</span>
            </div>
          </Link>

          <Link to={`/project/${nextProject?.slug}`} className="group flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto p-4 bg-[#2b2b2b] hover:bg-[#3a3a3a] rounded-xl transition-all duration-300 shadow-md hover:shadow-xl">
            <div className="flex flex-col text-left sm:text-right flex-grow">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold">Proiectul Următor</span>
              <span className="font-bold text-gray-200 group-hover:text-white transition-colors truncate max-w-[200px] sm:max-w-xs">{nextProject?.title}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:translate-x-1 group-hover:text-white transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {/* Scroll to top button */}
        <motion.button onClick={scrollToTop} initial={{ opacity: 1 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-r from-[#2b2b2b] to-[#3a3a3a] backdrop-blur-md text-white shadow-xl hover:scale-110 transition-transform duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7-7-7 7" />
          </svg>
        </motion.button>

        <Footer />
      </div>
    </>
  );
};

export default ProjectPage;
