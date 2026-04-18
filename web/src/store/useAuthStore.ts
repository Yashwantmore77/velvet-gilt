import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { VelvetUser } from '@/data/user';

interface AuthState {
  isLoggedIn: boolean;
  user: VelvetUser | null;
  token: string | null;
  login: (user: VelvetUser, token: string) => void;
  logout: () => void;
}

/**
 * Standardized Authentication Store.
 * Rule: Store { user, isLoggedIn, token } for session management.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      user: null,
      token: null,
      login: (user: VelvetUser, token: string) => {
        set({ isLoggedIn: true, user, token });
      },
      logout: () => {
        set({ isLoggedIn: false, user: null, token: null });
        // Optional: clear local storage token if not using persist
      },
    }),
    {
      name: 'velvet-auth',
    }
  )
);
