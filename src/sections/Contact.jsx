import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  contactConfig,
  websiteTypeOptions,
} from '../data/contact';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  websiteType: websiteTypeOptions[0],
  description: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone.trim()) {
    const cleaned = values.phone.replace(/[\s\-()+]/g, '');
    if (!/^\d{7,15}$/.test(cleaned)) {
      errors.phone = 'Please enter a valid phone number or leave this optional field blank.';
    }
  }

  if (!values.websiteType) {
    errors.websiteType = 'Please select the type of website you need.';
  }

  if (!values.description.trim() || values.description.trim().length < 15) {
    errors.description =
      'Please tell us a little about your project or occasion (at least 15 characters).';
  }

  return errors;
}

export default function Contact({ preselectedType }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);

  useEffect(() => {
    if (!preselectedType) return;
    const target = preselectedType.toLowerCase().replace(/s$/, '');
    const matched = websiteTypeOptions.find((option) => {
      const normalizedOption = option.toLowerCase();
      return (
        normalizedOption.includes(target) || target.includes(normalizedOption)
      );
    });
    if (matched) {
      setFormData((prev) => ({ ...prev, websiteType: matched }));
    }
  }, [preselectedType]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildInquirySummary = () =>
    [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone: ${formData.phone.trim() || 'Not provided'}`,
      `Website Type: ${formData.websiteType}`,
      '',
      'Project Description:',
      formData.description.trim(),
    ].join('\n');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState(null);
      return;
    }

    setErrors({});

    if (botcheck) {
      return;
    }

    // Honest handling if the Web3Forms access key has not been configured yet
    if (!contactConfig.formEndpoint || !contactConfig.web3formsAccessKey) {
      setSubmitState({
        type: 'info',
        message: `Your details are validated! To enable automatic Web3Forms delivery to ${contactConfig.email}, add your VITE_WEB3FORMS_ACCESS_KEY in .env (or send directly below via Email or WhatsApp).`,
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        access_key: contactConfig.web3formsAccessKey,
        subject: `New Enquiry (${formData.websiteType}) — ${formData.name.trim()}`,
        from_name: `${contactConfig.brandName} Website`,
        replyto: formData.email.trim(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || 'Not provided',
        website_type: formData.websiteType,
        message: formData.description.trim(),
      };

      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Form submission failed');
      }

      setSubmitState({
        type: 'success',
        message:
          'Thank you! Your project enquiry has been sent to KSD Digital Studio.',
      });
      setFormData(INITIAL_FORM);
      setBotcheck(false);
    } catch (error) {
      setSubmitState({
        type: 'error',
        message:
          error?.message ||
          'Unable to submit right now. Please reach us directly via WhatsApp or Email.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Have an Idea? Let&apos;s Create Something{' '}
              <span className="highlight section-heading__accent">
                Amazing.
              </span>
            </>
          }
          subtitle="Whether it's a celebration, an event or a business idea, let's bring your vision to life."
        />

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 style={{ fontSize: 'var(--text-2xl)' }}>
              Direct Channels
            </h3>
            <p
              style={{
                marginTop: '10px',
                color: 'var(--color-text-secondary)',
                fontSize: 'var(--text-sm)',
                lineHeight: 1.7,
              }}
            >
              Prefer a quick conversation? Reach out directly via WhatsApp,
              Email, or Instagram, or fill out the project form to share your
              vision.
            </p>

            <div className="contact-channels">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <div className="contact-channel__left">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <MessageCircle size={20} color="#4ADE80" />
                  </span>
                  <div>
                    <p className="contact-channel__label">WhatsApp</p>
                    <p className="contact-channel__value">
                      Chat on WhatsApp ({contactConfig.whatsappDisplay})
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={18} color="#94A3B8" aria-hidden="true" />
              </a>

              <a
                href={buildMailtoUrl('Project Enquiry — KSD Digital Studio')}
                className="contact-channel"
              >
                <div className="contact-channel__left">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <Mail size={20} color="#FB923C" />
                  </span>
                  <div>
                    <p className="contact-channel__label">Email</p>
                    <p className="contact-channel__value">
                      {contactConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={18} color="#94A3B8" aria-hidden="true" />
              </a>

              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <div className="contact-channel__left">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <Instagram size={20} color="#C4B5FD" />
                  </span>
                  <div>
                    <p className="contact-channel__label">Instagram</p>
                    <p className="contact-channel__value">
                      {contactConfig.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={18} color="#94A3B8" aria-hidden="true" />
              </a>

              <div className="contact-phones-card">
                <div className="contact-phones-card__header">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <Phone size={18} color="#38BDF8" />
                  </span>
                  <div>
                    <p className="contact-channel__label">
                      Phone &amp; WhatsApp Lines
                    </p>
                    <p className="contact-channel__value">
                      Call or message our team directly
                    </p>
                  </div>
                </div>

                <div className="contact-phones-list">
                  {contactConfig.phoneNumbers.map((phone) => (
                    <div key={phone.id} className="contact-phone-row">
                      <a
                        href={`tel:${phone.tel}`}
                        className="contact-phone-row__number"
                      >
                        {phone.display}
                      </a>
                      <div className="contact-phone-row__actions">
                        <a
                          href={`tel:${phone.tel}`}
                          className="contact-phone-chip"
                          aria-label={`Call ${phone.display}`}
                        >
                          <Phone size={12} aria-hidden="true" />
                          <span>Call</span>
                        </a>
                        <a
                          href={buildWhatsAppUrl(undefined, phone.digits)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-phone-chip"
                          aria-label={`WhatsApp ${phone.display}`}
                        >
                          <MessageCircle size={12} aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Web3Forms honeypot spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${
                      errors.name ? 'form-input--error' : ''
                    }`}
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input ${
                      errors.email ? 'form-input--error' : ''
                    }`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-phone" className="form-label">
                    Phone Number{' '}
                    <span className="form-label__optional">(Optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    className={`form-input ${
                      errors.phone ? 'form-input--error' : ''
                    }`}
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="error-phone" className="form-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-type" className="form-label">
                    Type of Website Required *
                  </label>
                  <select
                    id="contact-type"
                    name="websiteType"
                    className={`form-input ${
                      errors.websiteType ? 'form-input--error' : ''
                    }`}
                    value={formData.websiteType}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.websiteType)}
                  >
                    {websiteTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-description" className="form-label">
                  Project Description *
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  className={`form-input form-textarea ${
                    errors.description ? 'form-input--error' : ''
                  }`}
                  placeholder="Share your occasion, event date, style preferences, or business goals..."
                  value={formData.description}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? 'error-description' : undefined
                  }
                  required
                />
                {errors.description && (
                  <span
                    id="error-description"
                    className="form-error"
                    role="alert"
                  >
                    {errors.description}
                  </span>
                )}
              </div>

              {submitState && (
                <div
                  className={`form-feedback form-feedback--${submitState.type}`}
                  role="status"
                >
                  <p>{submitState.message}</p>
                  {submitState.type === 'info' && (
                    <div className="form-feedback__actions">
                      <Button
                        href={buildMailtoUrl(
                          `Website Enquiry: ${formData.websiteType}`,
                          buildInquirySummary()
                        )}
                        variant="secondary"
                        size="sm"
                      >
                        <Mail size={14} aria-hidden="true" />
                        <span>Open in Email App</span>
                      </Button>
                      <Button
                        href={buildWhatsAppUrl(buildInquirySummary())}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                      >
                        <MessageCircle size={14} aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </Button>
                    </div>
                  )}
                </div>
              )}

              <div>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>
                    {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                  </span>
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
