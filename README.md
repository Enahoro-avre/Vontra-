# Vontra — Vite + React

A standalone Vite + React + TypeScript marketing website for Vontra, including a responsive launch waitlist.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Routes

- `/` — Landing page
- `/waitlist` — Email waitlist and launch confirmation
- `/how-it-works` — Product and verification overview
- `/build-track-record` — Track-record plans and manager onboarding overview
- `/about` — Company, values and team
- `/signup` and `/get-started` — Legacy URLs that redirect to `/waitlist`

## Waitlist / Formspree

The waitlist posts the submitted email to `https://formspree.io/f/xdeagjll` using Formspree's JSON endpoint. The form displays a success dialog only after Formspree returns a successful response; network and server errors are shown inline.

The form ID is public by design and currently has a fallback value in `src/pages/Waitlist.tsx`. To configure it through Vite instead, create a `.env` file with `VITE_FORMSPREE_ID=xdeagjll`. Vite client-side environment variables must use the `VITE_` prefix; `NEXT_PUBLIC_` is a Next.js convention and is not read by Vite. Do not put private API keys in client-side environment variables.

## Product scope

This is a frontend marketing and waitlist app. The waitlist collects email interest only; it does not create user accounts, verify identities, connect brokers, or process investments. Keep product claims aligned with the services that are actually live.
