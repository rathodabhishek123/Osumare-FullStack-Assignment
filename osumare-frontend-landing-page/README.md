# Osumare Marketing Solutions - Responsive Landing Page

Responsive real estate digital marketing landing page built with semantic HTML5, CSS3, and vanilla JavaScript based on the provided Figma design.

## Features Implemented
- **Responsive Layout:** Adapts cleanly across desktop, tablet (`<= 992px`), and mobile (`<= 640px`) viewports using CSS Grid and Flexbox.
- **Optimized Assets:** Lightweight local SVG illustrations and icons with `loading="lazy"` on below-the-fold images.
- **Accessibility (WCAG):** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, `aria-expanded`/`aria-controls` on FAQ accordions, `aria-live` status regions, and visible keyboard focus outlines.
- **Interactive Components:**
  - FAQ accordion toggle
  - Testimonial slider controls
  - Contact form validation with inline status feedback
- **Cross-Browser Support:** Tested standard CSS/JS compatible with Chrome, Firefox, Safari, and Edge.

## Project Structure
```
frontend/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── logo.svg
│   ├── hero-illustration.svg
│   ├── mastery-illustration.svg
│   ├── expert-illustration.svg
│   ├── conversion-house.svg
│   └── testimonial-thumb.svg
└── README.md
```

## How to Run Locally
Open `index.html` directly in any modern web browser, or serve it using a local static server:
```bash
npx serve .
```
