# BetterMinds Technical Documentation

## Project Overview
BetterMinds is a Namibian mental health platform built around a client portal, therapist workspace, and admin console.

## Platform URL
- Production app: `https://betterminds-app.vercel.app`

## Architecture
- Framework: Next.js 16 with App Router
- Language: TypeScript 5
- Styling: Tailwind CSS 4 + shadcn/ui
- Database: Prisma + Supabase PostgreSQL
- State: Zustand
- Motion: Framer Motion
- Typography: Fraunces + Jost
- Icons: Lucide React with 1.5px stroke
- Compliance: Namibia Data Protection Act 2020

## Main Areas
- Client portal
- Therapist workspace
- Admin console
- EFT payment tracking
- Video call support

## Core Models
- `User`
- `Profile`
- `TherapistProfile`
- `TherapySession`
- `Transaction`
- `Payout`
- `VerificationQueue`
- `DailyCheckin`

## API Routes
- `/api/auth/[...all]`
- `/api/dev-auth/login`
- `/api/onboarding`
- `/api/sessions`
- `/api/therapists`
- `/api/transactions`
- `/api/video-call/create`
- `/api/video-call/status`

## Development Commands
- `bun dev`
- `bun run lint`
- `bun run db:push`
- `bun run db:generate`
- `bun run db:migrate`

## Notes
- Use the production Better Auth base URL in environment setup: `https://betterminds-app.vercel.app`
- Keep real secrets out of committed files
- Treat the dev-only bypass as local-only access, never production access
