# Metabaline

Metabaline is a mobile-first Next.js MVP scaffold for calm, educational metabolic-alignment insights. The current starter uses Firebase for auth, data, and storage; OpenAI for image reasoning and coach responses; and Stripe for subscriptions.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Firebase Auth, Firestore, and Storage
- OpenAI API
- Stripe

## Core Routes

- `/`
- `/login`
- `/signup`
- `/forgot-password`
- `/onboarding`
- `/dashboard`
- `/upload`
- `/uploads`
- `/analysis/[id]`
- `/chat`
- `/progress`
- `/settings`
- `/subscribe`

## Architecture

- `app/`: routes, layouts, and route handlers
- `components/`: reusable UI and feature sections
- `lib/firebase/`: client/admin Firebase initialization and Firestore helpers
- `lib/ai/`: prompt builders and OpenAI client wrappers
- `lib/safety/`: output sanitization and disclaimer rules
- `lib/stripe/`: Stripe initialization and pricing metadata
- `services/`: domain services for uploads, analysis, chat, and subscription policy
- `middleware.ts`: route protection based on authenticated session state
- `types/`: shared domain types
- `db/`: Firestore schema documentation

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in Firebase, OpenAI, and Stripe keys:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000).

## Firebase Notes

- Create a Firebase project with Authentication, Firestore, and Storage enabled.
- Use client config values for `NEXT_PUBLIC_FIREBASE_*`.
- Use a service account for `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, and `FIREBASE_PROJECT_ID`.
- Scope storage uploads to per-user paths such as `uploads/{userId}/{uploadId}`.

## Stripe Notes

- Create monthly and yearly prices in Stripe.
- Add the resulting IDs to `STRIPE_PRICE_MONTHLY` and `STRIPE_PRICE_YEARLY`.
- Point your Stripe webhook at `/api/stripe/webhook`.

## OpenAI Notes

- `OPENAI_VISION_MODEL` is used for upload extraction.
- `OPENAI_ANALYSIS_MODEL` is used for analysis and coach responses.
- AI responses are routed through a small safety layer before being returned or persisted.

## Current Scope

This scaffold focuses on architecture, route coverage, reusable components, and service boundaries. It does not yet include:

- production auth/session wiring
- real Firebase Storage upload clients
- Firestore security rules files
- full billing portal flows
- live form submission and validation wiring on the page components
