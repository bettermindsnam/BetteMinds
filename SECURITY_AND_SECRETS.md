# BetterMinds Secrets Guide

Use this document as a quick reference only.

## Main Rule
- Never commit real secret values.
- Keep secrets in `.env`, Vercel, or Supabase settings.

## Required Secrets

### Database
- `DATABASE_URL`
- `DIRECT_URL`

### Authentication
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `BETTER_AUTH_API_KEY`
- `BETTER_AUTH_API_KEY_2`

### Google OAuth
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- Redirect: `https://betterminds-app.vercel.app/api/auth/callback/google`

### GitHub OAuth
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- Redirect: `https://betterminds-app.vercel.app/api/auth/callback/github`

## Compliance Notes
- Store user data securely.
- Use secure cookies and CSRF protection.
- Follow the Namibia Data Protection Act 2020.
