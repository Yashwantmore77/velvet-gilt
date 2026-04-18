import { create } from 'zustand';

interface UIState {
  isGlobalLoading: boolean;
  setGlobalLoading: (loading: boolean) => void;
  pendingRequests: number;
  startRequest: () => void;
  endRequest: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isGlobalLoading: false,
  pendingRequests: 0,
  setGlobalLoading: (loading) => set({ isGlobalLoading: loading }),
  
  startRequest: () => set((state) => {
    const newPending = state.pendingRequests + 1;
    return { 
      pendingRequests: newPending,
      isGlobalLoading: true 
    };
  }),
  
  endRequest: () => set((state) => {
    const newPending = Math.max(0, state.pendingRequests - 1);
    return { 
      pendingRequests: newPending,
      isGlobalLoading: newPending > 0
    };
  }),
}));
