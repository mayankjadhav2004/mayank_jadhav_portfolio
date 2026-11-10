# Mayank Jadhav — Developer Portfolio

A responsive React + Vite portfolio with Framer Motion animations.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the integrated terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

- Confirm the LinkedIn URL in `src/components/Hero.jsx` and `src/components/Contact.jsx`. The resume extraction only exposed a truncated URL (`linkedin.com/in/mayank-jadhav-`), so this is a placeholder.
- Replace each project GitHub profile link in `src/data/portfolio.js` with its exact repository URL when you identify the corresponding repositories. No individual repository URLs have been assumed.
- Confirm the crowdfunding project metrics before publishing them. They are intentionally not presented as verified statistics in this version.
- Add certification badge/credential URLs if you want clickable certificate cards.
- Your photo and resume are in `public/` and are served as `/profile.jpg` and `/resume.pdf`.

## Deploy to Vercel

Push the folder to a GitHub repository, import that repository in Vercel, keep the framework preset as Vite, and deploy. Build command: `npm run build`; output directory: `dist`.
