"use client";

import { useAppStore } from "@/stores/app-store";
import { sessions } from "./data";
import { motion } from "framer-motion";
import {
  Video,
  Clock,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Sparkles,
  Heart,
  Brain,
  Sun,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";
import { getVideoProviderLabel, isVideoCallMode } from "@/lib/video-call";

const moodOptions = [
  { emoji: "😊", label: "Good" },
  { emoji: "😌", label: "Calm" },
  { emoji: "😐", label: "Okay" },
  { emoji: "😔", label: "Low" },
  { emoji: "😰", label: "Anxious" },
];

const wellnessTips = [
  {
    icon: Brain,
    title: "Mindfulness Moment",
    description: "Take 3 deep breaths. Inhale for 4 counts, hold for 4, exhale for 6.",
  },
  {
    icon: Heart,
    title: "Self-Compassion",
    description: "It's okay to not be okay. You're taking steps by being here.",
  },
  {
    icon: Sun,
    title: "Daily Light",
    description: "Step outside for 10 minutes of sunlight. It helps regulate your mood.",
  },
];

export function HomeView() {
  const { dailyNote, setDailyNote, setActiveView } = useAppStore();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [noteSaved, setNoteSaved] = useState(false);
  const todaySession = sessions[0];

  const handleSaveNote = () => {
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Greeting */}
      <div className="mb-10">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-sage">
          Oshili, <br className="md:hidden" />
          <span className="terra-underline italic font-normal">John.</span>
        </h1>
        <p className="text-ink/60 mt-4 text-lg md:text-xl font-light leading-relaxed">
          The quiet side of getting better.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Main Focus */}
        <div className="lg:col-span-8 space-y-6">
          {/* Today's Appointment Card */}
          <div className="bg-white rounded-2xl p-6 md:p-10 border border-sage/5 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sage/3 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-ink/40 font-bold flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Today&apos;s Appointment
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold mt-2">
                    Chatting with {todaySession.therapistName}
                  </h3>
                  <p className="text-sm text-ink/40 font-light mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Windhoek • Clinical Psychology
                  </p>
                </div>
                <div className="bg-sage/10 text-sage px-4 py-2 rounded-full text-xs font-bold">
                  14:00
                </div>
              </div>

              <div className="flex flex-wrap gap-6 mb-8 py-6 border-y border-sage/5">
                <div className="flex items-center gap-3 text-sm text-ink/60 font-light">
                  <Video className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  Secure Video
                </div>
                <div className="flex items-center gap-3 text-sm text-ink/60 font-light">
                  <Clock className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  50 Minutes
                </div>
                <div className="flex items-center gap-3 text-sm text-ink/60 font-light">
                  <ShieldCheck className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  HPCNA Verified
                </div>
              </div>

              {/* Payment via EFT */}
              <div className="flex items-center justify-between bg-cream/50 rounded-xl px-4 py-3 mb-6">
                <div className="flex items-center gap-2">
                  {todaySession.paymentStatus === "paid" ? (
                    <span className="bg-sage text-cream text-[9px] font-bold uppercase px-2 py-0.5 rounded-full">Paid</span>
                  ) : todaySession.paymentStatus === "pending_verification" ? (
                    <span className="bg-transparent text-sage text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border border-sage/30">Verifying</span>
                  ) : (
                    <span className="bg-terra/10 text-terra text-[9px] font-bold uppercase px-2 py-0.5 rounded-full">Unpaid</span>
                  )}
                  <span className="text-xs text-ink/40 font-light">
                    Payment via EFT • Ref: <span className="font-mono font-medium text-ink/60">{todaySession.referenceId}</span>
                  </span>
                </div>
                {todaySession.amount && (
                  <span className="text-xs font-semibold text-sage italic">N$ {todaySession.amount}</span>
                )}
              </div>

              {/* Video Call Join Button */}
              {isVideoCallMode(todaySession.mode) && todaySession.meetingLink ? (
                <a
                  href={todaySession.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 w-full md:w-auto bg-sage hover:bg-sage-dark text-cream px-12 py-4 rounded-full font-medium active:scale-95 transition-all shadow-lg shadow-sage/10 text-sm"
                >
                  <Video className="w-5 h-5" strokeWidth={1.5} />
                  Join {todaySession.meetingProvider ? getVideoProviderLabel(todaySession.meetingProvider) : "Video Call"}
                </a>
              ) : (
                <Button
                  className="w-full md:w-auto bg-sage hover:bg-sage-dark text-cream px-12 py-4 rounded-full font-medium active:scale-95 transition-all shadow-lg shadow-sage/10 text-sm"
                  onClick={() => setActiveView("sessions")}
                >
                  View Session Details
                </Button>
              )}
            </div>
          </div>

          {/* Trust Banner */}
          <div className="bg-sage/5 rounded-2xl p-6 border border-sage/5 flex flex-col md:flex-row gap-4 md:items-center">
            <ShieldCheck className="w-6 h-6 text-sage shrink-0" strokeWidth={1.5} />
            <p className="text-xs md:text-sm text-sage/80 leading-relaxed font-light">
              Every therapist is <strong>HPCNA verified</strong>. Data is
              governed by the Namibia Data Protection Act 2020.
            </p>
          </div>

          {/* Wellness Tips */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-terra" strokeWidth={1.5} />
              Daily Wellness
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {wellnessTips.map((tip, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                  className="bg-white rounded-2xl p-5 border border-sage/5 hover:shadow-md hover:shadow-sage/5 transition-all cursor-default"
                >
                  <tip.icon className="w-6 h-6 text-sage mb-3" strokeWidth={1.5} />
                  <h4 className="font-display font-semibold text-sm mb-1">
                    {tip.title}
                  </h4>
                  <p className="text-xs text-ink/50 font-light leading-relaxed">
                    {tip.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Sessions", value: "12", sub: "completed" },
              { label: "Streak", value: "7", sub: "day check-in" },
              { label: "Mood", value: "8.2", sub: "avg this week" },
              { label: "Next Session", value: "2h", sub: "from now" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.05, duration: 0.3 }}
                className="bg-white rounded-2xl p-4 border border-sage/5 text-center"
              >
                <p className="font-display text-2xl font-semibold text-sage">
                  {stat.value}
                </p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-ink/40 mt-1">
                  {stat.label}
                </p>
                <p className="text-[9px] text-ink/30 font-light">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Context Widgets */}
        <div className="lg:col-span-4 space-y-6">
          {/* Daily Check-in */}
          <div className="bg-white rounded-2xl p-8 border border-sage/5">
            <h3 className="font-display text-xl font-semibold mb-2">
              Daily Check-in
            </h3>
            <p className="text-xs text-ink/40 font-light mb-5">
              How are you feeling before your session?
            </p>

            {/* Mood Selector */}
            <div className="flex gap-2 mb-5">
              {moodOptions.map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => setSelectedMood(mood.label)}
                  aria-label={`Select mood: ${mood.label}`}
                  aria-pressed={selectedMood === mood.label}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded transition-all text-center flex-1 border-2 ${
                    selectedMood === mood.label
                      ? "bg-sage/15 border-sage/40 scale-105 shadow-sm shadow-sage/10"
                      : "border-transparent hover:bg-sage/5 hover:border-sage/10"
                  }`}
                >
                  <span className={`text-xl transition-transform ${selectedMood === mood.label ? 'scale-110' : ''}`}>{mood.emoji}</span>
                  <span className={`text-[8px] font-bold uppercase tracking-wider transition-colors ${selectedMood === mood.label ? "text-sage" : "text-ink/40"}`}>
                    {mood.label}
                  </span>
                </button>
              ))}
            </div>

            <Textarea
              className="w-full bg-cream/30 border border-sage/5 rounded h-28 text-sm resize-none font-light focus:ring-sage/20"
              placeholder="Type here..."
              value={dailyNote}
              onChange={(e) => setDailyNote(e.target.value)}
            />
            <Button
              onClick={handleSaveNote}
              className="w-full bg-ink hover:bg-ink-light text-cream py-3 rounded-full mt-4 text-[10px] font-bold uppercase tracking-widest"
            >
              {noteSaved ? "✓ Saved" : "Save note"}
            </Button>
          </div>

          {/* Emergency Support Card - replaces AI hero image */}
          <div className="bg-white rounded-2xl p-6 border border-sage/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-green-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm">Need help now?</h3>
                <p className="text-[10px] text-ink/30 font-light">Available 24/7 via WhatsApp</p>
              </div>
            </div>
            <a
              href={getEmergencyWhatsAppUrl("From client dashboard")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-medium text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              Message Emergency Support
            </a>
            <p className="text-[9px] text-ink/25 font-light mt-3 text-center">
              Your message is private. Namibia Data Protection Act 2020.
            </p>
          </div>

          {/* Upcoming Sessions Preview */}
          <div className="bg-white rounded-2xl p-6 border border-sage/5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display text-lg font-semibold">Upcoming</h3>
              <button
                onClick={() => setActiveView("sessions")}
                className="text-[10px] uppercase tracking-widest font-bold text-sage flex items-center gap-1 hover:gap-2 transition-all"
              >
                View all <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
              </button>
            </div>
            <div className="space-y-3">
              {sessions.slice(0, 3).map((session) => (
                <div
                  key={session.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-cream/30 hover:bg-cream/60 transition-colors"
                >
                  <div className="w-9 h-9 bg-cream rounded-full flex items-center justify-center text-[10px] font-bold text-sage shrink-0 border border-sage/10">
                    {session.therapistInitials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">
                      {session.therapistName}
                    </p>
                    <p className="text-[10px] text-ink/40 font-light">
                      {session.dateTime}
                    </p>
                  </div>
                  <span
                    className={`text-[8px] font-bold uppercase px-2 py-1 rounded-full ${
                      session.status === "confirmed"
                        ? "bg-sage/10 text-sage"
                        : session.status === "pending"
                          ? "bg-terra/10 text-terra"
                          : "bg-ink/5 text-ink/40"
                    }`}
                  >
                    {session.status}
                  </span>
                  {session.paymentStatus && (
                    <span className={`text-[7px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
                      session.paymentStatus === "paid"
                        ? "bg-sage text-cream"
                        : session.paymentStatus === "pending_verification"
                          ? "border border-sage/30 text-sage"
                          : "bg-terra/10 text-terra"
                    }`}>
                      {session.paymentStatus === "pending_verification" ? "verifying" : session.paymentStatus}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
