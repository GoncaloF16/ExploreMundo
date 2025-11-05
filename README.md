<div align="center">

# ExploreMundo

Modern, responsive travel and sustainable tourism web app built with React, Vite, and Tailwind CSS.

</div>

---

## Overview

ExploreMundo showcases destinations, experiences, and a sustainability-first approach to travel. The UI is designed to be clean, modern, and portfolio-ready with a cohesive design system and responsive layouts.

Key highlights:

- Polished header with glassmorphism, active states, and mobile-friendly navigation
- Responsive hero with clear call-to-action
- Reusable cards and destination tiles with soft shadows and subtle motion
- Newsletter subscription with basic client-side validation
- Contact form with accessible inputs and clear focus rings
- Route-based pages (Home, About, Contacts) and a friendly 404 page

## Tech Stack

- React 19 + React Router 7
- Vite 7 (fast dev build system)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Icons: `lucide-react`

## Getting Started

Prerequisites: Node.js 18+

Development (HMR):

```powershell
npm install
npm run dev
```

Production build and preview:

```powershell
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    Navbar.jsx       # Glassy header with active route states
    Footer.jsx       # Semantic footer with links and social icons
    Card.jsx         # Reusable content card
    DestinationCard.jsx # Image tile with gradient overlay
    Newsletter.jsx   # Subscribe form with validation
  pages/
    Home.jsx         # Hero, feature cards, featured destinations
    Sobre.jsx        # About page (Portuguese content)
    Contactos.jsx    # Contact form page (Portuguese content)
    NotFound.jsx     # 404 fallback
  routes/
    AppRoutes.jsx    # App routes
  index.css          # Tailwind v4 theme tokens + base utilities
```

## Design System

- Colors: Semantic tokens (primary, background, foreground, muted, border)
- Typography: Inter (clean, readable for UI)
- Components: Buttons (primary), inputs with subtle inset rings, cards with gentle elevation
- Motion: Small hover lifts and shadow transitions for a modern feel

## Accessibility

- Clear focus outlines on inputs and buttons
- Adequate color contrast for primary CTAs on dark and light backgrounds
- Descriptive labels, placeholders, and ARIA where relevant

## License

This project is intended for educational/portfolio use. 

---

Author: [Gonçalo Ferreira](https://github.com/GoncaloF16)
