# Tabletop Socials — Frontend

Modern, responsive, multi-page frontend for **Tabletop Socials** (Chandigarh & Pune), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and GSAP ScrollTrigger.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS (warm editorial design tokens from `tabletop_socials_design_system.md`)
- **Routing:** React Router v7 with clean URLs and Vercel SPA rewrite support
- **Animations:** Framer Motion + GSAP ScrollTrigger (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Pages Implemented

- `/` — Homepage (11-section editorial landing experience)
- `/events` — Events listing with Upcoming/Past, City, and Activity filters
- `/events/:slug` — Dynamic Event Detail & interactive Ticket Tier calculator
- `/community` — Chandigarh & Pune chapters with verified WhatsApp links
- `/about` — Brand story, Growth Plan, 44-Moment Gallery Archive + Lightbox, and Press & Media
- `/contact` — Validated 4-field contact form (`Name`, `Instagram ID`, `Phone`, `Message`)
- `/how-to-play-catan` — Complete beginner's guide, rules, strategy tips, and FAQ
- `/notifications` & `/my-subscriptions` — Member-gated 403 notice with WhatsApp & Events fallbacks
- `*` — 404 Not Found page

## Local Development

```bash
npm install
npm run dev
```

## Build & Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment Variables

Copy `.env.example` to `.env.local` if connecting optional future backend endpoints:

- `VITE_CONTACT_WEBHOOK_URL` — Optional webhook endpoint for contact form submissions
- `VITE_EVENTS_API_URL` — Optional live events feed endpoint

No environment variables or secrets are required to run or deploy the static frontend.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the default **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is already configured to rewrite all routes to `/index.html` so direct URL access and browser refresh work on nested routes.
5. Click **Deploy**.
