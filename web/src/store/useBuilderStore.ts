import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BoxType {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
}

export interface BuilderState {
  selectedBox: BoxType | null;
  items: { productId: string; quantity: number }[];
  ribbonColor: string;
  message: string;
  currentStep: number;
  
  setBox: (box: BoxType) => void;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  setRibbon: (color: string) => void;
  setMessage: (message: string) => void;
  setCurrentStep: (step: number) => void;
  resetBuilder: () => void;
  getBuilderTotal: (getProductPrice: (id: string) => number) => number;
}

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set, get) => ({
      selectedBox: null,
      items: [],
      ribbonColor: 'red',
      message: '',
      currentStep: 1, // 1: Items, 2: Message
      
      setBox: (box: BoxType) => set({ selectedBox: box }),
      
      addItem: (productId: string) => set((state: BuilderState) => {
        const existing = state.items.find(i => i.productId === productId);
        if (existing) {
          return { items: state.items.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i) };
        }
        return { items: [...state.items, { productId, quantity: 1 }] };
      }),
      
      removeItem: (productId: string) => set((state: BuilderState) => {
        const existing = state.items.find(i => i.productId === productId);
        if (existing && existing.quantity > 1) {
          return { items: state.items.map(i => i.productId === productId ? { ...i, quantity: i.quantity - 1 } : i) };
        }
        return { items: state.items.filter(i => i.productId !== productId) };
      }),
      
      setRibbon: (color: string) => set({ ribbonColor: color }),
      
      setMessage: (message: string) => set({ message }),
      
      setCurrentStep: (step: number) => set({ currentStep: step }),
      
      resetBuilder: () => set({ selectedBox: null, items: [], ribbonColor: 'red', message: '', currentStep: 1 }),
      
      getBuilderTotal: (getProductPrice: (id: string) => number) => {
        const state = get();
        const boxPrice = state.selectedBox ? state.selectedBox.price : 0;
        const itemsPrice = state.items.reduce((total: number, item: { productId: string; quantity: number }) => total + (getProductPrice(item.productId) * item.quantity), 0);
        return boxPrice + itemsPrice;
      }
    }),
    {
      name: 'velvet-builder',
    }
  )
);
