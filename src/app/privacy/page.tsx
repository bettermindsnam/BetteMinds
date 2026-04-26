import Link from "next/link";

import { Logo } from "@/components/betterminds/logo";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-4xl px-6 py-10 md:px-12 md:py-14">
        <div className="flex items-center justify-between">
          <Logo theme="sage" size="sm" />
          <div className="flex gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/brand">Brand</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>

        <section className="py-16 md:py-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
            Privacy
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Privacy policy for BetterMinds.
          </h1>
          <div className="mt-8 space-y-6 text-base font-light leading-relaxed text-ink/65">
            <p>
              BetterMinds is built around the Namibia Data Protection Act 2020.
              We collect only the information needed to help users find,
              verify, and book care.
            </p>
            <p>
              Session visibility is limited to the client, therapist, and
              authorised operations staff where verification or payment handling
              requires it.
            </p>
            <p>
              We do not sell personal data. Platform activity, onboarding
              inputs, and support contact details should be treated as sensitive
              product data and handled accordingly.
            </p>
            <p>
              This page is a frontend-facing placeholder for the backend and
              legal teams to replace with production policy text before launch.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
