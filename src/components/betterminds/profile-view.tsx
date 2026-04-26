"use client";

import { useAppStore } from "@/stores/app-store";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Bell,
  Globe,
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronRight,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Award,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { clearDemoSession } from "@/lib/demo-auth";

interface SettingRowProps {
  icon: React.ElementType;
  label: string;
  description?: string;
  children: React.ReactNode;
}

function SettingRow({ icon: Icon, label, description, children }: SettingRowProps) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-sage/5 last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-sage/5 flex items-center justify-center">
          <Icon className="w-4 h-4 text-sage" strokeWidth={1.5} />
        </div>
        <div>
          <span className="text-sm font-medium">{label}</span>
          {description && (
            <p className="text-[10px] text-ink/40 font-light">{description}</p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

export function ProfileView() {
  const { anonymousMode, setAnonymousMode, dataSharing, setDataSharing, clientConcerns, clientLanguages, clientProfilePhoto, resetAppState } =
    useAppStore();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [sessionReminders, setSessionReminders] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const langLabelMap: Record<string, string> = {
    en: "English",
    os: "Oshiwambo",
    af: "Afrikaans",
    her: "Otjiherero",
    kav: "Rukavango",
    kw: "Rukwangali",
    loz: "Silozi",
    nam: "Damara/Nama",
    ts: "Setswana",
    de: "German",
  };

  const formatConcern = (c: string) => c.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      <div className="max-w-2xl">
        {/* Profile Header */}
        <div className="flex items-center gap-6 md:gap-8 mb-10">
          <div className="relative">
            {clientProfilePhoto ? (
              <img
                src={clientProfilePhoto}
                alt="Client profile"
                className="w-24 h-24 rounded-full object-cover border border-sage/10 shadow-sm"
              />
            ) : (
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center font-display text-3xl font-semibold text-sage border border-sage/10 shadow-sm">
                JD
              </div>
            )}
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-sage text-cream rounded-full flex items-center justify-center shadow-lg hover:bg-sage-dark transition-colors">
              <Camera className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
          <div>
            <h3 className="font-display text-3xl font-semibold">John Doe</h3>
            <p className="text-sm text-ink/40 font-light mt-1 flex items-center gap-2">
              <Award className="w-4 h-4 text-sage" strokeWidth={1.5} />
              Premium Member • Windhoek, Namibia
            </p>
            <div className="flex items-center gap-3 mt-3">
              <span className="bg-sage/10 text-sage text-[10px] font-bold uppercase px-3 py-1 rounded-full">
                Active
              </span>
              <span className="text-[10px] text-ink/30 font-light">
                Member since Jan 2025
              </span>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-2xl border border-sage/5 p-6 mb-4">
          <h4 className="font-display font-semibold mb-4 italic text-sage flex items-center gap-2">
            <User className="w-4 h-4" strokeWidth={1.5} />
            Personal Information
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-sage/5">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-ink/30" strokeWidth={1.5} />
                <span className="text-sm font-light">
                  {showEmail ? "john.doe@email.com" : "j••••@email.com"}
                </span>
              </div>
              <button
                onClick={() => setShowEmail(!showEmail)}
                className="text-ink/30 hover:text-sage transition-colors"
              >
                {showEmail ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-sage/5">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-ink/30" strokeWidth={1.5} />
                <span className="text-sm font-light">+264 ••••••89</span>
              </div>
              <button className="text-[10px] text-sage font-bold uppercase tracking-widest hover:underline">
                Edit
              </button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-ink/30" strokeWidth={1.5} />
                <span className="text-sm font-light">Windhoek, Namibia</span>
              </div>
              <button className="text-[10px] text-sage font-bold uppercase tracking-widest hover:underline">
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Your Preferences */}
        <div className="bg-white rounded-2xl border border-sage/5 p-6 mb-4">
          <h4 className="font-display font-semibold mb-4 italic text-sage flex items-center gap-2">
            <Heart className="w-4 h-4" strokeWidth={1.5} />
            Your Preferences
          </h4>
          
          {/* Concerns */}
          <div className="mb-4">
            <span className="text-[10px] uppercase tracking-widest font-bold text-ink/30 block mb-2">
              What matters most
            </span>
            <div className="flex flex-wrap gap-2">
              {clientConcerns.length > 0 ? (
                clientConcerns.map((concern) => (
                  <span key={concern} className="bg-sage/5 text-sage text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    {formatConcern(concern)}
                  </span>
                ))
              ) : (
                <span className="text-sm text-ink/30 font-light">No concerns selected</span>
              )}
            </div>
          </div>
          
          {/* Languages */}
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-ink/30 block mb-2">
              Languages
            </span>
            <div className="flex flex-wrap gap-2">
              {clientLanguages.length > 0 ? (
                clientLanguages.map((lang) => (
                  <span key={lang} className="bg-sage/5 text-sage text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Globe className="w-3 h-3" strokeWidth={1.5} />
                    {langLabelMap[lang] || lang}
                  </span>
                ))
              ) : (
                <span className="text-sm text-ink/30 font-light">No languages selected</span>
              )}
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-2xl border border-sage/5 p-6 mb-4">
          <h4 className="font-display font-semibold mb-4 italic text-sage flex items-center gap-2">
            <Shield className="w-4 h-4" strokeWidth={1.5} />
            Privacy Settings
          </h4>
          <SettingRow
            icon={EyeOff}
            label="Anonymous Profile Mode"
            description="Hide your real name from therapists"
          >
            <Switch
              checked={anonymousMode}
              onCheckedChange={setAnonymousMode}
            />
          </SettingRow>
          <SettingRow
            icon={Globe}
            label="Data Sharing (HPCNA only)"
            description="Share session data for regulatory compliance"
          >
            <Switch checked={dataSharing} onCheckedChange={setDataSharing} />
          </SettingRow>
          <SettingRow
            icon={Lock}
            label="End-to-End Encryption"
            description="All messages and sessions are encrypted"
          >
            <span className="text-[10px] font-bold text-sage uppercase tracking-widest">
              Always On
            </span>
          </SettingRow>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-2xl border border-sage/5 p-6 mb-4">
          <h4 className="font-display font-semibold mb-4 italic text-sage flex items-center gap-2">
            <Bell className="w-4 h-4" strokeWidth={1.5} />
            Notifications
          </h4>
          <SettingRow
            icon={Bell}
            label="Push Notifications"
            description="Receive session reminders and updates"
          >
            <Switch
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </SettingRow>
          <SettingRow
            icon={Clock}
            label="Session Reminders"
            description="30 minutes before each session"
          >
            <Switch
              checked={sessionReminders}
              onCheckedChange={setSessionReminders}
            />
          </SettingRow>
          <SettingRow
            icon={Mail}
            label="Marketing Emails"
            description="Tips, articles, and platform updates"
          >
            <Switch
              checked={marketingEmails}
              onCheckedChange={setMarketingEmails}
            />
          </SettingRow>
        </div>

        {/* Subscription & Billing */}
        <div className="bg-white rounded-2xl border border-sage/5 p-6 mb-4">
          <h4 className="font-display font-semibold mb-4 italic text-sage flex items-center gap-2">
            <CreditCard className="w-4 h-4" strokeWidth={1.5} />
            Subscription & Billing
          </h4>
          <div className="bg-sage/5 rounded-2xl p-5 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-sage">
                  Premium Plan
                </p>
                <p className="text-xs text-ink/40 font-light mt-0.5">
                  N$ 299/month • Renews May 25, 2026
                </p>
              </div>
              <span className="bg-sage text-cream text-[9px] font-bold uppercase px-3 py-1 rounded-full">
                Active
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm font-light">Payment Method</span>
            <span className="text-sm font-medium">•••• •••• •••• 4242</span>
          </div>
          <div className="flex gap-3 mt-3">
            <Button
              variant="ghost"
              className="text-[10px] uppercase tracking-widest font-bold text-ink/40 hover:text-sage"
            >
              Change Plan
            </Button>
            <Button
              variant="ghost"
              className="text-[10px] uppercase tracking-widest font-bold text-ink/40 hover:text-sage"
            >
              Update Payment
            </Button>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white rounded-2xl border border-sage/5 p-6 mb-4">
          <h4 className="font-display font-semibold mb-4 italic text-sage flex items-center gap-2">
            <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
            Support
          </h4>
          <button className="flex items-center justify-between w-full py-3 border-b border-sage/5 group">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-4 h-4 text-ink/30" strokeWidth={1.5} />
              <span className="text-sm font-light">Help Center</span>
            </div>
            <ChevronRight className="w-4 h-4 text-ink/20 group-hover:text-sage transition-colors" strokeWidth={1.5} />
          </button>
          <button className="flex items-center justify-between w-full py-3 border-b border-sage/5 group">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-ink/30" strokeWidth={1.5} />
              <span className="text-sm font-light">Report a Concern</span>
            </div>
            <ChevronRight className="w-4 h-4 text-ink/20 group-hover:text-sage transition-colors" strokeWidth={1.5} />
          </button>
          <button className="flex items-center justify-between w-full py-3 group">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-ink/30" strokeWidth={1.5} />
              <span className="text-sm font-light">Privacy Policy & Terms</span>
            </div>
            <ChevronRight className="w-4 h-4 text-ink/20 group-hover:text-sage transition-colors" strokeWidth={1.5} />
          </button>
        </div>

        {/* Sign Out */}
        <Button
          variant="ghost"
          onClick={() => {
            clearDemoSession();
            resetAppState();
            router.push("/onboarding");
          }}
          className="w-full text-destructive/60 hover:text-destructive hover:bg-destructive/5 py-4 text-sm font-medium gap-2 mt-2"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          Sign Out
        </Button>
      </div>
    </motion.div>
  );
}

// Need Clock icon for session reminders
function Clock(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
