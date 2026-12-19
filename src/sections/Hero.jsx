import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Globe,
  Layers,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';

const SHOWCASE_ITEMS = [
  {
    icon: PartyPopper,
    title: 'Celebration Experiences',
    sub: 'Weddings, birthdays & festive invites',
    badge: 'Interactive',
  },
  {
    icon: Calendar,
    title: 'Event Digital Hubs',
    sub: 'College fests, schedules & announcements',
    badge: 'Live Flow',
  },
  {
    icon: Globe,
    title: 'Modern Business Web',
    sub: 'Distinctive brand sites built to convert',
    badge: 'Responsive',
  },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__ambient" aria-hidden="true">
        <div className="hero__orb hero__orb--purple anim-pulse-glow" />
        <div className="hero__orb hero__orb--orange anim-pulse-glow" />
        <div className="hero__grid-bg" />
      </div>

      <div className="container hero__layout">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            KSD Digital Studio
          </span>

          <h1 className="hero__title">
            Turning Moments Into{' '}
            <span className="gradient-text">Digital Experiences.</span>
          </h1>

          <p className="hero__description">
            We design and develop creative websites that bring celebrations,
            events and business ideas to life.
          </p>

          <div className="hero__cta-group">
            <Button href="#contact" variant="primary" size="lg">
              <span>Get Started</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Button>

            <Button href="#portfolio" variant="secondary" size="lg">
              <span>Explore Our Work</span>
            </Button>
          </div>

          <div className="hero__pillars">
            <div className="hero__pillar">
              <span className="hero__pillar-icon" aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <span>Celebration Identities</span>
            </div>
            <div className="hero__pillar">
              <span className="hero__pillar-icon" aria-hidden="true">
                <Layers size={16} />
              </span>
              <span>Interactive Design</span>
            </div>
            <div className="hero__pillar">
              <span className="hero__pillar-icon" aria-hidden="true">
                <Globe size={16} />
              </span>
              <span>Custom Web Craft</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-canvas"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-canvas__ring" aria-hidden="true" />
          <div
            className="hero-canvas__ring hero-canvas__ring--inner"
            aria-hidden="true"
          />

          <div className="hero-canvas__floating hero-canvas__floating--top anim-float">
            <Sparkles size={14} color="#FB923C" aria-hidden="true" />
            <span>Crafted With Purpose</span>
          </div>

          <div className="hero-canvas__stage">
            <div className="hero-canvas__stage-bar">
              <div className="hero-canvas__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-canvas__tag">Studio Canvas · 01</span>
            </div>

            <div className="hero-canvas__card-grid">
              {SHOWCASE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="hero-canvas__mini-card">
                    <div className="hero-canvas__mini-left">
                      <div className="hero-canvas__mini-icon" aria-hidden="true">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="hero-canvas__mini-title">{item.title}</p>
                        <p className="hero-canvas__mini-sub">{item.sub}</p>
                      </div>
                    </div>
                    <span className="hero-canvas__pill">{item.badge}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-canvas__floating hero-canvas__floating--bottom anim-float-reverse">
            <Layers size={14} color="#A78BFA" aria-hidden="true" />
            <span>Every Occasion · Unique Identity</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
