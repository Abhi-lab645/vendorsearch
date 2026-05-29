import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,           // { _id, name, email, role, profileId }
      accessToken: null,
      isAuthenticated: false,

      setAuth: (user, accessToken) => set({
        user,
        accessToken,
        isAuthenticated: true,
      }),

      setAccessToken: (accessToken) => set({ accessToken }),

      logout: () => {
        localStorage.removeItem('refreshToken');
        set({ user: null, accessToken: null, isAuthenticated: false });
      },
    }),
    {
      name: 'messconnect-auth',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
