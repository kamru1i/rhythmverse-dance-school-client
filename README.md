<div align="center">

# RhythmVerse Dance School — Client

A modern, full-stack dance conservatory enrollment, discovery, payments, and analytics platform built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **DaisyUI v5**, **Firebase Auth**, **TanStack Query v5**, **Recharts 3**, and **Stripe**.

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=181420)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.4.6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-5.8.3-5A0EF8?style=flat-square&logo=daisyui&logoColor=white)](https://daisyui.com/)
[![Firebase](https://img.shields.io/badge/Firebase-13.5.1-FFCA28?style=flat-square&logo=firebase&logoColor=181420)](https://firebase.google.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-5.109.0-FF4154?style=flat-square&logo=reactquery&logoColor=white)](https://tanstack.com/query)
[![Stripe](https://img.shields.io/badge/Stripe-10.5.1-635BFF?style=flat-square&logo=stripe&logoColor=white)](https://stripe.com/)
[![Hosting](https://img.shields.io/badge/Hosted_on-Firebase_Hosting-DD2C00?style=flat-square&logo=firebase&logoColor=white)](https://rhythmverse-dance-school.web.app)
[![CI / Firebase Deploy](https://img.shields.io/github/actions/workflow/status/kamru1i/rhythmverse-dance-school-client/firebase-hosting-merge.yml?branch=main&style=flat-square&label=CI%20%2F%20Firebase%20Deploy)](https://github.com/kamru1i/rhythmverse-dance-school-client/actions/workflows/firebase-hosting-merge.yml)
[![Tests](https://img.shields.io/badge/Vitest-8%2F8_passing-059669?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![npm audit](https://img.shields.io/badge/npm_audit-0_vulnerabilities-059669?style=flat-square&logo=npm&logoColor=white)](#performance--security-highlights)

**[Live App](https://rhythmverse-dance-school.web.app)** &nbsp;·&nbsp;
**[Live REST API](https://rhythm-verse-dance-school-server.vercel.app)** &nbsp;·&nbsp;
**[OpenAPI Docs](https://rhythm-verse-dance-school-server.vercel.app/api-docs)** &nbsp;·&nbsp;
**[Server Repository](https://github.com/kamru1i/rhythmverse-dance-school-server)**

</div>

<br />

<p align="center">
  <img src="./docs/preview.png" alt="RhythmVerse Dance School Desktop Preview" width="100%" />
</p>

> **30-Second Reviewer Quick Tour**
> 1. **Explore the Home Page:** Check the full-viewport `100vh` (`100dvh` on mobile) editorial hero carousel, 4-card **Popular Classes**, 4-card **Featured Instructors**, **Faculty Spotlight**, and 4-article **Academy Journal**.
> 2. **Discover & Filter:** Visit [`/classes`](https://rhythmverse-dance-school.web.app/classes) to search and filter by style, level, max price, and sort order; inspect deduplicated faculty on [`/instructors`](https://rhythmverse-dance-school.web.app/instructors); browse the live weekly timetable on [`/schedule`](https://rhythmverse-dance-school.web.app/schedule).
> 3. **1-Click Demo Login (No Signup Needed):** Open [`/login`](https://rhythmverse-dance-school.web.app/login) and click **Demo Student**, **Demo Instructor**, or **Demo Admin** to launch directly into each role-protected portal.
> 4. **Test End-to-End Checkout:** As **Demo Student**, wishlist or select a class, then complete Stripe Sandbox checkout using test card **`4242 4242 4242 4242`** (expiry **`12/28`**, CVC **`424`** — no real charge) to view printable **Payment Receipts** and downloadable **Enrollment Certificates**.
> 5. **Review Analytics:** Switch to **Demo Instructor** or **Demo Admin** to inspect live **Recharts** KPIs, occupancy breakdowns, class approval moderation, and role management.

---

## Table of Contents

- [Project Overview & System Architecture](#project-overview--system-architecture)
- [Key Features](#key-features)
- [Application Routes](#application-routes)
- [Performance & Security Highlights](#performance--security-highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [CI/CD & Deployment](#cicd--deployment)
- [Author](#author)

---

## Project Overview & System Architecture

**RhythmVerse Dance School** demonstrates production-ready full-stack frontend engineering: accessible editorial UI theming (`rhythm-light` / `rhythm-dark`), role-based authorization across three distinct dashboards, resilient data fetching with TanStack Query v5, Stripe Elements payment flows with sandbox fallback, aggressive WebP asset optimization, automated testing, and zero-touch GitHub Actions deployment.

```mermaid
flowchart LR
  User["Browser (React 19 SPA)"] -->|"HTTPS + Cached Assets"| Hosting["Firebase Hosting CDN"]
  User -->|"Sign In / ID Token"| FBAuth["Firebase Authentication"]
  User -->|"REST + Bearer Token"| API["Express 5 API (Vercel Node 24)"]
  API -->|"Verify JWKS"| FBAuth
  API -->|"CRUD & Aggregation"| Mongo["MongoDB Atlas (rhythmVerseDB)"]
  API -->|"PaymentIntents"| Stripe["Stripe Sandbox API"]
  Stripe -->|"Signed Webhook"| API
  User -->|"Card Elements"| Stripe
  User -->|"Instructor Cover Upload"| ImgBB["ImgBB Upload API"]
  GH["GitHub (main / PR)"] -->|"GitHub Actions CI/CD"| Hosting
  GH -->|"Auto-Deploy"| API
```

---

## Key Features

| Area | Capabilities | Engineering Highlights |
| --- | --- | --- |
| **Editorial UI & Theming** | Custom `Playfair Display` + `Plus Jakarta Sans` pairing, persisted light/dark mode (`rhythm-light` / `rhythm-dark`), crisp `64px` fixed navbar, `100vh` / `100dvh` hero carousel, skip-to-content link, responsive mobile drawer | Built with Tailwind CSS v4 + DaisyUI v5; route-change scroll restoration in `Main.jsx`; CSS Grid layout for `TopInstructor` and `InstructorProfile` |
| **Discovery & Class Catalog** | Live keyword search, 11 dance-style pills, skill level filter, max-price filter, 5 sort modes, occupancy progress bars, full class detail view with weekly schedule, syllabus, reviews & related classes | URL-synced category query params via `useSearchParams`; TanStack Query v5 keyed caching; accessible `id`/`name` form controls |
| **Instructors & Weekly Timetable** | Deduplicated instructor directory, individual instructor profile pages (`/instructors/:email`), interactive day/level weekly studio timetable (`/schedule`) | Enrolled sessions highlighted automatically when signed in; consistent 4-column responsive desktop grids (`xl:grid-cols-4`) |
| **Student Toolkit** | Saved Wishlist with navbar counter badge, Selected Classes cart, Stripe Elements checkout (+ test-card hint & Demo Sandbox fallback), Payment History, printable Receipt modal, Star Reviews, Enrollment Certificate modal | Server-authoritative tuition checks on checkout; `window.print()` stylesheet rules for clean receipts & certificates |
| **Instructor Portal** | Recharts analytics overview, 2-mode cover image uploader (**ImgBB Upload** + **Direct URL**) with curated local **WebP Presets**, edit seats/price, delete own classes, view admin feedback | `react-hook-form` validation; module-scoped ImgBB upload helper; strict `InstructorRoute` guard |
| **Admin Portal** | Recharts KPIs & revenue/category/status charts, Approve/Deny class moderation queue, feedback modal, User Role Management table | Protected `AdminRoute` guard; Demo Admin is safeguarded server-side from modifying primary admin accounts |
| **1-Click Portfolio Demo Auth** | Instant login buttons on `/login` for **Student**, **Instructor**, and **Admin** roles | Auto-creates missing demo Firebase Auth users on first click and syncs role via authenticated `PUT /users` |

---

## Application Routes

| Route | Layout | Access | Description |
| --- | --- | --- | --- |
| `/` | `Main` | Public | Landing page with `100vh`/`100dvh` hero slider, metrics strip, style pills, 4-card Popular Classes, 4-card Featured Instructors, Faculty Spotlight & 4-card Academy Journal |
| `/classes` | `Main` | Public | Full catalog with search, dance style pills, level/price filters & sorting |
| `/classes/:id` | `Main` | Public | Class details, weekly schedule, syllabus, wishlist toggle, student reviews & related classes |
| `/instructors` | `Main` | Public | Searchable, deduplicated instructor directory |
| `/instructors/:email` | `Main` | Public | Instructor bio, specialties, ratings & course list |
| `/schedule` | `Main` | Public | Interactive weekly Studio A–D timetable with enrolled badge highlights |
| `/login` | Standalone | Public | Email/password login, Google sign-in & 1-Click Demo Student/Instructor/Admin logins |
| `/register` | Standalone | Public | New student account registration with password validation |
| `/dashboard` | `Dashboard` | Protected | Redirects automatically to the active user's role home (`DashboardRedirect`) |
| `/dashboard/mySelectedClass` | `Dashboard` | Protected (Student) | Manage selected classes and proceed to checkout |
| `/dashboard/myEnrolledClass` | `Dashboard` | Protected (Student) | Enrolled classes with Enrollment Certificate viewer |
| `/dashboard/wishlist` | `Dashboard` | Protected (Student) | View and manage saved wishlist classes |
| `/dashboard/payment/:id` | `Dashboard` | Protected (Student) | Stripe Elements checkout (or transparent Demo Sandbox fallback if key unset) |
| `/dashboard/paymentHistory` | `Dashboard` | Protected (Student) | Historical transactions with printable Receipt modal |
| `/dashboard/instructorOverview` | `Dashboard` | Protected (Instructor) | Instructor KPIs and Recharts occupancy/revenue charts |
| `/dashboard/addClass` | `Dashboard` | Protected (Instructor) | Submit new dance classes via ImgBB upload, direct URL, or WebP presets |
| `/dashboard/myClasses` | `Dashboard` | Protected (Instructor) | Manage submitted classes, status badges & admin feedback |
| `/dashboard/updateClass/:id` | `Dashboard` | Protected (Instructor) | Update seats and tuition pricing for an existing class |
| `/dashboard/adminOverview` | `Dashboard` | Protected (Admin) | Academy-wide KPIs, revenue by category & class status charts |
| `/dashboard/manageClasses` | `Dashboard` | Protected (Admin) | Review queue to approve/deny classes and submit feedback |
| `/dashboard/manageUsers` | `Dashboard` | Protected (Admin) | Promote or manage user roles (`student` / `instructor` / `admin`) |
| `*` (Error boundary) | Standalone | Public | Lottie-animated 404 / route error page (`LottieLight`) |

---

## Performance & Security Highlights

### Verified Production Build (`vite build` — `1.45s`)

| Chunk | Size (Raw) | Size (Gzip) | Purpose |
| --- | ---: | ---: | --- |
| `dist/assets/index-*.js` | `76.32 kB` | `23.54 kB` | App shell & routing bootstrap |
| `dist/assets/Home-*.js` | `18.77 kB` | `5.81 kB` | Lazy-loaded Home landing page |
| `dist/assets/api-*.js` | `62.26 kB` | `22.59 kB` | Axios + TanStack Query API layer |
| `dist/assets/firebase-*.js` | `127.11 kB` | `38.10 kB` | Firebase Auth SDK vendor chunk |
| `dist/assets/lottie-vendor-*.js` | `180.55 kB` | `51.28 kB` | Lottie player (lazy-loaded on error routes) |
| `dist/assets/react-vendor-*.js` | `297.40 kB` | `94.50 kB` | React 19 + React Router 7 |
| `dist/assets/ui-vendor-*.js` | `301.01 kB` | `96.00 kB` | Icons, Swiper, Stripe JS, SweetAlert2, Forms |
| `dist/assets/charts-vendor-*.js` | `460.82 kB` | `129.27 kB` | Recharts 3 (lazy-loaded on analytics dashboards) |
| `dist/assets/index-*.css` | `131.51 kB` | `20.70 kB` | Tailwind CSS v4 + DaisyUI v5 theme bundle |

### Image Optimization (`sharp`)
- **Hero Banners (10 slides):** Converted from `19.94 MB` JPGs → `0.61 MB` WebP via `scripts/optimize-images.mjs`.
- **Class & Instructor Assets (26 images):** Migrated off flaky third-party hosts to local Firebase CDN WebP (`public/images/`), cutting **`16.19 MB` → `0.81 MB` (95.0% reduction)**, including custom WebP replacements for previously broken/shared photos (`tap-dance.webp`, `safa-kabir.webp`).
- **Default Avatar:** `avatar-login.png` (`16.1 KB`) → `avatar-login.webp` (`5.4 KB`).
- **Caching & Resilience:** `firebase.json` serves `/assets/**` and `/images/**` with `public, max-age=31536000, immutable` and HTML with `no-cache, no-store, must-revalidate`; `src/utils/imageFallback.js` handles broken image fallbacks cleanly.

### Security, Reliability & Quality
- **Auth & Role Guards:** `useAxiosSecure` attaches fresh Firebase ID tokens on every protected request and signs out/redirects on `401`. Protected routes enforce `PrivateRoute`, `InstructorRoute`, and `AdminRoute`.
- **Stale-Chunk Recovery:** `lazyWithRetry` (`src/routes/lazyPages.jsx`) paired with a `vite:preloadError` listener (`src/main.jsx`) auto-reloads once with a `sessionStorage` guard if a user hits an older cached chunk after a new deploy.
- **Checks Passing:** `npm audit` → **`0 vulnerabilities`**, `npm run lint` (`eslint src --max-warnings 0`) → **0 errors / 0 warnings**, `npm test` (`vitest run`) → **`8/8` passing**.
- **Quality & Verification Snapshot:** Verified live in desktop Chrome with **`0` console errors**, **`0` broken images** across `/`, `/classes`, `/instructors`, and `/schedule`, and crisp **`64px` navbar + `100vh`/`100dvh` hero** proportions captured at `1280×900` in `./docs/preview.png`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Core & Routing** | React `19.3.1`, React DOM `19.3.1`, React Router DOM `7.18.8`, Vite `8.4.6` |
| **Styling & UI** | Tailwind CSS `4.3.5` (`@tailwindcss/vite`), DaisyUI `5.8.3`, React Icons `5.7.0`, SweetAlert2 `11.27.0` |
| **State, Data & Forms** | TanStack React Query `5.109.0`, Axios `1.23.0`, React Hook Form `7.94.0`, React Helmet Async `3.2.0` |
| **Charts, Motion & Media** | Recharts `3.11.3`, Swiper `14.5.0`, Lottie React `3.1.2`, React Spring `10.1.2`, Sharp `0.35.6` |
| **Auth, Payments & Uploads** | Firebase `13.5.1`, Stripe JS `10.5.1`, React Stripe JS `8.0.1`, ImgBB REST API |
| **Testing & Tooling** | Vitest `5.1.2`, Testing Library React `16.3.3`, Jest DOM `8.0.0`, jsdom `31.3.0`, ESLint `10.17.0` |
| **Hosting & CI/CD** | Firebase Hosting, GitHub Actions (`firebase-hosting-merge.yml` & `firebase-hosting-pull-request.yml`) |

---

## Project Structure

```text
rhythmverse-dance-school-client/
├── .github/workflows/
│   ├── firebase-hosting-merge.yml        # CI checks + auto-deploy to live on push to main
│   └── firebase-hosting-pull-request.yml # CI checks + PR preview channel deploy
├── docs/
│   └── preview.png                       # Verified 1280×900 desktop preview screenshot
├── public/
│   ├── images/
│   │   ├── classes/                      # 13 optimized class cover WebP images (900px)
│   │   └── instructors/                  # 13 optimized instructor portrait WebP images (640px)
│   ├── logo.ico
│   ├── og-image.png                      # 1200×630 Open Graph social share image
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── optimize-images.mjs               # sharp pipeline for banner WebP + OG image generation
├── src/
│   ├── __tests__/app.test.jsx            # 8 Vitest + React Testing Library unit tests
│   ├── assets/
│   │   ├── home/banner/                  # 10 bundled WebP hero banner slides
│   │   ├── 404-error.json                # Lottie error animation
│   │   ├── avatar-login.webp             # Optimized default user avatar
│   │   └── site-logo.ico
│   ├── components/                       # Reusable cards, modals, skeletons & StarRating
│   ├── config/api.js                     # Normalized API_BASE_URL config
│   ├── firebase/firebase.config.js       # Firebase app & Auth initialization
│   ├── hooks/                            # useAdmin, useInstructor, useAxiosSecure, useWishlist
│   ├── Layouts/Main.jsx                  # Public layout shell with skip link & scroll-to-top
│   ├── Pages/
│   │   ├── AdminDashboard/               # AdminOverview, ManageClasses, ManageUsers
│   │   ├── Classes/                      # Classes catalog & ClassDetails
│   │   ├── Error/Error.jsx               # 404 / error boundary view
│   │   ├── Home/                         # Banner, Home, Popular*, TopInstructor, RecentNews
│   │   ├── InstructorDashboard/          # InstructorOverview, AddClass, MyClasses
│   │   ├── Instructors/                  # Instructors directory & InstructorProfile
│   │   ├── Login/                        # Login (w/ 1-click demos) & Register
│   │   ├── Schedule/Schedule.jsx         # Weekly Studio A–D timetable
│   │   ├── Shared/                       # Navbar, Footer, Dashboard, Sidebar
│   │   └── StudentDashboard/             # Selected, Enrolled, Wishlist, Payment, CheckoutForm, History
│   ├── provider/AuthProvider.jsx         # Auth context, theme persistence & demoLogin helper
│   ├── routes/                           # router.jsx, lazyPages.jsx, role guards & redirect
│   ├── test/setup.js                     # Vitest DOM setup
│   ├── utils/imageFallback.js            # Resilient onError image fallback helper
│   ├── index.css                         # Tailwind v4 + DaisyUI v5 themes & print styles
│   └── main.jsx                          # App root + vite:preloadError reload guard
├── .env.example                          # Placeholder environment variable template
├── .firebaserc                           # Default Firebase project alias
├── eslint.config.js
├── firebase.json                         # Hosting public dir, SPA rewrites & cache headers
├── index.html                            # Fonts & SEO/OG metadata
├── package.json
└── vite.config.js                        # Vite 8 build chunks + Vitest configuration
```

---

## Local Development Setup

### Prerequisites
- **Node.js `>= 22`** (CI runs **Node 24**) and **npm**
- A Firebase project (Auth enabled), optional Stripe test keys, and optional ImgBB key

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/kamru1i/rhythmverse-dance-school-client.git
cd rhythmverse-dance-school-client

# 2. Install dependencies
npm install

# 3. Create local environment file (never commit .env.local)
cp .env.example .env.local
# Fill in your Firebase, API URL, Stripe pk_test_, and ImgBB keys

# 4. Start development server (http://localhost:5173)
npm run dev
```

### Verification Commands

```bash
npm run lint     # ESLint 10 check (--max-warnings 0)
npm test         # Run Vitest unit test suite (8 tests)
npm run build    # Create production bundle in dist/
npm run preview  # Preview dist/ locally
npm audit        # Check dependency security status
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and supply your own values:

| Variable | Required | Description | Example / Default |
| --- | :---: | --- | --- |
| `VITE_apiKey` | Yes | Firebase Web API key | `<firebase_api_key>` |
| `VITE_authDomain` | Yes | Firebase Auth domain | `<project_id>.firebaseapp.com` |
| `VITE_projectId` | Yes | Firebase project ID | `rhythmverse-dance-school` |
| `VITE_storageBucket` | Yes | Firebase storage bucket | `<project_id>.firebasestorage.app` |
| `VITE_messagingSenderId` | Yes | Firebase Cloud Messaging sender ID | `<sender_id>` |
| `VITE_appId` | Yes | Firebase Web App ID | `1:<sender_id>:web:<app_id>` |
| `VITE_api_URL` | Yes | Backend REST API base URL (also supports `VITE_API_BASE_URL` fallback) | `https://rhythm-verse-dance-school-server.vercel.app` |
| `VITE_Payment_Gateway_PK` | Optional | Stripe publishable key (`pk_test_...`); if omitted, Checkout gracefully uses Portfolio Sandbox Mode | `<stripe_publishable_key>` |
| `VITE_Image_Upload_Token` | Optional | ImgBB API key for Instructor cover uploads (Direct URL & WebP presets still work without it) | `<imgbb_api_key>` |

> Note: On GitHub Actions, secrets are stored in uppercase (e.g., `VITE_PAYMENT_GATEWAY_PK`, `VITE_IMAGE_UPLOAD_TOKEN`) and mapped to the exact `import.meta.env.*` names inside the workflow files.

---

## CI/CD & Deployment

- **Push to `main` (`.github/workflows/firebase-hosting-merge.yml`):**
  1. Checks out code and sets up **Node 24** with npm cache.
  2. Runs `npm ci`, `npm run lint`, `npm test`, and `npm run build` with GitHub repository secrets.
  3. Verifies `FIREBASE_SERVICE_ACCOUNT_RHYTHMVERSE_DANCE_SCHOOL` (least-privilege `Firebase Hosting Admin` role) and auto-deploys `dist/` to the live **Firebase Hosting** channel via `FirebaseExtended/action-hosting-deploy@v0`.
- **Pull Requests (`.github/workflows/firebase-hosting-pull-request.yml`):**
  - Runs the same lint, test, and build checks and deploys an isolated Firebase Hosting **preview channel** for same-repo PRs (automatically permitted by the backend CORS preview regex).
- **Caching & SPA Routing (`firebase.json`):**
  - Rewrites all routes (`**`) to `/index.html` for client-side React Router navigation.
  - Marks `/assets/**` and `/images/**` as `immutable` (1 year) and `*.html` as `no-cache, no-store, must-revalidate`.

---

## Author

**Kamrul Islam** (`@kamru1i`) — Full-Stack Web Developer

- **Portfolio:** [https://kamrulislam.me](https://kamrulislam.me)
- **GitHub:** [https://github.com/kamru1i](https://github.com/kamru1i)
- **Live App:** [https://rhythmverse-dance-school.web.app](https://rhythmverse-dance-school.web.app)
- **Companion API Repo:** [kamru1i/rhythmverse-dance-school-server](https://github.com/kamru1i/rhythmverse-dance-school-server)
