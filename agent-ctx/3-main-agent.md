# Task 3 - Logout + Emergency Support Page

## Task: Add Logout Option to All Portals + Emergency Support Page

### Work Completed

#### Part 1: Sign Out Buttons in All Three Portals
1. **Client Sidebar** (`sidebar.tsx`): Added `LogOut` import and Sign Out button below Switch Portal. Resets `activeRole`, `phase`, `onboardingComplete`, and `activeView`.
2. **Therapist Sidebar** (`therapist-portal.tsx`): Added `LogOut` import and Sign Out button below Switch Portal. Resets `activeRole`, `phase`, `onboardingComplete`, and `therapistView`.
3. **Admin Sidebar** (`admin-portal.tsx`): Added `LogOut` import and Sign Out button below Switch Portal. Resets `activeRole`, `phase`, `onboardingComplete`, and `adminView`. Uses red-400 hover color adapted for the dark ink theme.

#### Part 2: Emergency Support Page
1. **app-store.ts**: Added `"support"` to `ViewId` type.
2. **sidebar.tsx**: Added `Phone` icon import and `{ id: "support", label: "Support", mobileLabel: "Support", icon: Phone }` to `clientNavItems`.
3. **emergency-view.tsx**: Created new component with:
   - Crisis Support header with sage-underline
   - Emergency WhatsApp CTA button using `getEmergencyWhatsAppUrl()`
   - 4 Namibian crisis resource cards (Gemsweb Digital, Lifeline Namibia, Childline Namibia, GBV Hotline)
   - 3-step crisis guide
   - Calming message
   - NDPA 2020 compliance notice
   - Sage theme styling
4. **page.tsx**: Added `EmergencyView` import and `{activeView === "support" && <EmergencyView />}` routing.

### Lint & Build
- Lint: 0 errors
- Dev server: compiling successfully

