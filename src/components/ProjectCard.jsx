import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import Button from './Button';

export default function ProjectCard({ project, index, onPreviewConcept }) {
  const [imgSrc, setImgSrc] = useState(project.thumbnail || '');
  const [imgFailed, setImgFailed] = useState(!project.thumbnail);

  const handleImageError = () => {
    if (project.fallbackThumbnail && imgSrc !== project.fallbackThumbnail) {
      setImgSrc(project.fallbackThumbnail);
      return;
    }
    setImgFailed(true);
  };

  const isConcept = Boolean(project.isConcept);

  return (
    <motion.article
      className="project-card"
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.08, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="project-card__media">
        {!imgFailed && imgSrc ? (
          <motion.img
            src={imgSrc}
            alt={`${project.title} — ${project.category}`}
            className="project-card__img"
            loading="lazy"
            onError={handleImageError}
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : (
          <div className="project-card__visual-placeholder" aria-hidden="true">
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Layers size={20} color="#A78BFA" />
            </div>
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--color-orange-warm)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {project.filterCategory}
              </span>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  marginTop: '4px',
                }}
              >
                {project.title}
              </p>
            </div>
          </div>
        )}

        <span
          className={`project-card__status-badge ${
            isConcept
              ? 'project-card__status-badge--concept'
              : 'project-card__status-badge--live'
          }`}
        >
          {isConcept ? 'Studio Concept' : 'Live Project'}
        </span>
      </div>

      <div className="project-card__body">
        <p className="project-card__category">{project.category}</p>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__actions">
          {isConcept ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onPreviewConcept?.(project)}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Preview Concept</span>
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} project in a new tab`}
            >
              <span>View Project</span>
              <ArrowUpRight
                size={15}
                className="btn__icon-external"
                aria-hidden="true"
              />
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
