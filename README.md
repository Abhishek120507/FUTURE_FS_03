# Tea & Snacks Spot — Cafe Website

A production-quality, fully responsive cafe website built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, React Router and Lucide Icons.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build       # type-checks and builds to /dist
npm run preview     # preview the production build
npm run lint         # oxlint
```

## What's included

- **8 real pages**: Home, About, Menu, Testimonials, Contact, Sign In, Sign Up, 404 (plus Forgot Password, Privacy Policy and Terms).
- **Reusable component library** under `src/components` (common UI, layout chrome, menu, home sections).
- **Signature design motif**: a rising steam-wisp line used in the hero and as a section divider, tying every seam of the page to "freshly brewed."
- **Menu system**: search + category filtering, tilt-on-hover cards, and a one-tap **Order on WhatsApp** button that auto-fills the product name and price.
- **Micro-interactions**: ripple buttons, tilt cards, scroll-reveal, glass navbar, animated scroll progress bar, floating WhatsApp + scroll-to-top buttons, page-load screen, route transitions.
- **Accessibility**: visible focus rings, skip-to-content link, semantic labelling on tabs/ratings/forms, `prefers-reduced-motion` support, alt text on every image.
- **Forms**: client-side validated Sign In / Sign Up / Forgot Password with a password-strength meter (demo-only auth stored in `localStorage` — see below).

## Before you deploy — please update these

1. **WhatsApp number** — `src/lib/siteConfig.ts` -> `whatsappNumber`. Currently a placeholder (`919876543210`).
2. **Phone, email, social links** — same file: `phone`, `email`, `socials`.
3. **Photography** — every image URL currently comes from `loremflickr.com`, which returns a real but *randomly matched* Flickr photo per keyword tag (so nothing is a broken placeholder, but nothing is guaranteed to be your exact dish either). Swap `src/data/menuData.ts` and the hero/about images for your own photography before launch.
4. **Real authentication** — Sign In/Sign Up currently simulate success and store a demo object in `localStorage`. Wire them up to a real backend or auth provider before accepting real users.
5. **Google Map** — the embed in `src/pages/Contact.tsx` is generated from the address text; swap in a `place_id`-based embed if you want a pinned business listing instead of a text search.

## Tech stack

React 19 - TypeScript - Vite - Tailwind CSS v4 (`@theme` tokens) - Framer Motion - React Router v7 - Lucide Icons
