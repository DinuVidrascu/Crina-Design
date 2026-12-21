import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import { packRows } from '../utils/rows';
import { galleryThumb, photoRatio, photoSrcSet } from '../utils/thumbs';

const WIDE_SCREEN = '(min-width: 768px)';
const WIDE_ROWS = [1.8, 2.6]; // a tall row, then a lower one
const PHONE_ROWS = [1.4]; // one wide photo or two upright ones

const useWideScreen = () => {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_SCREEN).matches);
  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN);
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide;
};

const ProjectGallery = ({ project, onOpen }) => {
  const { t } = useI18n();
  const wide = useWideScreen();
  const rows = useMemo(
    () => packRows(project.images.map(photoRatio), wide ? WIDE_ROWS : PHONE_ROWS),
    [project, wide]
  );

  return (
    <div className="space-y-3 sm:space-y-6">
      {rows.map((row) => {
        const rowRatio = row.reduce((sum, i) => sum + photoRatio(project.images[i]), 0);
        return (
          <motion.div
            key={`${project.slug}-${row.join('-')}`}
            className="flex gap-3 sm:gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {row.map((i) => {
              const src = project.images[i];
              const ratio = photoRatio(src);
              const share = ratio / rowRatio;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => onOpen(i)}
                  style={{ flex: `${ratio} 1 0%`, aspectRatio: String(ratio) }}
                  className="group min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl bg-[#262322] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#1f1c1b]"
                >
                  <img
                    src={`${galleryThumb(src)}-800.webp`}
                    srcSet={photoSrcSet(src)}
                    sizes={`(min-width: 1152px) ${Math.round(1088 * share)}px, ${Math.round(100 * share)}vw`}
                    alt={`${project.title} - ${t.project.image} ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </motion.div>
        );
      })}
    </div>
  );
};

export default ProjectGallery;
