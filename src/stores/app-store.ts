import { create } from "zustand";

export type ViewId = "home" | "explore" | "sessions" | "profile" | "support" | "patients" | "schedule" | "notes" | "queue" | "therapists" | "financials" | "system" | "settings" | "earnings";

export type UserRole = "client" | "therapist" | "superadmin" | null;

export type OnboardingPhase = "role-select" | "onboarding" | "portal";

interface AppState {
  // Phase: role-select → onboarding → portal
  phase: OnboardingPhase;
  setPhase: (phase: OnboardingPhase) => void;

  // Role
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;

  // Onboarding step tracking
  onboardingStep: number;
  setOnboardingStep: (step: number) => void;
  onboardingComplete: boolean;
  setOnboardingComplete: (complete: boolean) => void;

  // Client onboarding data
  clientConcerns: string[];
  setClientConcerns: (concerns: string[]) => void;
  clientLanguages: string[];
  setClientLanguages: (langs: string[]) => void;

  // Therapist onboarding data
  therapistHpcna: string;
  setTherapistHpcna: (num: string) => void;
  therapistPortrait: string | null;
  setTherapistPortrait: (portrait: string | null) => void;
  therapistRate: string;
  setTherapistRate: (rate: string) => void;
  therapistSpecialty: string;
  setTherapistSpecialty: (spec: string) => void;
  therapistTitle: string;
  setTherapistTitle: (title: string) => void;
  therapistCertificate: string | null;
  setTherapistCertificate: (cert: string | null) => void;
  therapistCertificateName: string;
  setTherapistCertificateName: (name: string) => void;
  therapistLanguages: string[];
  setTherapistLanguages: (langs: string[]) => void;

  // E-Office: Payout banking details
  therapistBankName: string;
  setTherapistBankName: (bank: string) => void;
  therapistAccountNumber: string;
  setTherapistAccountNumber: (acc: string) => void;
  therapistBranchCode: string;
  setTherapistBranchCode: (code: string) => void;
  therapistAccountHolder: string;
  setTherapistAccountHolder: (name: string) => void;

  // Client views
  activeView: ViewId;
  setActiveView: (view: ViewId) => void;

  // Therapist views
  therapistView: ViewId;
  setTherapistView: (view: ViewId) => void;

  // Admin views
  adminView: ViewId;
  setAdminView: (view: ViewId) => void;

  // UI state
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  // Client data
  dailyNote: string;
  setDailyNote: (note: string) => void;
  anonymousMode: boolean;
  setAnonymousMode: (mode: boolean) => void;
  dataSharing: boolean;
  setDataSharing: (sharing: boolean) => void;

  // Therapist data
  clinicalNote: string;
  setClinicalNote: (note: string) => void;

  // Admin data
  selectedQueueItem: string | null;
  setSelectedQueueItem: (id: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  phase: "role-select",
  setPhase: (phase) => set({ phase }),

  activeRole: null,
  setActiveRole: (role) => set({ activeRole: role }),

  onboardingStep: 1,
  setOnboardingStep: (step) => set({ onboardingStep: step }),
  onboardingComplete: false,
  setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),

  clientConcerns: [],
  setClientConcerns: (concerns) => set({ clientConcerns: concerns }),
  clientLanguages: [],
  setClientLanguages: (langs) => set({ clientLanguages: langs }),

  therapistHpcna: "",
  setTherapistHpcna: (num) => set({ therapistHpcna: num }),
  therapistPortrait: null,
  setTherapistPortrait: (portrait) => set({ therapistPortrait: portrait }),
  therapistRate: "",
  setTherapistRate: (rate) => set({ therapistRate: rate }),
  therapistSpecialty: "",
  setTherapistSpecialty: (spec) => set({ therapistSpecialty: spec }),
  therapistTitle: "",
  setTherapistTitle: (title) => set({ therapistTitle: title }),
  therapistCertificate: null,
  setTherapistCertificate: (cert) => set({ therapistCertificate: cert }),
  therapistCertificateName: "",
  setTherapistCertificateName: (name) => set({ therapistCertificateName: name }),
  therapistLanguages: [],
  setTherapistLanguages: (langs) => set({ therapistLanguages: langs }),
  therapistBankName: "",
  setTherapistBankName: (bank) => set({ therapistBankName: bank }),
  therapistAccountNumber: "",
  setTherapistAccountNumber: (acc) => set({ therapistAccountNumber: acc }),
  therapistBranchCode: "",
  setTherapistBranchCode: (code) => set({ therapistBranchCode: code }),
  therapistAccountHolder: "",
  setTherapistAccountHolder: (name) => set({ therapistAccountHolder: name }),

  activeView: "home",
  setActiveView: (view) => set({ activeView: view }),

  therapistView: "patients",
  setTherapistView: (view) => set({ therapistView: view }),

  adminView: "queue",
  setAdminView: (view) => set({ adminView: view }),

  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  dailyNote: "",
  setDailyNote: (note) => set({ dailyNote: note }),
  anonymousMode: true,
  setAnonymousMode: (mode) => set({ anonymousMode: mode }),
  dataSharing: true,
  setDataSharing: (sharing) => set({ dataSharing: sharing }),

  clinicalNote: "",
  setClinicalNote: (note) => set({ clinicalNote: note }),

  selectedQueueItem: null,
  setSelectedQueueItem: (id) => set({ selectedQueueItem: id }),
}));
