/**
 * Contact & Studio Configuration
 *
 * HOW TO UPDATE CONTACT DETAILS:
 * Update the email, phoneNumbers, WhatsApp, and Instagram values below.
 *
 * HOW WEB3FORMS IS CONFIGURED:
 * Submissions are sent via Web3Forms (`https://api.web3forms.com/submit`)
 * to `ksd.digistudio@gmail.com`.
 * 1. Create a free Access Key for `ksd.digistudio@gmail.com` at https://web3forms.com
 * 2. Create a `.env` file in the project root with:
 *    VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here
 *    (Or set `VITE_WEB3FORMS_ACCESS_KEY` in Vercel/Netlify environment variables.)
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
  formEndpoint: 'https://api.web3forms.com/submit',
  web3formsAccessKey: (
    import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY ||
    '66a6ece4-610a-4415-932c-da2c9763398e'
  ).trim(),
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
