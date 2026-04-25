import { create } from "zustand";

export type ViewId = "home" | "explore" | "sessions" | "profile";

interface AppState {
  activeView: ViewId;
  setActiveView: (view: ViewId) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  dailyNote: string;
  setDailyNote: (note: string) => void;
  anonymousMode: boolean;
  setAnonymousMode: (mode: boolean) => void;
  dataSharing: boolean;
  setDataSharing: (sharing: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeView: "home",
  setActiveView: (view) => set({ activeView: view }),
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  dailyNote: "",
  setDailyNote: (note) => set({ dailyNote: note }),
  anonymousMode: true,
  setAnonymousMode: (mode) => set({ anonymousMode: mode }),
  dataSharing: true,
  setDataSharing: (sharing) => set({ dataSharing: sharing }),
}));
