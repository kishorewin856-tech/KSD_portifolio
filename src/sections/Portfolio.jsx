import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { completedProjects, portfolioCategories } from '../data/projects';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');

  const matchesCategory = (item) =>
    selectedCategory === 'All Projects' ||
    item.filterCategory === selectedCategory;

  const filteredCompleted = completedProjects.filter(matchesCategory);

  return (
    <section id="portfolio" className="section">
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
          subtitle="Explore our published studio work across celebrations, events, business web design, and wedding models."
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

        {filteredCompleted.length === 0 ? (
          <div className="portfolio-empty">
            <p>
              No projects match the selected filter yet. Choose{' '}
              <strong>All Projects</strong> to view our published work.
            </p>
          </div>
        ) : (
          <div className="portfolio-grid">
            {filteredCompleted.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
