# BetterMinds Development Instructions

## Getting Started
1. Install dependencies with `bun install`.
2. Add local environment values.
3. Run `bun run db:generate`.
4. Run `bun dev`.

## Main Folders
- `prisma/` - database schema and seed files
- `src/app/` - routes, layouts, and API handlers
- `src/components/betterminds/` - product UI
- `src/components/ui/` - shared shadcn/ui components
- `src/lib/` - helpers and integrations
- `src/stores/` - app state

## Brand Rules
- Use only Sage, Cream, Terra, and Ink.
- Use Fraunces for display headings and Jost for body copy.
- Use Lucide icons with `strokeWidth={1.5}`.
- Keep the voice plain, calm, and honest.
- Reference the Namibia Data Protection Act 2020 where needed.

## Auth and Access
- Better Auth handles the real sign-in flow.
- The dev-only local access bypass must stay disabled in production.
- Keep bypass credentials in `.env` only.

## Common Tasks
- Add new product views in `src/components/betterminds/`.
- Add new API endpoints in `src/app/api/`.
- Update Prisma models in `prisma/schema.prisma`.
- Use `@/lib/db` for database access.

## Production URL
- `https://betterminds-app.vercel.app`

## Credits
Designed and maintained by **GemsWeb Digital**
