import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-6 text-ink">
      <div className="max-w-xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
          404
        </p>
        <h1 className="mt-5 font-display text-5xl font-semibold leading-tight md:text-6xl">
          That page is not here.
        </h1>
        <p className="mt-5 text-base font-light leading-relaxed text-ink/60">
          The link may be outdated, or the page may have moved while the
          platform is still being shaped.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild className="rounded-full bg-sage px-6 text-xs font-bold uppercase tracking-[0.2em] text-cream hover:bg-sage/90">
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-sage/20 px-6 text-xs font-bold uppercase tracking-[0.2em] text-sage hover:bg-sage/5">
            <Link href="/onboarding">Open onboarding</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
