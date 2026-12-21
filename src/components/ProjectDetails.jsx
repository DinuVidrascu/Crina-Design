import React from 'react';
import { useI18n } from '../i18n';

// Type, location, area and year; whatever is missing in projects.js is left out
const ProjectDetails = ({ project, className = '' }) => {
  const { lang, t } = useI18n();
  const details = [
    t.projectTypes[project.type],
    project.location?.[lang],
    project.area && `${project.area} ${t.project.areaUnit}`,
    project.year,
  ].filter(Boolean);

  if (details.length === 0) return null;

  return (
    <ul className={`flex flex-wrap text-gray-400 ${className}`}>
      {details.map((detail) => (
        <li key={detail}>{detail}</li>
      ))}
    </ul>
  );
};

export default ProjectDetails;
