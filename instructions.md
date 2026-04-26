# Gemsweb Digital — Development Instructions

## Getting Started

### Prerequisites
- Node.js 18+
- Bun runtime
- Git

### Initial Setup
```bash
# Clone the repository
git clone <repo-url>
cd my-project

# Install dependencies
bun install

# Set up the database
bun run db:push

# Start development server
bun run dev
```

The app runs on port 3000. Open the Preview Panel to view.

## Project Structure

```
my-project/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── page.tsx            # Main entry — role selection + portal routing
│   │   ├── layout.tsx          # Root layout with fonts + metadata
│   │   ├── globals.css         # Theme variables, custom styles
│   │   └── api/                # API routes
│   │       ├── therapists/route.ts
│   │       ├── sessions/route.ts
│   │       ├── checkin/route.ts
│   │       ├── verification/route.ts
│   │       ├── transactions/route.ts
│   │       └── payouts/route.ts
│   ├── components/
│   │   ├── Gemsweb Digital/
│   │   │   ├── onboarding.tsx       # Role-specific onboarding flows
│   │   │   ├── sidebar.tsx          # Client sidebar + mobile nav
│   │   │   ├── logo.tsx             # Brand logo component
│   │   │   ├── home-view.tsx        # Client dashboard
│   │   │   ├── explore-view.tsx     # Find a therapist
│   │   │   ├── sessions-view.tsx    # Client care plan
│   │   │   ├── profile-view.tsx     # Client account settings
│   │   │   ├── emergency-view.tsx   # Crisis support page
│   │   │   ├── therapist-portal.tsx # Full therapist workspace
│   │   │   ├── admin-portal.tsx     # Full admin console
│   │   │   └── data.ts             # Mock data + interfaces
│   │   └── ui/                      # shadcn/ui components
│   ├── stores/
│   │   └── app-store.ts            # Zustand global state
│   ├── lib/
│   │   ├── emergency.ts            # WhatsApp emergency URL
│   │   ├── db.ts                   # Prisma client
│   │   └── utils.ts                # Utility functions
│   └── hooks/
│       ├── use-mobile.ts
│       └── use-toast.ts
├── brand-system.md             # Brand guidelines
├── technical.md                # Technical documentation
└── instructions.md             # This file
```

## Development Rules

### Brand System Compliance
- **4 colours only**: Sage (#466838), Cream (#faf5e9), Terra (#a05f3c), Ink (#1a1a17)
- **Typography**: Fraunces for display headings (font-display), Jost for body (font-sans)
- **Icons**: Lucide React with strokeWidth={1.5} — always
- **Radii**: rounded (forms), rounded-2xl (cards), rounded-full (CTAs/pills)
- **No stock photos** on therapist pages — use initials monograms instead
- **No terra as large background** — terra is the accent, the underline
- **Voice**: Plain, unhurried, honest. No jargon.
- **Legal**: Always reference "Namibia Data Protection Act 2020" — never HIPAA or GDPR

### Component Standards
- Use shadcn/ui components from `src/components/ui/` — don't rebuild
- Add `strokeWidth={1.5}` to ALL Lucide icons
- Use `font-display` class for headings, `font-sans` for body text
- Mobile-first responsive design with Tailwind prefixes
- Minimum 44px touch targets for interactive elements

### State Management
- Zustand store at `src/stores/app-store.ts`
- Role-based state: `activeRole` determines portal
- Onboarding flow: `phase` → `role-select` → `onboarding` → `portal`
- View state per role: `activeView` (client), `therapistView` (therapist), `adminView` (admin)

### Database Changes
1. Edit `prisma/schema.prisma`
2. Run `bun run db:push`
3. Import from `@/lib/db` → `import { db } from '@/lib/db'`

### API Routes
- All API routes in `src/app/api/`
- Use Prisma client for database operations
- Return JSON responses with proper status codes

### Adding New Views
1. Add view ID to `ViewId` type in `src/stores/app-store.ts`
2. Add state for the view if needed
3. Create the component in `src/components/Gemsweb Digital/`
4. Add routing in the portal component or `page.tsx`
5. Add nav item to the appropriate sidebar

## Supabase Integration

### MCP Configuration
Add to `~/.gemini/antigravity/mcp_config.json`:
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

### Agent Skills
Install Supabase Agent Skills for AI coding tools:
```bash
npx skills add supabase/agent-skills
```

## Common Tasks

### Add a new concern to client onboarding
1. Open `src/components/Gemsweb Digital/onboarding.tsx`
2. Add to the `concerns` array in `ClientOnboarding`
3. No database change needed (concerns stored as comma-separated string)

### Add a new language
1. Open `src/components/Gemsweb Digital/onboarding.tsx`
2. Add to the `languages` array in `ClientOnboarding`
3. Include the `greeting` field for the onboarding personalization

### Add a new Namibian bank
1. Open `src/components/Gemsweb Digital/data.ts`
2. Add to the `namibianBanks` array

### Add a new API endpoint
1. Create `src/app/api/[endpoint]/route.ts`
2. Export async functions: `GET`, `POST`, `PUT`, `DELETE`
3. Use `import { db } from '@/lib/db'` for database access

## Emergency Contacts
- **WhatsApp**: +264 85 341 1522
- **Lifeline Namibia**: +264 61 232 221
- **Childline Namibia**: 116 (toll-free)
- **GBV Hotline**: 106 (toll-free)

## Credits
Designed and maintained by **GemsWeb Digital**

