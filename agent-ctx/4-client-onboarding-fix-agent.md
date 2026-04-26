# Task 4 - Client Onboarding Fix Agent

## Task: Fix Missing Back Button in Client Onboarding

## Summary
Added `<BackButton onClick={handleBack} />` to all client onboarding steps (2, 3, 4, 5) in `/home/z/my-project/src/components/Gemsweb Digital/onboarding.tsx`.

## Changes Made
- **Step 2 (Concern Selection)**: Added `<div className="mb-8"><BackButton onClick={handleBack} /></div>` before the heading
- **Step 3 (Language Preference)**: Added `<div className="mb-8"><BackButton onClick={handleBack} /></div>` before the heading
- **Step 4 (EFT Payment Instruction)**: Added `<div className="mb-8"><BackButton onClick={handleBack} /></div>` before the icon/heading
- **Step 5 (Safety/NDPA)**: Added `<div className="mb-8"><BackButton onClick={handleBack} /></div>` before the icon/heading

## Notes
- `handleBack` function was already defined in `ClientOnboarding` component (decrements `onboardingStep` when > 2)
- `BackButton` component was already defined in the same file (lines 56-66)
- No new imports or components needed
- Lint clean (0 errors)

