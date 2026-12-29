# RhythmVerse Dance School — Client

A full-stack dance school management & enrollment platform built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **DaisyUI v5**, **Firebase Auth**, **TanStack Query v5**, and **Stripe**.

## Live Links
- **Frontend (Firebase Hosting):** https://rhythmverse-dance-school.web.app
- **Backend API (Vercel):** https://rhythm-verse-dance-school-server.vercel.app

## Features
- **Public Showcase:** Hero carousel, popular classes, popular instructors, top instructor spotlight, recent news, light/dark theme toggle (persisted).
- **Student Dashboard:** Select/remove classes, Stripe card checkout, enrolled classes list, payment history.
- **Instructor Dashboard:** Add new classes (ImgBB image upload), view admin status/feedback, edit seats/pricing, delete classes.
- **Admin Dashboard:** Approve/deny pending classes, send review feedback, promote users to Instructor or Admin.
- **Security & Auth:** Firebase Authentication with live ID token forwarding to the API (`useAxiosSecure`), role-guarded routes (`AdminRoute`, `InstructorRoute`, `PrivateRoute`).

## Tech Stack
- React 19, Vite 8, React Router 7
- Tailwind CSS v4, DaisyUI v5
- TanStack Query v5, Axios, React Hook Form
- Firebase Auth v13, Stripe (`@stripe/react-stripe-js` v8)
- Swiper v14, React Spring v10, Lottie React v3, AOS, SweetAlert2, React Icons v5

## Local Setup

```bash
npm install
cp .env.example .env.local
# Fill in Firebase, API URL, Stripe PK, and ImgBB token in .env.local
npm run dev
```

## Scripts
- `npm run dev` — Start Vite dev server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint 10 (`--max-warnings 0`)
- `npm run preview` — Preview production build locally
