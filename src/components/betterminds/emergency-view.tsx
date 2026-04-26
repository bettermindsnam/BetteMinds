"use client";

import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Heart,
  AlertCircle,
  Shield,
  ExternalLink,
} from "lucide-react";
import { getEmergencyWhatsAppUrl } from "@/lib/emergency";

// ─── Crisis Resources ─────────────────────────────────────────
const crisisResources = [
  {
    name: "BetterMinds Emergency Line",
    number: "+264 85 341 1522",
    tag: "WhatsApp",
    icon: MessageCircle,
    href: getEmergencyWhatsAppUrl("Crisis support page"),
    accent: "bg-green-50 text-green-700 border-green-100",
    iconBg: "bg-green-100 text-green-700",
  },
  {
    name: "Lifeline Namibia",
    number: "+264 61 232 221",
    tag: "24/7 Helpline",
    icon: Phone,
    href: "tel:+26461232221",
    accent: "bg-sage/5 text-sage border-sage/10",
    iconBg: "bg-sage/10 text-sage",
  },
  {
    name: "Childline Namibia",
    number: "116",
    tag: "Toll-Free",
    icon: Heart,
    href: "tel:116",
    accent: "bg-terra/5 text-terra border-terra/10",
    iconBg: "bg-terra/10 text-terra",
  },
  {
    name: "Gender-Based Violence Hotline",
    number: "106",
    tag: "Toll-Free",
    icon: Shield,
    href: "tel:106",
    accent: "bg-sage/5 text-sage border-sage/10",
    iconBg: "bg-sage/10 text-sage",
  },
];

// ─── Crisis Steps ──────────────────────────────────────────────
const crisisSteps = [
  {
    step: 1,
    text: "You are not alone. Reach out.",
    icon: Heart,
  },
  {
    step: 2,
    text: "Contact a crisis line above or your therapist.",
    icon: Phone,
  },
  {
    step: 3,
    text: "If in immediate danger, call 10111 or go to your nearest hospital.",
    icon: AlertCircle,
  },
];

// ─── Emergency View ────────────────────────────────────────────
export function EmergencyView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8 max-w-3xl mx-auto"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink italic">
          Crisis <span className="sage-underline">Support</span>
        </h1>
        <p className="text-ink/50 mt-3 font-light text-sm max-w-md mx-auto leading-relaxed">
          If you or someone you know is in crisis, help is available right now.
          You are not alone.
        </p>
      </div>

      {/* Emergency WhatsApp CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.4 }}
      >
        <a
          href={getEmergencyWhatsAppUrl("Crisis support page")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-5 bg-green-50 border border-green-100 rounded-2xl hover:bg-green-100 transition-colors group"
        >
          <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 animate-pulse">
            <MessageCircle className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-green-800">
              Emergency WhatsApp
            </p>
            <p className="text-sm text-green-700/70 font-light">
              Tap to connect with a crisis counselor now
            </p>
          </div>
          <ExternalLink className="w-4 h-4 text-green-600 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
        </a>
      </motion.div>

      {/* Crisis Resource Cards */}
      <div className="space-y-3">
        <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/30 flex items-center gap-2">
          <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
          Namibian Crisis Resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {crisisResources.map((resource, i) => (
            <motion.a
              key={resource.name}
              href={resource.href}
              target={resource.href.startsWith("tel:") ? undefined : "_blank"}
              rel={resource.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.35 }}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors hover:shadow-sm ${resource.accent}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${resource.iconBg}`}>
                <resource.icon className="w-4.5 h-4.5" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{resource.name}</p>
                <p className="text-xs font-light opacity-70 mt-0.5">
                  {resource.number}
                </p>
              </div>
              <span className="ml-auto text-[8px] uppercase tracking-widest font-bold opacity-40 shrink-0">
                {resource.tag}
              </span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* What to do in a crisis */}
      <div className="space-y-4">
        <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/30 flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
          What to do in a crisis
        </h2>
        <div className="bg-white rounded-2xl border border-sage/5 p-6 space-y-5">
          {crisisSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.35 }}
              className="flex items-start gap-4"
            >
              <div className="flex items-center gap-3 shrink-0">
                <span className="w-8 h-8 rounded-full bg-sage/10 text-sage flex items-center justify-center text-xs font-bold font-display">
                  {step.step}
                </span>
              </div>
              <div className="pt-1">
                <p className="text-sm font-light text-ink/70 leading-relaxed">
                  {step.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Calming Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-center py-6"
      >
        <Heart className="w-6 h-6 text-sage/40 mx-auto mb-3" strokeWidth={1.5} />
        <p className="font-display text-lg md:text-xl font-semibold text-sage italic">
          It takes courage to ask for help.
        </p>
        <p className="text-sm text-ink/40 font-light mt-1">
          We&apos;re here.
        </p>
      </motion.div>

      {/* NDPA 2020 Compliance Notice */}
      <div className="bg-sage/[0.03] rounded-2xl p-4 flex items-center gap-3 border border-sage/5">
        <Shield className="w-4 h-4 text-sage/30 shrink-0" strokeWidth={1.5} />
        <p className="text-[11px] text-ink/30 font-light leading-relaxed">
          All crisis interactions are governed by the{" "}
          <strong className="font-medium text-ink/50">Namibia Data Protection Act 2020</strong>.
          Your information is kept strictly confidential.
        </p>
      </div>
    </motion.div>
  );
}

