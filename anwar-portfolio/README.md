# Anwar Hosen — Portfolio

Personal portfolio site for Anwar Hosen, a Frontend Developer specializing in React and WordPress plugin development.

## Tech Stack

- **React** (Vite, functional components + hooks)
- **Tailwind CSS** (class-based dark mode)
- **GSAP** + **ScrollTrigger** for on-load and scroll animations
- Plain CSS transitions for smooth light/dark theme switching

## Getting Started

Requires Node.js 18+.

```bash
npm install
npm run dev
```

The dev server will start at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # production build, output in dist/
npm run preview   # preview the production build locally
npm run lint       # run ESLint
```

## Project Structure

```
src/
  assets/          static assets
  components/      reusable UI components (Navbar, ThemeToggle, ProjectCard, etc.)
  context/         ThemeContext (light/dark mode provider)
  data/            portfolio.js — all site content in one place
  hooks/           useTheme, useScrollReveal
  sections/        page sections (Hero, About, Experience, Projects, Education,
                    Skills, Certifications, Contact, Footer)
  utils/           small helpers (scrollTo)
```

## Editing Content

All text content (name, bio, experience, projects, education, skills,
certifications, contact info) lives in `src/data/portfolio.js`. Update that
file to change the site's content without touching any component code.

## Theme

Light/dark mode is handled by `src/context/ThemeContext.jsx`. It:

- Detects the OS-level `prefers-color-scheme` on first visit
- Persists the user's manual choice in `localStorage`
- Toggles Tailwind's `dark` class on `<html>`

The toggle button lives in the navbar (desktop) and inside the mobile
slide-in menu (mobile).
