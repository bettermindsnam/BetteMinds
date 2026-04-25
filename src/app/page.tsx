"use client";

import { useAppStore, type UserRole } from "@/stores/app-store";
import { ClientSidebar, ClientMobileHeader, ClientMobileTabBar } from "@/components/betterminds/sidebar";
import { HomeView } from "@/components/betterminds/home-view";
import { ExploreView } from "@/components/betterminds/explore-view";
import { SessionsView } from "@/components/betterminds/sessions-view";
import { ProfileView } from "@/components/betterminds/profile-view";
import TherapistPortal from "@/components/betterminds/therapist-portal";
import AdminPortal from "@/components/betterminds/admin-portal";
import { AnimatePresence, motion } from "framer-motion";
import { Shield, Heart, Eye, ArrowRight, MessageCircle, Lock } from "lucide-react";

// ─── Role Selection Landing ───
function RoleSelection() {
  const { setActiveRole } = useAppStore();

  const roles: {
    role: UserRole;
    title: string;
    subtitle: string;
    description: string;
    icon: React.ElementType;
    color: string;
    bgHover: string;
    borderColor: string;
    badge: string;
  }[] = [
    {
      role: "client",
      title: "Client",
      subtitle: "Sage Theme",
      description: "Safety & Calm. Easy access to care, appointments, and daily check-ins.",
      icon: Heart,
      color: "text-sage",
      bgHover: "hover:bg-sage/5",
      borderColor: "border-sage/10 hover:border-sage/30",
      badge: "Your space to heal",
    },
    {
      role: "therapist",
      title: "Therapist",
      subtitle: "Terra Theme",
      description: "Warmth & Focus. Patient management, clinical notes, and consulting tools.",
      icon: Eye,
      color: "text-terra",
      bgHover: "hover:bg-terra/5",
      borderColor: "border-terra/10 hover:border-terra/30",
      badge: "Your workspace",
    },
    {
      role: "superadmin",
      title: "Super Admin",
      subtitle: "Ink Theme",
      description: "Authority & Oversight. License verification, system health, and compliance.",
      icon: Shield,
      color: "text-ink",
      bgHover: "hover:bg-ink/5",
      borderColor: "border-ink/10 hover:border-ink/30",
      badge: "The engine room",
    },
  ];

  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-6">
          <div className="w-5 h-5 bg-cream rounded-full" />
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-sage tracking-tight">
          BetterMinds
        </h1>
        <p className="text-ink/40 mt-3 font-light text-lg">
          Mental Health Namibia
        </p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-ink/20 font-bold mt-2">
          Choose your portal to continue
        </p>
      </motion.div>

      {/* Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {roles.map((r, i) => (
          <motion.button
            key={r.role}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            onClick={() => setActiveRole(r.role)}
            className={`bg-white p-8 rounded-2xl border-2 ${r.borderColor} ${r.bgHover} transition-all text-left group flex flex-col justify-between min-h-[280px]`}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <r.icon className={`w-8 h-8 ${r.color}`} />
                <ArrowRight className={`w-5 h-5 ${r.color} opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all`} />
              </div>
              <h3 className={`font-display text-2xl font-semibold ${r.color}`}>
                {r.title}
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-ink/30 font-bold mt-1">
                {r.subtitle}
              </p>
              <p className="text-sm text-ink/50 font-light mt-4 leading-relaxed">
                {r.description}
              </p>
            </div>
            <div className="mt-6">
              <span className={`text-[9px] uppercase tracking-widest font-bold ${r.color} opacity-60`}>
                {r.badge}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Footer Legal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-16 text-center space-y-3"
      >
        <div className="flex items-center justify-center gap-2 text-ink/20">
          <Lock className="w-3 h-3" />
          <span className="text-[9px] uppercase tracking-widest font-bold">
            Data governed by the Namibia Data Protection Act 2020
          </span>
        </div>
        <p className="text-[10px] text-ink/15 font-bold uppercase tracking-widest">
          © 2026 BetterMinds Namibia • Cypmur Investments CC
        </p>
      </motion.div>
    </div>
  );
}

// ─── Client Portal Wrapper ───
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
              href="https://wa.me/264853411522?text=🆘%20*BetterMinds%20Emergency%20Support*%0A%0AI%20need%20immediate%20help."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sage font-medium text-xs flex items-center gap-1 hover:underline"
            >
              <MessageCircle className="w-3 h-3" />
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
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="hidden md:flex items-center justify-between px-12 py-8 border-t border-sage/5 mt-auto">
          <p className="text-[10px] uppercase tracking-widest font-bold text-ink/20">
            © 2026 BetterMinds Namibia • Cypmur Investments CC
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
  const { activeRole } = useAppStore();

  if (!activeRole) {
    return <RoleSelection />;
  }

  if (activeRole === "client") {
    return <ClientPortal />;
  }

  if (activeRole === "therapist") {
    return <TherapistPortal />;
  }

  if (activeRole === "superadmin") {
    return <AdminPortal />;
  }

  return null;
}
