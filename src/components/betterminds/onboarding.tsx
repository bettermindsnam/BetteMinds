"use client";

import { useAppStore, type UserRole } from "@/stores/app-store";
import { Logo } from "./logo";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ShieldCheck,
  Upload,
  Lock,
  Heart,
  Eye,
  User,
  ArrowRight,
  Globe,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

// ─── Step Counter ───
function StepCounter({ current, total }: { current: number; total: number }) {
  return (
    <div className="text-[10px] font-bold uppercase tracking-widest text-ink/30">
      Step {current} of {total}
    </div>
  );
}

// ─── Terra Underline ───
function TerraUnderline({ children }: { children: React.ReactNode }) {
  return <span className="terra-underline italic font-normal">{children}</span>;
}

// ─── Role Selection (Shared Step 1) ───
function RoleSelection() {
  const { setActiveRole, setPhase, setOnboardingStep } = useAppStore();

  const handleSelect = (role: UserRole) => {
    setActiveRole(role);
    setPhase("onboarding");
    setOnboardingStep(2);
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
              <Heart className="w-3.5 h-3.5" />
              I am a Client
            </span>
            <p className="text-sm font-light text-ink/40 mt-1">
              Seeking support and mental wellness.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-sage opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        <button
          onClick={() => handleSelect("therapist")}
          className="w-full bg-white border border-terra/10 p-6 rounded-2xl flex items-center justify-between hover:border-terra transition-all group"
        >
          <div className="text-left">
            <span className="text-xs font-bold text-terra uppercase tracking-widest flex items-center gap-2">
              <Eye className="w-3.5 h-3.5" />
              I am a Therapist
            </span>
            <p className="text-sm font-light text-ink/40 mt-1">
              HPCNA registered professional.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-terra opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        <button
          onClick={() => handleSelect("superadmin")}
          className="w-full bg-white border border-ink/10 p-6 rounded-2xl flex items-center justify-between hover:border-ink transition-all group"
        >
          <div className="text-left">
            <span className="text-xs font-bold text-ink uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Administrator
            </span>
            <p className="text-sm font-light text-ink/40 mt-1">
              System oversight and legal verification.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-ink opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Client Onboarding Steps ───
function ClientOnboarding() {
  const { onboardingStep, setOnboardingStep, setPhase, setOnboardingComplete, clientConcern, setClientConcern, clientLanguage, setClientLanguage } = useAppStore();
  const [selectedConcern, setSelectedConcern] = useState(clientConcern);
  const [selectedLang, setSelectedLang] = useState(clientLanguage);

  const concerns = [
    { id: "anxiety", label: "Anxiety" },
    { id: "relationships", label: "Relationships" },
    { id: "personal-growth", label: "Personal Growth" },
    { id: "grief", label: "Grief & Loss" },
    { id: "burnout", label: "Work Burnout" },
    { id: "depression", label: "Depression" },
  ];

  const languages = [
    { id: "en", label: "English" },
    { id: "os", label: "Oshiwambo" },
    { id: "af", label: "Afrikaans" },
    { id: "her", label: "Otjiherero" },
  ];

  const steps: Record<number, React.ReactNode> = {
    2: (
      <motion.div
        key="client-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full text-center"
      >
        <h2 className="font-display text-4xl font-semibold mb-6">
          How can we <TerraUnderline>help?</TerraUnderline>
        </h2>
        <p className="text-ink/50 font-light mb-10">
          Choose what matters most right now. You can change this later.
        </p>
        <div className="grid grid-cols-2 gap-3 w-full">
          {concerns.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedConcern(c.id)}
              className={`p-4 rounded-2xl border text-sm font-light transition-all ${
                selectedConcern === c.id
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
            setClientConcern(selectedConcern);
            setOnboardingStep(3);
          }}
          disabled={!selectedConcern}
          className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium mt-8 disabled:opacity-40"
        >
          Continue
        </Button>
      </motion.div>
    ),
    3: (
      <motion.div
        key="client-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full text-center"
      >
        <h2 className="font-display text-4xl font-semibold mb-6">
          Mwa lala po, <br />
          <TerraUnderline>John.</TerraUnderline>
        </h2>
        <p className="text-ink/50 font-light mb-10">
          In which language would you prefer to express yourself?
        </p>
        <div className="grid grid-cols-2 gap-4 w-full">
          {languages.map((l) => (
            <button
              key={l.id}
              onClick={() => setSelectedLang(l.id)}
              className={`p-4 rounded-2xl border text-sm transition-all flex items-center gap-3 ${
                selectedLang === l.id
                  ? "bg-sage/10 border-sage/30 text-sage font-medium"
                  : "bg-white border-sage/10 text-ink/60 hover:border-sage/20 font-light"
              }`}
            >
              <Globe className="w-4 h-4 opacity-50" />
              {l.label}
            </button>
          ))}
        </div>
        <Button
          onClick={() => {
            setClientLanguage(selectedLang);
            setOnboardingStep(4);
          }}
          disabled={!selectedLang}
          className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium mt-8 disabled:opacity-40"
        >
          Continue
        </Button>
      </motion.div>
    ),
    4: (
      <motion.div
        key="client-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-lg w-full text-center"
      >
        <div className="w-16 h-16 bg-sage/10 rounded-full flex items-center justify-center mb-8">
          <ShieldCheck className="w-8 h-8 text-sage" />
        </div>
        <h2 className="font-display text-4xl font-semibold mb-6">
          Honest <TerraUnderline>safety.</TerraUnderline>
        </h2>
        <p className="text-ink/60 font-light leading-relaxed mb-10 text-lg">
          Your data is protected under the{" "}
          <strong>Namibia Data Protection Act 2020</strong>. We don&apos;t sell
          your data, and your conversations remain between you and your
          professional.
        </p>
        <Button
          onClick={() => {
            setOnboardingStep(5);
          }}
          className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium shadow-lg shadow-sage/10"
        >
          I understand
        </Button>
      </motion.div>
    ),
    5: (
      <motion.div
        key="client-final"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mb-8"
        >
          <Check className="w-10 h-10 text-sage" />
        </motion.div>
        <h2 className="font-display text-4xl font-semibold mb-6">
          Your space is <TerraUnderline>ready.</TerraUnderline>
        </h2>
        <p className="text-ink/50 font-light mb-12">
          Take a deep breath. We&apos;re glad you&apos;re here.
        </p>
        <Button
          onClick={() => {
            setOnboardingComplete(true);
            setPhase("portal");
          }}
          className="w-full bg-sage hover:bg-sage-dark text-cream py-4 rounded-full font-medium"
        >
          Go to Dashboard
        </Button>
      </motion.div>
    ),
  };

  return (
    <AnimatePresence mode="wait">
      {steps[onboardingStep] || steps[2]}
    </AnimatePresence>
  );
}

// ─── Therapist Onboarding Steps ───
function TherapistOnboarding() {
  const { onboardingStep, setOnboardingStep, setPhase, setOnboardingComplete, therapistHpcna, setTherapistHpcna, therapistRate, setTherapistRate } = useAppStore();
  const [hpcnaInput, setHpcnaInput] = useState(therapistHpcna);
  const [rateInput, setRateInput] = useState(therapistRate);
  const [portraitPreview, setPortraitPreview] = useState<string | null>(null);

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

  const steps: Record<number, React.ReactNode> = {
    2: (
      <motion.div
        key="therapist-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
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
              className="w-full bg-white border border-terra/10 rounded-xl p-4 h-14 focus:border-terra font-light"
            />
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
              className="w-full bg-white border border-terra/10 rounded-xl p-4 h-14 focus:border-terra font-light"
            />
          </div>
          <Button
            onClick={() => {
              setTherapistHpcna(hpcnaInput);
              setTherapistRate(rateInput);
              setOnboardingStep(3);
            }}
            disabled={!hpcnaInput}
            className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium disabled:opacity-40"
          >
            Continue
          </Button>
        </div>
      </motion.div>
    ),
    3: (
      <motion.div
        key="therapist-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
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
                <Upload className="w-6 h-6 text-terra" />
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
          onClick={() => setOnboardingStep(4)}
          className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium"
        >
          Submit for Review
        </Button>
      </motion.div>
    ),
    4: (
      <motion.div
        key="therapist-final"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full text-center"
      >
        <div className="bg-terra/10 text-terra px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
          Draft Under Review
        </div>
        <h2 className="font-display text-4xl font-semibold mb-6">
          Application <TerraUnderline>received.</TerraUnderline>
        </h2>
        <p className="text-ink/60 font-light leading-relaxed mb-10">
          Our Admin team will verify your HPCNA status. You can expect a
          confirmation within 48 hours.
        </p>
        <Button
          onClick={() => {
            setOnboardingComplete(true);
            setPhase("portal");
          }}
          className="w-full bg-terra hover:bg-terra-dark text-cream py-4 rounded-full font-medium"
        >
          Enter Workspace
        </Button>
      </motion.div>
    ),
  };

  return (
    <AnimatePresence mode="wait">
      {steps[onboardingStep] || steps[2]}
    </AnimatePresence>
  );
}

// ─── Admin Onboarding Steps ───
function AdminOnboarding() {
  const { onboardingStep, setOnboardingStep, setPhase, setOnboardingComplete } = useAppStore();
  const [authKey, setAuthKey] = useState("");

  const steps: Record<number, React.ReactNode> = {
    2: (
      <motion.div
        key="admin-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full text-center"
      >
        <h2 className="font-display text-4xl font-semibold mb-6">
          System <TerraUnderline>Entry.</TerraUnderline>
        </h2>
        <p className="text-ink/50 font-light mb-12 italic">
          Secure access for BetterMinds operations.
        </p>
        <div className="w-full space-y-4">
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/30" />
            <Input
              type="password"
              placeholder="System Authentication Key"
              value={authKey}
              onChange={(e) => setAuthKey(e.target.value)}
              className="w-full bg-white border border-ink/10 rounded-xl p-4 h-14 pl-12 focus:border-ink font-light"
            />
          </div>
          <Button
            onClick={() => setOnboardingStep(3)}
            disabled={!authKey}
            className="w-full bg-ink hover:bg-ink-light text-cream py-4 rounded-full font-medium disabled:opacity-40"
          >
            Verify Identity
          </Button>
        </div>
      </motion.div>
    ),
    3: (
      <motion.div
        key="admin-final"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full text-center"
      >
        <h2 className="font-display text-4xl font-semibold mb-6">
          Admin <TerraUnderline>Pulse.</TerraUnderline>
        </h2>
        <p className="text-ink/60 font-light mb-12">
          The system is healthy. 2 therapists are awaiting license verification.
        </p>
        <Button
          onClick={() => {
            setOnboardingComplete(true);
            setPhase("portal");
          }}
          className="w-full bg-ink hover:bg-ink-light text-cream py-4 rounded-full font-medium"
        >
          Open Dashboard
        </Button>
      </motion.div>
    ),
  };

  return (
    <AnimatePresence mode="wait">
      {steps[onboardingStep] || steps[2]}
    </AnimatePresence>
  );
}

// ─── Main Onboarding Controller ───
export function OnboardingFlow() {
  const { activeRole, onboardingStep, setOnboardingStep, phase, setPhase } = useAppStore();

  const totalSteps = activeRole === "superadmin" ? 3 : activeRole === "therapist" ? 4 : 5;

  const handleBack = () => {
    if (onboardingStep > 2) {
      setOnboardingStep(onboardingStep - 1);
    } else {
      setPhase("role-select");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Header */}
      <header className="p-6 md:p-10 flex justify-between items-center bg-cream/50 backdrop-blur-sm sticky top-0 z-50">
        <Logo size="sm" theme="sage" />
        {phase === "onboarding" && (
          <StepCounter current={onboardingStep} total={totalSteps} />
        )}
      </header>

      {/* Main Flow */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <AnimatePresence mode="wait">
          {phase === "role-select" && <RoleSelection key="role-select" />}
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
          © 2026 BetterMinds Namibia • Designed by GemsWeb Digital
        </p>
      </footer>
    </div>
  );
}
