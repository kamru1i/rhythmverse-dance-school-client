# RhythmVerse Dance School — Client v2.1

A portfolio-grade full-stack dance school management & enrollment platform built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **DaisyUI v5**, **Recharts 3**, **Firebase Auth & Storage**, **TanStack Query v5**, and **Stripe**.

## Live Links
- **Frontend (Firebase Hosting):** https://rhythmverse-dance-school.web.app
- **Backend API (Vercel):** https://rhythm-verse-dance-school-server.vercel.app
- **Interactive OpenAPI Docs:** https://rhythm-verse-dance-school-server.vercel.app/api-docs

## One-Click Portfolio Demo Accounts
Launch directly from `/login` — no registration required:

| Role | Access |
|---|---|
| **Demo Student** | Browse, filter, wishlist, select, sandbox checkout, PDF receipts, reviews & PNG/PDF certificates |
| **Demo Instructor** | Instructor analytics (Recharts), create classes (URL / Firebase Storage / ImgBB), edit seats/pricing |
| **Demo Admin** | Revenue & category charts (Recharts), approve/deny classes, send feedback, manage roles (protected from modifying primary admins) |

## Feature Highlights (Phases 1–3)
- **Editorial Design System:** `Playfair Display` + `Plus Jakarta Sans` typography, custom `rhythm-light` & `rhythm-dark` DaisyUI v5 themes, persisted dark mode, glassmorphic navbar, responsive mobile drawer, skip-to-content accessibility.
- **Discovery & Catalog:** Live search, dance style pills, skill level & max-price filters, sort options, seat occupancy bars, **Class Details** (`/classes/:id`) with syllabus/schedule/reviews/related classes.
- **Unique Instructors & Weekly Timetable:** Deduplicated `/instructors` directory, `/instructors/:email` profile pages, interactive `/schedule` timetable highlighting enrolled sessions.
- **Student Toolkit:** Saved **Wishlist**, Stripe checkout with transparent **Demo Sandbox fallback**, downloadable/printable **Payment Receipts**, verified-dancer **Star Reviews**, and downloadable PNG/PDF **Enrollment Certificates**.
- **Dashboards & Analytics:** Recharts KPIs & charts for both **Admin** and **Instructor** portals, searchable/filterable moderation tables, 3-mode cover image uploader.
- **Performance & Engineering:** Banner images converted from **19.94 MB JPG → 0.61 MB WebP**, lazy-loaded routes & skeletons, Open Graph / Twitter metadata, `robots.txt` + `sitemap.xml`, Vitest + React Testing Library suite, GitHub Actions CI.

## Scripts
- `npm run dev` — Vite dev server
- `npm run lint` — ESLint 10 (`--max-warnings 0`)
- `npm test` — Run Vitest + React Testing Library unit tests
- `npm run build` — Production build to `dist/`
- `node scripts/optimize-images.mjs` — Regenerate WebP banners & OG image
