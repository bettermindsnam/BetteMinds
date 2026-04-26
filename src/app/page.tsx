"use client";

import { useState } from "react";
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
import { Bell, MessageCircle } from "lucide-react";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";
import { ErrorBoundary } from "@/components/betterminds/error-boundary";

// ─── Notification Dropdown ───
function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const notifications = [
    { id: 1, title: "Session Confirmed", message: "Your session with Dr. S. Shikongo is confirmed for today at 14:00", time: "2h ago", read: false },
    { id: 2, title: "Payment Verified", message: "EFT payment BM-10291 has been verified", time: "1d ago", read: false },
    { id: 3, title: "Welcome to BetterMinds", message: "Your account is set up. Browse therapists to find your match.", time: "3d ago", read: true },
  ];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-sage/5 transition-colors"
      >
        <Bell className="w-4 h-4 text-ink/40" strokeWidth={1.5} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-terra text-cream text-[8px] font-bold rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="absolute right-0 top-12 w-80 bg-white rounded-2xl border border-sage/10 shadow-xl shadow-ink/5 z-50 overflow-hidden"
          >
            <div className="p-4 border-b border-sage/5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Notifications</span>
              {unreadCount > 0 && (
                <span className="bg-terra/10 text-terra text-[8px] font-bold uppercase px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`px-4 py-3 border-b border-sage/5 hover:bg-sage/[0.02] transition-colors cursor-pointer ${!notif.read ? "bg-sage/[0.03]" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    {!notif.read && (
                      <span className="w-1.5 h-1.5 rounded-full bg-terra mt-1.5 shrink-0" />
                    )}
                    <div className={notif.read ? "ml-3.5" : ""}>
                      <p className="text-xs font-semibold">{notif.title}</p>
                      <p className="text-[11px] text-ink/50 font-light mt-0.5 leading-relaxed">{notif.message}</p>
                      <p className="text-[9px] text-ink/25 font-light mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 text-center border-t border-sage/5">
              <button className="text-[10px] font-bold uppercase tracking-widest text-sage hover:underline">
                View All Notifications
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

// ─── Client Portal ───
function ClientPortal() {
  const { activeView } = useAppStore();

  return (
    <ErrorBoundary>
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
            <NotificationDropdown />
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
    </ErrorBoundary>
  );
}

// ─── Main Page ───
export default function Home() {
  return (
    <ErrorBoundary>
      <HomeContent />
    </ErrorBoundary>
  );
}

function HomeContent() {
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
