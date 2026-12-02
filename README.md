# Dealspacer landing page

Landing page and early-access form for Dealspacer, a tool that turns Baltic earnings reports into short investor summaries. This repo holds only the landing page, generated with [Lovable](https://lovable.dev). The product code is in [dealspacer-project](https://github.com/skrmahas/dealspacer-project).

## What it does

- Presents the product on a single page.
- Saves early-access requests (email, optional name and company) to a Supabase `leads` table. Row level security lets visitors add a lead, with no public read policy.

## Tech stack

TanStack Start, React 19, TypeScript, Supabase, Tailwind CSS 4.

## Running locally

```bash
bun install
bun run dev
```

Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`. The committed `.env` contains only the Supabase project URL, project ID and publishable key, which are meant to be public.
