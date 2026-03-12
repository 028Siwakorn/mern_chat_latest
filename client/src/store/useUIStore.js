import { create } from "zustand";

export const useUIStore = create((set) => ({
  navbarHidden: false,
  setNavbarHidden: (hidden) => set({ navbarHidden: hidden }),
}));
