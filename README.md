# AURA Chrono S1 — Responsive Product Landing Page

**Web Development – Week 02 Minor Project**

A modern, mobile-first, responsive product landing page built for the **AURA Chrono S1** flagship Grade-5 Titanium Smartwatch. Designed using **HTML5**, **CSS3**, **Flexbox**, **CSS Grid**, **Tailwind CSS**, and **Vanilla JavaScript**.

---

## Project Overview

This project fulfills the Week 02 Minor Project requirements by showcasing a complete, responsive product landing page with clean UI/UX hierarchy, glassmorphic dark-mode styling, interactive product selectors, and semantic code organization.

### Implemented Sections

1. **Navigation Bar** — Brand logo & wordmark, active-section scroll links, primary CTA button, and an accessible responsive mobile hamburger drawer.
2. **Hero Section** — Bold product title, value proposition, dual CTA buttons (`Buy Now` & `Learn More`), telemetry stat highlights, and high-resolution studio product render with a floating live readiness badge.
3. **Features Section** — 6 core hardware & software capabilities arranged in a responsive CSS Grid with custom inline SVG icons and hover elevation.
4. **Benefits Section** — Split Grid/Flexbox showcase highlighting unique selling points (zero mandatory subscriptions, aerospace titanium weight, cross-platform sync) plus an interactive watch-finish selector.
5. **Testimonials / Reviews Section** — 3 verified customer reviews in a 3-column responsive grid with star ratings and buyer profiles.
6. **Pricing & Call-to-Action Section** — 3 hardware edition tiers (`Standard`, `Titanium Pro`, `Ultra Collector Bundle`) plus a bottom conversion banner wired to an interactive reservation modal.
7. **Footer** — Brand summary, navigation shortcuts, contact details (`support@auralabs.io`), social media links, and copyright notice.

---

## Tech Stack & Focused Areas

- **HTML5**: Semantic document structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) with ARIA attributes.
- **CSS3 (`css/styles.css`)**: Custom properties (`:root`), `@keyframes` animations (`floatSlow`, `pulseRing`), `backdrop-filter` glassmorphism, smooth transitions, and `prefers-reduced-motion` support.
- **Flexbox & CSS Grid**: Dedicated layout patterns across navigation, CTA rows, Bento feature grids, split benefit panels, review grids, pricing tiers, and footer columns.
- **Tailwind CSS**: Utility-first styling via Tailwind Play CDN with custom theme tokens and Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **JavaScript (`js/main.js`)**: Sticky navbar scroll state, active nav highlighting, mobile menu toggle, interactive finish previewer, reservation modal state, and `IntersectionObserver` scroll reveals.

---

## Folder Structure

```text
minor project 2/
├── assets/
│   ├── hero-watch.jpg         # Studio product image for Hero section
│   └── watch-lifestyle.jpg    # Editorial lifestyle image for Benefits section
├── css/
│   └── styles.css             # Custom CSS3, Flexbox, CSS Grid & keyframe styles
├── js/
│   └── main.js                # Interactive navigation, finish picker & modal logic
├── index.html                 # Main responsive landing page
└── README.md                  # Project documentation
```

---

## Responsive Breakpoints

- **Mobile**: `< 640px` (single-column stacked grid, collapsible hamburger drawer)
- **Tablet**: `640px – 1023px` (2-column grids for features, reviews, and footer)
- **Desktop**: `≥ 1024px` (split hero/benefits grids, 3-column feature/review/pricing grids)

---

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser, **or** start a lightweight local server:
   ```bash
   npx serve .
   ```
   or with Python:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000` in your browser.
