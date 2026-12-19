import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="What We Create"
          subtitle="From intimate celebration invitations to full-scale event hubs and business websites, every build is crafted around your story."
        />

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
