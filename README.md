# The Roost — Coffee House Website

Laboratory Work 1: Introduction to React and Basic Website Structure.

**Topic:** Coffee Shop ("The Roost" — a neighborhood coffee house & bakery)

## Tech stack

- React 18
- Vite
- Plain CSS (no UI framework)

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  main.jsx              # React entry point
  App.jsx                # Composes all page components
  index.css              # Design tokens, reset, all component styles
  data/
    siteData.js           # Nav links, menu items, hours, testimonials (arrays & objects)
  utils/
    getOpenStatus.js       # Function that computes open/closed status from the Date object
  components/
    Header.jsx             # Logo + live "open now / closed" status pill
    Navbar.jsx              # Navigation menu, built with .map() over navLinks
    Hero.jsx                # Main/hero section
    Menu.jsx                # Content section: category filter (useState) + .map()
    Story.jsx               # Content section: about the shop + stat cards
    Community.jsx           # Content section: customer notes, built with .map()
    Footer.jsx              # Contact info + opening hours table (.map())
```

## Where the requirements are met

- **JSX + components:** every section of the page is its own component under `src/components`.
- **JavaScript functionality:**
  - `getOpenStatus.js` uses `Date` to calculate whether the shop is currently open and formats the hours.
  - `Menu.jsx` uses `useState` plus a filter function to show only the selected category.
  - `Navbar.jsx` uses `useState` to highlight the active link.
- **Dynamic content with `.map()`:** navigation links, menu items, opening hours, and customer notes are all arrays of objects rendered with `.map()` (see `src/data/siteData.js`).
- **CSS:** colors, typography, spacing, buttons, chips, and a responsive grid layout live in `src/index.css`, using CSS custom properties as design tokens.
- **Responsive layout:** breakpoints at 860px, 720px, and 520px reflow the hero, menu grid, testimonial grid, and footer for tablet and mobile.

## Notes

This is the first lab in a series — the plan is to expand this structure (routing, more interactivity, forms, etc.) in later assignments.
