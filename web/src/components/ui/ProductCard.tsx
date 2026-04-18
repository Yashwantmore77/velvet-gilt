'use client';

import BoutiqueImage from './BoutiqueImage';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useEffect, useState } from 'react';

export interface ProductCardProps {
  id?: string;
  title: string;
  price: number;
  imageUrl: string;
  altText?: string;
  tag?: string;
  className?: string;
  badgeClass?: string;
}

export default function ProductCard({
  id = 'default',
  title,
  price,
  imageUrl,
  altText = "Product Image",
  tag,
  className = "bg-surface-container-lowest",
  badgeClass = "bg-tertiary-fixed text-on-tertiary-fixed-variant"
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { items: wishlistItems, toggleItem } = useWishlistStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false);
    setMounted(true);
  }, []);

  const isFavorited = mounted && wishlistItems.includes(id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(id, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(id);
  };

  return (
    <article className={`group rounded-lg p-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(142,19,12,0.08)] ${className}`}>
      <Link href={`/product/${id}`} className="block">
        <div className="relative aspect-[4/5] rounded-lg overflow-hidden mb-6 bg-surface-dim">
          <BoutiqueImage 
            fill 
            sizes="(max-width: 768px) 100vw, 33vw" 
            className="object-cover group-hover:scale-110 transition-transform duration-500" 
            alt={altText} 
            src={imageUrl}
          />
          {tag && (
            <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${badgeClass}`}>
              {tag}
            </span>
          )}
          <button 
            onClick={handleWishlist}
            aria-label={isFavorited ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all bg-white/60 backdrop-blur-md hover:bg-white ${isFavorited ? 'text-primary scale-110 shadow-sm' : 'text-stone-400 opacity-0 group-hover:opacity-100'}`}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: isFavorited ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
          </button>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-secondary transition-all duration-500 transform translate-y-full group-hover:translate-y-0 gold-shimmer"></div>
        </div>
      </Link>
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <Link href={`/product/${id}`} className="block">
            <h3 className="font-headline text-2xl italic text-on-background leading-tight hover:text-primary transition-colors">{title}</h3>
          </Link>
          <button onClick={handleAdd} aria-label={`Add ${title} to cart`} className="text-outline-variant hover:text-primary transition-colors group/btn relative">
            <span className="material-symbols-outlined text-2xl group-hover/btn:scale-110 transition-transform">add_shopping_cart</span>
          </button>
        </div>
        <p className="font-mono text-lg text-primary">${price.toFixed(2)}</p>
      </div>
    </article>
  );
}
