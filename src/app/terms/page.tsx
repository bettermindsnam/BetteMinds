import Link from "next/link";

import { Logo } from "@/components/betterminds/logo";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-4xl px-6 py-10 md:px-12 md:py-14">
        <div className="flex items-center justify-between">
          <Logo theme="sage" size="sm" />
          <div className="flex gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/brand">Brand</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>

        <section className="py-16 md:py-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
            Terms
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Terms of use for BetterMinds.
          </h1>
          <div className="mt-8 space-y-6 text-base font-light leading-relaxed text-ink/65">
            <p>
              BetterMinds provides digital infrastructure for discovering and
              booking mental health care in Namibia. It is not a replacement for
              emergency care or direct clinical judgment.
            </p>
            <p>
              Therapists are responsible for their professional services.
              BetterMinds is responsible for platform operations, access,
              verification workflows, and product support.
            </p>
            <p>
              Any payment, scheduling, or verification flow shown in this demo
              should be treated as product scaffolding until the backend and
              legal teams complete production implementation.
            </p>
            <p>
              This page is a placeholder legal surface and should be replaced
              with final approved terms before go-live.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
