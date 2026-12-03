# RetainOS
AI-assisted customer retention platform (mini project).

## Features
- Customer directory and 360 view, stored in PostgreSQL (Supabase)
- CSV import with rule-based churn scoring
- Retention actions, with AI email drafts (Gemini) and a fallback template

## Tech stack
React, TypeScript, Vite, Tailwind CSS, Express, PostgreSQL, Gemini API

## Architecture
React app -> Express REST API -> PostgreSQL and Gemini API

## Run locally
1. `npm install`
2. Create `.env` with `DATABASE_URL` and `GEMINI_API_KEY`
3. `npm run dev`, then open http://localhost:3000

## CSV format
Columns: `name,company,arr,days_inactive,tickets` (see `sample_customers.csv`)

## Scoring
score = 10 + min(days_inactive, 60) + 5 x min(tickets, 5), capped at 95.
80+ critical, 60+ at-risk, 30+ monitor, otherwise healthy.
This is rule-based, not a trained ML model.

## Limitations and future scope
- Impact, campaigns and experiments use sample data
- Login is a demo; real authentication and API protection are pending
- Train an ML churn model on historical data
