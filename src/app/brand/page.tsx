"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ClipboardCopy } from "lucide-react";

import { Logo } from "@/components/betterminds/logo";
import { Button } from "@/components/ui/button";

const brandGuideText = `Brand system
How BetterMinds looks, sounds, and feels.

A living guide for designers, journalists, and partners. These are the commitments that make our brand recognisable, trustworthy, and genuinely Namibian.

01 · Logotype
The mark
Clear space: the height of the inner dot on every side.
Minimum size: 24px on screen, 12mm in print.
Never stretch, rotate, or apply effects.

02 · Colour
Four colours. Deliberately few.
Sage — Primary · calm authority — #466838
Cream — Surface · safety — #faf5e9
Terra — Accent · warmth — #a05f3c
Ink — Text · grounded — #1a1a17

Sage carries trust. Terra never covers large areas — it's the underline, not the paragraph. Cream is the floor.

03 · Typography
Two families, one conversation.
Fraunces · Display
Therapy that meets you where you are.
400, 600, Italic, Optical size: auto

Jost · Body
The quiet side of getting better. For how Namibians actually live, work, and heal. Every line of copy earns its place.
300, 400, 500, 600, 700

04 · Voice
Plain, unhurried, honest.
Plain: One clear idea per sentence. No jargon. If a word needs a dictionary, use a smaller one.
Unhurried: We never push. Space, pace, and breath are design elements. So is silence.
Honest: We tell users what we're doing and what we're not. Draft under review should always be visible.

On voice
"Your session is booked. Dr. Shikongo will confirm within 24 hours."

Off voice
"Your therapeutic journey has been successfully initiated."

05 · Spacing & radii
4px, 8px, 16px, 24px, 40px
rounded — forms and inputs
rounded-2xl — cards and panels
rounded-full — pills and CTAs

06 · Photography & icons
People, not stock.
Do: Therapist-uploaded portraits, natural light, initials monograms when no photo exists, Lucide line icons at 1.5px stroke.
Don't: Stock imagery implying unknown identity, filled heavy icons, illustrated characters as stand-ins for real users.

07 · Don'ts
Never stretch the logo, add drop shadows, or place it on busy imagery.
Never use inaccessible sage and ink combinations.
Never stack more than two type families or weights on a single screen.
Never use stock photos on therapist pages.
Never claim HIPAA or GDPR. Say Namibia Data Protection Act 2020.
Never use terra as a large background.`;

const colorTokens = [
  { name: "Sage", hex: "#466838", note: "Primary · calm authority" },
  { name: "Cream", hex: "#faf5e9", note: "Surface · safety" },
  { name: "Terra", hex: "#a05f3c", note: "Accent · warmth" },
  { name: "Ink", hex: "#1a1a17", note: "Text · grounded" },
];

export default function BrandPage() {
  const [copied, setCopied] = useState(false);

  const copyGuide = async () => {
    await navigator.clipboard.writeText(brandGuideText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-12 md:py-14">
        <div className="flex items-center justify-between">
          <Logo theme="sage" size="sm" />
          <div className="flex gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>

        <section className="py-16 md:py-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
            Brand System
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            How BetterMinds looks, sounds, and feels.
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-ink/65">
            A living guide for designers, journalists, and partners. These are
            the commitments that make our brand recognisable, trustworthy, and
            genuinely Namibian.
          </p>
        </section>

        <section className="grid gap-10 border-t border-sage/10 py-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                01 · Logotype
              </p>
              <div className="mt-5 rounded-2xl border border-sage/10 bg-white p-8">
                <Logo theme="sage" size="lg" />
              </div>
              <p className="mt-4 text-sm font-light leading-relaxed text-ink/60">
                Clear space is the height of the inner dot on every side.
                Minimum size is 24px on screen and 12mm in print. Never
                stretch, rotate, or apply effects.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                02 · Colour
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {colorTokens.map((token) => (
                  <div
                    key={token.name}
                    className="rounded-2xl border border-sage/10 bg-white p-5"
                  >
                    <div
                      className="h-20 rounded-xl border border-black/5"
                      style={{ backgroundColor: token.hex }}
                    />
                    <p className="mt-4 font-display text-2xl font-semibold">
                      {token.name}
                    </p>
                    <p className="text-sm font-light text-ink/60">
                      {token.note}
                    </p>
                    <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                      {token.hex}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm font-light leading-relaxed text-ink/60">
                Sage carries trust. Terra never covers large areas. It is the
                underline, not the paragraph. Cream is the floor.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl border border-sage/10 bg-white p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                03 · Typography
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold">
                Two families, one conversation.
              </h2>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="font-display text-2xl font-semibold">
                    Fraunces · Display
                  </p>
                  <p className="mt-2 text-sm font-light text-ink/60">
                    Therapy that meets you where you are.
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                    400 · 600 · Italic · Optical size: auto
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">Jost · Body</p>
                  <p className="mt-2 text-sm font-light text-ink/60">
                    The quiet side of getting better. Every line of copy earns
                    its place.
                  </p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                    300 · 400 · 500 · 600 · 700
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-sage/10 bg-white p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                04 · Voice
              </p>
              <div className="mt-5 space-y-4 text-sm font-light leading-relaxed text-ink/60">
                <p>
                  <strong className="font-semibold text-ink">Plain:</strong> One
                  clear idea per sentence. No jargon. If a word needs a
                  dictionary, use a smaller one.
                </p>
                <p>
                  <strong className="font-semibold text-ink">Unhurried:</strong>{" "}
                  We never push. Space, pace, and breath are design elements.
                  So is silence.
                </p>
                <p>
                  <strong className="font-semibold text-ink">Honest:</strong> We
                  tell users what we are doing and what we are not. Draft under
                  review should always be visible.
                </p>
              </div>
              <div className="mt-6 rounded-2xl bg-sage/5 p-5 text-sm font-light text-ink/65">
                <p className="font-semibold text-ink">On voice</p>
                <p className="mt-2">
                  "Your session is booked. Dr. Shikongo will confirm within 24
                  hours."
                </p>
                <p className="mt-4 font-semibold text-ink">Off voice</p>
                <p className="mt-2">
                  "Your therapeutic journey has been successfully initiated."
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 border-t border-sage/10 py-14 md:grid-cols-3">
          <div className="rounded-2xl border border-sage/10 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
              05 · Spacing & radii
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-ink/60">
              4px, 8px, 16px, 24px, and 40px make up the small reliable scale.
              Use `rounded` for forms, `rounded-2xl` for cards and panels, and
              `rounded-full` for pills and CTAs.
            </p>
          </div>
          <div className="rounded-2xl border border-sage/10 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
              06 · Photography & icons
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-ink/60">
              Use therapist-uploaded portraits, natural light, initials
              monograms when no photo exists, and Lucide line icons at 1.5px
              stroke. Avoid stock imagery and heavy icon styles.
            </p>
          </div>
          <div className="rounded-2xl border border-sage/10 bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
              07 · Don&apos;ts
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-ink/60">
              Never stretch the logo, overload the palette, claim HIPAA or
              GDPR, or use terra as a large background. It is the underline, not
              the paragraph.
            </p>
          </div>
        </section>

        <footer className="border-t border-sage/10 py-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-light text-ink/55">
              BetterMinds brand system.
            </p>
            <Button
              onClick={copyGuide}
              variant="outline"
              className="h-11 rounded-full border-sage/20 px-5 text-[11px] font-bold uppercase tracking-[0.2em] text-sage hover:bg-sage/5"
            >
              {copied ? (
                <>
                  <Check className="size-4" strokeWidth={1.5} />
                  Copied
                </>
              ) : (
                <>
                  <ClipboardCopy className="size-4" strokeWidth={1.5} />
                  Copy Brand Guide
                </>
              )}
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
