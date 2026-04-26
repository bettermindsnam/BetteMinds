"use client";

import { ReactNode } from "react";

export function TerraUnderline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <span className="absolute bottom-1 left-0 w-full h-[0.2em] bg-terra opacity-30 -z-10" />
    </span>
  );
}

export function SageUnderline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <span className="absolute bottom-1 left-0 w-full h-[0.2em] bg-sage opacity-30 -z-10" />
    </span>
  );
}
