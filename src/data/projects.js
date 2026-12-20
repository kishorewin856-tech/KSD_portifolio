/**
 * Portfolio Projects Data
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
  },
];
