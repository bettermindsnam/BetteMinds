"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";

import { Logo } from "@/components/betterminds/logo";
import { TerraUnderline } from "@/components/betterminds/typography";
import { Button } from "@/components/ui/button";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";

const trustPillars = [
  {
    icon: ShieldCheck,
    title: "Verified professionals",
    body: "Every therapist is reviewed against the HPCNA register before they appear on the platform.",
  },
  {
    icon: HeartHandshake,
    title: "Plain, respectful care",
    body: "The experience stays calm and clear, with no pressure and no inflated clinical language.",
  },
  {
    icon: Clock3,
    title: "Built for real schedules",
    body: "Online sessions, flexible pacing, and practical support for how people in Namibia actually live.",
  },
];

const careSteps = [
  {
    number: "01",
    title: "Share what you need",
    body: "Start with a simple onboarding flow that helps match you with the right kind of support.",
  },
  {
    number: "02",
    title: "Book with confidence",
    body: "See clear session details, plain payment status, and the therapist information you need before you commit.",
  },
  {
    number: "03",
    title: "Meet in a way that fits",
    body: "Join securely online and keep your care moving at a pace that still feels human.",
  },
];

const therapistBenefits = [
  "Verification-first onboarding that protects trust",
  "Session, payout, and client workflow support in one place",
  "A calmer brand experience that feels credible from the first click",
];

export default function LandingPage() {
  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  return (
    <div className="min-h-screen bg-cream text-ink font-sans selection:bg-sage/20">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(70,104,56,0.06),rgba(250,245,233,0)_26rem)]" />

      <nav className="sticky top-0 z-50 border-b border-sage/10 bg-cream/88 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-12">
          <Logo theme="sage" size="sm" />
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#how-it-works"
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-sage"
            >
              How It Works
            </a>
            <a
              href="#for-therapists"
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-sage"
            >
              For Therapists
            </a>
            <a
              href={getEmergencyWhatsAppUrl("From BetterMinds landing page")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/45 transition-colors hover:text-sage"
            >
              Emergency Support
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              className="hidden h-10 rounded-full border-sage/20 px-5 text-[11px] font-bold uppercase tracking-[0.2em] text-sage hover:bg-sage/5 md:inline-flex"
            >
              <Link href="/login">Login</Link>
            </Button>
            <Button
              asChild
              className="h-10 rounded-full bg-sage px-5 text-[11px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-sage/90"
            >
              <Link href="/onboarding">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main>
        <section className="px-6 pb-20 pt-20 md:px-12 md:pb-28 md:pt-24">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <span className="mb-6 block text-[11px] font-bold uppercase tracking-[0.3em] text-sage">
                BetterMinds Namibia
              </span>
              <h1 className="font-display text-5xl font-semibold leading-[1.04] tracking-tight md:text-7xl lg:text-8xl">
                Therapy that meets
                <br />
                <TerraUnderline>you where you are.</TerraUnderline>
              </h1>
              <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-ink/68 md:text-xl">
                BetterMinds helps people in Namibia find verified mental health
                support without the noise. The experience is calm, clear, and
                built for trust from the first visit.
              </p>
              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
                <Button
                  asChild
                  className="h-14 rounded-full bg-sage px-8 text-xs font-bold uppercase tracking-[0.22em] text-cream hover:bg-sage/90"
                >
                  <Link href="/onboarding">
                    Find a Therapist
                    <ArrowRight className="size-4" strokeWidth={1.5} />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-full border-sage/20 bg-white/60 px-8 text-xs font-bold uppercase tracking-[0.22em] text-sage hover:bg-sage/5"
                >
                  <Link href="/onboarding">Join as a Professional</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7, ease: "easeOut" }}
              className="mt-14 grid gap-4 md:grid-cols-3"
            >
              <div className="rounded-2xl border border-sage/10 bg-white/75 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">
                  Care Access
                </p>
                <p className="mt-3 font-display text-3xl font-semibold text-sage">
                  Online first
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">
                  Simple onboarding and secure video sessions for people who
                  need support without extra friction.
                </p>
              </div>
              <div className="rounded-2xl border border-sage/10 bg-white/75 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">
                  Professional Trust
                </p>
                <p className="mt-3 font-display text-3xl font-semibold text-sage">
                  HPCNA reviewed
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">
                  Therapist credibility is not treated as a fine-print detail.
                  It is part of the product.
                </p>
              </div>
              <div className="rounded-2xl border border-sage/10 bg-white/75 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">
                  Support Design
                </p>
                <p className="mt-3 font-display text-3xl font-semibold text-sage">
                  Calm by default
                </p>
                <p className="mt-2 text-sm font-light leading-relaxed text-ink/60">
                  Clean language, honest states, and a quieter interface that
                  respects the emotional weight of the task.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-sage/8 bg-white/55 px-6 py-18 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
                Why BetterMinds
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
                The trust signals belong on the surface.
              </h2>
              <p className="mt-5 text-base font-light leading-relaxed text-ink/62 md:text-lg">
                Mental health platforms lose people when they feel vague,
                overdesigned, or hard to believe. BetterMinds works best when
                it speaks plainly and proves its care model in the interface.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {trustPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-sage/10 bg-cream/65 p-6"
                >
                  <pillar.icon
                    className="size-8 text-sage"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-5 font-display text-2xl font-semibold">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-ink/60">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="px-6 py-18 md:px-12 md:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
                How It Works
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
                Clear steps. No theatrical promises.
              </h2>
              <p className="mt-5 text-base font-light leading-relaxed text-ink/62 md:text-lg">
                The public page should feel as trustworthy as the product
                itself. That means fewer claims, more clarity, and direct paths
                into care.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-sm font-light text-ink/60">
                  <Video className="size-5 text-sage" strokeWidth={1.5} />
                  Secure video as a first-class workflow
                </div>
                <div className="flex items-center gap-3 text-sm font-light text-ink/60">
                  <CalendarDays
                    className="size-5 text-sage"
                    strokeWidth={1.5}
                  />
                  Booking and session details presented plainly
                </div>
                <div className="flex items-center gap-3 text-sm font-light text-ink/60">
                  <MessageCircle
                    className="size-5 text-sage"
                    strokeWidth={1.5}
                  />
                  Emergency support linked without hiding it behind menus
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {careSteps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-sage/10 bg-white p-6 md:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sage/10 text-[11px] font-bold uppercase tracking-[0.22em] text-sage">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed text-ink/60">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="for-therapists"
          className="border-t border-sage/8 bg-sage/[0.035] px-6 py-18 md:px-12 md:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
                For Therapists
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
                A platform that makes your credibility easier to trust.
              </h2>
              <p className="mt-5 text-base font-light leading-relaxed text-ink/62 md:text-lg">
                BetterMinds should feel professional to clinicians too. The
                experience gives therapists a cleaner front door, clearer
                session context, and a product language that supports good care
                instead of getting in its way.
              </p>
            </div>

            <div className="rounded-2xl border border-sage/10 bg-white p-7 md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-sage/10">
                  <Stethoscope className="size-5 text-sage" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">
                    Practice Experience
                  </p>
                  <p className="font-display text-2xl font-semibold">
                    Built for working professionals
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {therapistBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 text-sm font-light leading-relaxed text-ink/62"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-sage"
                      strokeWidth={1.5}
                    />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="h-12 rounded-full bg-sage px-6 text-[11px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-sage/90"
                >
                  <Link href="/onboarding">Apply as Therapist</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-sage/20 px-6 text-[11px] font-bold uppercase tracking-[0.2em] text-sage hover:bg-sage/5"
                >
                  <Link href="/therapist">View Workspace</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-sage/10 px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <Logo theme="sage" size="md" />
            <p className="max-w-md text-sm font-light leading-relaxed text-ink/55">
              BetterMinds is designed to make care feel easier to trust, easier
              to understand, and easier to begin.
            </p>
            <div className="flex flex-wrap gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
              <Link href="/about">About</Link>
              <Link href="/brand">Brand System</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>

          <div className="grid gap-6 text-sm font-light text-ink/55 md:text-right">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-sage">
                Support
              </p>
              <p className="mt-2">Emergency WhatsApp: +264 85 626 2862</p>
              <p>Lifeline Namibia: +264 61 232 221</p>
            </div>
            <div className="space-y-2">
              <button
                onClick={scrollToTop}
                className="text-[11px] font-bold uppercase tracking-[0.22em] text-sage transition-colors hover:text-ink"
              >
                Back to top
              </button>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/30">
                Copyright 2026 BetterMinds Namibia
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
