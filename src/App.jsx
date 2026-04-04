import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy loading the page components
const Home = lazy(() => import('./pages/Home'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const ProjectList = lazy(() => import('./pages/ProjectList'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// A clean Loading fallback to show during page chunk downloads
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-[#1f1c1b]">
    <div className="w-12 h-12 border-4 border-[#3a3a3a] border-t-white rounded-full animate-spin"></div>
  </div>
);

const App = () => {
  return (
    <div className="bg-[#fdfaf6] min-h-screen text-[#1c1c1c]">
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proiecte" element={<ProjectList />} />
          <Route path="/project/:slug" element={<ProjectPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;