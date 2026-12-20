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
  whatsappNumber: '919514435340',
  whatsappDisplay: '+91 95144 35340',
  phoneNumbers: [
    {
      id: 'phone-1',
      digits: '919514435340',
      display: '+91 95144 35340',
      tel: '+919514435340',
    },
    {
      id: 'phone-2',
      digits: '917812838719',
      display: '+91 78128 38719',
      tel: '+917812838719',
    },
    {
      id: 'phone-3',
      digits: '918072597503',
      display: '+91 80725 97503',
      tel: '+918072597503',
    },
  ],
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

export function buildWhatsAppUrl(
  customMessage,
  phoneDigits = contactConfig.whatsappNumber
) {
  const defaultMsg =
    'Hello KSD Digital Studio, I would like to discuss creating a website.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${phoneDigits}?text=${text}`;
}

export function buildMailtoUrl(subject, body) {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${contactConfig.email}${query ? `?${query}` : ''}`;
}
