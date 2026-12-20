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

const EASE_OUT = [0.22, 1, 0.36, 1];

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
        <div className="hero__orb hero__orb--purple anim-ambient-drift" />
        <div className="hero__orb hero__orb--orange anim-pulse-glow" />
        <div className="hero__grid-bg" />
      </div>

      <div className="container hero__layout">
        <div>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <span className="eyebrow__dot" aria-hidden="true" />
            KSD Digital Studio
          </motion.span>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
          >
            Turning <span className="highlight hero__highlight">Moments</span>{' '}
            Into <span className="gradient-text">Digital Experiences.</span>
          </motion.h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
          >
            We design and develop creative websites that bring celebrations,
            events and business ideas to life.
          </motion.p>

          <motion.div
            className="hero__cta-group"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
          >
            <Button href="#contact" variant="primary" size="lg">
              <span>Get Started</span>
              <ArrowRight
                size={18}
                className="btn__icon-arrow"
                aria-hidden="true"
              />
            </Button>

            <Button href="#portfolio" variant="secondary" size="lg">
              <span>Explore Our Work</span>
            </Button>
          </motion.div>

          <motion.div
            className="hero__pillars"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: EASE_OUT }}
          >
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
          </motion.div>
        </div>

        <motion.div
          className="hero-canvas"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.16, ease: EASE_OUT }}
        >
          <div className="hero-canvas__ring anim-orbit" aria-hidden="true" />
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
              {SHOWCASE_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    className="hero-canvas__mini-card"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.28 + idx * 0.08,
                      ease: EASE_OUT,
                    }}
                  >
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
                  </motion.div>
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
