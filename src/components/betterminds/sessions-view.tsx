"use client";

import { sessions } from "./data";
import { motion } from "framer-motion";
import {
  Calendar,
  Video,
  MapPin,
  Phone,
  Clock,
  MoreHorizontal,
  Plus,
  Filter,
} from "lucide-react";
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

export function SessionsView() {
  const upcomingSessions = sessions.filter(
    (s) => s.status === "confirmed" || s.status === "pending"
  );
  const pastSessions = sessions.filter(
    (s) => s.status === "completed" || s.status === "cancelled"
  );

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
          <Plus className="w-4 h-4" />
          New Session
        </Button>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white rounded-3xl border border-sage/5 p-6 md:p-8">
        <h3 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-sage" />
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
                      className={`w-1.5 h-1.5 rounded-full mt-2 ${isToday ? "bg-cream" : "bg-sage"}`}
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
            <Filter className="w-3 h-3" />
            Filter
          </button>
        </div>

        {/* Desktop Table Header */}
        <div className="hidden md:grid grid-cols-12 bg-sage/5 p-6 border-b border-sage/5 text-[10px] font-bold uppercase tracking-widest text-sage">
          <div className="col-span-5">Professional</div>
          <div className="col-span-3">Date & Time</div>
          <div className="col-span-2">Mode</div>
          <div className="col-span-2 text-right">Status</div>
        </div>

        <div className="divide-y divide-sage/5">
          {upcomingSessions.map((session, i) => {
            const status = statusConfig[session.status];
            const ModeIcon = modeIcons[session.mode] || Video;
            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
                className="p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4 hover:bg-sage/[0.02] transition-colors"
              >
                <div className="col-span-5 flex items-center gap-4">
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
                <div className="col-span-3 text-sm text-ink/60 font-light flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sage/50 md:hidden" />
                  {session.dateTime}
                </div>
                <div className="col-span-2 text-sm text-ink/60 font-light flex items-center gap-2">
                  <ModeIcon className="w-4 h-4 text-sage/50" />
                  {session.mode}
                </div>
                <div className="col-span-2 flex items-center justify-between md:justify-end gap-3">
                  <span
                    className={`${status.bg} ${status.text} text-[10px] font-bold uppercase px-3 py-1 rounded-full`}
                  >
                    {status.label}
                  </span>
                  <button
                    aria-label={`More options for session with ${session.therapistName}`}
                    className="w-8 h-8 rounded-full hover:bg-sage/5 flex items-center justify-center transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4 text-ink/30" />
                  </button>
                </div>
              </motion.div>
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
                    <ModeIcon className="w-4 h-4 text-ink/20" />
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
