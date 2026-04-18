'use client';
import { useCartStore } from '@/store/useCartStore';

export default function AddToCart({ productId, title }: { productId: string, title?: string }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem(productId, 1);
    // Optional: add a toast notification here
    alert(`Added ${title || 'item'} to cart!`);
  };

  return (
    <button onClick={handleAdd} className="w-full flex items-center justify-center gap-3 bg-secondary text-on-secondary py-5 rounded-xl font-label font-bold text-lg gold-shimmer hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg hover:shadow-xl mt-8">
      <span className="material-symbols-outlined">add_shopping_cart</span>
      Add to Shopping Bag
    </button>
  );
}
