import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("connect-now-theme") || "coffee",
  setTheme: (theme) => {
  localStorage.setItem("connect-now-theme", theme);
    set({ theme });
  },
}));
