# Pulse Studio Interview Notes

## Short Version

Pulse Studio is a full-stack Next.js project that connects a premium landing page, Stripe Checkout, and a Postgres-backed waitlist form. I built it to show how a product page can support real conversion workflows instead of being only a static website.

## 60-Second Explanation

I built Pulse Studio as a deployable product launch app for small teams. The landing page explains the offer, the purchase panel starts a Stripe Checkout session through a server route, and the waitlist form validates submissions before saving them in Postgres.

The main technical decisions were to keep payments on the server, validate inputs with Zod, and use a SQL migration so the database setup is repeatable. From a business perspective, the app supports two conversion paths: ready buyers can pay immediately, and interested teams can join the setup queue.

## STAR Answer

**Situation:** A small product team needs a professional launch page, but also needs real conversion infrastructure behind it.

**Task:** Build an app that can present the offer, accept payment, and capture qualified leads.

**Action:** I created a Next.js app with a polished landing page, a server-side Stripe Checkout route, a validated waitlist form, and a Postgres migration for lead storage.

**Result:** The project became a complete portfolio example that shows frontend design, backend API handling, validation, database persistence, and product thinking.

## Technical Talking Points

- Next.js route handlers keep Stripe and database logic server-side.
- Zod schemas validate request bodies before processing.
- Stripe Checkout avoids building a custom payment form and reduces payment handling complexity.
- Postgres stores waitlist submissions in a structure that can support reporting later.
- Environment variables make the app easier to deploy across local and production environments.

## Possible Interview Questions

### Why did you use Stripe Checkout?

Stripe Checkout is faster and safer than building a custom card form. It keeps sensitive payment collection inside Stripe's hosted flow and lets the application focus on creating the checkout session and handling redirects.

### Why did you use Postgres?

Postgres is reliable for structured lead data and easy to query later. It also makes the project more realistic because submitted leads can be analyzed, exported, or connected to a dashboard.

### What would you add next?

I would add an admin dashboard for waitlist submissions, campaign tracking parameters, and Stripe webhooks so completed purchases can be stored and compared with lead submissions.

### What business insight could this app support?

It could show which acquisition sources produce the most waitlist submissions, which setup priorities are most common, and how many visitors choose payment versus joining the setup queue.
