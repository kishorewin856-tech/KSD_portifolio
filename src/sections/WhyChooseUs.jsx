import { motion } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  Heart,
  Layers,
  MousePointerClick,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { handleSpotlightMove } from '../utils/spotlight';

const REASONS = [
  {
    id: 'custom-designs',
    icon: Sparkles,
    tag: 'Bespoke Craft',
    title: 'Creative and customised designs',
    description:
      'Every project starts from your occasion or brand personality rather than a rigid one-size-fits-all layout.',
    wide: true,
    motif: 'palette',
  },
  {
    id: 'modern-web',
    icon: Layers,
    tag: 'Clean Architecture',
    title: 'Modern web experiences',
    description:
      'Built with clean frontend architecture, balanced typography, and contemporary visual hierarchy.',
  },
  {
    id: 'detail-focus',
    icon: Eye,
    tag: 'Pixel Care',
    title: 'Attention to detail',
    description:
      'Consistent spacing, readable contrast, and thoughtful finishing touches across every section.',
    motif: 'dots',
  },
  {
    id: 'responsive',
    icon: Smartphone,
    tag: 'Every Screen',
    title: 'Responsive websites',
    description:
      'Designed to adapt smoothly across phones, tablets, laptops, and large desktop displays.',
    motif: 'devices',
  },
  {
    id: 'interactive',
    icon: MousePointerClick,
    tag: 'Fluid Motion',
    title: 'Interactive elements',
    description:
      'Purposeful animations and interactive components that make exploring your site memorable.',
  },
  {
    id: 'personalised',
    icon: Heart,
    tag: 'Studio Partnership',
    title: 'Personalised approach',
    description:
      'Direct collaboration with the studio team to shape a website that genuinely fits your vision.',
    wide: true,
    motif: 'flow',
  },
];

function ReasonMotif({ motif }) {
  if (motif === 'palette') {
    return (
      <div className="reason-motif reason-motif--palette" aria-hidden="true">
        <div className="reason-motif__swatches">
          <span className="reason-swatch reason-swatch--purple" />
          <span className="reason-swatch reason-swatch--orange" />
          <span className="reason-swatch reason-swatch--ivory" />
        </div>
        <span className="highlight reason-motif__note">Tailored to your story</span>
      </div>
    );
  }

  if (motif === 'devices') {
    return (
      <div className="reason-motif reason-motif--devices" aria-hidden="true">
        <span className="reason-device-pill">Desktop</span>
        <span className="reason-device-pill">Tablet</span>
        <span className="reason-device-pill">Mobile</span>
      </div>
    );
  }

  if (motif === 'flow') {
    return (
      <div className="reason-motif reason-motif--flow" aria-hidden="true">
        <span className="reason-flow-step">Your Idea</span>
        <ArrowRight size={13} className="reason-flow-arrow" />
        <span className="reason-flow-step">Custom Design</span>
        <ArrowRight size={13} className="reason-flow-arrow" />
        <span className="reason-flow-step reason-flow-step--accent">
          Live Experience
        </span>
      </div>
    );
  }

  return null;
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section--alt reasons-section">
      <div className="reasons-section__ambient" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          eyebrow="Why KSD"
          title={
            <>
              Why{' '}
              <span className="highlight section-heading__accent">Create</span>{' '}
              With Us?
            </>
          }
          subtitle="We combine design care with modern web craftsmanship so your occasion or business makes a lasting impression."
        />

        <div className="reasons-bento">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.id}
                className={`reason-card ${
                  reason.wide ? 'reason-card--wide' : ''
                } ${
                  reason.motif === 'dots' ? 'reason-card--dotted' : ''
                }`.trim()}
                onMouseMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="reason-card__head">
                  <div className="reason-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="reason-card__tag">{reason.tag}</span>
                </div>

                <h3 className="reason-card__title">{reason.title}</h3>
                <p className="reason-card__desc">{reason.description}</p>

                <ReasonMotif motif={reason.motif} />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
