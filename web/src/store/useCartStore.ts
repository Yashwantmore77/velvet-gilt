import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProductById } from '../data/products';
import { fetchUserCart, syncUserCart } from '../lib/api';

export interface HamperItem {
  productId: string;
  quantity: number;
}

export interface CartItemOptions {
  box?: string;
  items?: HamperItem[];
  personalMessage?: string;
  ribbonColor?: string;
  isBespoke?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  options?: CartItemOptions;
}

interface CartState {
  items: CartItem[];
  giftMessage: string;
  giftStyle: string;
  addItem: (productId: string, quantity?: number, options?: CartItemOptions) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  setGiftMessage: (message: string) => void;
  setGiftStyle: (style: string) => void;
  clearCart: () => void;
  total: () => number;
  setItems: (items: CartItem[]) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      giftMessage: '',
      giftStyle: 'copperplate',
      
      addItem: (productId, quantity = 1, options) => {
        set((state) => {
          // Find existing item with exact same options
          const existingItemIndex = state.items.findIndex(
            item => item.productId === productId && JSON.stringify(item.options) === JSON.stringify(options)
          );

          let newItems;
          if (existingItemIndex > -1) {
            newItems = [...state.items];
            newItems[existingItemIndex].quantity += quantity;
          } else {
            newItems = [
              ...state.items,
              { id: Math.random().toString(36).substr(2, 9), productId, quantity, options }
            ];
          }
          return { items: newItems };
        });
      },

      removeItem: (itemId: string) => set((state) => ({
        items: state.items.filter(item => item.id !== itemId)
      })),

      updateQuantity: (itemId: string, quantity: number) => set((state) => ({
        items: state.items.map(item => 
          item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
        )
      })),

      setGiftMessage: (message: string) => set({ giftMessage: message }),
      setGiftStyle: (style: string) => set({ giftStyle: style }),
      
      clearCart: () => set({ items: [], giftMessage: '', giftStyle: 'copperplate' }),
      
      total: () => {
        const { items } = get();
        return items.reduce((totalPrice, item) => {
          const product = getProductById(item.productId);
          return totalPrice + ((product?.price || 0) * item.quantity);
        }, 0);
      },

      setItems: (items) => set({ items }),
    }),
    {
      name: 'velvet-cart',
    }
  )
);
