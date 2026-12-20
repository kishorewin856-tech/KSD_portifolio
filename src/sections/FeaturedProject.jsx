import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import { completedProjects } from '../data/projects';

export default function FeaturedProject() {
  const featured =
    completedProjects.find((project) => project.featured) || completedProjects[0];

  const [imgSrc, setImgSrc] = useState(featured?.thumbnail || '');
  const [imgFailed, setImgFailed] = useState(!featured?.thumbnail);

  if (!featured) return null;

  const handleImageError = () => {
    if (featured.fallbackThumbnail && imgSrc !== featured.fallbackThumbnail) {
      setImgSrc(featured.fallbackThumbnail);
      return;
    }
    setImgFailed(true);
  };

  return (
    <section id="featured-project" className="section">
      <div className="container">
        <motion.div
          className="featured-wrapper"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="featured-grid">
            <div className="featured-preview">
              <div className="featured-preview__chrome">
                <div className="hero-canvas__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="featured-preview__url">
                  gingle-mingle.vercel.app
                </span>
                <span style={{ width: '36px' }} aria-hidden="true" />
              </div>

              <div className="featured-preview__frame">
                {!imgFailed && imgSrc ? (
                  <motion.img
                    src={imgSrc}
                    alt={`${featured.title} featured website preview`}
                    className="featured-preview__img"
                    loading="lazy"
                    onError={handleImageError}
                    initial={{ opacity: 0, scale: 1.04 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : (
                  <div className="project-card__visual-placeholder">
                    <span className="eyebrow">Featured Celebration</span>
                    <div>
                      <h3 style={{ fontSize: 'var(--text-2xl)' }}>
                        {featured.title}
                      </h3>
                      <p
                        style={{
                          color: 'var(--color-text-secondary)',
                          fontSize: 'var(--text-sm)',
                          marginTop: '6px',
                        }}
                      >
                        {featured.category}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Featured Project
              </span>

              <h2 className="featured-content__title">{featured.title}</h2>
              <p className="featured-content__desc">
                {featured.description} Crafted to replace ordinary festive
                messages with a dedicated seasonal web experience guests can
                explore from any device.
              </p>

              <div className="featured-highlights">
                {featured.highlights?.map((highlight) => (
                  <div key={highlight} className="featured-highlight">
                    <Sparkles
                      size={16}
                      className="featured-highlight__icon"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="featured-actions">
                <Button
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight
                    size={18}
                    className="btn__icon-external"
                    aria-hidden="true"
                  />
                </Button>

                <Button href="#contact" variant="secondary" size="lg">
                  <span>Create Your Celebration Site</span>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
