"use client";

import { sessions } from "./data";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Calendar,
  Video,
  MapPin,
  Phone,
  Clock,
  MoreHorizontal,
  Plus,
  Filter,
  Wallet,
  Copy,
  Check,
  Building2,
  X,
  ExternalLink,
  MonitorPlay,
} from "lucide-react";
import { getVideoProviderLabel, isVideoCallMode } from "@/lib/video-call";
import { Button } from "@/components/ui/button";

const statusConfig = {
  confirmed: {
    bg: "bg-sage/10",
    text: "text-sage",
    label: "Confirmed",
  },
  pending: {
    bg: "bg-terra/10",
    text: "text-terra",
    label: "Pending",
  },
  completed: {
    bg: "bg-ink/5",
    text: "text-ink/40",
    label: "Completed",
  },
  cancelled: {
    bg: "bg-destructive/10",
    text: "text-destructive",
    label: "Cancelled",
  },
};

const modeIcons: Record<string, typeof Video> = {
  "Video Call": Video,
  "In-Person": MapPin,
  "Phone Call": Phone,
};

const paymentStatusConfig = {
  unpaid: {
    bg: "bg-terra/10",
    text: "text-terra",
    border: "border-terra/20",
    label: "Unpaid",
  },
  pending_verification: {
    bg: "bg-transparent",
    text: "text-sage",
    border: "border-sage/30",
    label: "Verifying",
  },
  paid: {
    bg: "bg-sage",
    text: "text-cream",
    border: "border-sage",
    label: "Paid",
  },
  refunded: {
    bg: "bg-ink/5",
    text: "text-ink/40",
    border: "border-ink/10",
    label: "Refunded",
  },
};

export function SessionsView() {
  const upcomingSessions = sessions.filter(
    (s) => s.status === "confirmed" || s.status === "pending"
  );
  const pastSessions = sessions.filter(
    (s) => s.status === "completed" || s.status === "cancelled"
  );
  const [payNowSession, setPayNowSession] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  const handleCopyRef = async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref);
      setCopiedRef(ref);
      setTimeout(() => setCopiedRef(null), 2000);
    } catch {
      setCopiedRef(ref);
      setTimeout(() => setCopiedRef(null), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-sage italic">
            Your <span className="terra-underline">Schedule</span>
          </h2>
          <p className="text-ink/50 mt-2 font-light text-sm">
            {upcomingSessions.length} upcoming sessions
          </p>
        </div>
        <Button className="bg-sage hover:bg-sage-dark text-cream px-6 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold gap-2 self-start md:self-auto">
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          New Session
        </Button>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white rounded-3xl border border-sage/5 p-6 md:p-8">
        <h3 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-sage" strokeWidth={1.5} />
          This Week
        </h3>
        <div className="grid grid-cols-7 gap-2 md:gap-4">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day, i) => {
              const isToday = i === 2; // Wednesday
              const hasSession = i === 0 || i === 2 || i === 4;
              return (
                <div
                  key={day}
                  className={`flex flex-col items-center p-3 md:p-4 rounded-2xl transition-all ${
                    isToday
                      ? "bg-sage text-cream"
                      : hasSession
                        ? "bg-sage/5"
                        : "bg-cream/30"
                  }`}
                >
                  <span
                    className={`text-[9px] uppercase tracking-widest font-bold ${isToday ? "text-cream/70" : "text-ink/30"}`}
                  >
                    {day}
                  </span>
                  <span
                    className={`font-display text-lg md:text-xl font-semibold mt-1 ${isToday ? "text-cream" : "text-ink/60"}`}
                  >
                    {21 + i}
                  </span>
                  {hasSession && (
                    <div
                      className={`w-1.5 h-1.5 rounded-full mt-2 ${
                        isToday
                          ? "bg-cream"
                          : i === 0
                            ? "bg-sage/40 ring-1 ring-sage/60"
                            : i === 4
                              ? "bg-terra"
                              : "bg-sage"
                      }`}
                    />
                  )}
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* Upcoming Sessions Table */}
      <div className="bg-white rounded-3xl border border-sage/5 overflow-hidden">
        <div className="p-6 md:p-8 border-b border-sage/5 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold">
            Upcoming Sessions
          </h3>
          <button className="text-[10px] uppercase tracking-widest font-bold text-ink/30 flex items-center gap-1 hover:text-sage transition-colors">
            <Filter className="w-3 h-3" strokeWidth={1.5} />
            Filter
          </button>
        </div>

        {/* Desktop Table Header */}
        <div className="hidden md:grid grid-cols-12 bg-sage/5 p-6 border-b border-sage/5 text-[10px] font-bold uppercase tracking-widest text-sage">
          <div className="col-span-4">Professional</div>
          <div className="col-span-2">Date & Time</div>
          <div className="col-span-2">Mode</div>
          <div className="col-span-1 text-center">Payment</div>
          <div className="col-span-2 text-center">Reference</div>
          <div className="col-span-1 text-right">Status</div>
        </div>

        <div className="divide-y divide-sage/5">
          {upcomingSessions.map((session, i) => {
            const status = statusConfig[session.status];
            const ModeIcon = modeIcons[session.mode] || Video;
            const payment = paymentStatusConfig[session.paymentStatus || "unpaid"];
            const isPayNowOpen = payNowSession === session.id;
            return (
              <div key={session.id}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                  className="p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4 hover:bg-sage/[0.02] transition-colors"
                >
                  <div className="col-span-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-cream rounded-full flex items-center justify-center text-xs font-bold text-sage border border-sage/10">
                      {session.therapistInitials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">
                        {session.therapistName}
                      </p>
                      <p className="text-[10px] text-ink/40">{session.specialty}</p>
                    </div>
                  </div>
                  <div className="col-span-2 text-sm text-ink/60 font-light flex items-center gap-2">
                    <Clock className="w-4 h-4 text-sage/50 md:hidden" strokeWidth={1.5} />
                    {session.dateTime}
                  </div>
                  <div className="col-span-2 text-sm text-ink/60 font-light flex items-center gap-2">
                    <ModeIcon className="w-4 h-4 text-sage/50" strokeWidth={1.5} />
                    {session.mode}
                  </div>
                  <div className="col-span-1 flex justify-center">
                    {session.paymentStatus === "paid" ? (
                      <span className={`${payment.bg} ${payment.text} text-[9px] font-bold uppercase px-2 py-0.5 rounded-full`}>
                        {payment.label}
                      </span>
                    ) : session.paymentStatus === "pending_verification" ? (
                      <span className={`bg-transparent ${payment.text} text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${payment.border}`}>
                        {payment.label}
                      </span>
                    ) : (
                      <span className={`${payment.bg} ${payment.text} text-[9px] font-bold uppercase px-2 py-0.5 rounded-full`}>
                        {payment.label}
                      </span>
                    )}
                  </div>
                  <div className="col-span-2 flex items-center justify-center gap-1.5">
                    {session.referenceId && (
                      <>
                        <span className="font-mono text-[11px] text-ink/50 font-medium">
                          {session.referenceId}
                        </span>
                        <button
                          onClick={() => session.referenceId && handleCopyRef(session.referenceId)}
                          className="w-5 h-5 rounded-full hover:bg-sage/5 flex items-center justify-center transition-colors"
                          aria-label={`Copy reference ${session.referenceId}`}
                        >
                          {copiedRef === session.referenceId ? (
                            <Check className="w-3 h-3 text-sage" strokeWidth={1.5} />
                          ) : (
                            <Copy className="w-3 h-3 text-ink/30" strokeWidth={1.5} />
                          )}
                        </button>
                      </>
                    )}
                    {session.paymentStatus === "unpaid" && (
                      <button
                        onClick={() => setPayNowSession(isPayNowOpen ? null : session.id)}
                        className="text-[9px] font-bold uppercase tracking-wider text-sage hover:text-sage-dark flex items-center gap-1 ml-1 transition-colors"
                      >
                        <Wallet className="w-3 h-3" strokeWidth={1.5} />
                        Pay
                      </button>
                    )}
                  </div>
                  <div className="col-span-1 flex items-center justify-end gap-2">
                    {/* Join Call Button for confirmed/pending video calls */}
                    {isVideoCallMode(session.mode) && session.meetingLink && (session.status === "confirmed" || session.status === "pending") && (
                      <a
                        href={session.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-sage text-cream text-[9px] font-bold uppercase px-3 py-1.5 rounded-full hover:bg-sage-dark transition-colors"
                      >
                        <MonitorPlay className="w-3 h-3" strokeWidth={1.5} />
                        Join
                      </a>
                    )}
                    <span
                      className={`${status.bg} ${status.text} text-[10px] font-bold uppercase px-3 py-1 rounded-full`}
                    >
                      {status.label}
                    </span>
                  </div>
                </motion.div>

                {/* Video Call Info Banner for confirmed sessions */}
                {isVideoCallMode(session.mode) && session.meetingLink && session.status === "confirmed" && (
                  <div className="px-6 pb-3">
                    <div className="bg-sage/5 rounded-xl p-3 flex items-center gap-3 border border-sage/10">
                      <div className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                        <Video className="w-4 h-4 text-sage" strokeWidth={1.5} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-sage">
                          {session.meetingProvider ? getVideoProviderLabel(session.meetingProvider) : "Video Call"} Ready
                        </p>
                        <p className="text-[10px] text-ink/40 font-light truncate">
                          {session.meetingLink}
                        </p>
                        {session.meetingPassword && (
                          <p className="text-[10px] text-ink/30 font-light">
                            Password: <span className="font-mono">{session.meetingPassword}</span>
                          </p>
                        )}
                      </div>
                      <a
                        href={session.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 flex items-center gap-1.5 bg-sage hover:bg-sage-dark text-cream text-[9px] font-bold uppercase px-4 py-2 rounded-full transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                        Join Now
                      </a>
                    </div>
                  </div>
                )}

                {/* EFT Payment Instructions (expanded) */}
                {isPayNowOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="bg-cream/50 rounded-2xl p-5 border border-sage/10">
                      <div className="flex items-center gap-2 mb-4">
                        <Building2 className="w-4 h-4 text-sage" strokeWidth={1.5} />
                        <span className="text-xs font-bold uppercase tracking-widest text-sage">EFT Payment Details</span>
                        <button
                          onClick={() => setPayNowSession(null)}
                          className="ml-auto w-6 h-6 rounded-full hover:bg-sage/10 flex items-center justify-center transition-colors"
                        >
                          <X className="w-3 h-3 text-ink/30" strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-ink/50 font-light">Bank</span>
                          <span className="font-medium">Bank Windhoek</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink/50 font-light">Account</span>
                          <span className="font-mono font-medium">8301-234-567</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink/50 font-light">Branch</span>
                          <span className="font-mono font-medium">482172</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink/50 font-light">Reference</span>
                          <span className="font-mono font-bold text-ink">{session.referenceId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink/50 font-light">Amount</span>
                          <span className="font-semibold text-sage italic">N$ {session.amount}</span>
                        </div>
                      </div>
                      <p className="text-[9px] text-ink/30 font-light mt-3">
                        Payment verified within 1–2 business days. Namibia Data Protection Act 2020.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Past Sessions */}
      {pastSessions.length > 0 && (
        <div className="bg-white rounded-3xl border border-sage/5 overflow-hidden">
          <div className="p-6 md:p-8 border-b border-sage/5">
            <h3 className="font-display text-lg font-semibold text-ink/50">
              Past Sessions
            </h3>
          </div>
          <div className="divide-y divide-sage/5">
            {pastSessions.map((session) => {
              const status = statusConfig[session.status];
              const ModeIcon = modeIcons[session.mode] || Video;
              return (
                <div
                  key={session.id}
                  className="p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4 opacity-60"
                >
                  <div className="col-span-5 flex items-center gap-4">
                    <div className="w-10 h-10 bg-cream/50 rounded-full flex items-center justify-center text-xs font-bold text-ink/30 border border-sage/5">
                      {session.therapistInitials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink/50">
                        {session.therapistName}
                      </p>
                      <p className="text-[10px] text-ink/30">
                        {session.specialty}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-3 text-sm text-ink/40 font-light">
                    {session.dateTime}
                  </div>
                  <div className="col-span-2 text-sm text-ink/40 font-light flex items-center gap-2">
                    <ModeIcon className="w-4 h-4 text-ink/20" strokeWidth={1.5} />
                    {session.mode}
                  </div>
                  <div className="col-span-2 md:text-right">
                    <span
                      className={`${status.bg} ${status.text} text-[10px] font-bold uppercase px-3 py-1 rounded-full`}
                    >
                      {status.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}
