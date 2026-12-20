import { motion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  id,
}) {
  const isCentered = align === 'center';

  return (
    <motion.header
      className={`section-heading ${isCentered ? 'section-heading--center' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.28 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
    >
      {eyebrow && (
        <motion.span
          className="eyebrow"
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: EASE_OUT },
            },
          }}
        >
          <span className="eyebrow__dot" aria-hidden="true" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        id={id}
        className="section-heading__title"
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: EASE_OUT },
          },
        }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          className="section-heading__subtitle"
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: EASE_OUT },
            },
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}
