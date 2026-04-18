'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import Link from 'next/link';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCartStore } from '../../store/useCartStore';
import { PRODUCTS } from '../../data/products';
import ProductCard from '../../components/ui/ProductCard';
import { useEffect, useState } from 'react';

export default function WishlistClient() {
  const { items: wishlistIds, removeItem, clearWishlist } = useWishlistStore();
  const { addItem: addToCart } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleMoveAllToCart = () => {
    wishlistProducts.forEach((p) => {
      addToCart(p.id, 1);
    });
    alert('All items moved to cart!');
  };

  if (!mounted) return <div className="min-h-screen"></div>;

  return (
    <main className="max-w-screen-2xl mx-auto px-8 pt-16 pb-32 mt-20">
      {/* Editorial Header Section */}
      <header className="relative mb-20">
        <div className="inline-block relative">
          <span className="font-accent text-3xl text-secondary absolute -top-8 -left-4 transform -rotate-12 opacity-80">Saved with Love</span>
          <h1 className="font-headline text-6xl md:text-8xl tracking-tight text-primary">Your Curated <span className="italic font-light">Wishlist</span></h1>
        </div>
        
        <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="max-w-xl text-lg text-on-surface-variant leading-relaxed">
            A selection of your most desired treasures, curated for future celebrations. These items are reserved here until you're ready to bring them home.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 text-primary font-medium hover:opacity-80 transition-all border-b border-primary/20 pb-1 uppercase tracking-widest text-xs">
              <span className="material-symbols-outlined text-lg">content_copy</span>
              Share Wishlist
            </button>
            <button 
              onClick={handleMoveAllToCart}
              disabled={wishlistProducts.length === 0}
              className="bg-secondary text-on-secondary px-8 py-3 rounded-lg gold-shimmer transition-all duration-300 flex items-center gap-3 disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-sm">shopping_cart</span>
              <span className="uppercase tracking-widest text-xs font-semibold">Move All to Cart</span>
            </button>
          </div>
        </div>
      </header>

      {/* Wishlist Content Grid */}
      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {wishlistProducts.map((product, idx) => (
            <div key={product.id} className={`group relative ${idx % 2 !== 0 ? 'md:translate-y-12' : ''}`}>
              <ProductCard
                id={product.id}
                title={product.title}
                price={product.price}
                imageUrl={product.imageUrl}
              />
              <button 
                onClick={() => removeItem(product.id)}
                className="absolute top-4 right-4 bg-white/60 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-white"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <section className="mt-20 flex flex-col items-center text-center py-20 px-4 bg-surface-container-low rounded-3xl">
          <div className="w-24 h-24 rounded-full bg-surface-container-highest flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-5xl text-outline-variant">favorite</span>
          </div>
          <h2 className="font-headline text-4xl mb-4">Your heart's desires are waiting to be filled.</h2>
          <p className="max-w-md text-on-surface-variant mb-10">Discover our latest curated collections and save the items that speak to your soul.</p>
          <Link className="bg-primary text-on-primary px-10 py-4 rounded-lg hover:opacity-90 transition-all uppercase tracking-widest text-xs font-bold" href="/shop">Explore Collections</Link>
        </section>
      )}

      {/* Suggested Additions Bento Section */}
      <section className="mt-40">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-[1px] flex-1 bg-outline-variant opacity-20"></div>
          <h2 className="font-headline text-3xl italic font-light tracking-tight px-6 text-primary">To Complete Your Gift</h2>
          <div className="h-[1px] flex-1 bg-outline-variant opacity-20"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between group cursor-pointer overflow-hidden relative min-h-[220px]">
             <div className="absolute inset-0">
                <BoutiqueImage fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-10 group-hover:opacity-20 transition-opacity" alt="Bespoke Calligraphy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsvZ_fBQvws2Y6VC-Q8ulGukAYmqBIlShdD4fagse6XMknU5o-Y6p_hOBe8cAuEGnH_4l1HsL4k46KhtVk1IgyjERqXNU57zYHYtVpyPouCkQq1FTruqDVOa4no5vs6s6dY3ihXF8-xfgJXtkWnbgHcvSuYFD68b8Tc8J8B_uMr5S2FmZ3s2uiP4IJvoTul6ZxCtmynJSHTeRHXo2Er-dKkjn7feWWc4cg0P8KvILc9jLzZEEuYCFhyPXOA0IMn8JlkXIM722H9bOk" />
              </div>
            <div className="relative z-10">
              <span className="uppercase tracking-widest text-[10px] font-bold text-secondary mb-2 block">Personal Touch</span>
              <h4 className="font-headline text-2xl mb-2">Bespoke Calligraphy Notes</h4>
              <p className="text-sm text-on-surface-variant max-w-xs">Have your message hand-written by our resident calligrapher on heavy-weight cream stock.</p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-primary font-medium group-hover:translate-x-2 transition-transform relative z-10">
              <span className="uppercase tracking-widest text-[10px]">Add for $12</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </div>
          
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col justify-between group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <h4 className="font-headline text-xl mb-1 italic">Gilt Wrapping</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">Signature rose silk ribbon and gold-dusted wrapping.</p>
            <div className="mt-6 pt-4 border-t border-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest">Add $15</div>
          </div>
          
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col justify-between group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <h4 className="font-headline text-xl mb-1 italic">Concierge Delivery</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">Specify a future date for your gift to arrive perfectly timed.</p>
            <div className="mt-6 pt-4 border-t border-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest">Included</div>
          </div>
        </div>
      </section>
    </main>
  );
}
