import React, { lazy, Suspense, useLayoutEffect, useState } from 'react';
import { Routes, Route, useNavigationType } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LANGS, localizePath, useI18n } from './i18n';
import Navbar from './components/Navbar';
import WelcomeScreen from './components/WelcomeScreen';

// Lazy loading the page components
const Home = lazy(() => import('./pages/Home'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const ProjectList = lazy(() => import('./pages/ProjectList'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// A clean Loading fallback to show during page chunk downloads
const LoadingFallback = () => (
  <div className="flex items-center justify-center flex-grow bg-[#1f1c1b]">
    <div className="w-12 h-12 border-4 border-[#3a3a3a] border-t-white rounded-full animate-spin"></div>
  </div>
);

// The greeting shows once per visit, and only to people arriving on the home page
const WELCOMED_KEY = 'welcomed';
const alreadyWelcomed = () => {
  try { return sessionStorage.getItem(WELCOMED_KEY) === '1'; } catch { return false; }
};
const rememberWelcome = () => {
  try { sessionStorage.setItem(WELCOMED_KEY, '1'); } catch { /* storage blocked */ }
};

const App = () => {
  const { basePath } = useI18n();
  const navigationType = useNavigationType();
  const [welcome, setWelcome] = useState(() =>
    basePath === '/' && !alreadyWelcomed() ? 'closed' : 'done'
  ); // closed -> opening -> done

  const openDoors = () => {
    rememberWelcome();
    setWelcome('opening');
  };

  // New page: start at the top. Back/forward keeps the browser's position,
  // and switching language (same basePath) keeps the current one.
  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [basePath]);

  return (
    // reducedMotion="user" respects the visitor's reduced-motion setting
    <MotionConfig reducedMotion="user">
    {welcome !== 'done' && (
      <WelcomeScreen
        opening={welcome === 'opening'}
        onOpen={openDoors}
        onDone={() => setWelcome('done')}
      />
    )}
    {/* inert: the site behind the closed doors can't be tabbed into */}
    <div inert={welcome === 'closed' ? '' : undefined} className="bg-[#1f1c1b] text-white min-h-screen flex flex-col">
      {/* Outside the routes, so it stays in place while pages change */}
      <Navbar />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {LANGS.map((lang) => (
            <React.Fragment key={lang}>
              <Route path={localizePath(lang, '/')} element={<Home />} />
              <Route path={localizePath(lang, '/proiecte')} element={<ProjectList />} />
              <Route path={localizePath(lang, '/project/:slug')} element={<ProjectPage />} />
              <Route path={localizePath(lang, '/servicii')} element={<Services />} />
              <Route path={localizePath(lang, '/contact')} element={<Contact />} />
            </React.Fragment>
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
    </MotionConfig>
  );
};

export default App;