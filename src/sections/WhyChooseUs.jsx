import { motion } from 'framer-motion';
import {
  Eye,
  Heart,
  Layers,
  MousePointerClick,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const REASONS = [
  {
    icon: Sparkles,
    title: 'Creative and customised designs',
    description:
      'Every project starts from your occasion or brand personality rather than a rigid one-size-fits-all layout.',
  },
  {
    icon: Layers,
    title: 'Modern web experiences',
    description:
      'Built with clean frontend architecture, balanced typography, and contemporary visual hierarchy.',
  },
  {
    icon: Eye,
    title: 'Attention to detail',
    description:
      'Consistent spacing, readable contrast, and thoughtful finishing touches across every section.',
  },
  {
    icon: Smartphone,
    title: 'Responsive websites',
    description:
      'Designed to adapt smoothly across phones, tablets, laptops, and large desktop displays.',
  },
  {
    icon: MousePointerClick,
    title: 'Interactive elements',
    description:
      'Purposeful animations and interactive components that make exploring your site memorable.',
  },
  {
    icon: Heart,
    title: 'Personalised approach',
    description:
      'Direct collaboration with the studio team to shape a website that genuinely fits your vision.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Why KSD"
          title="Why Create With Us?"
          subtitle="We combine design care with modern web craftsmanship so your occasion or business makes a lasting impression."
        />

        <div className="reasons-grid">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.article
                key={reason.title}
                className="reason-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="reason-card__icon" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3 className="reason-card__title">{reason.title}</h3>
                <p className="reason-card__desc">{reason.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
