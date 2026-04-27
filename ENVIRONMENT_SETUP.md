# BetterMinds Environment Setup & Credentials

This document outlines the environment variables required to run the BetterMinds platform in production.

> [!CAUTION]
> **Security Warning:** These keys provide access to production databases and authentication providers. Never share this file publicly or commit it to a public repository.

## 1. Database Configuration (Supabase)

The platform uses a Supabase PostgreSQL database managed via Prisma.

- **DATABASE_URL**: The connection pooler URL (Port 6543). Required for the application to connect to the database.
- **DIRECT_URL**: The direct connection URL (Port 5432). Required for running Prisma migrations.

## 2. Better Auth Configuration

Better Auth handles all user sessions and security.

- **BETTER_AUTH_SECRET**: A unique, random string used to sign session cookies.
- **BETTER_AUTH_URL**: The base URL of your application (e.g., `https://betterminds.vercel.app`).
- **BETTER_AUTH_API_KEY / 2**: Infrastructure keys used for internal Better Auth dashboard management.

## 3. Social Authentication (OAuth)

Used for Google, GitHub, and Facebook sign-in.

### Google (Authentication + Calendar/Meet)
- **GOOGLE_CLIENT_ID**: Set this locally in `.env` only
- **GOOGLE_CLIENT_SECRET**: Set this locally in `.env` only
- **Callback URL**: `https://[your-domain]/api/auth/callback/google`
- **Scopes Required**: `openid`, `profile`, `email`, `https://www.googleapis.com/auth/calendar.events`

### GitHub
- **GITHUB_CLIENT_ID**: `Ov23li84vTed4rvyDvfP`
- **GITHUB_CLIENT_SECRET**: `ea75d414cf9702e5e9e1aa03f1e3a2e74932a1fa`
- **Callback URL**: `https://[your-domain]/api/auth/callback/github`

### Facebook
- **FACEBOOK_CLIENT_ID**: (Required if Facebook login is used)
- **FACEBOOK_CLIENT_SECRET**: (Required if Facebook login is used)

## 4. Vercel Deployment

When deploying to Vercel, ensure these variables are added in the **Project Settings > Environment Variables** tab.

- `DATABASE_URL`
- `DIRECT_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`

## 5. Deployment Commands

The build command is configured in `vercel.json`:
```bash
prisma generate && next build
```

The install command:
```bash
npm install
```
