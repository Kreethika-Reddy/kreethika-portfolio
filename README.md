# Chilukuri Kreethika — AI/ML Engineer Portfolio

A clean, minimal, light-themed personal portfolio built with **React.js**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Frontend:** React.js (ES6+), Vite
- **Styling:** Tailwind CSS v4 + custom design tokens (`src/index.css`, `src/App.css`)
- **Icons:** Lucide React + monochrome SVG brand icons (`src/components/BrandIcons.jsx`)
- **Animations:** Framer Motion (`src/utils/motion.js`)

## Project Structure

```text
kreethika-portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf            # Replace with your official resume PDF before publishing
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BrandIcons.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── utils/
│   │   └── motion.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── README.md
```

## Pre-Publish Checklist

1. **Replace Resume PDF:** Put your final resume PDF at `public/resume.pdf`.
2. **Add Remaining Project URL:** Update any remaining `githubUrl` in `src/data/projects.js` once its repository is published.
3. **Optional Contact Form Backend:** `Contact.jsx` currently validates inputs client-side and launches a pre-filled `mailto:` draft. To send submissions directly without opening an email client, connect a form backend such as Formspree, EmailJS, or a serverless API route.

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Deployment (GitHub + Vercel)

1. Push the repository to GitHub (for example, `kreethika-portfolio`).
2. Import the repository in **Vercel** (`vercel.com/new`):
   - **Framework Preset:** Vite (auto-detected)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Click **Deploy**.
4. *(Optional)* Add a custom domain in **Project Settings → Domains** and update your DNS `A` / `CNAME` records as instructed by Vercel.
