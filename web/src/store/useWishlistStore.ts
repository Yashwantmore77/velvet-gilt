import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  items: string[]; // Store product IDs as strings
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  toggleItem: (id: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (id: string) => set((state) => ({ 
        items: state.items.includes(id) ? state.items : [...state.items, id] 
      })),
      removeItem: (id: string) => set((state) => ({ 
        items: state.items.filter((i) => i !== id) 
      })),
      toggleItem: (id: string) => set((state) => ({
        items: state.items.includes(id) 
          ? state.items.filter((i) => i !== id) 
          : [...state.items, id]
      })),
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'velvet-wishlist',
    }
  )
);
