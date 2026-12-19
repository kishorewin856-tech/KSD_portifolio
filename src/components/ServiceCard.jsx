import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Cake,
  CalendarDays,
  HeartHandshake,
  MailOpen,
  Sparkles,
  Wand2,
} from 'lucide-react';

const ICON_MAP = {
  HeartHandshake,
  Cake,
  Sparkles,
  CalendarDays,
  MailOpen,
  Briefcase,
  Wand2,
};

export default function ServiceCard({ service, index, onSelect }) {
  const Icon = ICON_MAP[service.iconName] || Sparkles;

  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="service-card__top">
        <div className="service-card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.9} />
        </div>
        <span className="service-card__badge">{service.category}</span>
      </div>

      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.description}</p>

      <a
        href="#contact"
        className="service-card__footer"
        onClick={() => onSelect?.(service.title)}
      >
        <span>Plan this experience</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </motion.article>
  );
}
