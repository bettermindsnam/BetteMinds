import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Sparkles, Globe2, UserCheck } from "lucide-react";

import { Logo } from "@/components/betterminds/logo";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    number: "01",
    title: "Verified",
    body: "HPCNA register checked before listing. The badge is the promise.",
    icon: UserCheck,
  },
  {
    number: "02",
    title: "Private",
    body: "Anonymous booking. Sessions visible only to you and your therapist.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Calm",
    body: "No jargon. No walls of text. Pace is a design element.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Local",
    body: "Namibian languages, cities, and currency from day one.",
    icon: Globe2,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-12 md:py-14">
        <div className="flex items-center justify-between">
          <Logo theme="sage" size="sm" />
          <div className="flex gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
            <Link href="/">Home</Link>
            <Link href="/brand">Brand</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>

        <section className="py-16 md:py-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
            About BetterMinds
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Mental health, for Namibia.
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-ink/65">
            A product of Cypmur Investments CC. Built by GemsWeb Digital.
            Because quiet conversations deserve clear infrastructure.
          </p>
        </section>

        <section className="grid gap-10 border-t border-sage/10 py-14 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">
              Professional therapy, one tap away.
            </h2>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-ink/62 md:text-lg">
              Namibia has world-class mental health professionals. BetterMinds
              makes the modern way to find them, verify them, and book them,
              built for how Namibians actually connect.
            </p>
          </div>
          <div className="rounded-2xl border border-sage/10 bg-white p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
              Ready when you are
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-ink/60">
              Browse, match, and book with a calmer experience that respects the
              emotional weight of asking for help.
            </p>
            <Button asChild className="mt-6 h-12 rounded-full bg-sage px-6 text-xs font-bold uppercase tracking-[0.2em] text-cream hover:bg-sage/90">
              <Link href="/onboarding">
                Browse
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </section>

        <section className="grid gap-4 pb-14 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-sage/10 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-sage">
                  {pillar.number}
                </span>
                <pillar.icon className="size-5 text-sage" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-ink/60">
                {pillar.body}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
