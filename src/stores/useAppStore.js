import { create } from "zustand";
import { persist } from "zustand/middleware";

// Zustand store: global state, like the cart store example in the section.
// Here we keep the patient profile and the favorite doctors.
const useAppStore = create(
  persist(
    (set, get) => ({
      profile: { name: "", email: "", phone: "" },
      favorites: [],

      setProfile: (profile) => set({ profile: profile }),

      toggleFavorite: (doctorId) => {
        const favorites = get().favorites;

        if (favorites.includes(doctorId)) {
          // remove from favorites
          set({ favorites: favorites.filter((id) => id !== doctorId) });
        } else {
          // add to favorites
          set({ favorites: [...favorites, doctorId] });
        }
      },
    }),
    { name: "medical-app-store" }
  )
);

export default useAppStore;
