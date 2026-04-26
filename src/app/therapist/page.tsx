"use client";

import TherapistPortal from "@/components/betterminds/therapist-portal";
import { ErrorBoundary } from "@/components/betterminds/error-boundary";

export default function TherapistPage() {
  return (
    <ErrorBoundary>
      <div data-theme="therapist">
        <TherapistPortal />
      </div>
    </ErrorBoundary>
  );
}
