import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { thumbSrcSet } from '../utils/thumbs';

const ProjectCard = ({ project, large = false }) => {
  const { to } = useI18n();
  const Title = large ? 'h3' : 'h2'; // large cards sit under a section heading

  return (
  <Link
    to={to(`/project/${project.slug}`)}
    className="block shadow-lg rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 transform"
  >
    {/* Imaginea cu overlay */}
    <div className="relative">
      <img
        src={`${project.cover}-800.webp`}
        srcSet={thumbSrcSet(project.cover)}
        sizes={large ? '(max-width: 768px) 100vw, 500px' : '(max-width: 640px) 65vw, 400px'}
        alt={project.title}
        className={`w-full object-cover ${large ? 'h-64 sm:h-80' : 'h-40 sm:h-64'}`}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-all duration-300" />
    </div>

    {/* Titlu și detalii */}
    <div className="p-3 sm:p-4 bg-[#1f1f1f] rounded-b-xl">
      <Title className="text-sm sm:text-xl font-semibold text-white hover:text-gray-300 truncate">{project.title}</Title>
    </div>
  </Link>
  );
};

export default ProjectCard;
