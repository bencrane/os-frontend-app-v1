import { create } from "zustand";

interface AppState {
  isAnonymized: boolean;
  toggleAnonymize: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isAnonymized: false,
  toggleAnonymize: () => set((state) => ({ isAnonymized: !state.isAnonymized })),
}));
