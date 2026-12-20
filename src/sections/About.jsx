import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Palette, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PHILOSOPHY_TABS = [
  {
    id: 'identity',
    label: 'Unique Identity',
    title: 'Every Occasion Deserves Its Own Space',
    body: 'Instead of recycling generic templates, we shape colours, typography, and motion around the mood of your celebration, event, or brand.',
  },
  {
    id: 'interaction',
    label: 'Interactive Craft',
    title: 'Designed to Feel Alive, Not Static',
    body: 'Thoughtful micro-interactions and clear storytelling turn simple invitations and event details into experiences guests enjoy exploring.',
  },
  {
    id: 'clarity',
    label: 'Function & Polish',
    title: 'Clear Structure Across Every Screen',
    body: 'From mobile invitation links shared on WhatsApp to full desktop showcases, every layout stays fast, legible, and effortless to navigate.',
  },
];

const FOUNDERS = [
  { name: 'Kishorewin D', initials: 'KD' },
  { name: 'Shree Shanth', initials: 'SS' },
  { name: 'Dhanush', initials: 'D' },
];

export default function About() {
  const [activeTabId, setActiveTabId] = useState(PHILOSOPHY_TABS[0].id);
  const activeTab =
    PHILOSOPHY_TABS.find((tab) => tab.id === activeTabId) || PHILOSOPHY_TABS[0];

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="About KSD"
          title={
            <>
              More Than Websites. We Create{' '}
              <span className="highlight section-heading__accent">
                Experiences.
              </span>
            </>
          }
        />

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-story__lead">
              KSD Digital Studio is a creative team passionate about transforming
              ideas into meaningful digital experiences. From beautiful
              celebration websites to modern business platforms, we focus on
              creating websites that are visually engaging, functional and
              memorable.
            </p>

            <div className="about-philosophy">
              <div
                className="about-philosophy__tabs"
                role="tablist"
                aria-label="KSD Creative Philosophy"
              >
                {PHILOSOPHY_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`about-philosophy__tab ${
                        isActive ? 'about-philosophy__tab--active' : ''
                      }`}
                      onClick={() => setActiveTabId(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="about-philosophy__title">{activeTab.title}</h3>
                  <p className="about-philosophy__body">{activeTab.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            className="founders-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="founders-panel__header">
              <div>
                <span className="founders-panel__label">The Team Behind KSD</span>
                <h3 style={{ marginTop: '6px', fontSize: 'var(--text-xl)' }}>
                  Studio Founders
                </h3>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  color: 'var(--color-text-muted)',
                }}
                aria-hidden="true"
              >
                <Palette size={18} />
                <Compass size={18} />
                <Sparkles size={18} />
              </div>
            </div>

            <div className="founders-list">
              {FOUNDERS.map((founder) => (
                <div key={founder.name} className="founder-card">
                  <div className="founder-card__avatar" aria-hidden="true">
                    {founder.initials}
                  </div>
                  <div>
                    <p className="founder-card__name">{founder.name}</p>
                    <p className="founder-card__role">
                      Co-Founder · KSD Digital Studio
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
