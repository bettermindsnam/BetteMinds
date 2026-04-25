"use client";

import { useAppStore } from "@/stores/app-store";
import { OnboardingFlow } from "@/components/betterminds/onboarding";
import { ClientSidebar, ClientMobileHeader, ClientMobileTabBar } from "@/components/betterminds/sidebar";
import { HomeView } from "@/components/betterminds/home-view";
import { ExploreView } from "@/components/betterminds/explore-view";
import { SessionsView } from "@/components/betterminds/sessions-view";
import { ProfileView } from "@/components/betterminds/profile-view";
import { EmergencyView } from "@/components/betterminds/emergency-view";
import TherapistPortal from "@/components/betterminds/therapist-portal";
import AdminPortal from "@/components/betterminds/admin-portal";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";

// ─── Client Portal ───
function ClientPortal() {
  const { activeView } = useAppStore();

  return (
    <div data-theme="client" className="flex min-h-screen flex-col md:flex-row">
      <ClientSidebar />
      <ClientMobileHeader />
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Desktop Top Bar */}
        <div className="hidden md:flex h-20 items-center justify-between px-12 sticky top-0 z-40 bg-cream/60 backdrop-blur-md">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/30">
            Windhoek, Namibia •{" "}
            <span className="text-sage">HPCNA Verified</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-ink/40 font-light">
              {new Date().toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <div className="w-px h-4 bg-ink/10" />
            <a
              href={getEmergencyWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage font-medium text-xs flex items-center gap-1.5 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Emergency Support
            </a>
          </div>
        </div>

        <div className="flex-1 px-6 md:px-12 py-8 max-w-6xl mx-auto w-full pb-32 md:pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {activeView === "home" && <HomeView />}
              {activeView === "explore" && <ExploreView />}
              {activeView === "sessions" && <SessionsView />}
              {activeView === "profile" && <ProfileView />}
              {activeView === "support" && <EmergencyView />}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="hidden md:flex items-center justify-between px-12 py-8 border-t border-sage/5 mt-auto">
          <p className="text-[10px] uppercase tracking-widest font-bold text-ink/20">
            © 2026 BetterMinds Namibia • Designed by GemsWeb Digital
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-ink/30">
            <a href="#" className="hover:text-sage transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-sage transition-colors">
              Terms of Service
            </a>
          </div>
        </footer>
      </main>
      <ClientMobileTabBar />
    </div>
  );
}

// ─── Main Page ───
export default function Home() {
  const { phase, onboardingComplete } = useAppStore();

  // Show onboarding if not complete
  if (!onboardingComplete) {
    return <OnboardingFlow />;
  }

  // Show portal based on phase
  if (phase === "portal" || onboardingComplete) {
    const { activeRole } = useAppStore.getState();

    if (activeRole === "client") {
      return <ClientPortal />;
    }
    if (activeRole === "therapist") {
      return <TherapistPortal />;
    }
    if (activeRole === "superadmin") {
      return <AdminPortal />;
    }
  }

  // Fallback to onboarding
  return <OnboardingFlow />;
}
