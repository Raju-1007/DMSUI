import { create } from "zustand";
import { getMe } from "../api";

const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  // Called on app start / refresh
  fetchUser: async () => {
    try {
      const res = await getMe();
      if (res?.success) {
        set({ user: res?.data?.user, loading: false });
      } else {
        set({ user: null, loading: false });
      }
    } catch {
      set({ user: null, loading: false });
    }
  },

  // Called after login
  setUser: (user) => set({ user, loading: false }),

  logout: () => set({ user: null }),
}));

export default useAuthStore;
