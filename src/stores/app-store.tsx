"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";

export type ViewId =
  | "home"
  | "explore"
  | "sessions"
  | "profile"
  | "support"
  | "patients"
  | "schedule"
  | "notes"
  | "queue"
  | "therapists"
  | "financials"
  | "system"
  | "settings"
  | "earnings";

export type UserRole = "client" | "therapist" | "superadmin" | null;
export type OnboardingPhase = "role-select" | "account-creation" | "onboarding" | "portal";

interface AppStateValues {
  phase: OnboardingPhase;
  activeRole: UserRole;
  onboardingStep: number;
  onboardingComplete: boolean;
  clientConcerns: string[];
  clientLanguages: string[];
  clientProfilePhoto: string | null;
  therapistHpcna: string;
  therapistPortrait: string | null;
  therapistRate: string;
  therapistSpecialty: string;
  therapistTitle: string;
  therapistCertificate: string | null;
  therapistCertificateName: string;
  therapistLanguages: string[];
  therapistBankName: string;
  therapistAccountNumber: string;
  therapistBranchCode: string;
  therapistAccountHolder: string;
  activeView: ViewId;
  therapistView: ViewId;
  adminView: ViewId;
  sidebarOpen: boolean;
  dailyNote: string;
  anonymousMode: boolean;
  dataSharing: boolean;
  clinicalNote: string;
  selectedQueueItem: string | null;
}

interface AppState extends AppStateValues {
  setPhase: (phase: OnboardingPhase) => void;
  setActiveRole: (role: UserRole) => void;
  setOnboardingStep: (step: number) => void;
  setOnboardingComplete: (complete: boolean) => void;
  setClientConcerns: (concerns: string[]) => void;
  setClientLanguages: (langs: string[]) => void;
  setClientProfilePhoto: (photo: string | null) => void;
  setTherapistHpcna: (num: string) => void;
  setTherapistPortrait: (portrait: string | null) => void;
  setTherapistRate: (rate: string) => void;
  setTherapistSpecialty: (spec: string) => void;
  setTherapistTitle: (title: string) => void;
  setTherapistCertificate: (cert: string | null) => void;
  setTherapistCertificateName: (name: string) => void;
  setTherapistLanguages: (langs: string[]) => void;
  setTherapistBankName: (bank: string) => void;
  setTherapistAccountNumber: (acc: string) => void;
  setTherapistBranchCode: (code: string) => void;
  setTherapistAccountHolder: (name: string) => void;
  setActiveView: (view: ViewId) => void;
  setTherapistView: (view: ViewId) => void;
  setAdminView: (view: ViewId) => void;
  setSidebarOpen: (open: boolean) => void;
  setDailyNote: (note: string) => void;
  setAnonymousMode: (mode: boolean) => void;
  setDataSharing: (sharing: boolean) => void;
  setClinicalNote: (note: string) => void;
  setSelectedQueueItem: (id: string | null) => void;
  resetAppState: () => void;
}

const STORAGE_KEY = "betterminds-demo-app-state";

const defaultState: AppStateValues = {
  phase: "role-select",
  activeRole: null,
  onboardingStep: 1,
  onboardingComplete: false,
  clientConcerns: [],
  clientLanguages: [],
  clientProfilePhoto: null,
  therapistHpcna: "",
  therapistPortrait: null,
  therapistRate: "",
  therapistSpecialty: "",
  therapistTitle: "",
  therapistCertificate: null,
  therapistCertificateName: "",
  therapistLanguages: [],
  therapistBankName: "",
  therapistAccountNumber: "",
  therapistBranchCode: "",
  therapistAccountHolder: "",
  activeView: "home",
  therapistView: "patients",
  adminView: "queue",
  sidebarOpen: false,
  dailyNote: "",
  anonymousMode: true,
  dataSharing: true,
  clinicalNote: "",
  selectedQueueItem: null,
};

type Action =
  | { type: "patch"; patch: Partial<AppStateValues> }
  | { type: "hydrate"; state: Partial<AppStateValues> }
  | { type: "reset" };

function reducer(state: AppStateValues, action: Action): AppStateValues {
  switch (action.type) {
    case "patch":
      return { ...state, ...action.patch };
    case "hydrate":
      return { ...defaultState, ...action.state };
    case "reset":
      return defaultState;
    default:
      return state;
  }
}

const AppStoreContext = createContext<AppState | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, defaultState);
  const hasHydrated = useRef(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored) as Partial<AppStateValues>;
        dispatch({ type: "hydrate", state: parsed });
      }
    } catch (error) {
      console.error("Failed to restore BetterMinds app state", error);
    } finally {
      hasHydrated.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated.current) {
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to persist BetterMinds app state", error);
    }
  }, [state]);

  const value = useMemo<AppState>(
    () => ({
      ...state,
      setPhase: (phase) => dispatch({ type: "patch", patch: { phase } }),
      setActiveRole: (activeRole) =>
        dispatch({ type: "patch", patch: { activeRole } }),
      setOnboardingStep: (onboardingStep) =>
        dispatch({ type: "patch", patch: { onboardingStep } }),
      setOnboardingComplete: (onboardingComplete) =>
        dispatch({ type: "patch", patch: { onboardingComplete } }),
      setClientConcerns: (clientConcerns) =>
        dispatch({ type: "patch", patch: { clientConcerns } }),
      setClientLanguages: (clientLanguages) =>
        dispatch({ type: "patch", patch: { clientLanguages } }),
      setClientProfilePhoto: (clientProfilePhoto) =>
        dispatch({ type: "patch", patch: { clientProfilePhoto } }),
      setTherapistHpcna: (therapistHpcna) =>
        dispatch({ type: "patch", patch: { therapistHpcna } }),
      setTherapistPortrait: (therapistPortrait) =>
        dispatch({ type: "patch", patch: { therapistPortrait } }),
      setTherapistRate: (therapistRate) =>
        dispatch({ type: "patch", patch: { therapistRate } }),
      setTherapistSpecialty: (therapistSpecialty) =>
        dispatch({ type: "patch", patch: { therapistSpecialty } }),
      setTherapistTitle: (therapistTitle) =>
        dispatch({ type: "patch", patch: { therapistTitle } }),
      setTherapistCertificate: (therapistCertificate) =>
        dispatch({ type: "patch", patch: { therapistCertificate } }),
      setTherapistCertificateName: (therapistCertificateName) =>
        dispatch({ type: "patch", patch: { therapistCertificateName } }),
      setTherapistLanguages: (therapistLanguages) =>
        dispatch({ type: "patch", patch: { therapistLanguages } }),
      setTherapistBankName: (therapistBankName) =>
        dispatch({ type: "patch", patch: { therapistBankName } }),
      setTherapistAccountNumber: (therapistAccountNumber) =>
        dispatch({ type: "patch", patch: { therapistAccountNumber } }),
      setTherapistBranchCode: (therapistBranchCode) =>
        dispatch({ type: "patch", patch: { therapistBranchCode } }),
      setTherapistAccountHolder: (therapistAccountHolder) =>
        dispatch({ type: "patch", patch: { therapistAccountHolder } }),
      setActiveView: (activeView) =>
        dispatch({ type: "patch", patch: { activeView } }),
      setTherapistView: (therapistView) =>
        dispatch({ type: "patch", patch: { therapistView } }),
      setAdminView: (adminView) =>
        dispatch({ type: "patch", patch: { adminView } }),
      setSidebarOpen: (sidebarOpen) =>
        dispatch({ type: "patch", patch: { sidebarOpen } }),
      setDailyNote: (dailyNote) =>
        dispatch({ type: "patch", patch: { dailyNote } }),
      setAnonymousMode: (anonymousMode) =>
        dispatch({ type: "patch", patch: { anonymousMode } }),
      setDataSharing: (dataSharing) =>
        dispatch({ type: "patch", patch: { dataSharing } }),
      setClinicalNote: (clinicalNote) =>
        dispatch({ type: "patch", patch: { clinicalNote } }),
      setSelectedQueueItem: (selectedQueueItem) =>
        dispatch({ type: "patch", patch: { selectedQueueItem } }),
      resetAppState: () => {
        window.localStorage.removeItem(STORAGE_KEY);
        dispatch({ type: "reset" });
      },
    }),
    [state]
  );

  return (
    <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppStoreContext);

  if (!context) {
    throw new Error("useAppStore must be used within AppStoreProvider");
  }

  return context;
}
