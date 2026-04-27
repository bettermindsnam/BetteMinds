"use client";

import { useAppStore, type UserRole } from "@/stores/app-store";
import { Logo } from "./logo";
import { TerraUnderline } from "./typography";
import { useRouter } from "next/navigation";
import { getRolePath, setDemoSession } from "@/lib/demo-auth";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ShieldCheck,
  Upload,
  Lock,
  Heart,
  Eye,
  ArrowRight,
  Globe,
  Check,
  ArrowLeft,
  Building2,
  Wallet,
  FileText,
  CreditCard,
  Landmark,
  Activity,
  Camera,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { namibianBanks } from "./data";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

// ─── Step Counter ───
function StepCounter({ current, total, theme = "sage" }: { current: number; total: number; theme?: "sage" | "terra" | "ink" }) {
  const activeColor = theme === "terra" ? "bg-terra" : theme === "ink" ? "bg-ink" : "bg-sage";
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i < current ? `${activeColor} w-6` : "bg-ink/10 w-1.5"
            }`}
          />
        ))}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-ink/30">
        {current} of {total}
      </span>
    </div>
  );
}


// ─── Back Button ───
function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-ink/30 hover:text-ink/60 transition-colors group"
    >
      <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
      <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
    </button>
  );
}

// ─── Role Selection (Step 1) ───
function RoleSelection() {
  const { setActiveRole, setPhase, setOnboardingStep } = useAppStore();
  const router = useRouter();

  const { data: session } = authClient.useSession();
  const handleSelect = (role: UserRole) => {
    setActiveRole(role);
    if (!session) {
      setPhase("account-creation");
      setOnboardingStep(1); // Account creation is conceptually step 1.5/2
    } else {
      setPhase("onboarding");
      setOnboardingStep(2);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center max-w-md w-full text-center"
    >
      <h1 className="font-display text-4xl md:text-5xl font-semibold mb-6">
        How can we <br />
        <TerraUnderline>help?</TerraUnderline>
      </h1>
      <p className="text-ink/50 font-light mb-12">Select your path to continue.</p>

      <div className="space-y-4 w-full">
        <button
          onClick={() => handleSelect("client")}
          className="w-full bg-white border border-sage/10 p-6 rounded-2xl flex items-center justify-between hover:border-sage transition-all group"
        >
          <div className="text-left">
            <span className="text-xs font-bold text-sage uppercase tracking-widest flex items-center gap-2">
              <Heart className="w-3.5 h-3.5" strokeWidth={1.5} />
              I am a Client
            </span>
            <p className="text-sm font-light text-ink/40 mt-1">
              Seeking support and mental wellness.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-sage opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
        </button>

        <button
          onClick={() => handleSelect("therapist")}
          className="w-full bg-white border border-terra/10 p-6 rounded-2xl flex items-center justify-between hover:border-terra transition-all group"
        >
          <div className="text-left">
            <span className="text-xs font-bold text-terra uppercase tracking-widest flex items-center gap-2">
              <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
              I am a Therapist
            </span>
            <p className="text-sm font-light text-ink/40 mt-1">
              HPCNA registered professional.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-terra opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
        </button>

        <button
          onClick={() => handleSelect("superadmin")}
          className="w-full bg-white border border-ink/10 p-6 rounded-2xl flex items-center justify-between hover:border-ink transition-all group"
        >
          <div className="text-left">
            <span className="text-xs font-bold text-ink uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
              Administrator
            </span>
            <p className="text-sm font-light text-ink/40 mt-1">
              System oversight and financial verification.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-ink opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Account Creation (New Step) ───
function AccountCreation({ onComplete, role }: { onComplete: () => void; role: UserRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const themeColor = role === "therapist" ? "terra" : role === "superadmin" ? "ink" : "sage";

  const handleEmailSignUp = async () => {
    setLoading(true);
    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name,
      callbackURL: window.location.origin + "/onboarding",
    });

    setLoading(false);
    if (error) {
      toast.error(error.message || "Failed to create account");
    } else {
      toast.success("Account created successfully. Please verify your email.");
      onComplete();
    }
  };

  const handleSocialSignIn = async (provider: "google" | "github") => {
    await authClient.signIn.social({
      provider,
      callbackURL: window.location.origin + "/onboarding",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center max-w-md w-full text-center"
    >
      <h2 className="font-display text-4xl font-semibold mb-6">
        Create your <span className={`text-${themeColor}`}>account.</span>
      </h2>
      <p className="text-ink/50 font-light mb-8">Secure your space on BetterMinds.</p>

      <div className="w-full space-y-4 text-left">
        <div className="space-y-2">
          <label className={`text-[10px] uppercase tracking-widest font-bold text-${themeColor}`}>Full Name</label>
          <Input
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border-ink/10 h-12"
          />
        </div>
        <div className="space-y-2">
          <label className={`text-[10px] uppercase tracking-widest font-bold text-${themeColor}`}>Email Address</label>
          <Input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border-ink/10 h-12"
          />
        </div>
        <div className="space-y-2">
          <label className={`text-[10px] uppercase tracking-widest font-bold text-${themeColor}`}>Password</label>
          <Input
            type="password"
            placeholder="Min 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border-ink/10 h-12"
          />
        </div>

        <Button
          onClick={handleEmailSignUp}
          disabled={loading || !email || !password || !name}
          className={`w-full bg-${themeColor} hover:opacity-90 text-cream h-14 rounded-full font-medium mt-4`}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </Button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-ink/5" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-cream px-2 text-ink/30 font-bold tracking-widest">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => handleSocialSignIn("google")}
            className="rounded-xl border-ink/10 h-12 flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSocialSignIn("github")}
            className="rounded-xl border-ink/10 h-12 flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            GitHub
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════
// CLIENT ONBOARDING (5 Steps + Role Select = 6 total)
// Step 1: Role Select (shared)
// Step 2: "How can we help?" — Concern selection
// Step 3: Language preference
// Step 4: Optional profile picture
// Step 5: EFT Payment Instruction
// Step 6: Safety / NDPA 2020 → Ready
// ═══════════════════════════════════════════════
function ClientOnboarding() {
  const {
    onboardingStep, setOnboardingStep, setPhase, setOnboardingComplete,
    clientConcerns, setClientConcerns, clientLanguages, setClientLanguages,
    clientProfilePhoto, setClientProfilePhoto,
  } = useAppStore();
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>(clientConcerns);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(clientLanguages);
  const [clientPhotoPreview, setClientPhotoPreview] = useState<string | null>(clientProfilePhoto);

  const toggleConcern = (id: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const toggleLang = (id: string) => {
    setSelectedLangs((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  const concerns = [
    { id: "anxiety", label: "Anxiety" },
    { id: "depression", label: "Depression" },
    { id: "relationships", label: "Relationships" },
    { id: "grief", label: "Grief & Loss" },
    { id: "burnout", label: "Work Burnout" },
    { id: "personal-growth", label: "Personal Growth" },
    { id: "trauma", label: "Trauma" },
    { id: "self-esteem", label: "Self-Esteem" },
    { id: "addiction", label: "Addiction" },
    { id: "family-issues", label: "Family Issues" },
    { id: "academic-stress", label: "Academic Stress" },
    { id: "identity-sexuality", label: "Identity & Sexuality" },
    { id: "chronic-illness", label: "Chronic Illness Support" },
    { id: "ptsd", label: "PTSD" },
    { id: "anger-management", label: "Anger Management" },
    { id: "sleep-issues", label: "Sleep Issues" },
  ];

  const languages = [
    { id: "en", label: "English", greeting: "Welcome" },
    { id: "os", label: "Oshiwambo", greeting: "Oshili" },
    { id: "af", label: "Afrikaans", greeting: "Welkom" },
    { id: "her", label: "Otjiherero", greeting: "Tjike" },
    { id: "kav", label: "Rukavango", greeting: "Uzurumwe" },
    { id: "kw", label: "Rukwangali", greeting: "Murumbe" },
    { id: "loz", label: "Silozi", greeting: "Muhau" },
    { id: "nam", label: "Damara/Nama", greeting: "\u01C0G\u0101i" },
    { id: "ts", label: "Setswana", greeting: "O amogelesege" },
    { id: "de", label: "German", greeting: "Willkommen" },
  ];

  const handleBack = () => {
    if (onboardingStep > 2) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  const handleClientPhotoUpload = (file: File | null) => {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      setClientPhotoPreview(result);
      setClientProfilePhoto(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full flex flex-col items-center">
      <AnimatePresence mode="wait">
        {/* Step 2: Concern Selection */}
        {onboardingStep === 2 && (
          <motion.div
            key="client-2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              What <TerraUnderline>matters</TerraUnderline> most?
            </h2>
            <p className="text-ink/50 font-light mb-2">
              Select all that apply. You can change this later.
            </p>
            <div className="grid grid-cols-2 gap-3 w-full mt-6">
              {concerns.map((c) => (
                <button
                  key={c.id}
                  onClick={() => toggleConcern(c.id)}
                  className={`p-4 rounded-2xl border text-sm font-light transition-all ${
                    selectedConcerns.includes(c.id)
                      ? "bg-sage/10 border-sage/30 text-sage font-medium"
                      : "bg-white border-sage/10 text-ink/60 hover:border-sage/20"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <Button
              onClick={() => {
                setClientConcerns(selectedConcerns);
                setOnboardingStep(3);
              }}
              disabled={selectedConcerns.length === 0}
              className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium mt-8 disabled:opacity-40"
            >
              Continue
            </Button>
          </motion.div>
        )}

        {/* Step 3: Language Preference */}
        {onboardingStep === 3 && (
          <motion.div
            key="client-3"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              {languages.find((l) => l.id === (selectedLangs[0] || "en"))?.greeting || "Welcome"},{" "}
              <TerraUnderline>John.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-2">
              Select all languages you&apos;re comfortable with.
            </p>
            <div className="grid grid-cols-2 gap-4 w-full mt-6">
              {languages.map((l) => (
                <button
                  key={l.id}
                  onClick={() => toggleLang(l.id)}
                  className={`p-4 rounded-2xl border text-sm transition-all flex items-center gap-3 ${
                    selectedLangs.includes(l.id)
                      ? "bg-sage/10 border-sage/30 text-sage font-medium"
                      : "bg-white border-sage/10 text-ink/60 hover:border-sage/20 font-light"
                  }`}
                >
                  <Globe className="w-4 h-4 opacity-50" strokeWidth={1.5} />
                  {l.label}
                </button>
              ))}
            </div>
            <Button
              onClick={() => {
                setClientLanguages(selectedLangs);
                setOnboardingStep(4);
              }}
              disabled={selectedLangs.length === 0}
              className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium mt-8 disabled:opacity-40"
            >
              Continue
            </Button>
          </motion.div>
        )}

        {/* Step 4: Optional Profile Picture */}
        {onboardingStep === 4 && (
          <motion.div
            key="client-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mb-8">
              <Camera className="w-8 h-8 text-sage" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              Add a profile <TerraUnderline>picture?</TerraUnderline>
            </h2>
            <p className="text-ink/60 font-light leading-relaxed mb-8">
              This is optional. You can upload one now or do it later from your workspace.
            </p>

            <label className="w-full bg-white rounded-2xl border border-dashed border-sage/20 p-8 flex flex-col items-center gap-4 cursor-pointer hover:border-sage/35 transition-colors">
              {clientPhotoPreview ? (
                <img
                  src={clientPhotoPreview}
                  alt="Client profile preview"
                  className="w-28 h-28 rounded-full object-cover border border-sage/10"
                />
              ) : (
                <div className="w-28 h-28 rounded-full bg-sage/8 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-sage" strokeWidth={1.5} />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-sage">
                  {clientPhotoPreview ? "Change photo" : "Upload photo"}
                </p>
                <p className="text-[10px] text-ink/40 font-light mt-1">
                  JPG or PNG. Kept private inside BetterMinds.
                </p>
              </div>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={(event) =>
                  handleClientPhotoUpload(event.target.files?.[0] ?? null)
                }
              />
            </label>

            <div className="w-full flex flex-col gap-3 mt-8">
              <Button
                onClick={() => setOnboardingStep(5)}
                className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium"
              >
                Continue
              </Button>
              {!clientPhotoPreview && (
                <button
                  onClick={() => setOnboardingStep(5)}
                  className="text-[10px] uppercase tracking-widest font-bold text-ink/35 hover:text-sage transition-colors"
                >
                  Skip for now
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* Step 5: EFT Payment Instruction */}
        {onboardingStep === 5 && (
          <motion.div
            key="client-5"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-lg w-full text-center"
          >
            <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mb-8">
              <CreditCard className="w-8 h-8 text-sage" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              Paying for <TerraUnderline>sessions.</TerraUnderline>
            </h2>
            <p className="text-ink/60 font-light leading-relaxed mb-8">
              BetterMinds uses a simple, secure EFT process. No card fees, no gateways.
            </p>

            {/* EFT Steps Card */}
            <div className="w-full bg-white rounded-2xl border border-sage/5 p-6 text-left space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-sage/10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-sage">1</div>
                <div>
                  <p className="text-sm font-semibold">Book a session</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">You&apos;ll receive a unique Reference Number (e.g. gd-10293).</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-sage/10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-sage">2</div>
                <div>
                  <p className="text-sm font-semibold">Pay via EFT</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">Transfer to the BetterMinds Trust Account using your Reference Number.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-sage/10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-sage">3</div>
                <div>
                  <p className="text-sm font-semibold">Session confirmed</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">Once verified, your session is confirmed. Simple and safe.</p>
                </div>
              </div>
            </div>

            {/* Trust Account Info */}
            <div className="w-full bg-sage/5 rounded-2xl p-4 flex items-center gap-3 mb-6">
              <Landmark className="w-5 h-5 text-sage shrink-0" strokeWidth={1.5} />
              <div>
                <p className="text-xs font-semibold text-sage">BetterMinds Trust Account</p>
                <p className="text-[10px] text-ink/40 font-light">Bank Windhoek • All payments verified by Admin</p>
              </div>
            </div>

            <Button
              onClick={() => setOnboardingStep(6)}
              className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium"
            >
              I understand
            </Button>
          </motion.div>
        )}

        {/* Step 6: Safety / NDPA 2020 → Ready */}
        {onboardingStep === 6 && (
          <motion.div
            key="client-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-lg w-full text-center"
          >
            <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mb-8">
              <ShieldCheck className="w-8 h-8 text-sage" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              Honest <TerraUnderline>safety.</TerraUnderline>
            </h2>
            <p className="text-ink/60 font-light leading-relaxed mb-6 text-lg">
              Your data is protected under the{" "}
              <strong>Namibia Data Protection Act 2020</strong>. We don&apos;t sell
              your data, and your conversations remain between you and your
              professional.
            </p>
            <div className="w-full bg-white rounded-2xl border border-sage/5 p-6 text-left space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-sage shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">End-to-end encrypted sessions</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-sage shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">Anonymous mode available</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-sage shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">EFT payments — no card data stored</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-sage shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">Request data deletion at any time</span>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mb-6"
            >
              <Check className="w-10 h-10 text-sage" strokeWidth={1.5} />
            </motion.div>
            <h3 className="font-display text-2xl font-semibold mb-4">
              Your space is <TerraUnderline>ready.</TerraUnderline>
            </h3>
            <p className="text-ink/50 font-light mb-8">
              Take a deep breath. We&apos;re glad you&apos;re here.
            </p>
            <Button
              onClick={async () => {
                try {
                  const res = await fetch("/api/onboarding", {
                    method: "POST",
                    body: JSON.stringify({
                      role: "client",
                      metadata: {
                        concerns: selectedConcerns,
                        languages: selectedLangs,
                      },
                    }),
                  });
                  if (!res.ok) throw new Error("Failed to save profile");
                  setOnboardingComplete(true);
                  setPhase("portal");
                  router.push(getRolePath("client"));
                } catch (err) {
                  toast.error("Failed to complete onboarding. Please try again.");
                }
              }}
              className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium shadow-lg shadow-sage/10"
            >
              Go to Dashboard
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════
// THERAPIST ONBOARDING (8 Steps + Role Select = 8 total)
// Step 1: Role Select (shared)
// Step 2: HPCNA Credentials (number + specialty + title + rate)
// Step 3: HPCNA Certificate Upload
// Step 4: Portrait Upload
// Step 5: Language Selection
// Step 6: Payout Settings (Bank Details)
// Step 7: Review & Submit
// Step 8: Draft Mode "Under Review"
// ═══════════════════════════════════════════════
function TherapistOnboarding() {
  const {
    onboardingStep, setOnboardingStep, setPhase, setOnboardingComplete,
    therapistHpcna, setTherapistHpcna, therapistRate, setTherapistRate,
    therapistSpecialty, setTherapistSpecialty,
    therapistTitle, setTherapistTitle,
    therapistCertificate, setTherapistCertificate,
    therapistCertificateName, setTherapistCertificateName,
    therapistLanguages, setTherapistLanguages,
    therapistBankName, setTherapistBankName,
    therapistAccountNumber, setTherapistAccountNumber,
    therapistBranchCode, setTherapistBranchCode,
    therapistAccountHolder, setTherapistAccountHolder,
  } = useAppStore();
  const router = useRouter();
  const [hpcnaInput, setHpcnaInput] = useState(therapistHpcna);
  const [rateInput, setRateInput] = useState(therapistRate);
  const [specialtyInput, setSpecialtyInput] = useState(therapistSpecialty);
  const [titleInput, setTitleInput] = useState(therapistTitle);
  const [certificatePreview, setCertificatePreview] = useState<string | null>(therapistCertificate);
  const [certificateFileName, setCertificateFileName] = useState(therapistCertificateName);
  const [portraitPreview, setPortraitPreview] = useState<string | null>(null);
  const [bankInput, setBankInput] = useState(therapistBankName);
  const [accountInput, setAccountInput] = useState(therapistAccountNumber);
  const [branchInput, setBranchInput] = useState(therapistBranchCode);
  const [holderInput, setHolderInput] = useState(therapistAccountHolder);
  const [ndpaConsent, setNdpaConsent] = useState(false);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(therapistLanguages);

  const toggleLang = (id: string) => {
    setSelectedLangs((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  const therapistLanguageOptions = [
    { id: "en", label: "English" },
    { id: "os", label: "Oshiwambo" },
    { id: "af", label: "Afrikaans" },
    { id: "her", label: "Otjiherero" },
    { id: "kav", label: "Rukavango" },
    { id: "kw", label: "Rukwangali" },
    { id: "loz", label: "Silozi" },
    { id: "nam", label: "Damara/Nama" },
    { id: "ts", label: "Setswana" },
    { id: "de", label: "German" },
  ];

  const specialties = [
    "Clinical Psychology",
    "Trauma & Family Therapy",
    "Adolescent Psychology",
    "Grief & Loss Counseling",
    "Couples & Relationship Therapy",
    "Corporate Burnout",
    "Anxiety Management",
    "Addiction Counseling",
    "Neuropsychology",
    "Geriatric Psychology",
  ];

  const titles = ["Dr.", "Prof.", "Mr.", "Mrs.", "Ms."];

  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCertificatePreview(reader.result as string);
        setCertificateFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePortraitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPortraitPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <AnimatePresence mode="wait">
        {/* Step 2: HPCNA Credentials */}
        {onboardingStep === 2 && (
          <motion.div
            key="therapist-2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              Your <TerraUnderline>credentials.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-12 italic">
              We verify every professional to ensure the highest standard of care in
              Namibia.
            </p>
            <div className="w-full space-y-6 text-left">
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                  HPCNA Registration Number
                </label>
                <Input
                  type="text"
                  placeholder="e.g. PSY-2026-000"
                  value={hpcnaInput}
                  onChange={(e) => setHpcnaInput(e.target.value)}
                  className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                  Specialty
                </label>
                <select
                  value={specialtyInput}
                  onChange={(e) => setSpecialtyInput(e.target.value)}
                  className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light text-sm appearance-none cursor-pointer"
                >
                  <option value="">Select your specialty</option>
                  {specialties.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                  Title
                </label>
                <select
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light text-sm appearance-none cursor-pointer"
                >
                  <option value="">Select your title</option>
                  {titles.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                  Hourly Rate (N$)
                </label>
                <Input
                  type="text"
                  placeholder="e.g. 850"
                  value={rateInput}
                  onChange={(e) => setRateInput(e.target.value)}
                  className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light"
                />
              </div>
              <Button
                onClick={() => {
                  setTherapistHpcna(hpcnaInput);
                  setTherapistRate(rateInput);
                  setTherapistSpecialty(specialtyInput);
                  setTherapistTitle(titleInput);
                  setOnboardingStep(3);
                }}
                disabled={!hpcnaInput || !specialtyInput || !titleInput}
                className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium disabled:opacity-40"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: HPCNA Certificate Upload */}
        {onboardingStep === 3 && (
          <motion.div
            key="therapist-3"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              Upload your <TerraUnderline>certificate.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-10">
              We need your HPCNA registration certificate for verification. 
              All documents are encrypted and only visible to our Admin team.
            </p>

            {/* Upload area - card-style dropzone */}
            <label className="w-full cursor-pointer">
              <div className="w-full bg-white rounded-2xl border-2 border-dashed border-terra/20 p-8 text-center hover:border-terra/40 transition-colors">
                {certificatePreview ? (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-sage" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-semibold">{certificateFileName}</p>
                      <p className="text-xs text-ink/40 font-light">HPCNA Certificate • Uploaded</p>
                    </div>
                    <Check className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  </div>
                ) : (
                  <>
                    <Upload className="w-10 h-10 text-terra/30 mx-auto mb-4" strokeWidth={1.5} />
                    <p className="text-sm font-medium text-ink/60">Drag &amp; drop or click to upload</p>
                    <p className="text-xs text-ink/30 font-light mt-1">PDF, JPG, or PNG • Max 10MB</p>
                  </>
                )}
                <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleCertificateUpload} />
              </div>
            </label>

            {/* Security notice */}
            <div className="w-full bg-terra/5 rounded-2xl p-4 flex items-center gap-3 mt-6">
              <ShieldCheck className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
              <p className="text-xs text-terra/80 font-light leading-relaxed">
                Your certificate is encrypted end-to-end and only visible to our verification team. 
                Governed by the Namibia Data Protection Act 2020.
              </p>
            </div>

            <Button
              onClick={() => {
                setTherapistCertificate(certificatePreview);
                setTherapistCertificateName(certificateFileName);
                setOnboardingStep(4);
              }}
              disabled={!certificatePreview}
              className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium mt-6 disabled:opacity-40"
            >
              Continue
            </Button>
          </motion.div>
        )}

        {/* Step 4: Portrait Upload */}
        {onboardingStep === 4 && (
          <motion.div
            key="therapist-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              Be <TerraUnderline>yourself.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-10">
              Upload a portrait in natural light. We don&apos;t use stock
              photos—people connect with people.
            </p>
            <label className="cursor-pointer mb-8">
              <div className="w-32 h-32 border-2 border-dashed border-terra/20 rounded-full flex flex-col items-center justify-center gap-2 hover:bg-terra/5 transition-colors overflow-hidden">
                {portraitPreview ? (
                  <img
                    src={portraitPreview}
                    alt="Portrait preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-terra" strokeWidth={1.5} />
                    <span className="text-[10px] font-bold uppercase text-terra">
                      Upload
                    </span>
                  </>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePortraitUpload}
              />
            </label>
            <Button
              onClick={() => setOnboardingStep(5)}
              className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium"
            >
              Continue
            </Button>
          </motion.div>
        )}

        {/* Step 5: Language Selection */}
        {onboardingStep === 5 && (
          <motion.div
            key="therapist-5-lang"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              Your <TerraUnderline>languages.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-2">
              Select all languages you speak. This helps match you with clients across Namibia.
            </p>
            <div className="grid grid-cols-2 gap-4 w-full mt-6">
              {therapistLanguageOptions.map((l) => (
                <button
                  key={l.id}
                  onClick={() => toggleLang(l.id)}
                  className={`p-4 rounded-2xl border text-sm transition-all flex items-center gap-3 ${
                    selectedLangs.includes(l.id)
                      ? "bg-terra/10 border-terra/30 text-terra font-medium"
                      : "bg-white border-terra/10 text-ink/60 hover:border-terra/20 font-light"
                  }`}
                >
                  <Globe className="w-4 h-4 opacity-50" strokeWidth={1.5} />
                  {l.label}
                </button>
              ))}
            </div>
            <Button
              onClick={() => {
                setTherapistLanguages(selectedLangs);
                setOnboardingStep(6);
              }}
              disabled={selectedLangs.length === 0}
              className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium mt-8 disabled:opacity-40"
            >
              Continue
            </Button>
          </motion.div>
        )}

        {/* Step 6: Payout Settings (Bank Details) */}
        {onboardingStep === 6 && (
          <motion.div
            key="therapist-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <div className="w-16 h-16 bg-terra/10 rounded-full flex items-center justify-center mb-6">
              <Wallet className="w-8 h-8 text-terra" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-4">
              Claim your <TerraUnderline>earnings.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-10">
              Add your banking details so we can settle your weekly payouts. Your E-Office is free — we only deduct a small service fee from client payments.
            </p>
            <div className="w-full space-y-5 text-left">
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                  Bank Name
                </label>
                <select
                  value={bankInput}
                  onChange={(e) => setBankInput(e.target.value)}
                  className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light text-sm appearance-none cursor-pointer"
                >
                  <option value="">Select your bank</option>
                  {namibianBanks.map((bank) => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                  Account Holder Name
                </label>
                <Input
                  type="text"
                  placeholder="Name on the account"
                  value={holderInput}
                  onChange={(e) => setHolderInput(e.target.value)}
                  className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                    Account Number
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. 123456789"
                    value={accountInput}
                    onChange={(e) => setAccountInput(e.target.value)}
                    className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-terra mb-2 block">
                    Branch Code
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. 482172"
                    value={branchInput}
                    onChange={(e) => setBranchInput(e.target.value)}
                    className="w-full bg-white border border-terra/10 rounded p-4 h-14 focus:border-terra font-light"
                  />
                </div>
              </div>

              {/* Payout Cycle Info */}
              <div className="bg-terra/5 rounded-2xl p-4 flex items-center gap-3">
                <Building2 className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
                <p className="text-xs text-terra/80 font-light leading-relaxed">
                  Payouts are settled weekly. After each session, you &quot;claim&quot; your earnings from the dashboard.
                </p>
              </div>

              <Button
                onClick={() => {
                  setTherapistBankName(bankInput);
                  setTherapistAccountNumber(accountInput);
                  setTherapistBranchCode(branchInput);
                  setTherapistAccountHolder(holderInput);
                  setOnboardingStep(7);
                }}
                disabled={!bankInput || !accountInput}
                className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium disabled:opacity-40"
              >
                Save Payout Details
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 7: Review & Submit */}
        {onboardingStep === 7 && (
          <motion.div
            key="therapist-7"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              Review your <TerraUnderline>application.</TerraUnderline>
            </h2>

            {/* Summary card */}
            <div className="w-full bg-white rounded-2xl border border-terra/5 p-6 text-left space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">HPCNA Number</span>
                <span className="text-sm font-medium font-mono">{hpcnaInput}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Specialty</span>
                <span className="text-sm font-medium">{specialtyInput}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Title</span>
                <span className="text-sm font-medium">{titleInput}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Rate</span>
                <span className="text-sm font-medium">N$ {rateInput}/hour</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Certificate</span>
                <span className="text-sm font-medium flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-sage" strokeWidth={1.5} />
                  {certificateFileName}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Portrait</span>
                <span className="text-sm font-medium">{portraitPreview ? "Uploaded" : "Not uploaded"}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Languages</span>
                <span className="text-sm font-medium">{therapistLanguageOptions.filter((l) => selectedLangs.includes(l.id)).map((l) => l.label).join(", ")}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-terra/5">
                <span className="text-xs text-ink/40 font-light">Bank</span>
                <span className="text-sm font-medium">{bankInput}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-xs text-ink/40 font-light">Account</span>
                <span className="text-sm font-medium">••••{accountInput.slice(-4)}</span>
              </div>
            </div>

            {/* NDPA consent */}
            <div className="w-full flex items-start gap-3 mt-6">
              <input type="checkbox" className="mt-1 accent-terra" checked={ndpaConsent} onChange={(e) => setNdpaConsent(e.target.checked)} />
              <p className="text-xs text-ink/50 font-light leading-relaxed">
                I consent to BetterMinds verifying my HPCNA registration and processing my data 
                under the Namibia Data Protection Act 2020. I understand my certificate is only 
                visible to the verification team.
              </p>
            </div>

            <Button
              onClick={async () => {
                try {
                  const res = await fetch("/api/onboarding", {
                    method: "POST",
                    body: JSON.stringify({
                      role: "therapist",
                      metadata: {
                        hpcna: hpcnaInput,
                        specialty: specialtyInput,
                        title: titleInput,
                        rate: rateInput,
                        languages: selectedLangs,
                        bankName: bankInput,
                        accountNumber: accountInput,
                        branchCode: branchInput,
                        accountHolder: holderInput,
                      },
                    }),
                  });
                  if (!res.ok) throw new Error("Failed to submit");
                  setOnboardingStep(8);
                } catch (err) {
                  toast.error("Failed to submit application.");
                }
              }}
              disabled={!ndpaConsent}
              className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium mt-6 disabled:opacity-40"
            >
              Submit Application
            </Button>
          </motion.div>
        )}

        {/* Step 8: Draft Mode "Under Review" */}
        {onboardingStep === 8 && (
          <motion.div
            key="therapist-8"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <div className="bg-terra/10 text-terra px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
              <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
              Draft Under Review
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              Application <TerraUnderline>received.</TerraUnderline>
            </h2>
            <p className="text-ink/60 font-light leading-relaxed mb-8">
              Our Admin team will verify your HPCNA status and certificate. You can expect a
              confirmation within 48 hours.
            </p>

            {/* What happens next */}
            <div className="w-full bg-white rounded-2xl border border-terra/5 p-6 text-left space-y-3 mb-8">
              <p className="text-[10px] uppercase tracking-widest font-bold text-ink/30 mb-2">What happens next</p>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-terra/10 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold text-terra">1</div>
                <p className="text-sm font-light">HPCNA certificate and license cross-referenced with the official registry.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-terra/10 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold text-terra">2</div>
                <p className="text-sm font-light">Profile activated and visible to clients across Namibia.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-terra/10 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold text-terra">3</div>
                <p className="text-sm font-light">Start receiving sessions and claiming weekly payouts.</p>
              </div>
            </div>

            <Button
              onClick={() => {
                setOnboardingComplete(true);
                setPhase("portal");
                router.push(getRolePath("therapist"));
              }}
              className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium"
            >
              Enter Workspace
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════
// ADMIN ONBOARDING (5 Steps + Role Select = 5 total)
// Step 1: Role Select (shared)
// Step 2: Admin Access Code (verify admin identity)
// Step 3: System Overview (what they'll manage)
// Step 4: NDPA 2020 Compliance (data protection responsibilities)
// Step 5: Ready / Dashboard
// ═══════════════════════════════════════════════
function AdminOnboarding() {
  const { onboardingStep, setOnboardingStep, setPhase, setOnboardingComplete } = useAppStore();
  const router = useRouter();
  const [authKey, setAuthKey] = useState("");
  const [ndpaConsent, setNdpaConsent] = useState(false);

  const handleBack = () => {
    if (onboardingStep > 2) {
      setOnboardingStep(onboardingStep - 1);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      <AnimatePresence mode="wait">
        {/* Step 2: Admin Access Code */}
        {onboardingStep === 2 && (
          <motion.div
            key="admin-2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <div className="w-16 h-16 bg-ink/5 rounded-full flex items-center justify-center mb-8">
              <Lock className="w-8 h-8 text-ink/60" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              System <TerraUnderline>Entry.</TerraUnderline>
            </h2>
            <p className="text-ink/50 font-light mb-12">
              Secure access for BetterMinds operations. All activity is audited.
            </p>
            <div className="w-full space-y-4">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/30" strokeWidth={1.5} />
                <Input
                  type="password"
                  placeholder="System Authentication Key"
                  value={authKey}
                  onChange={(e) => setAuthKey(e.target.value)}
                  className="w-full bg-white border border-ink/10 rounded p-4 h-14 pl-12 focus:border-ink font-light"
                />
              </div>
              <Button
                onClick={() => setOnboardingStep(3)}
                disabled={!authKey}
                className="w-full bg-ink hover:bg-ink/80 text-cream py-4 rounded-full font-medium disabled:opacity-40"
              >
                Verify Identity
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: System Overview */}
        {onboardingStep === 3 && (
          <motion.div
            key="admin-3"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <div className="w-16 h-16 bg-ink/5 rounded-full flex items-center justify-center mb-8">
              <ShieldCheck className="w-8 h-8 text-ink" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              What you&apos;ll <TerraUnderline>manage.</TerraUnderline>
            </h2>
            <div className="w-full bg-white rounded-2xl border border-ink/5 p-6 text-left space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-sage/10 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-sage" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold">HPCNA Verification</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">Review and approve therapist licenses and certificates</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-terra/10 rounded-xl flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5 text-terra" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold">EFT Reconciliation</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">Match bank statements with client payments and verify transfers</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-ink/5 rounded-xl flex items-center justify-center shrink-0">
                  <Wallet className="w-5 h-5 text-ink" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Therapist Payouts</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">Settle weekly payouts to therapist bank accounts</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-ink/5 rounded-xl flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5 text-ink" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold">System Health</p>
                  <p className="text-xs text-ink/40 font-light mt-0.5">Monitor platform uptime, database status, and compliance</p>
                </div>
              </div>
            </div>
            <Button
              onClick={() => setOnboardingStep(4)}
              className="w-full bg-ink hover:bg-ink/80 text-cream py-4 rounded-full font-medium mt-8"
            >
              Continue
            </Button>
          </motion.div>
        )}

        {/* Step 4: NDPA 2020 Compliance */}
        {onboardingStep === 4 && (
          <motion.div
            key="admin-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-md w-full text-center"
          >
            <div className="w-16 h-16 bg-ink/5 rounded-full flex items-center justify-center mb-8">
              <Lock className="w-8 h-8 text-ink" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-4xl font-semibold mb-6">
              Data <TerraUnderline>responsibility.</TerraUnderline>
            </h2>
            <p className="text-ink/60 font-light leading-relaxed mb-6">
              As an administrator, you are a data processor under the{" "}
              <strong>Namibia Data Protection Act 2020</strong>. You handle sensitive health information.
            </p>
            <div className="w-full bg-white rounded-2xl border border-ink/5 p-6 text-left space-y-3 mb-8">
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-ink shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">All therapist data must be verified before activation</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-ink shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">Financial records must be reconciled weekly</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-ink shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">Client data requests must be processed within 30 days</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-ink shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-light">All actions are logged and auditable</span>
              </div>
            </div>
            <div className="w-full flex items-start gap-3 mb-6">
              <input type="checkbox" className="mt-1 accent-ink" checked={ndpaConsent} onChange={(e) => setNdpaConsent(e.target.checked)} />
              <p className="text-xs text-ink/50 font-light leading-relaxed">
                I acknowledge my responsibilities as a data processor under the Namibia Data Protection Act 2020.{" "}
                I will handle all personal and health data with the utmost confidentiality.
              </p>
            </div>
            <Button
              onClick={() => setOnboardingStep(5)}
              disabled={!ndpaConsent}
              className="w-full bg-ink hover:bg-ink/80 text-cream py-4 rounded-full font-medium disabled:opacity-40"
            >
              I Accept
            </Button>
          </motion.div>
        )}

        {/* Step 5: Ready / Dashboard */}
        {onboardingStep === 5 && (
          <motion.div
            key="admin-5"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center max-w-lg w-full text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-ink/5 rounded-full flex items-center justify-center mb-6"
            >
              <ShieldCheck className="w-10 h-10 text-ink" strokeWidth={1.5} />
            </motion.div>
            <h3 className="font-display text-2xl font-semibold mb-4">
              Console <TerraUnderline>ready.</TerraUnderline>
            </h3>
            <p className="text-ink/60 font-light leading-relaxed mb-4">
              You now have full administrative access to the BetterMinds platform.
              Verify therapists, reconcile payments, and ensure NDPA 2020 compliance across the system.
            </p>

            {/* Status Cards */}
            <div className="w-full space-y-4 mb-8 mt-4">
              {/* Verification Queue */}
              <div className="bg-white rounded-2xl border border-ink/5 p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-terra/10 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-terra" strokeWidth={1.5} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold">2 therapists awaiting license verification</p>
                  <p className="text-[10px] text-ink/40 font-light">HPCNA cross-reference pending</p>
                </div>
                <span className="bg-terra/10 text-terra text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">2</span>
              </div>

              {/* EFT Reconciliation */}
              <div className="bg-white rounded-2xl border border-ink/5 p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-sage/10 rounded-xl flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5 text-sage" strokeWidth={1.5} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold">3 EFT payments pending verification</p>
                  <p className="text-[10px] text-ink/40 font-light">Bank statements need matching</p>
                </div>
                <span className="bg-sage/10 text-sage text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">3</span>
              </div>

              {/* System Health */}
              <div className="bg-white rounded-2xl border border-ink/5 p-5 flex items-center gap-4">
                <div className="w-10 h-10 bg-sage/10 rounded-xl flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5 text-sage" strokeWidth={1.5} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold">All systems operational</p>
                  <p className="text-[10px] text-ink/40 font-light">NDPA 2020 compliant - Last check: 2 min ago</p>
                </div>
                <span className="bg-sage/10 text-sage text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">OK</span>
              </div>
            </div>

            <Button
              onClick={() => {
                setDemoSession("superadmin");
                setOnboardingComplete(true);
                setPhase("portal");
                router.push(getRolePath("superadmin"));
              }}
              className="w-full bg-ink hover:bg-ink/80 text-cream py-4 rounded-full font-medium shadow-lg shadow-ink/10"
            >
              Open Dashboard
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Onboarding Controller ───
export function OnboardingFlow() {
  const { activeRole, onboardingStep, setOnboardingStep, phase, setPhase } = useAppStore();
  const { data: session, isPending } = authClient.useSession();

  const totalSteps = activeRole === "superadmin" ? 6 : activeRole === "therapist" ? 9 : 7;

  useEffect(() => {
    if (!isPending && session && phase === "account-creation") {
      setPhase("onboarding");
      setOnboardingStep(2);
    }
  }, [session, isPending, phase, setPhase, setOnboardingStep]);

  const handleBack = () => {
    if (onboardingStep > 2) {
      setOnboardingStep(onboardingStep - 1);
    } else if (onboardingStep === 2) {
      setPhase("role-select");
    } else {
      setPhase("role-select");
    }
  };

  // Determine theme color based on role
  const themeColor = activeRole === "therapist" ? "terra" : activeRole === "superadmin" ? "ink" : "sage";

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Logo size="lg" theme="sage" showWordmark={false} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Header */}
      <header className="p-6 md:p-10 flex justify-between items-center bg-cream/50 backdrop-blur-sm sticky top-0 z-50">
        <Logo size="sm" theme={themeColor} />
        <div className="flex items-center gap-6">
          {(phase === "onboarding" || phase === "account-creation") && (
            <>
              <BackButton onClick={handleBack} />
              <StepCounter current={onboardingStep - 1} total={totalSteps - 1} theme={themeColor as "sage" | "terra" | "ink"} />
            </>
          )}
        </div>
      </header>

      {/* Main Flow */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <AnimatePresence mode="wait">
          {phase === "role-select" && <RoleSelection key="role-select" />}
          {phase === "account-creation" && (
            <AccountCreation
              key="account-creation"
              role={activeRole}
              onComplete={() => {
                setPhase("onboarding");
                setOnboardingStep(2);
              }}
            />
          )}
          {phase === "onboarding" && activeRole === "client" && (
            <ClientOnboarding key="client-onboarding" />
          )}
          {phase === "onboarding" && activeRole === "therapist" && (
            <TherapistOnboarding key="therapist-onboarding" />
          )}
          {phase === "onboarding" && activeRole === "superadmin" && (
            <AdminOnboarding key="admin-onboarding" />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-10 text-center border-t border-sage/5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-ink/20">
          Copyright 2026 BetterMinds Namibia - Designed by GemsWeb Digital
        </p>
      </footer>
    </div>
  );
}


