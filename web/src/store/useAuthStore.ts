import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { VelvetUser } from '@/data/user';

interface AuthState {
  isLoggedIn: boolean;
  user: VelvetUser | null;
  login: (user: VelvetUser) => void;
  logout: () => void;
}

/**
 * Standardized Authentication Store.
 * Rule: Store { user, isLoggedIn } only — NEVER raw JWT tokens.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      user: null,
      login: (user: VelvetUser) => {
        set({ isLoggedIn: true, user });
      },
      logout: () => set({ isLoggedIn: false, user: null }),
    }),
    {
      name: 'velvet-auth',
    }
  )
);
