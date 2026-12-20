import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import {
  completedProjects,
  conceptDemonstrations,
  portfolioCategories,
} from '../data/projects';

export default function Portfolio({ onRequestSimilar }) {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [previewConcept, setPreviewConcept] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewConcept(null);
      }
    };

    if (previewConcept) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewConcept]);

  const matchesCategory = (item) =>
    selectedCategory === 'All Projects' ||
    item.filterCategory === selectedCategory;

  const filteredCompleted = completedProjects.filter(matchesCategory);
  const filteredConcepts = conceptDemonstrations.filter(matchesCategory);
  const nothingVisible =
    filteredCompleted.length === 0 && filteredConcepts.length === 0;

  return (
    <section id="portfolio" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              Some Things We&apos;ve{' '}
              <span className="highlight section-heading__accent">
                Created.
              </span>
            </>
          }
          subtitle="Explore our published studio work alongside clearly labelled concept demonstrations across celebrations, events, and business web design."
        />

        <div className="portfolio-controls">
          <div
            className="filter-pills"
            role="group"
            aria-label="Filter portfolio by category"
          >
            {portfolioCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${
                    isActive ? 'filter-pill--active' : ''
                  }`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {nothingVisible ? (
          <div className="portfolio-empty">
            <p>
              No projects or concepts match the selected filter yet. Choose{' '}
              <strong>All Projects</strong> to view everything.
            </p>
          </div>
        ) : (
          <>
            {filteredCompleted.length > 0 && (
              <div className="portfolio-group">
                <div className="portfolio-group__header">
                  <h3 className="portfolio-group__title">Completed Projects</h3>
                  <span className="portfolio-group__note">
                    Live websites crafted by KSD Digital Studio
                  </span>
                </div>

                <div className="portfolio-grid">
                  {filteredCompleted.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            )}

            {filteredConcepts.length > 0 && (
              <div className="portfolio-group">
                <div className="portfolio-group__header">
                  <h3 className="portfolio-group__title">
                    Concept Demonstrations
                  </h3>
                  <span className="portfolio-group__note">
                    Studio design concepts illustrating layout direction (not
                    live client projects)
                  </span>
                </div>

                <div className="portfolio-grid">
                  {filteredConcepts.map((concept, index) => (
                    <ProjectCard
                      key={concept.id}
                      project={concept}
                      index={index}
                      onPreviewConcept={setPreviewConcept}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <AnimatePresence>
        {previewConcept && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewConcept(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="concept-modal-title"
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-card__header">
                <div>
                  <span className="eyebrow">
                    <span className="eyebrow__dot" aria-hidden="true" />
                    Concept Demonstration
                  </span>
                  <h3
                    id="concept-modal-title"
                    style={{ marginTop: '12px', fontSize: 'var(--text-2xl)' }}
                  >
                    {previewConcept.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-card__close"
                  aria-label="Close concept preview"
                  onClick={() => setPreviewConcept(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <p
                style={{
                  color: 'var(--color-text-secondary)',
                  fontSize: 'var(--text-sm)',
                  lineHeight: 1.7,
                }}
              >
                {previewConcept.description}
              </p>

              <ul
                style={{
                  marginTop: '1.25rem',
                  display: 'grid',
                  gap: '0.65rem',
                }}
              >
                {previewConcept.conceptHighlights?.map((point) => (
                  <li
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      color="#FB923C"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  marginTop: '1.75rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  justifyContent: 'flex-end',
                }}
              >
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPreviewConcept(null)}
                >
                  Close
                </Button>
                <Button
                  href="#contact"
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onRequestSimilar?.(previewConcept.filterCategory);
                    setPreviewConcept(null);
                  }}
                >
                  <span>Build Something Like This</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
