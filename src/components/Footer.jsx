import BrandLogo from './BrandLogo';
import { services } from '../data/services';
import { buildMailtoUrl, buildWhatsAppUrl, contactConfig } from '../data/contact';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About KSD', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo />
            <span className="decorative footer__signature">
              Turning Moments Into Digital Experiences.
            </span>
            <p className="footer__tagline">
              Custom-crafted websites for celebrations, events, and businesses.
            </p>
          </div>

          <div>
            <h3 className="footer__col-title">Navigation</h3>
            <ul className="footer__links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Services</h3>
            <ul className="footer__links">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="footer__link">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Connect</h3>
            <ul className="footer__links">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  WhatsApp ({contactConfig.whatsappDisplay})
                </a>
              </li>
              {contactConfig.phoneNumbers.map((phone) => (
                <li key={phone.id}>
                  <a href={`tel:${phone.tel}`} className="footer__link">
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={buildMailtoUrl('Website Enquiry — KSD Digital Studio')}
                  className="footer__link"
                >
                  {contactConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={contactConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  Instagram ({contactConfig.instagramHandle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 KSD Digital Studio. All Rights Reserved.</p>
          <p>Founded by Kishorewin D, Shree Shanth &amp; Dhanush</p>
        </div>
      </div>
    </footer>
  );
}
