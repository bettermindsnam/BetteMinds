"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-cream text-ink">
        <div className="flex min-h-screen items-center justify-center px-6">
          <div className="max-w-xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-sage">
              Something went wrong
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-tight md:text-6xl">
              The page hit an error.
            </h1>
            <p className="mt-5 text-base font-light leading-relaxed text-ink/60">
              The frontend has captured the crash so the backend team can trace
              it properly. You can retry or head back to a safe page.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Button onClick={reset} className="rounded-full bg-sage px-6 text-xs font-bold uppercase tracking-[0.2em] text-cream hover:bg-sage/90">
                Try again
              </Button>
              <Button asChild variant="outline" className="rounded-full border-sage/20 px-6 text-xs font-bold uppercase tracking-[0.2em] text-sage hover:bg-sage/5">
                <Link href="/">Go home</Link>
              </Button>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
