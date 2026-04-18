'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { useState } from 'react';

export default function TrackOrderClient() {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'searching' | 'found' | 'error'>('idle');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;
    
    setStatus('searching');
    setTimeout(() => {
      // Mock logic: find any order starting with VG or just successful search
      setStatus('found');
    }, 1200);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 mt-10">
      {/* Header Section */}
      <header className="text-center mb-16 md:mb-24 relative">
        <span className="font-accent text-primary text-3xl md:text-4xl absolute -top-8 left-1/2 -translate-x-1/2 opacity-70 italic">A gift for you</span>
        <h1 className="font-headline italic font-light text-5xl md:text-7xl text-on-surface tracking-tight mt-4">
          Track Your Gilded Moment
        </h1>
        <p className="mt-6 text-on-surface-variant font-body max-w-xl mx-auto text-lg leading-relaxed">
          Anticipation is part of the experience. Follow your curated selection as it journeys from our atelier to your door.
        </p>
      </header>

      {/* Tracking Form Section */}
      <section className="max-w-3xl mx-auto mb-24">
        <div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl shadow-sm border border-outline-variant/15">
          <form className="grid md:grid-cols-2 gap-8 mb-10" onSubmit={handleSearch}>
            <div className="relative group">
              <label className="block text-xs uppercase tracking-widest text-on-surface-variant mb-2 font-semibold group-focus-within:text-primary transition-colors">Order ID</label>
              <input 
                required
                value={orderId}
                onChange={e => setOrderId(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary transition-all py-2 font-mono text-lg placeholder:text-stone-300" 
                placeholder="e.g. VG-2024-0812" 
                type="text"
              />
            </div>
            <div className="relative group">
              <label className="block text-xs uppercase tracking-widest text-on-surface-variant mb-2 font-semibold group-focus-within:text-primary transition-colors">Phone Number</label>
              <input 
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary transition-all py-2 font-mono text-lg placeholder:text-stone-300" 
                placeholder="+1 (555) 000-0000" 
                type="tel"
              />
            </div>
            <div className="md:col-span-2 flex justify-center">
              <button 
                type="submit"
                disabled={status === 'searching'}
                className="bg-secondary text-on-secondary px-10 py-4 rounded-lg font-label uppercase tracking-widest text-sm gold-shimmer transition-all duration-500 scale-95 hover:scale-100 flex items-center gap-3 disabled:opacity-75"
              >
                {status === 'searching' ? 'Searching...' : 'Find My Gift'}
                <span className="material-symbols-outlined text-lg">search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Results Section (Timeline & Summary) */}
      {status === 'found' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Left Column: Visual Timeline */}
          <div className="lg:col-span-7 bg-surface-container-low p-10 md:p-16 rounded-xl border border-outline-variant/10">
            <div className="flex items-center gap-4 mb-12">
              <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
              <h2 className="font-headline text-3xl italic">Journey Progress</h2>
            </div>
            
            <div className="space-y-0 relative">
              {/* Vertical Line Connector (behind) */}
              <div className="absolute left-[23px] top-6 bottom-6 w-0.5 bg-outline-variant/20"></div>
              
              {/* Step 1: Placed */}
              <div className="relative flex gap-8 pb-16">
                <div className="z-10 w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary text-xl">check</span>
                </div>
                <div className="pt-2">
                  <h3 className="font-headline text-xl text-on-surface">Placed</h3>
                  <p className="text-on-surface-variant text-sm font-mono mt-1 uppercase">October 24, 2024 — 09:12 AM</p>
                </div>
              </div>
              
              {/* Step 2: Packed with Love (Current) */}
              <div className="relative flex gap-8 pb-16">
                <div className="z-10 w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center shrink-0 ring-4 ring-secondary/10 relative">
                  <div className="absolute inset-0 rounded-full animate-ping bg-secondary/20"></div>
                  <span className="material-symbols-outlined text-on-secondary-container text-xl">inventory_2</span>
                </div>
                <div className="pt-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-headline text-xl text-secondary font-semibold">Packed with Love</h3>
                    <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter font-bold">Current Step</span>
                  </div>
                  <p className="text-on-surface-variant text-sm mt-2 max-w-sm">Our artisans are hand-wrapping your items in signature silk and gold foil.</p>
                </div>
              </div>
              
              {/* Step 3: Out for Delivery */}
              <div className="relative flex gap-8 pb-16 opacity-60">
                <div className="z-10 w-12 h-12 rounded-full bg-surface-container-highest border-2 border-outline-variant/30 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-outline text-xl">local_shipping</span>
                </div>
                <div className="pt-2">
                  <h3 className="font-headline text-xl text-on-surface">Out for Delivery</h3>
                  <p className="text-on-surface-variant text-sm font-mono mt-1 uppercase">Estimated: Oct 26</p>
                </div>
              </div>
              
              {/* Step 4: Delivered with Joy */}
              <div className="relative flex gap-8 opacity-60">
                <div className="z-10 w-12 h-12 rounded-full bg-surface-container-highest border-2 border-outline-variant/30 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-outline text-xl">card_giftcard</span>
                </div>
                <div className="pt-2">
                  <h3 className="font-headline text-xl text-on-surface">Delivered with Joy</h3>
                  <p className="text-on-surface-variant text-sm font-mono mt-1 uppercase">Final destination</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Concierge */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/15 overflow-hidden relative shadow-sm">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-9xl">verified</span>
              </div>
              <h4 className="font-label uppercase tracking-widest text-xs text-secondary font-bold mb-6">Order Details</h4>
              
              <div className="flex items-start gap-6 mb-8 group">
                <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 relative bg-surface-container-low">
                  <BoutiqueImage fill sizes="96px" className="object-cover" alt="The Midnight Rose Hamper" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXTFnOo89Sz5aECyHCSCfjlnQlscRtSw7mCTbQmPdnst6nYk_2UHDVHGMSOOXFMklWLjnQNDRpWG1uhFBJYO7HDR8KZ2lbtxsmQTHd3zZDKlBWEVPmv9YuEtMPBL2WzTJALyMBlqaPeJn8_kjnEWc2C8f1B8fj08Q6Nz6GfrFMmTNrinALfi0827XyRn6qzLipHGLLcmBiZJxpZiKMwQzWRlh-OQ2y7cS1ptgk7DMl_Q8QZKQUtwAJjEUPGdxc0far4qkToH9nIhPR" />
                </div>
                <div>
                  <h5 className="font-headline text-xl italic mb-1">The Midnight Rose Hamper</h5>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-3">Vintage Champagne, Velvet Truffles, and Hand-Poured Candle.</p>
                  <span className="font-mono text-sm text-primary">$285.00</span>
                </div>
              </div>
              
              <div className="pt-6 border-t border-outline-variant/10 space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Delivery To</span>
                  <div className="text-right">
                    <p className="text-sm font-body">Julianne Sterling</p>
                    <p className="text-sm text-on-surface-variant">1124 Mayfair Lane, Unit 4B<br/>London, W1J 7BR</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Gift Note</span>
                  <span className="font-accent text-lg text-secondary">"A token of gratitude..."</span>
                </div>
              </div>
            </div>

            {/* Support section */}
            <div className="bg-primary/5 p-8 rounded-xl border border-primary/10">
              <h4 className="font-headline text-2xl italic mb-4">Need Assistance?</h4>
              <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
                Our personal concierge is available 24/7 to ensure your gilded moment arrives perfectly.
              </p>
              <button className="flex items-center justify-between w-full bg-primary text-on-primary px-6 py-4 rounded-lg group transition-all">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined">chat</span>
                  <span className="font-label uppercase tracking-widest text-xs font-bold">Contact Concierge</span>
                </div>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
