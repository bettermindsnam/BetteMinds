"use client";

import { useAppStore } from "@/stores/app-store";
import { Sidebar, MobileHeader, MobileTabBar } from "@/components/betterminds/sidebar";
import { HomeView } from "@/components/betterminds/home-view";
import { ExploreView } from "@/components/betterminds/explore-view";
import { SessionsView } from "@/components/betterminds/sessions-view";
import { ProfileView } from "@/components/betterminds/profile-view";
import { AnimatePresence, motion } from "framer-motion";

function ViewRenderer() {
  const { activeView } = useAppStore();

  return (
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
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Sidebar (Desktop Only) */}
      <Sidebar />

      {/* Mobile Header */}
      <MobileHeader />

      {/* Content Area */}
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
            <button className="text-sage font-medium text-xs hover:underline">
              Emergency Support
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-6 md:px-12 py-8 max-w-6xl mx-auto w-full pb-32 md:pb-12">
          <ViewRenderer />
        </div>

        {/* Desktop Footer */}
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

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
