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
import { handleSpotlightMove } from '../utils/spotlight';

const ICON_MAP = {
  HeartHandshake,
  Cake,
  Sparkles,
  CalendarDays,
  MailOpen,
  Briefcase,
  Wand2,
};

export default function ServiceCard({
  service,
  index = 0,
  isActive = false,
  onSelect,
}) {
  const Icon = ICON_MAP[service.iconName] || Sparkles;
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <article
      className={`service-card ${isActive ? 'service-card--active' : ''}`}
      onMouseMove={handleSpotlightMove}
    >
      <span className="service-card__num" aria-hidden="true">
        {numberLabel}
      </span>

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
    </article>
  );
}
