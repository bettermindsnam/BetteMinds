"use client";

import { useAppStore, type ViewId } from "@/stores/app-store";
import { Logo } from "./logo";
import { useRouter } from "next/navigation";
import {
  Home,
  Search,
  Calendar,
  User,
  ArrowLeft,
  MessageCircle,
  Phone,
  LogOut,
} from "lucide-react";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";
import { clearDemoSession } from "@/lib/demo-auth";

interface NavItem {
  id: ViewId;
  label: string;
  mobileLabel: string;
  icon: React.ElementType;
}

const clientNavItems: NavItem[] = [
  { id: "home", label: "Dashboard", mobileLabel: "Home", icon: Home },
  { id: "explore", label: "Find Care", mobileLabel: "Find", icon: Search },
  { id: "sessions", label: "My Care Plan", mobileLabel: "Care Plan", icon: Calendar },
  { id: "profile", label: "Account Settings", mobileLabel: "Settings", icon: User },
  { id: "support", label: "Support", mobileLabel: "Support", icon: Phone },
];

export function ClientSidebar() {
  const { activeView, setActiveView, clientProfilePhoto, resetAppState } = useAppStore();
  const router = useRouter();

  const handleExit = () => {
    clearDemoSession();
    resetAppState();
    router.push("/onboarding");
  };

  return (
    <aside className="hidden md:flex w-64 lg:w-72 bg-white border-r border-sage/5 flex-col sticky top-0 h-screen z-50">
      {/* Logo */}
      <div className="p-8">
        <Logo size="md" theme="sage" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {clientNavItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-full transition-all duration-200 group ${
                isActive
                  ? "text-sage bg-sage/8"
                  : "text-ink/40 hover:bg-sage/5 hover:text-sage"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive ? "text-sage" : "opacity-60"}`}
                strokeWidth={1.5}
              />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Visual Divider */}
      <div className="mx-6 border-t border-sage/5" />

      {/* Emergency Support - WhatsApp */}
      <div className="px-6 mb-4">
        <a
          href={getEmergencyWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-full bg-green-50 text-green-700 hover:bg-green-100 transition-colors"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-xs font-medium">Emergency WhatsApp</span>
        </a>
      </div>

      {/* Switch Portal */}
      <div className="px-6 mb-2">
        <button
          onClick={handleExit}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-ink/30 hover:text-ink/50 hover:bg-sage/3 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Switch Portal</span>
        </button>
      </div>

      {/* Sign Out */}
      <div className="px-6 mb-2">
        <button
          onClick={handleExit}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-destructive/60 hover:text-destructive hover:bg-destructive/5 transition-colors"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </div>

      {/* User Profile */}
      <div className="p-6 border-t border-sage/5">
        <div className="flex items-center gap-4 p-3 bg-cream rounded-2xl">
          {clientProfilePhoto ? (
            <img
              src={clientProfilePhoto}
              alt="Client profile"
              className="w-10 h-10 rounded-full object-cover border border-sage/10"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-sage text-cream flex items-center justify-center font-display font-semibold">
              JD
            </div>
          )}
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

export function ClientMobileHeader() {
  const { clientProfilePhoto, setActiveView } = useAppStore();

  return (
    <header className="md:hidden sticky top-0 z-50 bg-cream/80 backdrop-blur-md px-6 pt-6 pb-4 flex justify-between items-center border-b border-sage/5">
      <Logo size="sm" theme="sage" />
      <div className="flex items-center gap-2">
        <a
          href={getEmergencyWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center"
        >
          <MessageCircle className="w-4 h-4 text-green-600" strokeWidth={1.5} />
        </a>
        <button
          onClick={() => setActiveView("profile")}
          className="w-9 h-9 rounded-full bg-white border border-sage/10 flex items-center justify-center overflow-hidden font-display text-xs text-sage font-bold"
        >
          {clientProfilePhoto ? (
            <img
              src={clientProfilePhoto}
              alt="Client profile"
              className="h-full w-full object-cover"
            />
          ) : (
            "JD"
          )}
        </button>
      </div>
    </header>
  );
}

export function ClientMobileTabBar() {
  const { activeView, setActiveView } = useAppStore();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-sage/5 z-50">
      <div className="flex justify-around items-center h-20 px-4 pb-2">
        {clientNavItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                isActive ? "text-sage" : "text-ink/20"
              }`}
            >
              <item.icon className="w-6 h-6" strokeWidth={1.5} />
              <span className="text-[9px] font-bold uppercase tracking-widest">
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
