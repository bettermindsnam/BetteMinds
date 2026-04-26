"use client";

import { useAppStore, type ViewId } from "@/stores/app-store";
import { patients, sessions, transactions, type Patient } from "@/components/betterminds/data";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";
import { Logo } from "@/components/betterminds/logo";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  CalendarDays,
  FileText,
  ShieldCheck,
  Phone,
  Video,
  MapPin,
  Clock,
  ChevronRight,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  Circle,
  Plus,
  Send,
  ArrowRight,
  ArrowLeft,
  Award,
  MessageCircle,
  Star,
  Briefcase,
  Globe,
  Heart,
  Stethoscope,
  Wallet,
  Banknote,
  TrendingUp,
  Building2,
  Lock,
  LogOut,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useCallback } from "react";

// ─── Therapist Notification Bell ────────────────────────────
function TherapistNotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const notifications = [
    { id: 1, title: "New Patient Request", message: "Aina Nangolo requested a consultation", time: "1h ago", read: false },
    { id: 2, title: "Payout Settled", message: "N$ 808 settled to your Bank Windhoek account", time: "2d ago", read: false },
    { id: 3, title: "Session Completed", message: "Session with John Doe marked as complete", time: "3d ago", read: true },
  ];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="relative p-2 rounded-full hover:bg-terra/5 transition-colors">
        <Bell className="w-4 h-4 text-ink/40" strokeWidth={1.5} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-terra text-cream text-[8px] font-bold rounded-full flex items-center justify-center">{unreadCount}</span>
        )}
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="absolute right-0 top-12 w-80 bg-white rounded-2xl border border-terra/10 shadow-xl shadow-ink/5 z-50 overflow-hidden">
            <div className="p-4 border-b border-terra/5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Notifications</span>
              {unreadCount > 0 && <span className="bg-terra/10 text-terra text-[8px] font-bold uppercase px-2 py-0.5 rounded-full">{unreadCount} new</span>}
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.map((notif) => (
                <div key={notif.id} className={`px-4 py-3 border-b border-terra/5 hover:bg-terra/[0.02] transition-colors cursor-pointer ${!notif.read ? "bg-terra/[0.03]" : ""}`}>
                  <div className="flex items-start gap-2">
                    {!notif.read && <span className="w-1.5 h-1.5 rounded-full bg-terra mt-1.5 shrink-0" />}
                    <div className={notif.read ? "ml-3.5" : ""}>
                      <p className="text-xs font-semibold">{notif.title}</p>
                      <p className="text-[11px] text-ink/50 font-light mt-0.5 leading-relaxed">{notif.message}</p>
                      <p className="text-[9px] text-ink/25 font-light mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 text-center border-t border-terra/5">
              <button className="text-[10px] font-bold uppercase tracking-widest text-terra hover:underline">View All Notifications</button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

// ─── Constants ───────────────────────────────────────────────
const TERRA = "#a05f3c";

const navItems: { id: ViewId; label: string; icon: React.ElementType }[] = [
  { id: "patients", label: "Consulting List", icon: Users },
  { id: "schedule", label: "Schedule", icon: CalendarDays },
  { id: "notes", label: "Clinical Notes", icon: FileText },
  { id: "earnings", label: "Earnings", icon: Wallet },
  { id: "profile", label: "Verification", icon: ShieldCheck },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  active: { bg: "bg-sage/10", text: "text-sage", dot: "bg-sage" },
  new: { bg: "bg-terra/10", text: "text-terra", dot: "bg-terra" },
  paused: { bg: "bg-ink/5", text: "text-ink/40", dot: "bg-ink/30" },
  confirmed: { bg: "bg-sage/10", text: "text-sage", dot: "bg-sage" },
  pending: { bg: "bg-terra/10", text: "text-terra", dot: "bg-terra" },
  completed: { bg: "bg-ink/5", text: "text-ink/40", dot: "bg-ink/30" },
  cancelled: { bg: "bg-destructive/10", text: "text-destructive", dot: "bg-destructive" },
};

const modeIcons: Record<string, React.ElementType> = {
  "Video Call": Video,
  "In-Person": MapPin,
  "Phone Call": Phone,
};

// ─── Therapist Sidebar ───────────────────────────────────────
function TherapistSidebar() {
  const { therapistView, setTherapistView, setActiveRole } = useAppStore();

  return (
    <aside className="hidden md:flex w-64 lg:w-72 bg-white border-r border-terra/5 flex-col sticky top-0 h-screen z-50">
      {/* Logo */}
      <div className="p-8">
        <Logo size="md" theme="terra" />
        <p className="text-[8px] uppercase tracking-[0.2em] text-terra/50 font-bold mt-2 ml-[52px]">
          Therapist Workspace
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => {
          const isActive = therapistView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTherapistView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "text-terra bg-terra/8"
                  : "text-ink/40 hover:bg-terra/5 hover:text-terra"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive ? "text-terra" : "opacity-60"}`}
              />
              <span className="font-medium text-sm">{item.label}</span>
              {item.id === "patients" && (
                <span className="ml-auto bg-terra/10 text-terra text-[9px] font-bold px-2 py-0.5 rounded-full">
                  {patients.filter((p) => p.status === "new").length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Emergency WhatsApp */}
      <div className="px-6 mb-4">
        <a
          href={getEmergencyWhatsAppUrl("Therapist workspace")}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-terra/5 text-terra hover:bg-terra/10 transition-colors"
        >
          <Phone className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-xs font-medium">Emergency WhatsApp</span>
        </a>
      </div>

      {/* Switch Portal */}
      <div className="px-6 mb-2">
        <button
          onClick={() => {
            setActiveRole(null);
            useAppStore.getState().setPhase("role-select");
            useAppStore.getState().setOnboardingComplete(false);
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-ink/30 hover:text-terra hover:bg-terra/5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Switch Portal</span>
        </button>
      </div>

      {/* Sign Out */}
      <div className="px-6 mb-2">
        <button
          onClick={() => {
            setActiveRole(null);
            useAppStore.getState().setPhase("role-select");
            useAppStore.getState().setOnboardingComplete(false);
            useAppStore.getState().setTherapistView("patients");
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-destructive/60 hover:text-destructive hover:bg-terra/5 transition-colors"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </div>

      {/* Therapist Profile */}
      <div className="p-6 border-t border-terra/5">
        <div className="flex items-center gap-4 p-3 bg-cream rounded-xl">
          <div className="w-10 h-10 rounded-full bg-terra text-cream flex items-center justify-center font-display font-semibold">
            MK
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold truncate">Dr. Martha Kandjii</p>
            <p className="text-[9px] text-terra font-bold uppercase tracking-widest">
              HPCNA Verified
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─── Therapist Mobile Header ─────────────────────────────────
function TherapistMobileHeader() {
  const { setTherapistView, setActiveRole } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="md:hidden sticky top-0 z-50 bg-cream/80 backdrop-blur-md px-6 pt-6 pb-4 flex justify-between items-center border-b border-terra/5">
      <Logo size="sm" theme="terra" />
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-9 h-9 rounded-full bg-white border border-terra/10 flex items-center justify-center overflow-hidden font-display text-xs text-terra font-bold"
        >
          MK
        </button>
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute right-0 top-12 w-56 bg-white rounded-2xl border border-terra/10 shadow-xl shadow-ink/5 z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-terra/5">
                <p className="text-xs font-semibold">Dr. Martha Kandjii</p>
                <p className="text-[9px] text-terra font-bold uppercase tracking-widest mt-0.5">HPCNA Verified</p>
              </div>
              <div className="py-2">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setActiveRole(null);
                    useAppStore.getState().setPhase("role-select");
                    useAppStore.getState().setOnboardingComplete(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-ink/60 font-light hover:bg-terra/5 transition-colors flex items-center gap-3"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                  Switch Portal
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setActiveRole(null);
                    useAppStore.getState().setPhase("role-select");
                    useAppStore.getState().setOnboardingComplete(false);
                    useAppStore.getState().setTherapistView("patients");
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-destructive/60 font-light hover:bg-destructive/5 transition-colors flex items-center gap-3"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                  Sign Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </header>
  );
}

// ─── Therapist Mobile Tab Bar ────────────────────────────────
function TherapistMobileTabBar() {
  const { therapistView, setTherapistView } = useAppStore();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-terra/5 z-50">
      <div className="flex justify-around items-center h-20 px-4 pb-2">
        {navItems.map((item) => {
          const isActive = therapistView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTherapistView(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                isActive ? "text-terra" : "text-ink/20"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[9px] font-bold uppercase tracking-widest">
                {item.id === "patients"
                  ? "Patients"
                  : item.id === "schedule"
                    ? "Schedule"
                    : item.id === "notes"
                      ? "Notes"
                      : item.id === "earnings"
                        ? "Earn"
                        : "Profile"}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

// ─── Patient Card ────────────────────────────────────────────
function PatientCard({
  patient,
  isExpanded,
  onToggle,
}: {
  patient: Patient;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const status = statusConfig[patient.status];
  const isNew = patient.status === "new";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-2xl border overflow-hidden transition-all ${
        isNew ? "border-terra/20 shadow-sm shadow-terra/5" : "border-terra/5"
      }`}
    >
      {/* New Patient Banner */}
      {isNew && (
        <div className="bg-terra/5 px-6 py-2.5 flex items-center gap-2 border-b border-terra/10">
          <AlertCircle className="w-3.5 h-3.5 text-terra" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-terra">
            New patient request
          </span>
        </div>
      )}

      {/* Patient Row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-4 md:p-5 hover:bg-terra/[0.02] transition-colors text-left"
      >
        {/* Avatar */}
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-semibold text-sm shrink-0 ${
            isNew
              ? "bg-terra/10 text-terra border-2 border-terra/20"
              : "bg-cream text-terra border border-terra/10"
          }`}
        >
          {patient.initials}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold truncate">{patient.name}</p>
            <span className="text-[10px] text-ink/30 font-light">
              Age {patient.age}
            </span>
          </div>
          <p className="text-xs text-ink/50 font-light truncate mt-0.5">
            {patient.concern}
          </p>
        </div>

        {/* Status & Sessions */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] text-ink/40 font-light">
              {patient.sessionsCompleted} sessions
            </span>
            <span className="text-[10px] text-ink/30 font-light">
              Next: {patient.nextSession}
            </span>
          </div>
          <span
            className={`${status.bg} ${status.text} text-[9px] font-bold uppercase px-2.5 py-1 rounded-full flex items-center gap-1.5`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {patient.status}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-ink/20 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 border-t border-terra/5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
                    Last Session
                  </p>
                  <p className="text-sm font-light mt-1">{patient.lastSession}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
                    Next Session
                  </p>
                  <p className="text-sm font-light mt-1">{patient.nextSession}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
                    Sessions Done
                  </p>
                  <p className="text-sm font-light mt-1">{patient.sessionsCompleted}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
                    Status
                  </p>
                  <p className="text-sm font-medium mt-1 capitalize">{patient.status}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <Button
                  className="bg-terra hover:bg-terra-dark text-cream px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold"
                >
                  <Video className="w-3.5 h-3.5 mr-2" strokeWidth={1.5} />
                  Start Session
                </Button>
                <Button
                  variant="outline"
                  className="border-terra/10 text-terra hover:bg-terra/5 px-6 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-2" strokeWidth={1.5} />
                  Message
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Patients View ───────────────────────────────────────────
function PatientsView() {
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const newPatients = patients.filter((p) => p.status === "new");
  const activePatients = patients.filter((p) => p.status === "active");
  const pausedPatients = patients.filter((p) => p.status === "paused");

  const togglePatient = useCallback((id: string) => {
    setExpandedPatient((prev) => (prev === id ? null : id));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-terra italic">
            Consulting <span className="terra-underline">List</span>
          </h2>
          <p className="text-ink/50 mt-2 font-light text-sm">
            {patients.length} patients &middot; {newPatients.length} new requests
          </p>
        </div>
        <Button className="bg-terra hover:bg-terra-dark text-cream px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold gap-2 self-start md:self-auto">
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          Add Patient
        </Button>
      </div>

      {/* New Patient Requests */}
      {newPatients.length > 0 && (
        <div>
          <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2 text-terra">
            <AlertCircle className="w-5 h-5" strokeWidth={1.5} />
            New Patient Requests
          </h3>
          <div className="space-y-3">
            {newPatients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                isExpanded={expandedPatient === patient.id}
                onToggle={() => togglePatient(patient.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Active Patients */}
      {activePatients.length > 0 && (
        <div>
          <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-sage" strokeWidth={1.5} />
            Active Patients
          </h3>
          <div className="space-y-3">
            {activePatients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                isExpanded={expandedPatient === patient.id}
                onToggle={() => togglePatient(patient.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Paused Patients */}
      {pausedPatients.length > 0 && (
        <div>
          <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2 text-ink/40">
            <Circle className="w-5 h-5" strokeWidth={1.5} />
            Paused
          </h3>
          <div className="space-y-3">
            {pausedPatients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                isExpanded={expandedPatient === patient.id}
                onToggle={() => togglePatient(patient.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Trust Banner */}
      <div className="bg-terra/5 rounded-2xl p-6 border border-terra/5 flex flex-col md:flex-row gap-4 md:items-center">
        <ShieldCheck className="w-6 h-6 text-terra shrink-0" strokeWidth={1.5} />
        <p className="text-xs md:text-sm text-terra/80 leading-relaxed font-light">
          All patient data is governed by the <strong>Namibia Data Protection Act 2020</strong>.
          Sessions are end-to-end encrypted.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Schedule View ───────────────────────────────────────────
function ScheduleView() {
  const [claimedSessionIds, setClaimedSessionIds] = useState<Set<string>>(new Set());

  const todaySessions = sessions.filter(
    (s) => s.status === "confirmed" || s.status === "pending"
  );

  const completedSessions = sessions.filter((s) => s.status === "completed");

  const handleClaimPayout = useCallback((sessionId: string) => {
    setClaimedSessionIds((prev) => new Set(prev).add(sessionId));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-terra italic">
            Daily <span className="terra-underline">Schedule</span>
          </h2>
          <p className="text-ink/50 mt-2 font-light text-sm">
            {new Date().toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-auto">
          <span className="bg-sage/10 text-sage text-[10px] font-bold uppercase px-3 py-1.5 rounded-full">
            {todaySessions.length} Appointments
          </span>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-2xl border border-terra/5 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-terra/5">
          <h3 className="font-display text-lg font-semibold flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-terra" strokeWidth={1.5} />
            Today&apos;s Appointments
          </h3>
        </div>

        <div className="divide-y divide-terra/5">
          {todaySessions.map((session, i) => {
            const status = statusConfig[session.status];
            const ModeIcon = modeIcons[session.mode] || Video;
            const time = session.dateTime.includes(",")
              ? session.dateTime.split(",").pop()?.trim()
              : session.dateTime;
            const isConfirmed = session.status === "confirmed";

            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className="p-5 md:p-6"
              >
                <div className="flex items-start gap-4 md:gap-6">
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center shrink-0 pt-1">
                    <div
                      className={`w-3 h-3 rounded-full ${status.dot} ${
                        isConfirmed ? "ring-4 ring-sage/10" : "ring-4 ring-terra/10"
                      }`}
                    />
                    {i < todaySessions.length - 1 && (
                      <div className="w-px h-full bg-terra/10 mt-2 min-h-[40px]" />
                    )}
                  </div>

                  {/* Session Card */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center text-xs font-bold text-terra border border-terra/10 shrink-0">
                          {session.therapistInitials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">
                            {session.therapistName}
                          </p>
                          <p className="text-[10px] text-ink/40 font-light">
                            {session.specialty}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`${status.bg} ${status.text} text-[9px] font-bold uppercase px-2.5 py-1 rounded-full`}
                        >
                          {session.status}
                        </span>
                      </div>
                    </div>

                    {/* Session Meta */}
                    <div className="flex flex-wrap items-center gap-4 mt-4 py-3 px-4 bg-cream/30 rounded-xl">
                      <div className="flex items-center gap-2 text-xs text-ink/60 font-light">
                        <Clock className="w-3.5 h-3.5 text-terra/60" strokeWidth={1.5} />
                        {time}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-ink/60 font-light">
                        <ModeIcon className="w-3.5 h-3.5 text-terra/60" strokeWidth={1.5} />
                        {session.mode}
                      </div>
                    </div>

                    {/* CTA */}
                    {isConfirmed && (
                      <div className="mt-4">
                        {session.meetingLink ? (
                          <a
                            href={session.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-terra hover:bg-terra-dark text-cream px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold transition-colors"
                          >
                            <Video className="w-4 h-4" strokeWidth={1.5} />
                            Start Session
                          </a>
                        ) : (
                          <Button className="bg-terra hover:bg-terra-dark text-cream px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold gap-2">
                            <Video className="w-4 h-4" strokeWidth={1.5} />
                            Start Session
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {todaySessions.length === 0 && (
            <div className="p-12 text-center">
              <CalendarDays className="w-12 h-12 text-terra/20 mx-auto mb-4" strokeWidth={1.5} />
              <p className="font-display text-lg font-semibold text-ink/30">
                No appointments today
              </p>
              <p className="text-sm text-ink/20 font-light mt-1">
                Enjoy your free day or schedule a new session
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Completed Sessions */}
      {completedSessions.length > 0 && (
        <div className="bg-white rounded-2xl border border-terra/5 overflow-hidden">
          <div className="p-6 md:p-8 border-b border-terra/5 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-ink/40">
              Recently Completed
            </h3>
            <span className="bg-terra/5 text-terra text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">
              Claim Payouts
            </span>
          </div>
          <div className="divide-y divide-terra/5">
            {completedSessions.map((session) => {
              const isClaimed = claimedSessionIds.has(session.id);
              return (
                <div
                  key={session.id}
                  className={`p-5 md:p-6 ${isClaimed ? "opacity-50" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-cream/50 rounded-full flex items-center justify-center text-xs font-bold text-ink/30 border border-terra/5">
                      {session.therapistInitials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink/50">
                        {session.therapistName}
                      </p>
                      <p className="text-[10px] text-ink/30">
                        {session.dateTime} &middot; {session.mode}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {session.amount && (
                        <span className="text-sm font-semibold text-ink/50">
                          N$ {session.amount.toLocaleString()}
                        </span>
                      )}
                      {isClaimed ? (
                        <span className="bg-amber-50 text-amber-700 text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">
                          Claimed
                        </span>
                      ) : (
                        <Button
                          onClick={() => handleClaimPayout(session.id)}
                          className="bg-terra hover:bg-terra-dark text-cream px-4 py-2 rounded-full text-[9px] uppercase tracking-widest font-bold"
                        >
                          <Banknote className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
                          Claim
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Today", value: todaySessions.length.toString(), sub: "appointments" },
          { label: "This Week", value: "8", sub: "total sessions" },
          { label: "Completed", value: completedSessions.length.toString(), sub: "sessions" },
          { label: "Hours", value: "6.5", sub: "scheduled" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
            className="bg-white rounded-2xl p-4 border border-terra/5 text-center"
          >
            <p className="font-display text-2xl font-semibold text-terra">
              {stat.value}
            </p>
            <p className="text-[10px] uppercase tracking-widest font-bold text-ink/40 mt-1">
              {stat.label}
            </p>
            <p className="text-[9px] text-ink/30 font-light">{stat.sub}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Clinical Notes View ─────────────────────────────────────
function ClinicalNotesView() {
  const { clinicalNote, setClinicalNote } = useAppStore();
  const [selectedPatient, setSelectedPatient] = useState<string>(patients[0]?.id ?? "");
  const [noteSaved, setNoteSaved] = useState(false);
  const [recentNotes] = useState([
    {
      id: "n1",
      patientName: "John Doe",
      patientInitials: "JD",
      date: "Yesterday, 14:00",
      excerpt: "Session focused on anxiety management techniques. Patient reported decreased frequency of panic episodes...",
      type: "Progress Note",
    },
    {
      id: "n2",
      patientName: "Lisa Mumbua",
      patientInitials: "LM",
      date: "3 days ago, 09:00",
      excerpt: "Discussed self-esteem patterns originating from childhood. Explored cognitive restructuring...",
      type: "Session Note",
    },
    {
      id: "n3",
      patientName: "Berta Muinjo",
      patientInitials: "BM",
      date: "2 days ago, 11:00",
      excerpt: "Grief processing session. Patient working through loss of spouse. Showed improvement in emotional regulation...",
      type: "Progress Note",
    },
  ]);

  const handleSaveNote = useCallback(() => {
    if (!clinicalNote.trim()) return;
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 3000);
  }, [clinicalNote]);

  const selectedPatientData = patients.find((p) => p.id === selectedPatient);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-terra italic">
          Clinical <span className="terra-underline">Notes</span>
        </h2>
        <p className="text-ink/50 mt-2 font-light text-sm">
          Document session observations and treatment progress
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Note Editor */}
        <div className="lg:col-span-7 space-y-6">
          {/* Patient Selector */}
          <div className="bg-white rounded-2xl border border-terra/5 p-6">
            <h3 className="font-display text-sm font-semibold mb-3 flex items-center gap-2 text-ink/60">
              <Users className="w-4 h-4 text-terra" strokeWidth={1.5} />
              Select Patient
            </h3>
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger className="w-full bg-cream/30 border-terra/10 rounded-xl">
                <SelectValue placeholder="Choose a patient" />
              </SelectTrigger>
              <SelectContent>
                {patients.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          p.status === "active"
                            ? "bg-sage"
                            : p.status === "new"
                              ? "bg-terra"
                              : "bg-ink/20"
                        }`}
                      />
                      {p.name} &mdash; {p.concern}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Selected Patient Info */}
            {selectedPatientData && (
              <div className="mt-4 flex items-center gap-3 p-3 bg-terra/5 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-terra/10 text-terra flex items-center justify-center text-xs font-bold font-display">
                  {selectedPatientData.initials}
                </div>
                <div>
                  <p className="text-xs font-semibold">
                    {selectedPatientData.name}
                  </p>
                  <p className="text-[10px] text-ink/40 font-light">
                    {selectedPatientData.sessionsCompleted} sessions &middot;{" "}
                    {selectedPatientData.concern}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Note Editor */}
          <div className="bg-white rounded-2xl border border-terra/5 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-sm font-semibold flex items-center gap-2 text-ink/60">
                <FileText className="w-4 h-4 text-terra" strokeWidth={1.5} />
                Write Note
              </h3>
              <span className="text-[9px] uppercase tracking-widest font-bold text-ink/20">
                Encrypted
              </span>
            </div>

            <Textarea
              className="w-full bg-cream/20 border-terra/10 rounded-xl min-h-[200px] md:min-h-[280px] text-sm resize-none font-light focus:ring-terra/20 placeholder:text-ink/20"
              placeholder="Document observations, interventions, and treatment plan..."
              value={clinicalNote}
              onChange={(e) => setClinicalNote(e.target.value)}
            />

            <div className="flex items-center justify-between mt-4">
              <p className="text-[9px] text-ink/20 font-light">
                {clinicalNote.length} characters
              </p>
              <div className="flex items-center gap-3">
                {noteSaved && (
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] font-bold text-sage flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Clinical Note saved
                  </motion.span>
                )}
                <Button
                  onClick={handleSaveNote}
                  disabled={!clinicalNote.trim()}
                  className="bg-terra hover:bg-terra-dark text-cream px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold gap-2 disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Save Note
                </Button>
              </div>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="bg-terra/5 rounded-2xl p-4 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
            <p className="text-[11px] text-terra/70 font-light leading-relaxed">
              All clinical notes are encrypted at rest and in transit. Data governed by the{" "}
              <strong>Namibia Data Protection Act 2020</strong>.
            </p>
          </div>
        </div>

        {/* Right: Recent Notes */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-terra/5 p-6">
            <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-terra" strokeWidth={1.5} />
              Recent Notes
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentNotes.map((note, i) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.3 }}
                  className="p-4 bg-cream/30 rounded-xl hover:bg-cream/60 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-terra/10 text-terra flex items-center justify-center text-[10px] font-bold font-display shrink-0">
                      {note.patientInitials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold">{note.patientName}</p>
                        <span className="text-[8px] uppercase tracking-widest font-bold text-terra bg-terra/5 px-2 py-0.5 rounded-full">
                          {note.type}
                        </span>
                      </div>
                      <p className="text-[10px] text-ink/30 font-light mt-0.5">
                        {note.date}
                      </p>
                      <p className="text-xs text-ink/50 font-light mt-2 line-clamp-2 leading-relaxed">
                        {note.excerpt}
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-terra opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[9px] font-bold uppercase tracking-widest">
                          View
                        </span>
                        <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Earnings View ────────────────────────────────────────────
function EarningsView() {
  const [claimedIds, setClaimedIds] = useState<Set<string>>(new Set());

  // Calculate earnings summary
  const myTransactions = transactions.filter(
    (t) => t.therapistInitials === "MK"
  );

  const totalEarnings = myTransactions.reduce((sum, t) => sum + t.therapistPayout, 0);
  const pendingPayouts = myTransactions
    .filter((t) => t.payoutStatus === "claimed")
    .reduce((sum, t) => sum + t.therapistPayout, 0);
  const availableToClaim = myTransactions
    .filter((t) => t.payoutStatus === "unclaimed" && !claimedIds.has(t.id))
    .reduce((sum, t) => sum + t.therapistPayout, 0);
  const settledTotal = myTransactions
    .filter((t) => t.payoutStatus === "settled")
    .reduce((sum, t) => sum + t.therapistPayout, 0);

  const handleClaim = useCallback((id: string) => {
    setClaimedIds((prev) => new Set(prev).add(id));
  }, []);

  const payoutStatusConfig: Record<string, { bg: string; text: string; label: string }> = {
    unclaimed: { bg: "bg-terra/10", text: "text-terra", label: "Unclaimed" },
    claimed: { bg: "bg-amber-50", text: "text-amber-700", label: "Claimed" },
    settled: { bg: "bg-sage/10", text: "text-sage", label: "Settled" },
  };

  const eftStatusConfig: Record<string, { bg: string; text: string; label: string }> = {
    pending: { bg: "bg-terra/10", text: "text-terra", label: "EFT Pending" },
    verified: { bg: "bg-sage/10", text: "text-sage", label: "EFT Verified" },
    failed: { bg: "bg-destructive/10", text: "text-destructive", label: "EFT Failed" },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-terra italic">
          Earnings & <span className="terra-underline">Payouts</span>
        </h2>
        <p className="text-ink/50 mt-2 font-light text-sm">
          Track your session earnings and claim payouts
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-terra/5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-terra/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-terra" strokeWidth={1.5} />
            </div>
            <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
              This Month
            </p>
          </div>
          <p className="font-display text-3xl font-semibold text-terra">
            N$ {totalEarnings.toLocaleString()}
          </p>
          <p className="text-[10px] text-ink/30 font-light mt-1">
            Total earnings this month
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-terra/5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" strokeWidth={1.5} />
            </div>
            <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
              Pending
            </p>
          </div>
          <p className="font-display text-3xl font-semibold text-amber-700">
            N$ {pendingPayouts.toLocaleString()}
          </p>
          <p className="text-[10px] text-ink/30 font-light mt-1">
            Claimed, not yet settled
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-terra/5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center">
              <Banknote className="w-5 h-5 text-sage" strokeWidth={1.5} />
            </div>
            <p className="text-[9px] uppercase tracking-widest font-bold text-ink/30">
              Available
            </p>
          </div>
          <p className="font-display text-3xl font-semibold text-sage">
            N$ {availableToClaim.toLocaleString()}
          </p>
          <p className="text-[10px] text-ink/30 font-light mt-1">
            Ready to claim
          </p>
        </motion.div>
      </div>

      {/* Payout Schedule Info */}
      <div className="bg-terra/5 rounded-2xl p-6 border border-terra/5 flex flex-col md:flex-row gap-4 md:items-center">
        <Clock className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
        <div>
          <p className="text-sm font-medium text-terra">Weekly Payout Schedule</p>
          <p className="text-xs text-terra/70 font-light mt-1">
            Claims submitted by Friday 17:00 WAT are settled by the following Wednesday via EFT to your bank account.
          </p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl border border-terra/5 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-terra/5">
          <h3 className="font-display text-lg font-semibold flex items-center gap-2">
            <Wallet className="w-5 h-5 text-terra" strokeWidth={1.5} />
            Recent Transactions
          </h3>
        </div>

        <div className="divide-y divide-terra/5">
          {myTransactions.map((tx, i) => {
            const effectivePayoutStatus = claimedIds.has(tx.id) ? "claimed" : tx.payoutStatus;
            const payoutConf = payoutStatusConfig[effectivePayoutStatus];
            const eftConf = eftStatusConfig[tx.eftStatus];
            const isClaimable = tx.payoutStatus === "unclaimed" && !claimedIds.has(tx.id);

            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                className="p-5 md:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Avatar & Info */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-xs font-bold text-terra border border-terra/10 shrink-0">
                      {tx.therapistInitials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">
                        {tx.clientName}
                      </p>
                      <p className="text-[10px] text-ink/40 font-light">
                        Ref: {tx.referenceId} &middot; {tx.dateTime}
                      </p>
                    </div>
                  </div>

                  {/* Amount & Status */}
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <p className="text-sm font-semibold">
                        N$ {tx.therapistPayout.toLocaleString()}
                      </p>
                      <p className="text-[9px] text-ink/30 font-light">
                        Session N$ {tx.amount} &middot; Fee N$ {tx.serviceFee}
                      </p>
                    </div>

                    <span className={`${payoutConf.bg} ${payoutConf.text} text-[9px] font-bold uppercase px-2.5 py-1 rounded-full whitespace-nowrap`}>
                      {payoutConf.label}
                    </span>

                    {isClaimable && (
                      <Button
                        onClick={() => handleClaim(tx.id)}
                        className="bg-terra hover:bg-terra-dark text-cream px-4 py-2 rounded-full text-[9px] uppercase tracking-widest font-bold"
                      >
                        Claim
                      </Button>
                    )}
                  </div>
                </div>

                {/* EFT Status Row */}
                <div className="flex items-center gap-2 mt-3 pl-13">
                  <span className={`${eftConf.bg} ${eftConf.text} text-[8px] font-bold uppercase px-2 py-0.5 rounded-full`}>
                    {eftConf.label}
                  </span>
                  {effectivePayoutStatus === "claimed" && (
                    <span className="text-[9px] text-ink/30 font-light">
                      Settles next Wednesday
                    </span>
                  )}
                  {effectivePayoutStatus === "settled" && (
                    <span className="text-[9px] text-ink/30 font-light">
                      Deposited to Bank Windhoek ****4821
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Settled Summary */}
      <div className="bg-white rounded-2xl border border-terra/5 p-6">
        <h4 className="font-display font-semibold mb-3 italic text-terra flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
          Settled This Month
        </h4>
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink/50 font-light">
            Total settled to your bank account
          </p>
          <p className="font-display text-xl font-semibold text-sage">
            N$ {settledTotal.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-terra/5 rounded-2xl p-4 flex items-center gap-3">
        <ShieldCheck className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
        <p className="text-[11px] text-terra/70 font-light leading-relaxed">
          All financial data is encrypted and governed by the{" "}
          <strong>Namibia Data Protection Act 2020</strong>. Bank details are never shared with clients.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Verification / Profile View ─────────────────────────────
function TherapistVerificationView() {
  const {
    therapistHpcna, therapistSpecialty, therapistTitle, therapistRate,
    therapistLanguages, therapistBankName, therapistCertificateName
  } = useAppStore();
  
  const langLabelMap: Record<string, string> = {
    en: "English", os: "Oshiwambo", af: "Afrikaans", her: "Otjiherero",
    kav: "Rukavango", kw: "Rukwangali", loz: "Silozi", nam: "Damara/Nama",
    ts: "Setswana", de: "German",
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="space-y-8 max-w-2xl">
      <div>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-terra italic">
          Verification & <span className="terra-underline">Profile</span>
        </h2>
        <p className="text-ink/50 mt-2 font-light text-sm">
          Your HPCNA verification status and professional profile
        </p>
      </div>

      {/* Verification Status Card */}
      <div className="bg-white rounded-2xl border border-terra/5 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-terra text-cream flex items-center justify-center font-display font-semibold text-xl">
            MK
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">Dr. Martha Kandjii</h3>
            <p className="text-sm text-ink/40 font-light">{therapistSpecialty || "Clinical Psychology"} • Windhoek</p>
            <div className="flex items-center gap-2 mt-2">
              <CheckCircle2 className="w-4 h-4 text-sage" strokeWidth={1.5} />
              <span className="text-xs text-sage font-bold uppercase tracking-widest">HPCNA Verified</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-terra/5">
            <span className="text-xs text-ink/40 font-light">HPCNA Number</span>
            <span className="text-sm font-medium font-mono">{therapistHpcna || "HPCNA-PSY-2020-0087"}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-terra/5">
            <span className="text-xs text-ink/40 font-light">Title</span>
            <span className="text-sm font-medium">{therapistTitle || "Dr."}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-terra/5">
            <span className="text-xs text-ink/40 font-light">Specialty</span>
            <span className="text-sm font-medium">{therapistSpecialty || "Clinical Psychology"}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-terra/5">
            <span className="text-xs text-ink/40 font-light">Hourly Rate</span>
            <span className="text-sm font-medium text-terra italic">N$ {therapistRate || "850"}/hour</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-terra/5">
            <span className="text-xs text-ink/40 font-light">Certificate</span>
            <span className="text-sm font-medium flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-sage" strokeWidth={1.5} />
              {therapistCertificateName || "hpcna_certificate.pdf"}
            </span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-xs text-ink/40 font-light">Languages</span>
            <div className="flex flex-wrap gap-1.5 justify-end">
              {(therapistLanguages.length > 0 ? therapistLanguages : ["en", "af"]).map((lang) => (
                <span key={lang} className="bg-terra/5 text-terra text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                  {langLabelMap[lang] || lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Banking Details */}
      <div className="bg-white rounded-2xl border border-terra/5 p-6">
        <h4 className="font-display font-semibold mb-4 italic text-terra flex items-center gap-2">
          <Wallet className="w-4 h-4" strokeWidth={1.5} />
          Payout Details
        </h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-terra/5">
            <span className="text-xs text-ink/40 font-light">Bank</span>
            <span className="text-sm font-medium">{therapistBankName || "Bank Windhoek"}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-xs text-ink/40 font-light">Status</span>
            <span className="bg-sage/10 text-sage text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">Active</span>
          </div>
        </div>
      </div>

      {/* NDPA Notice */}
      <div className="bg-terra/5 rounded-2xl p-5 flex items-center gap-3 border border-terra/5">
        <Lock className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
        <p className="text-xs text-terra/80 font-light leading-relaxed">
          Your professional data is protected under the <strong>Namibia Data Protection Act 2020</strong>.
          Certificate and banking details are encrypted and only visible to the verification team.
        </p>
      </div>
    </motion.div>
  );
}

// ─── View Renderer ───────────────────────────────────────────
function TherapistViewRenderer() {
  const { therapistView } = useAppStore();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={therapistView}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {therapistView === "patients" && <PatientsView />}
        {therapistView === "schedule" && <ScheduleView />}
        {therapistView === "notes" && <ClinicalNotesView />}
        {therapistView === "earnings" && <EarningsView />}
        {therapistView === "profile" && <TherapistVerificationView />}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main Therapist Portal ───────────────────────────────────
function TherapistPortal() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row" data-theme="therapist">
      {/* Sidebar (Desktop Only) */}
      <TherapistSidebar />

      {/* Mobile Header */}
      <TherapistMobileHeader />

      {/* Content Area */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Desktop Top Bar */}
        <div className="hidden md:flex h-20 items-center justify-between px-12 sticky top-0 z-40 bg-cream/60 backdrop-blur-md">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/30">
            Windhoek, Namibia &middot;{" "}
            <span className="text-terra">HPCNA Verified</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-ink/40 font-light">
              {new Date().toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <TherapistNotificationBell />
            <div className="w-px h-4 bg-ink/10" />
            <a
              href={getEmergencyWhatsAppUrl("Top bar emergency")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terra font-medium text-xs hover:underline flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              Emergency Support
            </a>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-6 md:px-12 py-8 max-w-6xl mx-auto w-full pb-32 md:pb-12">
          <TherapistViewRenderer />
        </div>

        {/* Desktop Footer */}
        <footer className="hidden md:flex items-center justify-between px-12 py-8 border-t border-terra/5 mt-auto">
          <p className="text-[10px] uppercase tracking-widest font-bold text-ink/20">
            &copy; 2026 BetterMinds Namibia &middot; GemsWeb Digital
          </p>
          <div className="flex items-center gap-6">
            <p className="text-[9px] text-ink/20 font-light">
              Namibia Data Protection Act 2020
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-ink/30">
              <a href="#" className="hover:text-terra transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-terra transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Mobile Tab Bar */}
      <TherapistMobileTabBar />
    </div>
  );
}

export default TherapistPortal;
