# Rishi Gorai

Source for my portfolio at **[www.rishigorai.com](https://www.rishigorai.com)**.

I'm a software engineer and Computer Science student at Rutgers Honors College. I build AI into real products. The site covers my internships and the projects I've built, with a page for each one explaining how it works and the decisions behind it.

![Rishi Gorai, software engineer, next to a heart-rate line from the HeartWake app](public/og.png)

## What's in it

- **A page for each project**, generated from one data file. Each page covers what the project does, how it works and the hard parts.
- **A hand-drawn diagram for each project**, written as SVG in React rather than exported images. The diagrams use the same color tokens as the rest of the site, so they follow light and dark mode. They also double as thumbnails on the project cards.
- **No routing library.** A small pathname router (`src/router.jsx`) handles navigation, the back button, deep links and scrolling to sections. On Vercel, `vercel.json` sends every path to the app so links and refreshes work.
- **Light and dark themes** that follow your system setting, with colors defined in OKLCH.
- **Accessibility:**
  - real links that still open in a new tab with a middle-click
  - a skip link
  - labelled diagrams for screen readers
  - reduced-motion support
  - 44px tap targets on touchscreens

## Built with

React 18, Vite, plain CSS and [Lucide](https://lucide.dev) icons. Hosted on Vercel.

## Project structure

```
src/
  data/projects.js   every project and its page content
  data/site.js       experience, education, skills and links
  figures.jsx        the project diagrams
  pages/             home, projects index, project page, 404
  components.jsx     shared pieces: header, cards, step lists
  router.jsx         the pathname router
  index.css          design tokens and all styles
```

To add a project, add an entry to `src/data/projects.js` and a diagram to `src/figures.jsx`.

## Run it locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

The site runs at http://localhost:5173. Run `npm run build` to build the production version into `dist/`.

## Deploy

Pushes to `main` deploy automatically on Vercel.
