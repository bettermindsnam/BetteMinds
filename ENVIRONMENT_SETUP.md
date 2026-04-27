# BetterMinds Environment Setup

This file is a simple setup checklist for local and production environments.

## Rules
- Never store real credentials in this document.
- Keep all secrets in `.env`, Vercel, or Supabase settings.
- Treat database URLs, OAuth secrets, and auth keys as private.

## Required Variables

### Database
- `DATABASE_URL` - pooled Supabase connection for the app
- `DIRECT_URL` - direct Supabase connection for Prisma migrations

### Better Auth
- `BETTER_AUTH_SECRET` - session signing secret
- `BETTER_AUTH_URL` - app base URL (`https://betterminds-app.vercel.app`)
- `BETTER_AUTH_API_KEY` - internal auth integration key
- `BETTER_AUTH_API_KEY_2` - backup auth key

### Google OAuth
- `GOOGLE_CLIENT_ID` - keep in `.env` only
- `GOOGLE_CLIENT_SECRET` - keep in `.env` only
- Callback: `https://betterminds-app.vercel.app/api/auth/callback/google`
- Scopes: `openid`, `profile`, `email`, `https://www.googleapis.com/auth/calendar.events`

### GitHub OAuth
- `GITHUB_CLIENT_ID` - keep in `.env` only
- `GITHUB_CLIENT_SECRET` - keep in `.env` only
- Callback: `https://betterminds-app.vercel.app/api/auth/callback/github`

### Facebook OAuth
- `FACEBOOK_CLIENT_ID` - optional
- `FACEBOOK_CLIENT_SECRET` - optional

### Dev-only local access bypass
- `BETTERMINDS_DEV_BYPASS_ENABLED`
- `BETTERMINDS_DEV_BYPASS_EMAIL`
- `BETTERMINDS_DEV_BYPASS_PASSWORD`
- `BETTERMINDS_DEV_BYPASS_CLIENT_EMAIL`
- `BETTERMINDS_DEV_BYPASS_THERAPIST_EMAIL`
- `BETTERMINDS_DEV_BYPASS_ADMIN_EMAIL`

## Vercel Checklist
Add these in Vercel project settings:

- `DATABASE_URL`
- `DIRECT_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`

## Commands
```bash
npm install
prisma generate && next build
```
