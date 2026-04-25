import { create } from "zustand";

export type ViewId = "home" | "explore" | "sessions" | "profile" | "patients" | "schedule" | "notes" | "queue" | "therapists" | "system" | "settings";

export type UserRole = "client" | "therapist" | "superadmin" | null;

interface AppState {
  // Role
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  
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
  activeRole: null,
  setActiveRole: (role) => set({ activeRole: role }),
  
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
