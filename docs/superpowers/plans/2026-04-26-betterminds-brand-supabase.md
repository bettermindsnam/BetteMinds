p-# BetterMinds Brand System & Supabase Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clean up the application by removing unfunctioning/mocked state, strictly enforcing the BetterMinds brand identity (colors, typography, voice), and replacing mocked data with a real Supabase integration.

**Architecture:** We will replace the current Zustand-based local role/phase mocking with a proper Supabase Authentication and Database setup using `@supabase/ssr`. We will also align the design system strictly with the provided guidelines (Sage, Cream, Terra, Ink colors; Fraunces and Jost fonts) and ensure any mention of GDPR/HIPAA is replaced with the "Namibia Data Protection Act 2020".

**Tech Stack:** Next.js 15, Tailwind CSS v4, Supabase (SSR & Client), React.

---

## User Review Required
- Is the plan to completely remove the mock onboarding flow and replace it with Supabase Auth exactly what you need?
- Would you like the Supabase schema definitions to be written in SQL via migrations, or should we use the Prisma integration that's currently in `package.json` connected to Supabase Postgres?

---

### Task 1: Setup Supabase Client and Dependencies

**Files:**
- Modify: `package.json`
- Create: `src/utils/supabase/server.ts`
- Create: `src/utils/supabase/client.ts`
- Create: `src/utils/supabase/middleware.ts`

- [ ] **Step 1: Install Supabase dependencies**

Run: `bun add @supabase/supabase-js @supabase/ssr`

- [ ] **Step 2: Create Supabase Client Utilities**

```typescript
// src/utils/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

- [ ] **Step 3: Create Supabase Server Utilities**

```typescript
// src/utils/supabase/server.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add package.json bun.lock src/utils/supabase/client.ts src/utils/supabase/server.ts
git commit -m "chore: setup supabase ssr clients"
```

### Task 2: Strip Out Unfunctioning State and Implement Supabase Auth Check

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Update `page.tsx` to use Supabase Auth instead of Zustand**

```tsx
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    // If not authenticated, redirect to a new login page
    redirect('/login');
  }

  // Assuming we store the user role in user metadata
  const role = user.user_metadata?.role || 'client';

  // For now, simply render a welcome message or redirect to portal
  redirect(`/${role}-portal`);
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "refactor: replace mock state with supabase auth check in home page"
```

### Task 3: Enforce Brand System Guidelines

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Clean up `globals.css` to strictly use the 4 brand colors**

Remove all unused CSS variables, ensuring we only use the exact hex codes for Sage (`#466838`), Cream (`#faf5e9`), Terra (`#a05f3c`), and Ink (`#1a1a17`). Remove `sage-light`, `terra-light` etc. if they violate the "deliberately few" rule.

- [ ] **Step 2: Ensure Typography and Radii match the guide**

The guide specifically mentions `rounded`, `rounded-2xl`, and `rounded-full`. Update `globals.css` to define `--radius-sm: 4px; --radius-md: 8px; --radius-lg: 16px; --radius-xl: 24px; --radius-2xl: 40px;`. 

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx tailwind.config.ts
git commit -m "style: enforce strict BetterMinds brand identity"
```

### Task 4: Content & Copy Audit

**Files:**
- Modify: Various files using search/replace.

- [ ] **Step 1: Replace invalid compliance terms**

Run a script or manually search to replace "HIPAA", "GDPR", and "end-to-end encryption" with "Namibia Data Protection Act 2020" in all UI components and pages.

- [ ] **Step 2: Voice and Jargon Check**

Search for "Your therapeutic journey has been successfully initiated" or similar jargon and replace with clear, unhurried, honest text like "Your session is booked. Dr. [Name] will confirm within 24 hours."

- [ ] **Step 3: Commit**

```bash
git commit -am "chore: align copy with brand voice and legal requirements"
```
