import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { thumbSrcSet } from '../utils/thumbs';
import ProjectDetails from './ProjectDetails';

const ProjectCard = ({ project, large = false }) => {
  const { t, to } = useI18n();
  const Title = large ? 'h3' : 'h2'; // large cards sit under a section heading
  const category = t.projectCategories[project.category];

  return (
    <Link
      to={to(`/project/${project.slug}`)}
      className="group block rounded-2xl sm:rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#1F1C1B]"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:rounded-3xl bg-[#2b2b2b]">
        <img
          src={`${project.cover}-800.webp`}
          srcSet={thumbSrcSet(project.cover)}
          sizes={large ? '(max-width: 768px) 100vw, 400px' : '(max-width: 1152px) 50vw, 540px'}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        {category && (
          <span className="absolute top-2 left-2 sm:top-4 sm:left-4 rounded-full bg-white/95 px-2.5 py-1 sm:px-4 sm:py-1.5 text-[9px] sm:text-xs font-semibold uppercase tracking-wider text-[#1f1f1f]">
            {category}
          </span>
        )}
      </div>

      <div className="px-1 pt-3 sm:pt-4">
        <Title className={`font-medium text-white transition-colors group-hover:text-accent ${large ? 'text-2xl' : 'text-lg leading-snug sm:text-3xl'}`}>
          {project.title}
        </Title>
        <ProjectDetails
          project={project}
          className={`mt-1 gap-y-0.5 ${large ? 'gap-x-4 text-sm' : 'gap-x-2.5 sm:gap-x-5 text-xs sm:text-base'}`}
        />
      </div>
    </Link>
  );
};

export default ProjectCard;
