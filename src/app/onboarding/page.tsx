"use client";

import { OnboardingFlow } from "@/components/betterminds/onboarding";
import { ErrorBoundary } from "@/components/betterminds/error-boundary";

export default function OnboardingPage() {
  return (
    <ErrorBoundary>
      <OnboardingFlow />
    </ErrorBoundary>
  );
}
