# Personal Developer Portfolio — Obsidian & Crimson

A highly animated, editorial developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Motion for React**, **GSAP (ScrollTrigger)**, **Three.js / React Three Fiber**, **Lenis**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Guide

All content is cleanly centralized in `src/data/`:

- `src/data/profile.js` — Name, monogram, tagline, bio, stats, email, location, and social links.
- `src/data/projects.js` — Project cards, categories, tags, and full case-study details.
- `src/data/skills.js` — Skill categories, proficiency indicators, and marquee items.
- `src/data/experience.js` — Timeline / workflow steps.

### Adding Your Own Images

Drop your photos into `public/images/` using these filenames (built-in obsidian & crimson fallback visuals display automatically until you add them):

- `public/images/profile.png` — Floating hero portrait (recommended 3:4 aspect ratio)
- `public/images/about-workspace.png` — About section parallax frame (recommended 4:3)
- `public/images/projects/project-aether.png` — Project thumbnail (recommended 16:10)
- `public/images/projects/project-vanguard.png` — Project thumbnail (recommended 16:10)
- `public/images/projects/project-solstice.png` — Project thumbnail (recommended 16:10)
