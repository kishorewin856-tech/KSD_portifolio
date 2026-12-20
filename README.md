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

## Updating Contact Details & Web3Forms Setup

Edit `src/data/contact.js`:

- Update `email`, `phoneNumbers`, `whatsappNumber`, `whatsappDisplay`, `instagramHandle`, and `instagramUrl`.
- The enquiry form is pre-configured for **Web3Forms** (`https://api.web3forms.com/submit`):
  1. Visit [web3forms.com](https://web3forms.com/) and generate a free Access Key using `ksd.digistudio@gmail.com`.
  2. Copy `.env.example` to `.env` in the project root and set `VITE_WEB3FORMS_ACCESS_KEY=your_access_key_here` (for hosting on Vercel/Netlify, add `VITE_WEB3FORMS_ACCESS_KEY` in your project Environment Variables).
  3. While `VITE_WEB3FORMS_ACCESS_KEY` is unset, the form validates all fields on the frontend and provides one-click pre-filled Email (`ksd.digistudio@gmail.com`) and WhatsApp actions instead of faking a submission.
