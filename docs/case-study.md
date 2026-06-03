# Pulse Studio Case Study

## Background

Pulse Studio is a portfolio project built to demonstrate a realistic product launch workflow. The concept is a premium launch kit for compact teams that need a strong public-facing page, a payment path, and a structured way to collect onboarding interest.

## Problem

Many small teams launch with scattered tools: a landing page in one place, payment links somewhere else, and lead capture in a form tool or spreadsheet. This creates friction for buyers and makes follow-up harder for the team.

## Goal

Build one application that can:

- Explain the offer clearly
- Send ready buyers into a hosted checkout flow
- Capture interested prospects in a database
- Be deployed and configured with environment variables

## Method

The app uses Next.js for the frontend and backend route handlers. The checkout route creates a Stripe Checkout session, while the waitlist route validates submitted form data and writes it to Postgres.

Zod is used to validate API inputs before the app calls Stripe or the database. The database migration creates a repeatable table structure for storing lead submissions.

## Outcome

The project demonstrates an end-to-end conversion flow that is useful in real product work:

1. Visitor reads the product offer.
2. Visitor chooses to buy or join the setup queue.
3. Buyer is redirected to Stripe Checkout.
4. Waitlist lead is validated and stored in Postgres.

## Skills Demonstrated

- Full-stack application structure
- Product-oriented frontend design
- Server-side API routes
- Form handling and feedback states
- Input validation
- Stripe Checkout integration
- Postgres schema design
- Deployment-ready configuration

## What I Would Improve Next

If I extended the project, I would add a simple internal dashboard that summarizes waitlist submissions by priority area, submission date, and team name. I would also add Stripe webhooks so completed purchases can be stored and analyzed alongside lead submissions.
