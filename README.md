# Pulse Studio

Pulse Studio is a polished Next.js portfolio project that demonstrates how a modern product landing page can connect marketing, payment, and lead-capture workflows in one deployable application.

The project is framed as a launch kit for small teams: visitors can review the offer, start a Stripe Checkout flow, and submit onboarding interest that is stored in Postgres.

## Project Summary

**Business problem:** Early-stage teams often need a credible product page, a fast payment path, and a clean way to capture qualified leads before they have a full growth stack.

**Solution:** Build a conversion-focused web app that combines a premium landing page, hosted payment checkout, and a database-backed waitlist form.

**Portfolio angle:** This project shows full-stack product thinking: frontend UX, API routes, form validation, payments, database persistence, and deployment-ready environment configuration.

## Features

- Responsive landing page for a premium product or service offer
- Stripe Checkout session creation through a secure server route
- Waitlist form with client-side feedback states
- Zod validation for incoming API payloads
- Postgres persistence for interest submissions
- SQL migration for repeatable database setup
- Environment-variable based configuration for local and deployed use

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, CSS Modules
- **Backend:** Next.js Route Handlers
- **Validation:** Zod
- **Payments:** Stripe Checkout
- **Database:** Postgres with the `postgres` client
- **Deployment target:** Vercel

## Repository Structure

```text
.
├── db/
│   └── migrations/
│       └── 001_init.sql
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/route.ts
│   │   │   └── waitlist/route.ts
│   │   ├── cancel/page.tsx
│   │   ├── success/page.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── purchase-panel.tsx
│   │   └── waitlist-form.tsx
│   └── lib/
│       ├── db.ts
│       ├── env.ts
│       └── stripe.ts
└── README.md
```

## Case Study

### Objective

Create a deployable product page that helps a small team validate demand, accept payment, and collect high-intent setup requests without relying on disconnected tools.

### Approach

I designed the app around three business actions:

1. Communicate the value proposition clearly on the landing page.
2. Convert ready buyers through Stripe Checkout.
3. Capture interested prospects in a Postgres-backed waitlist.

The backend uses route handlers to keep sensitive Stripe and database logic on the server. Incoming requests are validated with Zod before external services are called.

### Key Decisions

- Used Stripe Checkout instead of a custom payment form to reduce compliance and implementation risk.
- Used Postgres for waitlist persistence so submitted leads can be queried, exported, or connected to downstream analytics.
- Kept environment variables separate from source code so the project can move cleanly between local development and production.

### Results

The finished app demonstrates a complete conversion workflow: landing page to checkout, landing page to waitlist, and waitlist to database record. It is suitable for a portfolio because it shows both technical implementation and business reasoning.

## Database

Run the migration in `db/migrations/001_init.sql` to create the `interest_submissions` table.

The table stores:

- Full name
- Email
- Team name
- Notes or priority area
- Submission timestamp

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment example:

```bash
cp .env.example .env.local
```

3. Add your local values:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
DATABASE_URL=postgres://postgres:postgres@localhost:5432/pulse_studio
```

4. Run the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL used for Stripe redirect links |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client-safe Stripe publishable key |
| `STRIPE_SECRET_KEY` | Server-only Stripe secret key |
| `DATABASE_URL` | Postgres connection string for waitlist persistence |

## API Overview

### `POST /api/checkout`

Creates a Stripe Checkout session for the Launch Kit offer.

Expected body:

```json
{
  "plan": "launch-kit"
}
```

### `POST /api/waitlist`

Validates and stores an interest submission in Postgres.

Expected body:

```json
{
  "fullName": "Avery Jordan",
  "email": "avery@team.com",
  "teamName": "Northline Studio",
  "notes": "checkout-setup"
}
```

## Interview Explanation

> I built Pulse Studio as a full-stack portfolio project to show how a landing page can support real business workflows. The app presents a premium product offer, creates Stripe Checkout sessions on the server, validates waitlist submissions with Zod, and stores leads in Postgres. I focused on making the project deployable and explainable, so the README includes setup steps, architecture notes, API examples, and the business reasoning behind the build.

## Future Improvements

- Add dashboard views for submitted leads
- Add lead source tracking and campaign parameters
- Add email notifications after waitlist submission
- Add Stripe webhook handling for confirmed purchases
- Add analytics events for funnel measurement
