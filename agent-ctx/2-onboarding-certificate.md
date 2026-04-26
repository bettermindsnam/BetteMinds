# Task 2: Complete Therapist Onboarding with HPCNA Certificate Upload

## Agent: Onboarding Certificate Agent

## Summary
Expanded the therapist onboarding flow from 5 steps to 7 steps, adding HPCNA Certificate Upload and Review & Submit steps.

## Changes Made

### 1. Store Changes (`src/stores/app-store.ts`)
Added 4 new fields with setters and defaults:
- `therapistSpecialty: string` (default: `""`)
- `therapistTitle: string` (default: `""`)
- `therapistCertificate: string | null` (default: `null`)
- `therapistCertificateName: string` (default: `""`)

### 2. Onboarding Changes (`src/components/Gemsweb Digital/onboarding.tsx`)

**Step 2 (Enhanced):** Added Specialty dropdown (10 options: Clinical Psychology, Trauma & Family Therapy, etc.) and Title dropdown (5 options: Dr., Prof., Mr., Mrs., Ms.) alongside existing HPCNA number and rate inputs. Continue button disabled until HPCNA, specialty, and title are all filled.

**Step 3 (NEW):** HPCNA Certificate Upload — card-style dropzone with:
- Empty state: Upload icon + "Drag & drop or click to upload" + "PDF, JPG, or PNG • Max 10MB"
- Uploaded state: FileText icon + filename + "HPCNA Certificate • Uploaded" + green Check
- Security notice: ShieldCheck icon + NDPA 2020 encryption notice
- Continue disabled until certificate uploaded
- File input accepts `.pdf,.jpg,.jpeg,.png`

**Step 4 (was Step 3):** Portrait Upload — unchanged, renumbered to step 4

**Step 5 (was Step 4):** Payout Settings — unchanged, renumbered to step 5, now advances to step 6

**Step 6 (NEW):** Review & Submit — summary card showing all entered data:
- HPCNA Number (mono font), Specialty, Title, Rate (N$ format)
- Certificate (with FileText icon + filename)
- Portrait (Uploaded/Not uploaded), Bank, Account (masked ••••last4)
- NDPA consent checkbox required before submission
- "Submit Application" button advances to step 7

**Step 7 (was Step 5):** Draft Under Review — updated:
- Copy mentions "certificate" alongside HPCNA status
- "What happens next" step 1: "HPCNA certificate and license cross-referenced with the official registry."

**totalSteps:** Updated from 5 to 7 for therapist role

## Verification
- Lint: 0 errors
- Dev server: Compiling successfully

