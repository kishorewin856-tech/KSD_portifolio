import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Compass, Palette, Rocket } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    icon: Compass,
    description:
      "Understand the customer's idea, occasion and requirements.",
    detail:
      'We listen closely to your occasion, audience, content needs, and the mood you want visitors to feel.',
  },
  {
    number: '02',
    title: 'Design',
    icon: Palette,
    description:
      'Develop the visual concept, layout and creative direction.',
    detail:
      'We craft the colour palette, typography, visual structure, and interactive moments tailored specifically to your story.',
  },
  {
    number: '03',
    title: 'Develop',
    icon: Code2,
    description:
      'Transform the design into a functional and interactive website.',
    detail:
      'We engineer clean, responsive code with smooth animations and accessible layouts across desktop and mobile.',
  },
  {
    number: '04',
    title: 'Deliver',
    icon: Rocket,
    description:
      'Test, refine and deliver the completed digital experience.',
    detail:
      'We carefully test responsiveness, polish interactions, and hand over a ready-to-share experience.',
  },
];

export default function Process() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeStepIndex];

  return (
    <section id="process" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Our Process"
          title="From Idea to Experience."
          subtitle="A clear, collaborative four-step workflow designed to keep every project focused, creative, and stress-free."
        />

        <div className="process-grid">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStepIndex;

            return (
              <motion.button
                key={step.number}
                type="button"
                className={`process-step ${
                  isActive ? 'process-step--active' : ''
                }`}
                onClick={() => setActiveStepIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="process-step__head">
                  <span className="process-step__number">
                    Step {step.number}
                  </span>
                  <span className="process-step__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.description}</p>
              </motion.button>
            );
          })}
        </div>

        <div className="process-detail" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.number}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-orange-warm)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                Stage {currentStep.number} · {currentStep.title}
              </span>
              <p className="process-detail__text" style={{ marginTop: '4px' }}>
                {currentStep.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
