import { useState } from 'react';

/**
 * Renders the uploaded KSD Digital Studio logo if present at
 * `public/images/logo/ksd-logo.png`, or falls back gracefully to
 * a crisp geometric KSD text emblem.
 */
export default function BrandLogo({ href = '#home', onClick }) {
  const [logoAvailable, setLogoAvailable] = useState(true);
  const logoSrc = `${import.meta.env.BASE_URL}images/logo/ksd-logo.png`;

  return (
    <a
      href={href}
      className="brand-logo"
      onClick={onClick}
      aria-label="KSD Digital Studio — Home"
    >
      {logoAvailable ? (
        <img
          src={logoSrc}
          alt="KSD Digital Studio logo"
          className="brand-logo__img"
          onError={() => setLogoAvailable(false)}
        />
      ) : (
        <span className="brand-logo__mark" aria-hidden="true">
          KSD
        </span>
      )}
      <span className="brand-logo__text">
        <span className="brand-logo__name">KSD</span>
        <span className="brand-logo__sub">Digital Studio</span>
      </span>
    </a>
  );
}
