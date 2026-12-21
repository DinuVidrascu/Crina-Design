import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects';
import ProjectGallery from '../components/ProjectGallery';
import ProjectHero from '../components/ProjectHero';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';
import usePageMeta from '../i18n/usePageMeta';
import Modal from 'react-modal';
import { FiChevronUp } from 'react-icons/fi';
import NotFound from './NotFound';

Modal.setAppElement('#root');

const ProjectPage = () => {
  const { slug } = useParams();
  const { t, to } = useI18n();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];
  
  const prevProject = projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  usePageMeta({
    title: project ? `${project.title} — Vidrașcu Crina` : t.notFound.metaTitle,
    description: project && t.project.metaDescription(project.title),
    notFound: !project,
  });
  const imageCount = project?.images.length ?? 0;
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 600);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const showPhoto = (index) => {
    setPhotoIndex((index + imageCount) % imageCount);
    setZoomed(false);
  };

  // Swipe left/right to change the photo; ignored while zoomed or pinching
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || zoomed) return;
    const distance = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) > 50) showPhoto(photoIndex + (distance < 0 ? 1 : -1));
  };

  // Disable background scroll when modal open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  // Keyboard nav in modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowLeft') showPhoto(photoIndex - 1);
      if (e.key === 'ArrowRight') showPhoto(photoIndex + 1);
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, imageCount, photoIndex]);

  if (!project) return <NotFound />;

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
      <div className="bg-[#1F1C1B] text-white flex-grow">
        <main>
        <ProjectHero project={project} />

        <div className="px-4 sm:px-8 pt-8 sm:pt-12 pb-12 max-w-6xl mx-auto">
          {project.description && <p className="max-w-3xl text-lg text-gray-300 leading-relaxed mb-10">{project.description}</p>}

          <ProjectGallery project={project} onOpen={(index) => { showPhoto(index); setIsOpen(true); }} />

          {/* Modal lightbox */}
          <Modal contentLabel={project.title} isOpen={isOpen} onRequestClose={closeModal} style={customStyles} shouldCloseOnOverlayClick>
            <div
              onClick={(e) => e.target === e.currentTarget && closeModal()}
              onTouchStart={(e) => { touchStartX.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
              onTouchEnd={handleTouchEnd}
              className="relative w-full h-screen flex items-center justify-center"
            >
              <button type="button" aria-label={t.project.closeGallery} onClick={closeModal} className="absolute top-4 right-4 w-12 h-12 text-4xl leading-none text-white z-30 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white">&times;</button>
              <button type="button" aria-label={t.project.previousImage} onClick={() => showPhoto(photoIndex - 1)} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-4xl bg-black/50 w-14 h-14 rounded-full hover:bg-black/70 z-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">&#8592;</button>
              <img src={project.images[photoIndex]} alt={`${project.title} - ${t.project.image} ${photoIndex + 1}`} className={`max-h-full w-auto mx-auto rounded-xl transition-transform duration-300 ${zoomed ? 'scale-150' : ''}`} onClick={() => setZoomed(!zoomed)} />
              <button type="button" aria-label={t.project.nextImage} onClick={() => showPhoto(photoIndex + 1)} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-4xl bg-black/50 w-14 h-14 rounded-full hover:bg-black/70 z-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">&#8594;</button>
              <p aria-live="polite" className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/50 text-sm text-white">{photoIndex + 1} / {imageCount}</p>
              {project.imageTitles?.[photoIndex] && <p className="absolute bottom-14 w-full text-center text-sm text-white">{project.imageTitles[photoIndex]}</p>}
            </div>
          </Modal>
        </div>

        {/* Project Navigation */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-8 flex flex-col sm:flex-row justify-between items-center border-t border-gray-700 pt-8 gap-4">
          <Link to={to(`/project/${prevProject?.slug}`)} className="group flex items-center justify-between sm:justify-start gap-4 w-full sm:w-auto px-6 py-4 bg-[#262322] hover:bg-[#332f2d] rounded-3xl transition-colors duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:-translate-x-1 group-hover:text-accent transition-all order-1 sm:order-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            <div className="flex flex-col text-right sm:text-left order-2 sm:order-none flex-grow">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold">{t.project.previous}</span>
              <span className="font-display lining-nums text-lg text-gray-200 group-hover:text-white transition-colors truncate max-w-[200px] sm:max-w-xs">{prevProject?.title}</span>
            </div>
          </Link>

          <Link to={to(`/project/${nextProject?.slug}`)} className="group flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto px-6 py-4 bg-[#262322] hover:bg-[#332f2d] rounded-3xl transition-colors duration-300">
            <div className="flex flex-col text-left sm:text-right flex-grow">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold">{t.project.next}</span>
              <span className="font-display lining-nums text-lg text-gray-200 group-hover:text-white transition-colors truncate max-w-[200px] sm:max-w-xs">{nextProject?.title}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:translate-x-1 group-hover:text-accent transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        {/* Sticky, not fixed: it stops above the footer instead of covering it */}
        <div className="sticky bottom-6 z-10 flex justify-end px-4 sm:px-8 pointer-events-none">
          <button
            type="button"
            aria-label={t.project.backToTop}
            onClick={scrollToTop}
            className={`p-4 rounded-full bg-[#332f2d] text-white shadow-xl hover:bg-accent hover:text-[#1f1c1b] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${scrolled ? 'pointer-events-auto' : 'opacity-0 invisible'}`}
          >
            <FiChevronUp aria-hidden="true" className="text-2xl" />
          </button>
        </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ProjectPage;
