/**
 * Portfolio Projects & Concept Demonstrations Data
 *
 * HOW TO ADD A NEW COMPLETED PROJECT:
 * 1. Add your project thumbnail image inside:
 *    public/images/projects/<project-slug>/thumbnail.jpg
 * 2. Append a new object to `completedProjects` below with:
 *    - id: unique string slug
 *    - title: Project display name
 *    - category: Specific project category label
 *    - filterCategory: One of 'Celebrations' | 'Events' | 'Business'
 *    - description: Short summary of the project
 *    - url: Full external URL (e.g. 'https://example.com')
 *    - thumbnail: '/images/projects/<project-slug>/thumbnail.jpg'
 *    - fallbackThumbnail: Optional local fallback path
 *    - highlights: Array of short feature strings
 */

export const portfolioCategories = [
  'All Projects',
  'Celebrations',
  'Events',
  'Business',
];

export const completedProjects = [
  {
    id: 'gingle-mingle',
    title: 'Gingle Mingle',
    category: 'Christmas Celebration Website',
    filterCategory: 'Celebrations',
    description:
      'An interactive Christmas celebration invitation website featuring a festive experience and digital event information.',
    url: 'https://gingle-mingle.vercel.app',
    thumbnail: '/images/projects/gingle-mingle/thumbnail.jpg',
    fallbackThumbnail: '/images/projects/gingle-mingle/thumbnail.svg',
    featured: true,
    highlights: [
      'Festive visual storytelling & seasonal atmosphere',
      'Interactive digital celebration invitation flow',
      'Clear schedule, venue & event details',
      'Responsive mobile-first guest experience',
    ],
  },
];

/**
 * Clearly labelled studio concept demonstrations (not client projects).
 * These illustrate how KSD Digital Studio approaches other categories.
 */
export const conceptDemonstrations = [
  {
    id: 'concept-college-fest',
    title: 'PulseFest Campus Hub',
    category: 'College Event Website Concept',
    filterCategory: 'Events',
    description:
      'A concept layout demonstrating event schedules, stage lineups, and quick pass registration flows for college and corporate fests.',
    isConcept: true,
    conceptHighlights: [
      'Multi-track schedule explorer & speaker cards',
      'Interactive pass inquiry & event FAQ structure',
      'High-contrast editorial typography for rapid scanning',
    ],
  },
  {
    id: 'concept-modern-business',
    title: 'Atelier Craft Studio',
    category: 'Business Website Concept',
    filterCategory: 'Business',
    description:
      'A concept showcase designed for growing businesses seeking a clean brand presence, service overview, and enquiry experience.',
    isConcept: true,
    conceptHighlights: [
      'Focused brand positioning & service architecture',
      'Clean conversion path to direct contact channels',
      'Modular layout engineered for speed and clarity',
    ],
  },
  {
    id: 'concept-wedding-invite',
    title: 'Saffron & Ivory Invite',
    category: 'Wedding Invitation Concept',
    filterCategory: 'Celebrations',
    description:
      'A digital wedding invitation concept combining story milestones, ceremony timings, and location guidance in one shareable link.',
    isConcept: true,
    conceptHighlights: [
      'Ceremony timeline & dress-code card layout',
      'Interactive venue directions & guest notes',
      'Refined celebratory palette with gentle motion',
    ],
  },
];
