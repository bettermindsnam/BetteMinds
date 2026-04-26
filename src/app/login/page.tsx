"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe, Mail, ShieldCheck, Stethoscope, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getRolePath, setDemoSession, type DemoRole } from "@/lib/demo-auth";
import { useAppStore } from "@/stores/app-store";

const roleOptions: Array<{
  description: string;
  icon: typeof UserRound;
  label: string;
  value: DemoRole;
}> = [
  {
    value: "client",
    label: "Client",
    description: "Access the care dashboard and booking experience.",
    icon: UserRound,
  },
  {
    value: "therapist",
    label: "Therapist",
    description: "Open the therapist workspace and patient flow.",
    icon: Stethoscope,
  },
  {
    value: "superadmin",
    label: "Admin",
    description: "Open the verification and financial console.",
    icon: ShieldCheck,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const {
    setActiveRole,
    setOnboardingComplete,
    setPhase,
    resetAppState,
  } = useAppStore();
  const [selectedRole, setSelectedRole] = useState<DemoRole>("client");
  const [isLoading, setIsLoading] = useState<"facebook" | "google" | null>(null);

  const handleDemoSocialAccess = async (provider: "facebook" | "google") => {
    setIsLoading(provider);
    resetAppState();
    setActiveRole(selectedRole);
    setOnboardingComplete(true);
    setPhase("portal");
    setDemoSession(selectedRole, provider);
    router.push(getRolePath(selectedRole));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream p-4">
      <Card className="w-full max-w-2xl border-sage/10 shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage/10 text-sage">
            <span className="text-xl font-bold">BM</span>
          </div>
          <CardTitle className="font-display text-2xl text-ink">
            Continue into BetterMinds
          </CardTitle>
          <CardDescription className="text-ink/60">
            Demo social access for frontend handoff. Backend can replace this
            with real Google and Facebook OAuth later.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-3 md:grid-cols-3">
            {roleOptions.map((role) => {
              const isActive = selectedRole === role.value;

              return (
                <button
                  key={role.value}
                  onClick={() => setSelectedRole(role.value)}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    isActive
                      ? "border-sage/30 bg-sage/8"
                      : "border-sage/10 bg-white hover:border-sage/20"
                  }`}
                >
                  <role.icon className="mb-3 h-5 w-5 text-sage" strokeWidth={1.5} />
                  <p className="text-sm font-semibold text-ink">{role.label}</p>
                  <p className="mt-1 text-xs font-light leading-relaxed text-ink/55">
                    {role.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Button
              variant="outline"
              className="h-12 border-sage/20 hover:bg-sage/5 hover:text-sage"
              onClick={() => handleDemoSocialAccess("google")}
              disabled={!!isLoading}
            >
              <Mail className="mr-2 h-5 w-5" />
              {isLoading === "google" ? "Opening..." : "Continue with Google"}
            </Button>
            <Button
              variant="outline"
              className="h-12 border-sage/20 hover:bg-sage/5 hover:text-sage"
              onClick={() => handleDemoSocialAccess("facebook")}
              disabled={!!isLoading}
            >
              <Globe className="mr-2 h-5 w-5" />
              {isLoading === "facebook"
                ? "Opening..."
                : "Continue with Facebook"}
            </Button>
          </div>

          <div className="rounded-2xl bg-sage/5 p-4 text-sm font-light leading-relaxed text-ink/60">
            This login is intentionally frontend-only for now. It unlocks all
            dashboards with the selected role and mirrors the routes the backend
            team will later protect with real Better Auth providers.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
