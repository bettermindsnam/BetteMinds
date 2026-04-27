"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, ShieldCheck, Stethoscope, UserRound, Github, Globe } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TerraUnderline } from "@/components/betterminds/typography";
import { toast } from "sonner";

const roleOptions = [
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
  const [selectedRole, setSelectedRole] = useState("client");
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isEmailLogin, setIsEmailLogin] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

  const handleSocialSignIn = async (provider: "google" | "github" | "facebook") => {
    setIsLoading(provider);
    try {
      await authClient.signIn.social({
        provider,
        callbackURL: selectedRole === "superadmin" ? "/admin" : `/${selectedRole}`,
        newUserCallbackURL: "/onboarding",
      });
    } catch (error) {
      toast.error(`${provider} sign in failed`);
      setIsLoading(null);
    }
  };

  const handleEmailAuth = async () => {
    setIsLoading("email");
    try {
      if (authMode === "signin") {
        const devBypassResponse = await fetch("/api/dev-auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
            role: selectedRole,
          }),
        });

        if (devBypassResponse.ok) {
          const data = (await devBypassResponse.json()) as { redirectTo: string };
          toast.success("Local access granted");
          router.push(data.redirectTo);
          router.refresh();
          return;
        }
      }

      if (authMode === "signup") {
        const { error } = await authClient.signUp.email({
          email,
          password,
          name: email.split("@")[0], // Fallback name
          callbackURL: "/onboarding",
        });
        if (error) throw error;
        toast.success("Account created! Please check your email for verification.");
      } else {
        const { error } = await authClient.signIn.email({
          email,
          password,
          callbackURL: selectedRole === "superadmin" ? "/admin" : `/${selectedRole}`,
        });
        if (error) throw error;
        toast.success("Welcome back!");
      }
    } catch (error: any) {
      toast.error(error.message || "Authentication failed");
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream p-4">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(70,104,56,0.06),rgba(250,245,233,0)_26rem)]" />
      
      <Card className="w-full max-w-2xl border-sage/10 shadow-xl bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage/10 text-sage">
            <span className="text-xl font-bold font-display">BM</span>
          </div>
          <CardTitle className="font-display text-3xl md:text-4xl text-ink">
            Continue into <TerraUnderline>BetterMinds</TerraUnderline>
          </CardTitle>
          <CardDescription className="text-ink/60 font-light mt-2">
            Secure entry for clients, therapists, and operations.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-8">
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage text-center">
              1. Choose your role
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              {roleOptions.map((role) => {
                const isActive = selectedRole === role.value;

                return (
                  <button
                    key={role.value}
                    onClick={() => setSelectedRole(role.value)}
                    className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-sage/40 bg-sage/8 shadow-inner"
                        : "border-sage/10 bg-white hover:border-sage/20 hover:shadow-md"
                    }`}
                  >
                    <role.icon className={`mb-3 h-6 w-6 transition-colors ${isActive ? 'text-sage' : 'text-sage/40'}`} strokeWidth={1.5} />
                    <p className="text-sm font-semibold text-ink">{role.label}</p>
                    <p className="mt-1 text-xs font-light leading-relaxed text-ink/55">
                      {role.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-sage/10" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                2. Authentication
              </p>
              <div className="h-px flex-1 bg-sage/10" />
            </div>

            {!isEmailLogin ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  variant="outline"
                  className="h-14 rounded-full border-sage/20 bg-white hover:bg-sage/5 hover:text-sage transition-all"
                  onClick={() => handleSocialSignIn("google")}
                  disabled={!!isLoading}
                >
                  <Mail className="mr-3 h-5 w-5" />
                  {isLoading === "google" ? "Connecting..." : "Continue with Google"}
                </Button>
                <Button
                  variant="outline"
                  className="h-14 rounded-full border-sage/20 bg-white hover:bg-sage/5 hover:text-sage transition-all"
                  onClick={() => handleSocialSignIn("github")}
                  disabled={!!isLoading}
                >
                  <Github className="mr-3 h-5 w-5" />
                  {isLoading === "github" ? "Connecting..." : "Continue with GitHub"}
                </Button>
                <Button
                  variant="ghost"
                  className="sm:col-span-2 text-sage text-xs font-medium hover:bg-sage/5 rounded-full"
                  onClick={() => setIsEmailLogin(true)}
                >
                  Use email and password instead
                </Button>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-3">
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl border-sage/20 focus:border-sage bg-white/50"
                  />
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 rounded-xl border-sage/20 focus:border-sage bg-white/50"
                  />
                </div>
                <Button
                  className="w-full h-14 rounded-full bg-sage hover:bg-sage-dark text-cream font-medium"
                  onClick={handleEmailAuth}
                  disabled={!!isLoading || !email || !password}
                >
                  {isLoading === "email" ? "Processing..." : authMode === "signin" ? "Sign In" : "Create Account"}
                </Button>
                <div className="flex items-center justify-between px-2">
                  <button
                    onClick={() => setAuthMode(authMode === "signin" ? "signup" : "signin")}
                    className="text-xs text-sage hover:underline font-medium"
                  >
                    {authMode === "signin" ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                  </button>
                  <button
                    onClick={() => setIsEmailLogin(false)}
                    className="text-xs text-ink/40 hover:text-ink/60 font-medium"
                  >
                    Back to social sign-in
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-sage/5 p-5 text-sm font-light leading-relaxed text-ink/60 border border-sage/10 italic text-center">
            "We believe mental health support should be calm, clear, and built for trust."
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
