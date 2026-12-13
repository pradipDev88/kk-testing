# Kity Portfolio

A multi-page **Fashion Designer Portfolio** built with **React 19**, **Vite 8**, and **React Router**.

## Features

- **Full-Screen Auto-Playing Hero (`100vw × 100vh`)**:
  - Cross-fading background image slideshow (`atelier-banner.jpg` and `hero-banner.jpg`).
  - Continuous ping-pong auto-gliding carousel of 20 `400×200` fashion lookbook cards (`requestAnimationFrame` + touch-swipe support).
- **100% Transparent Fixed Navbar**: Floats over the hero banner with `mix-blend-mode: difference` and a responsive mobile menu toggle.
- **4 Routed Pages**:
  - **Home (`/`)**: 7-section layout — Hero, Featured Collections, Atelier Story & Stats, 4-Step Design Process, Atelier Services, Press & Client Testimonials, and Private Consultation CTA.
  - **Collections (`/collections`)**: Filterable 20-look fashion archive (`All`, `Runway`, `Haute Couture`, `Atelier`, `Editorial`, `Eveningwear`).
  - **About (`/about`)**: Design philosophy, atelier showcase, and studio milestones (`2021–2026`).
  - **Contact (`/contact`)**: Interactive consultation booking form with submission confirmation and studio details.

## Project Structure

```text
src/
├── assets/
│   ├── atelier-banner.jpg
│   └── hero-banner.jpg
├── components/
│   ├── Footer.jsx / Footer.css
│   ├── HeroCarousel.jsx / HeroCarousel.css
│   ├── HeroSection.jsx / HeroSection.css
│   ├── Navbar.jsx / Navbar.css
│   └── SectionHeading.jsx / SectionHeading.css
├── data/
│   └── collections.js
├── pages/
│   ├── AboutPage.jsx / AboutPage.css
│   ├── CollectionsPage.jsx / CollectionsPage.css
│   ├── ContactPage.jsx / ContactPage.css
│   └── HomePage.jsx / HomePage.css
├── App.jsx / App.css
├── index.css
└── main.jsx
```

## Prerequisites

- **Node.js**: `20.19+` or `22.12+` (Vite 8 requires Node 20.19+ or 22.12+).

## Getting Started

```bash
# Switch to Node 22 if using nvm
nvm use 22

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the codebase |
