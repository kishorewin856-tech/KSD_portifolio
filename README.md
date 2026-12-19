# KSD Digital Studio — Official Website

**Tagline:** *Turning Moments Into Digital Experiences.*

Official agency website for **KSD Digital Studio**, founded by **Kishorewin D**, **Shree Shanth**, and **Dhanush**. Built with React, Vite, Framer Motion, Lucide React, and a custom CSS design system.

---

## Running Locally

```bash
npm install
npm run dev
```

To create a production build and preview it:

```bash
npm run build
npm run preview
```

---

## Assets to Upload / Replace

The site handles missing images gracefully without broken-image icons, so everything renders cleanly right away. Upload your real assets to these exact paths:

1. **Studio Logo:**
   `public/images/logo/ksd-logo.png`
   *(Until uploaded, the navbar and footer automatically render the geometric KSD Digital Studio emblem.)*

2. **Gingle Mingle Project Thumbnail:**
   `public/images/projects/gingle-mingle/thumbnail.jpg`
   *(Until uploaded, the site automatically displays the festive placeholder vector graphic at `public/images/projects/gingle-mingle/thumbnail.svg`.)*

---

## Adding Future Portfolio Projects

Edit `src/data/projects.js` and append a new entry inside `completedProjects`:

```js
{
  id: 'your-project-slug',
  title: 'Project Name',
  category: 'Specific Project Category',
  filterCategory: 'Celebrations', // 'Celebrations' | 'Events' | 'Business'
  description: 'Short description of the project.',
  url: 'https://your-live-url.com',
  thumbnail: '/images/projects/your-project-slug/thumbnail.jpg',
  highlights: ['Highlight 1', 'Highlight 2'],
}
```

Then place the thumbnail image at:
`public/images/projects/your-project-slug/thumbnail.jpg`

---

## Updating Contact Details & Connecting a Form Backend

Edit `src/data/contact.js`:

- Update `email`, `whatsappNumber`, `whatsappDisplay`, `instagramHandle`, and `instagramUrl`.
- To connect the contact form to a backend service (such as Formspree, Web3Forms, Basin, or a custom API), set `formEndpoint` in `src/data/contact.js`.
- While `formEndpoint` is empty (`''`), the form validates all fields on the frontend and provides one-click pre-filled Email and WhatsApp actions instead of faking a submission.
