"use client";

import { useAppStore, type ViewId } from "@/stores/app-store";
import {
  Home,
  Search,
  Calendar,
  User,
  Phone,
} from "lucide-react";

interface NavItem {
  id: ViewId;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: "home", label: "Dashboard", icon: Home },
  { id: "explore", label: "Explore Professionals", icon: Search },
  { id: "sessions", label: "My Schedule", icon: Calendar },
  { id: "profile", label: "Account Settings", icon: User },
];

export function Sidebar() {
  const { activeView, setActiveView } = useAppStore();

  return (
    <aside className="hidden md:flex w-64 lg:w-72 bg-white border-r border-sage/5 flex-col sticky top-0 h-screen z-50">
      {/* Logo */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-cream rounded-full" />
          </div>
          <span className="font-display font-semibold text-2xl tracking-tight text-sage">
            BetterMinds
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "text-sage bg-sage/8"
                  : "text-ink/40 hover:bg-sage/5 hover:text-sage"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive ? "text-sage" : "opacity-60"}`}
              />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Emergency Support */}
      <div className="px-6 mb-4">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-terra/5 text-terra hover:bg-terra/10 transition-colors">
          <Phone className="w-4 h-4" />
          <span className="text-xs font-medium">Emergency Support</span>
        </button>
      </div>

      {/* User Profile */}
      <div className="p-6 border-t border-sage/5">
        <div className="flex items-center gap-4 p-3 bg-cream rounded-xl">
          <div className="w-10 h-10 rounded-full bg-sage text-cream flex items-center justify-center font-display font-semibold">
            JD
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold truncate">John Doe</p>
            <p className="text-[9px] text-sage font-bold uppercase tracking-widest">
              Premium
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function MobileHeader() {
  const { setActiveView } = useAppStore();

  return (
    <header className="md:hidden sticky top-0 z-50 bg-cream/80 backdrop-blur-md px-6 pt-6 pb-4 flex justify-between items-center border-b border-sage/5">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-cream rounded-full" />
        </div>
        <span className="font-display font-semibold text-xl tracking-tight text-sage">
          BetterMinds
        </span>
      </div>
      <button
        onClick={() => setActiveView("profile")}
        className="w-9 h-9 rounded-full bg-white border border-sage/10 flex items-center justify-center overflow-hidden font-display text-xs text-sage font-bold"
      >
        JD
      </button>
    </header>
  );
}

export function MobileTabBar() {
  const { activeView, setActiveView } = useAppStore();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-sage/5 z-50">
      <div className="flex justify-around items-center h-20 px-4 pb-2">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                isActive ? "text-sage" : "text-ink/20"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[9px] font-bold uppercase tracking-widest">
                {item.id === "home"
                  ? "Home"
                  : item.id === "explore"
                    ? "Explore"
                    : item.id === "sessions"
                      ? "Sessions"
                      : "Profile"}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
