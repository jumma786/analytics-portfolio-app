# Analytics Portfolio App

A personal data analyst portfolio website for showcasing analytics projects, dashboard thinking, business insights, and interview-ready case studies.

Live repository: [github.com/jumma786/analytics-portfolio-app](https://github.com/jumma786/analytics-portfolio-app)

## Project Summary

**Goal:** Build a professional portfolio site that presents data analysis skills, featured projects, dashboard structure, and contact links in a recruiter-friendly format.

**Audience:** Recruiters, hiring managers, interviewers, and collaborators reviewing data analyst project work.

**Portfolio angle:** The site shows how I communicate business problems, tools used, key insights, and recommendations instead of only listing charts or technical tools.

## Features

- Personal data analyst homepage
- Featured analytics project cards
- Skills section for SQL, Python, Excel, Power BI, Tableau, and data storytelling
- Dashboard-style visual preview
- Business-focused case study language
- Contact links and GitHub profile link
- Responsive layout for desktop and mobile

## Tech Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **UI:** React, CSS Modules
- **Validation/API examples retained from starter:** Zod, Stripe, Postgres
- **Deployment target:** Vercel

## Repository Structure

```text
.
├── docs/
│   ├── case-study.md
│   └── interview-notes.md
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── page.module.css
│   │   └── layout.tsx
│   └── components/
├── package.json
└── README.md
```

## Featured Project Examples

The homepage currently includes portfolio-ready examples for:

- Sales Performance Dashboard
- Customer Churn Analysis
- HR Analytics Report

Each project card is written around:

- Business problem
- Tools used
- Key insight

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Quality Checks

```bash
npm run lint
npm run build
npm audit
```

## Interview Explanation

> I built this portfolio app to present my data analyst projects in a business-focused way. Instead of only showing tools, the site explains the problem, the analysis approach, the dashboard purpose, and the insight a stakeholder could act on. The app is built with Next.js and TypeScript, and it is structured so I can keep adding new case studies and dashboard screenshots as my portfolio grows.

## Next Improvements

- Add real dashboard screenshots
- Add individual project detail pages
- Add downloadable resume link
- Deploy on Vercel
- Connect each project card to its GitHub repository or dashboard demo
