"use client";

import { useState, useCallback } from "react";
import { useAppStore, type ViewId } from "@/stores/app-store";
import { verificationQueue, therapists, transactions, type VerificationItem, type Transaction } from "@/components/betterminds/data";
import { Logo } from "@/components/betterminds/logo";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Users,
  Activity,
  Settings,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  Search,
  ChevronRight,
  AlertTriangle,
  Server,
  Database,
  Lock,
  RefreshCw,
  Eye,
  Ban,
  Phone,
  Shield,
  HardDrive,
  Globe,
  Bell,
  ToggleLeft,
  Trash2,
  ExternalLink,
  Menu,
  X,
  UserCheck,
  BarChart3,
  FileWarning,
  CreditCard,
  Wallet,
  Flag,
  ArrowRightLeft,
  Calendar,
  Percent,
  Building2,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

// ─── Navigation Items ────────────────────────────────────────────────────────
interface AdminNavItem {
  id: ViewId;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

// ─── Admin Notification Bell ────────────────────────────────
function AdminNotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const notifications = [
    { id: 1, title: "Therapist Verification Pending", message: "Dr. K. Hengari submitted HPCNA certificate for review", time: "2h ago", read: false },
    { id: 2, title: "EFT Payment Flagged", message: "Transaction BM-10293 flagged for review — amount mismatch", time: "4h ago", read: false },
    { id: 3, title: "Weekly Settlement Complete", message: "5 payouts settled — N$ 3,274 total", time: "1d ago", read: true },
  ];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="relative p-2 rounded-full hover:bg-ink/5 transition-colors">
        <Bell className="w-4 h-4 text-ink/40" strokeWidth={1.5} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-ink text-cream text-[8px] font-bold rounded-full flex items-center justify-center">{unreadCount}</span>
        )}
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="absolute right-0 top-12 w-80 bg-white rounded-2xl border border-ink/5 shadow-xl shadow-ink/5 z-50 overflow-hidden">
            <div className="p-4 border-b border-ink/5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Notifications</span>
              {unreadCount > 0 && <span className="bg-ink/10 text-ink text-[8px] font-bold uppercase px-2 py-0.5 rounded-full">{unreadCount} new</span>}
            </div>
            <div className="max-h-64 overflow-y-auto">
              {notifications.map((notif) => (
                <div key={notif.id} className={`px-4 py-3 border-b border-ink/5 hover:bg-ink/[0.02] transition-colors cursor-pointer ${!notif.read ? "bg-ink/[0.03]" : ""}`}>
                  <div className="flex items-start gap-2">
                    {!notif.read && <span className="w-1.5 h-1.5 rounded-full bg-ink mt-1.5 shrink-0" />}
                    <div className={notif.read ? "ml-3.5" : ""}>
                      <p className="text-xs font-semibold">{notif.title}</p>
                      <p className="text-[11px] text-ink/50 font-light mt-0.5 leading-relaxed">{notif.message}</p>
                      <p className="text-[9px] text-ink/25 font-light mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 text-center border-t border-ink/5">
              <button className="text-[10px] font-bold uppercase tracking-widest text-ink hover:underline">View All Notifications</button>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}

const adminNavItems: AdminNavItem[] = [
  { id: "queue", label: "The Queue", icon: ShieldCheck, badge: 2 },
  { id: "therapists", label: "Therapists", icon: Users },
  { id: "financials", label: "Financials", icon: CreditCard, badge: 3 },
  { id: "system", label: "System Health", icon: Activity },
  { id: "settings", label: "Settings", icon: Settings },
];

// ─── Verification Queue View ─────────────────────────────────────────────────
function VerificationQueueView() {
  const { selectedQueueItem, setSelectedQueueItem } = useAppStore();
  const [localQueue, setLocalQueue] = useState<VerificationItem[]>(verificationQueue);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [reviewingDoc, setReviewingDoc] = useState<string | null>(null);

  const pendingItems = localQueue.filter((item) => item.status === "pending");
  const resolvedItems = localQueue.filter((item) => item.status !== "pending");

  const handleApprove = useCallback(
    (id: string) => {
      setReviewingDoc(null);
      setLocalQueue((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: "approved" as const } : item
        )
      );
      setSelectedQueueItem(null);
    },
    [setSelectedQueueItem]
  );

  const handleReject = useCallback(
    (id: string) => {
      if (!rejectionReason.trim()) return;
      setLocalQueue((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: "rejected" as const, rejectionReason: rejectionReason.trim() }
            : item
        )
      );
      setRejectingId(null);
      setRejectionReason("");
      setSelectedQueueItem(null);
    },
    [rejectionReason, setSelectedQueueItem]
  );

  const handleReview = useCallback(
    (item: VerificationItem) => {
      setSelectedQueueItem(item.id);
      setReviewingDoc(item.documentRef);
      setTimeout(() => setReviewingDoc(null), 3000);
    },
    [setSelectedQueueItem]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink">
          The Queue
        </h1>
        <p className="text-ink/50 mt-2 text-base font-light">
          HPCNA license verification — {pendingItems.length} pending review
        </p>
      </div>

      {/* Reviewing Status */}
      <AnimatePresence>
        {reviewingDoc && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-ink text-cream rounded-2xl p-4 flex items-center gap-3"
          >
            <FileText className="w-5 h-5 shrink-0" strokeWidth={1.5} />
            <span className="text-sm font-medium">
              Reviewing document {reviewingDoc}
            </span>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 bg-sage rounded-full animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-cream/60">
                In progress
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pending Items */}
      <div className="space-y-4">
        <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
          <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
          Awaiting Review — {pendingItems.length}
        </h2>

        {pendingItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-ink/8 text-center">
            <CheckCircle2 className="w-12 h-12 text-sage mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold">All clear</h3>
            <p className="text-sm text-ink/40 font-light mt-1">
              No pending verifications in the queue.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingItems.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                className={`bg-white rounded-2xl border-2 transition-all ${
                  selectedQueueItem === item.id
                    ? "border-ink shadow-lg shadow-ink/5"
                    : "border-ink/6 hover:border-ink/15"
                }`}
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Therapist Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-full bg-ink text-cream flex items-center justify-center font-display font-semibold text-sm shrink-0">
                        {item.therapistInitials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-lg">
                          {item.therapistName}
                        </h3>
                        <p className="text-xs text-ink/40 font-light">
                          {item.specialty}
                        </p>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 md:gap-6 text-sm">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                          HPCNA No.
                        </span>
                        <span className="font-mono text-xs font-medium">
                          {item.hpcnaNumber}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                          Doc Ref
                        </span>
                        <span className="font-mono text-xs font-medium">
                          {item.documentRef}
                        </span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                          Submitted
                        </span>
                        <span className="text-xs font-light text-ink/60">
                          {item.submittedAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 mt-5 pt-5 border-t border-ink/6">
                    <Button
                      onClick={() => handleReview(item)}
                      variant="outline"
                      className="rounded-full text-xs font-bold uppercase tracking-widest border-ink/15 hover:bg-ink/5"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
                      Review
                    </Button>
                    <Button
                      onClick={() => handleApprove(item.id)}
                      className="rounded-full bg-sage hover:bg-sage-dark text-cream text-xs font-bold uppercase tracking-widest"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
                      Approve
                    </Button>
                    <Button
                      onClick={() => setRejectingId(item.id)}
                      variant="destructive"
                      className="rounded-full text-xs font-bold uppercase tracking-widest"
                    >
                      <XCircle className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
                      Reject
                    </Button>
                  </div>

                  {/* Rejection Form */}
                  <AnimatePresence>
                    {rejectingId === item.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-ink/6 space-y-3">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-ink/50 block">
                            Rejection reason (required)
                          </label>
                          <Textarea
                            className="w-full bg-cream/30 border-ink/10 rounded-2xl text-sm resize-none font-light focus:ring-ink/20"
                            placeholder="State the reason for rejection..."
                            rows={3}
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                          />
                          <div className="flex gap-2">
                            <Button
                              onClick={() => handleReject(item.id)}
                              variant="destructive"
                              className="rounded-full text-xs font-bold uppercase tracking-widest"
                              disabled={!rejectionReason.trim()}
                            >
                              Confirm rejection
                            </Button>
                            <Button
                              onClick={() => {
                                setRejectingId(null);
                                setRejectionReason("");
                              }}
                              variant="ghost"
                              className="rounded-full text-xs font-bold uppercase tracking-widest"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Resolved Items */}
      {resolvedItems.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            Resolved — {resolvedItems.length}
          </h2>

          <div className="space-y-2">
            {resolvedItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`bg-white rounded-2xl border border-ink/6 p-5 flex items-center gap-4 ${
                  item.status === "approved" ? "opacity-70" : "opacity-60"
                }`}
              >
                {item.status === "approved" ? (
                  <CheckCircle2 className="w-6 h-6 text-sage shrink-0" strokeWidth={1.5} />
                ) : (
                  <XCircle className="w-6 h-6 text-destructive shrink-0" strokeWidth={1.5} />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-sm">{item.therapistName}</h4>
                    <Badge
                      variant={item.status === "approved" ? "default" : "destructive"}
                      className={`rounded-full text-[8px] uppercase tracking-widest font-bold ${
                        item.status === "approved"
                          ? "bg-sage/10 text-sage border-0"
                          : ""
                      }`}
                    >
                      {item.status === "approved" ? "License approved" : "Rejected"}
                    </Badge>
                  </div>
                  <p className="text-xs text-ink/40 font-light mt-0.5">
                    {item.hpcnaNumber} · {item.documentRef}
                  </p>
                  {item.status === "rejected" && item.rejectionReason && (
                    <p className="text-xs text-destructive/80 font-light mt-1">
                      Reason: {item.rejectionReason}
                    </p>
                  )}
                </div>
                <span className="text-[9px] text-ink/30 font-light shrink-0">
                  {item.submittedAt}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Compliance Footer */}
      <div className="bg-ink/[0.03] rounded-2xl p-5 flex items-center gap-3 border border-ink/5">
        <Lock className="w-4 h-4 text-ink/30 shrink-0" strokeWidth={1.5} />
        <p className="text-xs text-ink/40 font-light leading-relaxed">
          All verification data is processed in compliance with the{" "}
          <strong className="font-medium text-ink/60">Namibia Data Protection Act 2020</strong>.
          HPCNA records are cross-referenced with the official registry.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Therapists Overview View ────────────────────────────────────────────────
function TherapistsOverviewView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "verified" | "unverified">("all");

  const filtered = therapists.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "verified" && t.hpcnaVerified) ||
      (filterStatus === "unverified" && !t.hpcnaVerified);
    return matchesSearch && matchesFilter;
  });

  const verifiedCount = therapists.filter((t) => t.hpcnaVerified).length;
  const unverifiedCount = therapists.filter((t) => !t.hpcnaVerified).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink">
          Therapists
        </h1>
        <p className="text-ink/50 mt-2 text-base font-light">
          {therapists.length} registered · {verifiedCount} verified · {unverifiedCount} pending
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
          <input
            type="text"
            placeholder="Search by name, specialty, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-ink/10 rounded-full text-sm font-light focus:outline-none focus:ring-2 focus:ring-ink/15 focus:border-ink/20 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {(
            [
              { key: "all", label: "All" },
              { key: "verified", label: "Verified" },
              { key: "unverified", label: "Pending" },
            ] as const
          ).map((filter) => (
            <button
              key={filter.key}
              onClick={() => setFilterStatus(filter.key)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                filterStatus === filter.key
                  ? "bg-ink text-cream"
                  : "bg-white border border-ink/10 text-ink/50 hover:border-ink/20"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Therapist Cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-ink/8 text-center">
            <Users className="w-12 h-12 text-ink/20 mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold">No matches</h3>
            <p className="text-sm text-ink/40 font-light mt-1">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          filtered.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
              className="bg-white rounded-2xl border border-ink/6 p-5 hover:border-ink/15 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Avatar + Name */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-ink text-cream flex items-center justify-center font-display font-semibold text-sm shrink-0">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-semibold truncate">
                        {t.name}
                      </h3>
                      {t.hpcnaVerified ? (
                        <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                          <ShieldCheck className="w-3 h-3 mr-0.5" strokeWidth={1.5} />
                          Verified
                        </Badge>
                      ) : (
                        <Badge className="bg-terra/10 text-terra border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                          <Clock className="w-3 h-3 mr-0.5" strokeWidth={1.5} />
                          Pending
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-ink/40 font-light mt-0.5">
                      {t.specialty} · {t.location}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6 text-sm md:text-right">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                      Rating
                    </span>
                    <span className="font-display font-semibold">
                      {t.rating}
                    </span>
                    <span className="text-ink/30 text-xs font-light">
                      {" "}({t.reviewCount})
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                      Availability
                    </span>
                    <span className={`text-xs font-medium ${t.available ? "text-sage" : "text-ink/40"}`}>
                      {t.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                      HPCNA No.
                    </span>
                    <span className="font-mono text-xs">{t.hpcnaNumber}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="outline"
                    className="rounded-full text-[10px] font-bold uppercase tracking-widest border-ink/10 hover:bg-ink/5 h-9 px-4"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                    Profile
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-full text-[10px] font-bold uppercase tracking-widest border-ink/10 hover:bg-destructive/5 hover:text-destructive hover:border-destructive/20 h-9 px-4"
                  >
                    <Ban className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                    Suspend
                  </Button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Compliance Footer */}
      <div className="bg-ink/[0.03] rounded-2xl p-5 flex items-center gap-3 border border-ink/5">
        <Lock className="w-4 h-4 text-ink/30 shrink-0" strokeWidth={1.5} />
        <p className="text-xs text-ink/40 font-light leading-relaxed">
          Therapist data governed by the{" "}
          <strong className="font-medium text-ink/60">Namibia Data Protection Act 2020</strong>.
          HPCNA verification status is cross-referenced daily.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Financials View ──────────────────────────────────────────────────────────
function FinancialsView() {
  const [localTransactions, setLocalTransactions] = useState<Transaction[]>(transactions);

  const pendingEft = localTransactions.filter((t) => t.eftStatus === "pending");
  const verifiedEft = localTransactions.filter((t) => t.eftStatus === "verified");
  const claimedPayouts = localTransactions.filter((t) => t.payoutStatus === "claimed");
  const settledPayouts = localTransactions.filter((t) => t.payoutStatus === "settled");

  const totalTrustBalance = localTransactions.reduce((sum, t) => sum + t.amount, 0);
  const totalServiceFees = localTransactions.reduce((sum, t) => sum + t.serviceFee, 0);
  const totalPendingPayouts = localTransactions
    .filter((t) => t.payoutStatus !== "settled")
    .reduce((sum, t) => sum + t.therapistPayout, 0);
  const totalSettled = localTransactions
    .filter((t) => t.payoutStatus === "settled")
    .reduce((sum, t) => sum + t.therapistPayout, 0);

  const handleVerifyEft = useCallback((id: string) => {
    setLocalTransactions((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, eftStatus: "verified" as const } : t
      )
    );
  }, []);

  const handleFlagEft = useCallback((id: string) => {
    setLocalTransactions((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, eftStatus: "failed" as const } : t
      )
    );
  }, []);

  const handleSettlePayout = useCallback((id: string) => {
    setLocalTransactions((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, payoutStatus: "settled" as const } : t
      )
    );
  }, []);

  // Weekly settlement summary: group settled payouts
  const thisWeekSettled = settledPayouts;
  const thisWeekSettledTotal = thisWeekSettled.reduce((sum, t) => sum + t.therapistPayout, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink">
          Financials
        </h1>
        <p className="text-ink/50 mt-2 text-base font-light">
          EFT reconciliation, payout settlements, and trust account overview
        </p>
      </div>

      {/* Trust Account Balance Overview */}
      <div className="bg-ink text-cream rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Wallet className="w-5 h-5 text-cream/60" strokeWidth={1.5} />
          <h2 className="font-display text-lg font-semibold">Trust Account Overview</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-cream/5 rounded-2xl p-4">
            <p className="text-[9px] uppercase tracking-widest font-bold text-cream/30">
              Total Received
            </p>
            <p className="font-display text-2xl font-semibold mt-1">
              N${totalTrustBalance.toLocaleString()}
            </p>
          </div>
          <div className="bg-cream/5 rounded-2xl p-4">
            <p className="text-[9px] uppercase tracking-widest font-bold text-cream/30">
              Service Fees (5%)
            </p>
            <p className="font-display text-2xl font-semibold mt-1">
              N${totalServiceFees.toLocaleString()}
            </p>
          </div>
          <div className="bg-cream/5 rounded-2xl p-4">
            <p className="text-[9px] uppercase tracking-widest font-bold text-cream/30">
              Pending Payouts
            </p>
            <p className="font-display text-2xl font-semibold mt-1 text-terra">
              N${totalPendingPayouts.toLocaleString()}
            </p>
          </div>
          <div className="bg-cream/5 rounded-2xl p-4">
            <p className="text-[9px] uppercase tracking-widest font-bold text-cream/30">
              Settled to Date
            </p>
            <p className="font-display text-2xl font-semibold mt-1 text-sage">
              N${totalSettled.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* EFT Bank Statement Matching */}
      <div className="space-y-4">
        <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
          <ArrowRightLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          EFT Bank Statement Matching — {pendingEft.length} pending
        </h2>

        {pendingEft.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-ink/8 text-center">
            <CheckCircle2 className="w-12 h-12 text-sage mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold">All matched</h3>
            <p className="text-sm text-ink/40 font-light mt-1">
              No EFT payments awaiting bank statement verification.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingEft.map((txn, i) => (
              <motion.div
                key={txn.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                className="bg-white rounded-2xl border border-ink/6 p-5 hover:border-ink/15 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Therapist Info */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-ink text-cream flex items-center justify-center font-display font-semibold text-xs shrink-0">
                      {txn.therapistInitials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-semibold text-sm truncate">
                          {txn.clientName}
                        </h3>
                        <span className="text-ink/30 text-xs">→</span>
                        <span className="text-xs text-ink/50 font-light truncate">
                          {txn.therapistName}
                        </span>
                      </div>
                      <p className="text-[10px] text-ink/30 font-light mt-0.5">
                        {txn.dateTime}
                      </p>
                    </div>
                  </div>

                  {/* Transaction Details */}
                  <div className="flex flex-wrap gap-4 md:gap-6 text-sm">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                        Reference
                      </span>
                      <span className="font-mono text-xs font-medium">{txn.referenceId}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                        Amount
                      </span>
                      <span className="font-display font-semibold text-sm">N${txn.amount}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                        Service Fee
                      </span>
                      <span className="text-xs text-ink/50">N${txn.serviceFee}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                        Payout
                      </span>
                      <span className="text-xs text-ink/50">N${txn.therapistPayout}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      onClick={() => handleVerifyEft(txn.id)}
                      className="rounded-full bg-sage hover:bg-sage-dark text-cream text-[10px] font-bold uppercase tracking-widest h-9 px-4"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                      Verify EFT
                    </Button>
                    <Button
                      onClick={() => handleFlagEft(txn.id)}
                      variant="outline"
                      className="rounded-full text-[10px] font-bold uppercase tracking-widest border-ink/10 hover:bg-terra/5 hover:text-terra hover:border-terra/20 h-9 px-4"
                    >
                      <Flag className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                      Flag
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Verified EFTs (collapsed) */}
      {verifiedEft.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            Verified EFTs — {verifiedEft.length}
          </h2>
          <div className="space-y-2">
            {verifiedEft.map((txn) => (
              <div
                key={txn.id}
                className="bg-white rounded-2xl border border-ink/6 p-4 flex items-center gap-4 opacity-70"
              >
                <CheckCircle2 className="w-5 h-5 text-sage shrink-0" strokeWidth={1.5} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium">{txn.referenceId}</span>
                    <span className="text-ink/20 text-xs">·</span>
                    <span className="text-xs text-ink/50">{txn.clientName}</span>
                  </div>
                </div>
                <span className="font-display font-semibold text-sm">N${txn.amount}</span>
                <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                  Verified
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payout Settlement */}
      <div className="space-y-4">
        <h2 className="text-[10px] uppercase tracking-widest font-bold text-ink/40 flex items-center gap-2">
          <CreditCard className="w-3.5 h-3.5" strokeWidth={1.5} />
          Payout Settlement — {claimedPayouts.length} claimed
        </h2>

        {claimedPayouts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 border border-ink/8 text-center">
            <CreditCard className="w-12 h-12 text-ink/20 mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold">No pending payouts</h3>
            <p className="text-sm text-ink/40 font-light mt-1">
              All claimed payouts have been settled.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {claimedPayouts.map((txn, i) => (
              <motion.div
                key={txn.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                className="bg-white rounded-2xl border border-ink/6 p-5 hover:border-ink/15 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-ink text-cream flex items-center justify-center font-display font-semibold text-xs shrink-0">
                      {txn.therapistInitials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-sm">{txn.therapistName}</h3>
                      <p className="text-[10px] text-ink/30 font-light">
                        {txn.referenceId} · {txn.dateTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 md:gap-6 text-sm">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                        Payout Amount
                      </span>
                      <span className="font-display font-semibold text-sm">N${txn.therapistPayout}</span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-ink/30 font-bold block">
                        EFT Status
                      </span>
                      <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                        {txn.eftStatus === "verified" ? "Verified" : "Pending"}
                      </Badge>
                    </div>
                  </div>

                  <Button
                    onClick={() => handleSettlePayout(txn.id)}
                    className="rounded-full bg-ink hover:bg-ink/80 text-cream text-[10px] font-bold uppercase tracking-widest h-9 px-4 shrink-0"
                    disabled={txn.eftStatus !== "verified"}
                  >
                    <Wallet className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                    Settle
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Weekly Settlement Summary */}
      <div className="bg-white rounded-2xl border border-ink/6 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg font-semibold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-ink/40" strokeWidth={1.5} />
            Weekly Settlement Summary
          </h2>
          <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">
            This Week
          </span>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Settled Payouts</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                {thisWeekSettled.length} transactions processed
              </p>
            </div>
            <span className="font-display font-semibold text-sage">N${thisWeekSettledTotal.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Pending Settlement</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                Awaiting EFT verification or therapist claim
              </p>
            </div>
            <span className="font-display font-semibold text-terra">N${totalPendingPayouts.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Service Fees Collected</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                Platform revenue (5% of all transactions)
              </p>
            </div>
            <span className="font-display font-semibold text-ink">N${totalServiceFees.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-ink/6 flex items-center justify-between">
          <span className="text-sm font-medium">Next Payout Run</span>
          <Badge className="bg-ink text-cream border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
            <Calendar className="w-3 h-3 mr-1" strokeWidth={1.5} />
            Friday
          </Badge>
        </div>
      </div>

      {/* Compliance Footer */}
      <div className="bg-ink/[0.03] rounded-2xl p-5 flex items-center gap-3 border border-ink/5">
        <Lock className="w-4 h-4 text-ink/30 shrink-0" strokeWidth={1.5} />
        <p className="text-xs text-ink/40 font-light leading-relaxed">
          All financial data is processed in compliance with the{" "}
          <strong className="font-medium text-ink/60">Namibia Data Protection Act 2020</strong>.
          Trust account holdings are reconciled weekly against bank statements.
        </p>
      </div>
    </motion.div>
  );
}

// ─── System Health View ──────────────────────────────────────────────────────
function SystemHealthView() {
  const pendingEftCount = transactions.filter((t) => t.eftStatus === "pending").length;
  const pendingPayoutCount = transactions.filter((t) => t.payoutStatus === "claimed").length;
  const trustBalance = transactions.reduce((sum, t) => sum + t.amount, 0);

  const metrics = [
    { label: "Total Users", value: "2,847", icon: Users, change: "+12%" },
    { label: "Total Therapists", value: "6", icon: UserCheck, change: "+1" },
    { label: "Total Sessions", value: "1,203", icon: BarChart3, change: "+8%" },
    { label: "Queue Pending", value: "2", icon: FileWarning, change: "-1" },
    { label: "Trust Balance", value: `N$${trustBalance.toLocaleString()}`, icon: Wallet, change: "Live" },
    { label: "Pending EFTs", value: `${pendingEftCount}`, icon: ArrowRightLeft, change: "Action" },
    { label: "Pending Payouts", value: `${pendingPayoutCount}`, icon: CreditCard, change: "Action" },
  ];

  const systemStatus = [
    { name: "Application Server", status: "operational", icon: Server },
    { name: "Database", status: "operational", icon: Database },
    { name: "Video Service", status: "operational", icon: Globe },
    { name: "Notification Service", status: "degraded", icon: Bell },
    { name: "Backup System", status: "operational", icon: HardDrive },
  ];

  const [complianceChecks] = useState([
    { name: "Namibia Data Protection Act 2020", status: "compliant" },
    { name: "HPCNA Registry Sync", status: "compliant" },
    { name: "Data Retention Policy", status: "compliant" },
    { name: "Encryption at Rest", status: "compliant" },
    { name: "Session Recording Consent", status: "review" },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink">
          System Health
        </h1>
        <p className="text-ink/50 mt-2 text-base font-light">
          Platform metrics and operational status
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06, duration: 0.35 }}
            className="bg-white rounded-2xl border border-ink/6 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <metric.icon className="w-5 h-5 text-ink/30" strokeWidth={1.5} />
              <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                metric.change === "Action"
                  ? "text-terra bg-terra/10"
                  : metric.change === "Live"
                    ? "text-sage bg-sage/10"
                    : "text-sage bg-sage/10"
              }`}>
                {metric.change}
              </span>
            </div>
            <p className="font-display text-2xl font-semibold text-ink">
              {metric.value}
            </p>
            <p className="text-[10px] uppercase tracking-widest font-bold text-ink/30 mt-1">
              {metric.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Active Sessions + Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Sessions */}
        <div className="bg-white rounded-2xl border border-ink/6 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-lg font-semibold">Active Sessions Today</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-sage rounded-full animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-sage">
                Live
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink/60 font-light">Video Sessions</span>
              <span className="font-display font-semibold">14</span>
            </div>
            <Progress value={70} className="h-2 rounded-full" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink/60 font-light">Phone Sessions</span>
              <span className="font-display font-semibold">6</span>
            </div>
            <Progress value={30} className="h-2 rounded-full" />
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink/60 font-light">In-Person</span>
              <span className="font-display font-semibold">3</span>
            </div>
            <Progress value={15} className="h-2 rounded-full" />
          </div>

          <div className="mt-6 pt-5 border-t border-ink/6 flex items-center justify-between">
            <span className="text-sm font-medium">Total Active</span>
            <span className="font-display text-2xl font-semibold text-ink">23</span>
          </div>
        </div>

        {/* Verification Queue Status */}
        <div className="bg-white rounded-2xl border border-ink/6 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-lg font-semibold">Verification Queue</h2>
            <span className="text-[10px] uppercase tracking-widest font-bold text-ink/40">
              This Week
            </span>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-sage rounded-full" />
                <span className="text-sm text-ink/60 font-light">Approved</span>
              </div>
              <span className="font-display font-semibold">4</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-terra rounded-full" />
                <span className="text-sm text-ink/60 font-light">Pending</span>
              </div>
              <span className="font-display font-semibold">2</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-destructive rounded-full" />
                <span className="text-sm text-ink/60 font-light">Rejected</span>
              </div>
              <span className="font-display font-semibold">1</span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-ink/6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-ink/60 font-light">Processing Rate</span>
              <span className="font-display font-semibold text-sage">85%</span>
            </div>
            <Progress value={85} className="h-3 rounded-full" />
            <p className="text-[10px] text-ink/30 font-light mt-2">
              Average review time: 1.8 days
            </p>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-2xl border border-ink/6 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg font-semibold">Service Status</h2>
          <Button
            variant="ghost"
            className="rounded-full text-[10px] font-bold uppercase tracking-widest text-ink/40 hover:text-ink"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
            Refresh
          </Button>
        </div>

        <div className="space-y-3">
          {systemStatus.map((service) => (
            <div
              key={service.name}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-ink/[0.02] transition-colors"
            >
              <service.icon className="w-5 h-5 text-ink/30 shrink-0" />
              <span className="text-sm font-medium flex-1">{service.name}</span>
              {service.status === "operational" ? (
                <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                  <CheckCircle2 className="w-3 h-3 mr-0.5" strokeWidth={1.5} />
                  Operational
                </Badge>
              ) : (
                <Badge className="bg-terra/10 text-terra border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                  <AlertTriangle className="w-3 h-3 mr-0.5" strokeWidth={1.5} />
                  Degraded
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Status */}
      <div className="bg-white rounded-2xl border border-ink/6 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-5 h-5 text-ink" strokeWidth={1.5} />
          <h2 className="font-display text-lg font-semibold">Compliance Status</h2>
        </div>

        <div className="space-y-3">
          {complianceChecks.map((check) => (
            <div
              key={check.name}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-ink/[0.02] transition-colors"
            >
              {check.status === "compliant" ? (
                <CheckCircle2 className="w-5 h-5 text-sage shrink-0" strokeWidth={1.5} />
              ) : (
                <AlertTriangle className="w-5 h-5 text-terra shrink-0" strokeWidth={1.5} />
              )}
              <span className="text-sm font-medium flex-1">{check.name}</span>
              {check.status === "compliant" ? (
                <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                  Compliant
                </Badge>
              ) : (
                <Badge className="bg-terra/10 text-terra border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                  Under Review
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Settings View ───────────────────────────────────────────────────────────
function SettingsView() {
  const [emergencyRedirect, setEmergencyRedirect] = useState(true);
  const [dataRetention, setDataRetention] = useState(true);
  const [sessionRecording, setSessionRecording] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoApprove, setAutoApprove] = useState(false);
  const [serviceFeePercent, setServiceFeePercent] = useState(5);
  const [payoutSchedule, setPayoutSchedule] = useState<"weekly" | "biweekly" | "monthly">("weekly");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink">
          Settings
        </h1>
        <p className="text-ink/50 mt-2 text-base font-light">
          Platform configuration and policies
        </p>
      </div>

      {/* Platform Configuration */}
      <div className="bg-white rounded-2xl border border-ink/6 p-6">
        <h2 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
          <ToggleLeft className="w-5 h-5 text-ink/40" strokeWidth={1.5} />
          Platform Configuration
        </h2>

        <div className="space-y-6">
          {/* Auto-approve verified licenses */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold">Auto-approve verified HPCNA licenses</h3>
              <p className="text-xs text-ink/40 font-light mt-0.5">
                Automatically approve therapists whose HPCNA number passes registry validation.
              </p>
            </div>
            <Switch
              checked={autoApprove}
              onCheckedChange={setAutoApprove}
            />
          </div>

          <div className="border-t border-ink/6" />

          {/* Session Recording */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold">Session Recording</h3>
              <p className="text-xs text-ink/40 font-light mt-0.5">
                Allow therapists to record sessions with patient consent. Recordings are encrypted.
              </p>
            </div>
            <Switch
              checked={sessionRecording}
              onCheckedChange={setSessionRecording}
            />
          </div>

          <div className="border-t border-ink/6" />

          {/* Email Notifications */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold">Admin Email Notifications</h3>
              <p className="text-xs text-ink/40 font-light mt-0.5">
                Receive email alerts for new verification submissions and system events.
              </p>
            </div>
            <Switch
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>
        </div>
      </div>

      {/* Trust Account & Financial Settings */}
      <div className="bg-white rounded-2xl border border-ink/6 p-6">
        <h2 className="font-display text-lg font-semibold mb-6 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-ink/40" strokeWidth={1.5} />
          Trust Account & Financial Settings
        </h2>

        <div className="space-y-6">
          {/* Trust Account Details */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Trust Account Details</h3>
            <div className="bg-ink/[0.02] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
                  Bank
                </span>
                <span className="text-sm font-medium">Bank Windhoek</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
                  Account Name
                </span>
                <span className="text-sm font-medium">BetterMinds Trust Account</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
                  Account No.
                </span>
                <span className="font-mono text-sm font-medium">8003 291 457</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
                  Branch Code
                </span>
                <span className="font-mono text-sm font-medium">482172</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
                  Status
                </span>
                <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                  <CheckCircle2 className="w-3 h-3 mr-0.5" strokeWidth={1.5} />
                  Active
                </Badge>
              </div>
            </div>
          </div>

          <div className="border-t border-ink/6" />

          {/* Service Fee Percentage */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Percent className="w-4 h-4 text-ink/40" strokeWidth={1.5} />
                Service Fee Percentage
              </h3>
              <p className="text-xs text-ink/40 font-light mt-0.5">
                Platform commission deducted from each session payment before therapist payout.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-ink/[0.03] rounded-full border border-ink/10">
                <button
                  onClick={() => setServiceFeePercent(Math.max(1, serviceFeePercent - 1))}
                  className="w-8 h-8 flex items-center justify-center text-ink/40 hover:text-ink transition-colors"
                  aria-label="Decrease fee"
                >
                  −
                </button>
                <span className="font-display font-semibold text-sm w-12 text-center">
                  {serviceFeePercent}%
                </span>
                <button
                  onClick={() => setServiceFeePercent(Math.min(20, serviceFeePercent + 1))}
                  className="w-8 h-8 flex items-center justify-center text-ink/40 hover:text-ink transition-colors"
                  aria-label="Increase fee"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-ink/6" />

          {/* Payout Schedule */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-ink/40" strokeWidth={1.5} />
                Payout Schedule
              </h3>
              <p className="text-xs text-ink/40 font-light mt-0.5">
                How often therapist payouts are settled to their bank accounts.
              </p>
            </div>
            <div className="flex gap-2">
              {([
                { key: "weekly" as const, label: "Weekly" },
                { key: "biweekly" as const, label: "Bi-Weekly" },
                { key: "monthly" as const, label: "Monthly" },
              ]).map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setPayoutSchedule(opt.key)}
                  className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                    payoutSchedule === opt.key
                      ? "bg-ink text-cream"
                      : "bg-ink/[0.03] border border-ink/10 text-ink/50 hover:border-ink/20"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {payoutSchedule === "weekly" && (
            <div className="bg-ink/[0.02] rounded-2xl p-4 flex items-center justify-between">
              <span className="text-xs text-ink/50 font-light">Next payout run</span>
              <Badge className="bg-ink text-cream border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                <Calendar className="w-3 h-3 mr-1" strokeWidth={1.5} />
                Every Friday
              </Badge>
            </div>
          )}
          {payoutSchedule === "biweekly" && (
            <div className="bg-ink/[0.02] rounded-2xl p-4 flex items-center justify-between">
              <span className="text-xs text-ink/50 font-light">Next payout run</span>
              <Badge className="bg-ink text-cream border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                <Calendar className="w-3 h-3 mr-1" strokeWidth={1.5} />
                Every Other Friday
              </Badge>
            </div>
          )}
          {payoutSchedule === "monthly" && (
            <div className="bg-ink/[0.02] rounded-2xl p-4 flex items-center justify-between">
              <span className="text-xs text-ink/50 font-light">Next payout run</span>
              <Badge className="bg-ink text-cream border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
                <Calendar className="w-3 h-3 mr-1" strokeWidth={1.5} />
                Last Friday of Month
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Emergency Support Redirect */}
      <div className="bg-white rounded-2xl border-2 border-terra/20 p-6">
        <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2 text-terra">
          <Phone className="w-5 h-5" strokeWidth={1.5} />
          Emergency Support Redirect
        </h2>
        <p className="text-sm text-ink/50 font-light leading-relaxed mb-5">
          When a user indicates they are in crisis, they are redirected to emergency support
          services. This feature is mandatory and cannot be disabled.
        </p>

        <div className="bg-terra/5 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
              Service
            </span>
            <span className="text-sm font-medium">Namibia Crisis Line</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
              Number
            </span>
            <span className="text-sm font-mono font-medium">+264 61 232 221</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
              Status
            </span>
            <Badge className="bg-sage/10 text-sage border-0 rounded-full text-[8px] uppercase tracking-widest font-bold">
              <CheckCircle2 className="w-3 h-3 mr-0.5" strokeWidth={1.5} />
              Active — Always On
            </Badge>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Switch
            checked={emergencyRedirect}
            onCheckedChange={setEmergencyRedirect}
            disabled
          />
          <span className="text-xs text-ink/40 font-light">
            Emergency redirect is always enabled — cannot be turned off
          </span>
        </div>
      </div>

      {/* Data Retention Policy */}
      <div className="bg-white rounded-2xl border border-ink/6 p-6">
        <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-ink/40" strokeWidth={1.5} />
          Data Retention Policy
        </h2>
        <p className="text-sm text-ink/50 font-light leading-relaxed mb-5">
          Data retention periods are configured in accordance with the{" "}
          <strong className="font-medium text-ink/60">Namibia Data Protection Act 2020</strong>.
          Patients may request data deletion at any time.
        </p>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Session Notes</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                Clinical notes and session transcripts
              </p>
            </div>
            <span className="text-sm font-mono font-medium text-ink/60">7 years</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Verification Documents</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                HPCNA certificates and ID documents
              </p>
            </div>
            <span className="text-sm font-mono font-medium text-ink/60">5 years</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Platform Logs</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                System access logs and audit trails
              </p>
            </div>
            <span className="text-sm font-mono font-medium text-ink/60">2 years</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-ink/[0.02] rounded-2xl">
            <div>
              <h4 className="text-sm font-semibold">Anonymous Analytics</h4>
              <p className="text-[10px] text-ink/40 font-light mt-0.5">
                Aggregated, de-identified usage data
              </p>
            </div>
            <span className="text-sm font-mono font-medium text-ink/60">Indefinite</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <Switch
            checked={dataRetention}
            onCheckedChange={setDataRetention}
          />
          <span className="text-xs text-ink/40 font-light">
            Auto-delete expired data on schedule
          </span>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl border-2 border-destructive/15 p-6">
        <h2 className="font-display text-lg font-semibold mb-2 flex items-center gap-2 text-destructive">
          <AlertTriangle className="w-5 h-5" strokeWidth={1.5} />
          Danger Zone
        </h2>
        <p className="text-sm text-ink/50 font-light leading-relaxed mb-5">
          Irreversible actions. Proceed with caution.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            className="rounded-full text-xs font-bold uppercase tracking-widest border-destructive/20 text-destructive hover:bg-destructive/5 hover:border-destructive/30"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
            Purge Expired Data
          </Button>
          <Button
            variant="outline"
            className="rounded-full text-xs font-bold uppercase tracking-widest border-destructive/20 text-destructive hover:bg-destructive/5 hover:border-destructive/30"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
            Reset Queue
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Admin Portal ───────────────────────────────────────────────────────
function AdminSidebar() {
  const { adminView, setAdminView, setActiveRole } = useAppStore();

  return (
    <aside className="hidden md:flex w-64 lg:w-72 bg-ink flex-col sticky top-0 h-screen z-50">
      {/* Logo */}
      <div className="p-8">
        <Logo size="md" theme="ink-light" />
        <p className="text-[8px] uppercase tracking-[0.25em] text-cream/30 font-bold mt-2 ml-[52px]">
          Super Admin
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {adminNavItems.map((item) => {
          const isActive = adminView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setAdminView(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-cream/10 text-cream"
                  : "text-cream/40 hover:bg-cream/5 hover:text-cream/70"
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${isActive ? "text-cream" : "opacity-50"}`}
              />
              <span className="font-medium text-sm flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="bg-cream text-ink text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              {isActive && (
                <ChevronRight className="w-4 h-4 text-cream/40" strokeWidth={1.5} />
              )}
            </button>
          );
        })}
      </nav>

      {/* System Status */}
      <div className="px-6 mb-4">
        <div className="bg-cream/5 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-sage rounded-full" />
            <span className="text-[9px] uppercase tracking-widest font-bold text-cream/40">
              System Status
            </span>
          </div>
          <p className="text-xs text-cream/60 font-light">All services operational</p>
        </div>
      </div>

      {/* Switch Portal */}
      <div className="px-6 mb-2">
        <button
          onClick={() => {
            setActiveRole(null);
            useAppStore.getState().setPhase("role-select");
            useAppStore.getState().setOnboardingComplete(false);
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-cream/30 hover:text-cream/60 hover:bg-cream/5 transition-colors"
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
            useAppStore.getState().setAdminView("queue");
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-cream/30 hover:text-red-400 hover:bg-red-400/5 transition-colors"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </div>

      {/* Admin Profile */}
      <div className="p-6 border-t border-cream/10">
        <div className="flex items-center gap-4 p-3 bg-cream/5 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-cream text-ink flex items-center justify-center font-display font-semibold text-sm">
            SA
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-cream truncate">Super Admin</p>
            <p className="text-[9px] text-cream/40 uppercase tracking-widest font-bold">
              Engine Room
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function AdminMobileHeader() {
  const { adminView, setAdminView, setSidebarOpen, sidebarOpen, setActiveRole } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="md:hidden sticky top-0 z-50 bg-ink px-6 pt-6 pb-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Logo size="sm" theme="ink-light" showWordmark={false} />
        <div>
          <span className="font-display font-semibold text-lg tracking-tight text-cream">
            Admin
          </span>
          <p className="text-[7px] uppercase tracking-[0.2em] text-cream/30 font-bold -mt-0.5">
            Super Admin Console
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[9px] uppercase tracking-widest font-bold text-cream/40">
          {adminNavItems.find((n) => n.id === adminView)?.label}
        </span>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-9 h-9 rounded-full bg-cream/10 flex items-center justify-center text-cream/60"
          aria-label="Toggle menu"
        >
          {sidebarOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
        </button>
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 rounded-full bg-cream/10 border border-ink/10 flex items-center justify-center overflow-hidden font-display text-xs text-cream font-bold"
          >
            AU
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="absolute right-0 top-12 w-56 bg-ink rounded-2xl border border-ink/10 shadow-xl shadow-ink/20 z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-ink/5">
                  <p className="text-xs font-semibold text-cream">Admin User</p>
                  <p className="text-[9px] text-cream/40 font-bold uppercase tracking-widest mt-0.5">Super Administrator</p>
                </div>
                <div className="py-2">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveRole(null);
                      useAppStore.getState().setPhase("role-select");
                      useAppStore.getState().setOnboardingComplete(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-cream/60 font-light hover:bg-ink/5 transition-colors flex items-center gap-3"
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
                      useAppStore.getState().setAdminView("queue");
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
      </div>
    </header>
  );
}

function AdminMobileNav() {
  const { adminView, setAdminView, sidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <>
      {/* Mobile Dropdown Nav */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-ink overflow-hidden z-40"
          >
            <nav className="px-4 py-3 space-y-1">
              {adminNavItems.map((item) => {
                const isActive = adminView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setAdminView(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? "bg-cream/10 text-cream"
                        : "text-cream/40 hover:bg-cream/5"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{item.label}</span>
                    {item.badge && (
                      <span className="bg-cream text-ink text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center ml-auto">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-ink/95 backdrop-blur-xl border-t border-cream/10 z-50">
        <div className="flex justify-around items-center h-20 px-4 pb-2">
          {adminNavItems.map((item) => {
            const isActive = adminView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAdminView(item.id)}
                className={`flex flex-col items-center gap-1.5 transition-colors ${
                  isActive ? "text-cream" : "text-cream/25"
                }`}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-[8px] font-bold uppercase tracking-widest">
                  {item.id === "queue"
                    ? "Queue"
                    : item.id === "therapists"
                      ? "Staff"
                      : item.id === "financials"
                        ? "Finance"
                        : item.id === "system"
                          ? "Health"
                          : "Config"}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

// ─── View Renderer ───────────────────────────────────────────────────────────
function AdminViewRenderer() {
  const { adminView } = useAppStore();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={adminView}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {adminView === "queue" && <VerificationQueueView />}
        {adminView === "therapists" && <TherapistsOverviewView />}
        {adminView === "financials" && <FinancialsView />}
        {adminView === "system" && <SystemHealthView />}
        {adminView === "settings" && <SettingsView />}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Exported Component ──────────────────────────────────────────────────────
export default function AdminPortal() {
  return (
    <div data-theme="superadmin" className="flex min-h-screen flex-col md:flex-row">
      {/* Sidebar (Desktop Only) */}
      <AdminSidebar />

      {/* Mobile Header */}
      <AdminMobileHeader />

      {/* Mobile Dropdown Nav */}
      <AdminMobileNav />

      {/* Content Area */}
      <main className="flex-1 flex flex-col min-h-screen bg-[#f0ede6]">
        {/* Desktop Top Bar */}
        <div className="hidden md:flex h-16 items-center justify-between px-10 sticky top-0 z-40 bg-[#f0ede6]/70 backdrop-blur-md border-b border-ink/5">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/25">
            Super Admin Console · BetterMinds Namibia
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-ink/30 font-light">
              {new Date().toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <AdminNotificationBell />
            <div className="w-px h-4 bg-ink/10" />
            <button
              onClick={() => useAppStore.getState().setAdminView("system")}
              className="text-[10px] uppercase tracking-widest font-bold text-ink/30 hover:text-ink/60 transition-colors flex items-center gap-1.5"
            >
              <Activity className="w-3 h-3" strokeWidth={1.5} />
              System Health
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-6 md:px-10 py-8 max-w-7xl mx-auto w-full pb-32 md:pb-12">
          <AdminViewRenderer />
        </div>

        {/* Desktop Footer */}
        <footer className="hidden md:flex items-center justify-between px-10 py-6 border-t border-ink/5 mt-auto">
          <p className="text-[10px] uppercase tracking-widest font-bold text-ink/15">
            © 2026 BetterMinds Namibia · Cypmur Investments CC
          </p>
          <div className="flex gap-6 text-[10px] uppercase tracking-widest font-bold text-ink/20">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3 h-3" strokeWidth={1.5} />
              Namibia Data Protection Act 2020
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
