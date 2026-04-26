# Gemsweb Digital — Technical Documentation

## Project Overview
Gemsweb Digital (app.Gemsweb Digital.com.na) is a Namibian mental health platform operating as an "E-Office Bridge" connecting HPCNA-verified therapists with clients.

## Architecture
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + shadcn/ui (New York style)
- **Database**: Prisma ORM (SQLite client) — Supabase (PostgreSQL) migration planned
- **State Management**: Zustand for client state
- **Animations**: Framer Motion
- **Typography**: Fraunces (display) + Jost (body)
- **Icons**: Lucide React (1.5px stroke)
- **Compliance**: Namibia Data Protection Act 2020

## Tri-Portal Architecture
| Portal | Theme Color | Role | Route |
|--------|------------|------|-------|
| Client | Sage (#466838) | Seeking support | / (client view) |
| Therapist | Terra (#a05f3c) | HPCNA professional | / (therapist view) |
| Admin | Ink (#1a1a17) | System oversight | / (admin view) |

## Database Schema
### Core Models
- **User**: Authentication, onboarding state, concerns (multi-select), languages (multi-select)
- **Profile**: Personal metadata, emergency contact
- **TherapistProfile**: HPCNA verification, banking details (EFT Bridge), payout status
- **Session**: Client-Therapist bridge, EFT reference tracking
- **Transaction**: EFT payment tracking, verification, payout settlement
- **Payout**: Weekly settlement records
- **VerificationQueue**: HPCNA license verification
- **DailyCheckin**: Mood tracking

## EFT Payment Bridge
1. Client books session → receives unique reference (gd-XXXXX)
2. Client pays via EFT to Gemsweb Digital Trust Account (Bank Windhoek)
3. Admin verifies payment against bank statement
4. Therapist claims payout from dashboard
5. Weekly settlement processed every Friday

### Trust Account Details
- Bank: Bank Windhoek
- Account: Gemsweb Digital Trust Account
- All payments verified by Admin before session confirmation

## API Routes
- `/api/therapists` — Therapist listing
- `/api/sessions` — Session management
- `/api/checkin` — Daily mood check-in
- `/api/verification` — HPCNA verification queue
- `/api/transactions` — EFT transaction tracking
- `/api/payouts` — Payout settlement

## Supabase Integration (MCP)

### 1. Configure MCP
Set up your MCP client.

Add this configuration to `~/.gemini/antigravity/mcp_config.json`:

```json
{
  "mcpServers": {
    "supabase": {
      "serverUrl": "https://mcp.supabase.com/mcp?project_ref=grivhcxbqnonnvdcnrau&features=docs%2Caccount%2Cdatabase%2Cdebugging%2Cdevelopment%2Cfunctions%2Cbranching%2Cstorage"
    }
  }
}
```

After saving the config, restart Antigravity. It will prompt you to complete the OAuth flow to authenticate with Supabase.

To edit the config from within Antigravity, click the ··· menu at the top of the Agent pane > MCP Servers > Manage MCP Servers > View raw config. From the Manage MCP Servers page you can also Refresh server configs and enable/disable servers.

If you run into authentication issues, open the command palette and run `Authentication: Remove Dynamic Authentication Providers` to clear cached OAuth credentials and re-authenticate.

Need help? View [Antigravity docs](https://docs.anthropic.com)

### 2. Install Agent Skills
Agent Skills give AI coding tools ready-made instructions, scripts, and resources for working with Supabase more accurately and efficiently.

```bash
npx skills add supabase/agent-skills
```

## Namibian Banks (EFT Payouts)
- Bank Windhoek
- FNB Namibia
- Nedbank Namibia
- Standard Bank Namibia
- Trustco Bank

## Emergency Support
- WhatsApp: +264 85 341 1522
- Lifeline Namibia: +264 61 232 221
- Childline Namibia: 116 (toll-free)
- GBV Hotline: 106 (toll-free)

## Development Commands
- `bun run dev` — Start development server (port 3000)
- `bun run lint` — Run ESLint
- `bun run db:push` — Push Prisma schema to database
- `bun run db:studio` — Open Prisma Studio

## Deployment
- Hosting: Supabase (PostgreSQL migration from SQLite)
- Domain: app.Gemsweb Digital.com.na
- Designer: GemsWeb Digital


