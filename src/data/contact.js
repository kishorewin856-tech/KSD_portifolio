/**
 * Contact & Studio Configuration
 *
 * HOW TO UPDATE CONTACT DETAILS:
 * Replace the placeholder values below with your official KSD Digital Studio
 * WhatsApp number, email address, and Instagram profile link.
 *
 * HOW TO CONNECT THE CONTACT FORM TO A BACKEND:
 * Set `formEndpoint` to your Formspree, Web3Forms, Basin, or custom API URL
 * (for example: 'https://formspree.io/f/your-form-id').
 * When `formEndpoint` is empty, the website validates inputs and transparently
 * notifies visitors to use WhatsApp or Email until a backend is connected.
 */

export const contactConfig = {
  brandName: 'KSD Digital Studio',
  email: 'ksd.digistudio@gmail.com',
  whatsappNumber: '910000000000', // Replace with country code + number (digits only, e.g. 919876543210)
  whatsappDisplay: '+91 00000 00000 (Placeholder)',
  instagramHandle: '@ksddigitalstudio',
  instagramUrl: 'https://instagram.com/ksddigitalstudio', // Replace with your official Instagram URL
  locationNote: 'Remote-first Creative Digital Studio',
  formEndpoint: '', // Add your backend / form service URL here when ready
};

export const websiteTypeOptions = [
  'Wedding & Engagement Website',
  'Birthday Website',
  'Festival & Celebration Website',
  'College & Corporate Event Website',
  'Digital Invitation',
  'Business Website',
  'Custom Interactive Website',
];

export function buildWhatsAppUrl(customMessage) {
  const defaultMsg =
    'Hello KSD Digital Studio, I would like to discuss creating a website.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${text}`;
}

export function buildMailtoUrl(subject, body) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${contactConfig.email}${query ? `?${query}` : ''}`;
}
