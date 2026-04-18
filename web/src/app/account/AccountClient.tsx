'use client';
import Link from 'next/link';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { useAuthStore } from '../../store/useAuthStore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AccountClient() {
  const { isLoggedIn, user, logout } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn) {
       router.push('/login');
    }
  }, [isLoggedIn, router]);

  if (!mounted || !isLoggedIn) return <div className="min-h-screen"></div>;

  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <header className="mb-16 relative">
        <span className="font-accent text-secondary text-2xl absolute -top-6 left-1">Welcome back,</span>
        <h1 className="font-headline text-5xl md:text-6xl text-primary font-light italic tracking-tight">{user?.firstName} {user?.lastName}</h1>
        <p className="font-body text-on-surface-variant mt-4 max-w-xl">Curating your moments of elegance. Manage your bespoke selections, upcoming deliveries, and member privileges from your private sanctuary.</p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3 space-y-2">
          <nav className="flex flex-col space-y-1">
            <Link className="group flex items-center gap-3 px-4 py-3 bg-surface-container-low rounded-lg text-secondary font-medium transition-all" href="/account">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>package_2</span>
              <span className="font-label">My Orders</span>
            </Link>
            <Link className="group flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-lowest rounded-lg transition-all" href="#">
              <span className="material-symbols-outlined text-secondary">inventory_2</span>
              <span className="font-label">Saved Hampers</span>
            </Link>
            <Link className="group flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-lowest rounded-lg transition-all" href="#">
              <span className="material-symbols-outlined text-secondary">favorite</span>
              <span className="font-label">Wishlist</span>
            </Link>
            <Link className="group flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-lowest rounded-lg transition-all" href="/account/change-password">
              <span className="material-symbols-outlined text-secondary">lock</span>
              <span className="font-label">Password</span>
            </Link>
            <button onClick={logout} className="group flex items-center gap-3 px-4 py-3 text-error hover:bg-surface-container-lowest rounded-lg transition-all w-full text-left">
              <span className="material-symbols-outlined">logout</span>
              <span className="font-label">Logout</span>
            </button>
          </nav>
          
          <div className="mt-12 p-6 bg-tertiary-fixed rounded-xl relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="font-headline text-lg text-on-tertiary-fixed leading-tight mb-2 italic">The Gilt Circle</h4>
              <p className="font-body text-xs text-on-tertiary-fixed-variant mb-4">You are 250 points away from Gold Tier benefits.</p>
              <div className="h-1 w-full bg-on-tertiary-fixed/10 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-3/4 rounded-full"></div>
              </div>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9 space-y-12">
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <h2 className="font-headline text-3xl text-primary italic">Recent Order</h2>
              <Link className="text-sm font-label text-on-surface-variant underline decoration-outline-variant hover:text-primary transition-colors" href="#">View History</Link>
            </div>
            
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden group border border-outline-variant/10">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 aspect-[4/5] relative overflow-hidden">
                  <BoutiqueImage fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" alt="The Grand Celebration Trunk" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0bfVOCqOx4BdrJi-8N6ZO6kVEuX33hDeaVPrDPjGkjLylfWgs-7o_5WxUzDDB7X12cttnh3f-92BSQ9zegYTzUA6s8mo5VMaHJ1aybY76eBPuH1uFdsMJ5dd6Jf6bak7LWglnBPyvQ7RlsMEnlJBLworg-YWXwVFUMS4H8DJYyX2bDXy6EIK5xMgEhppdhxHhpYnT0C0O2nNTpDUzj1LuGi0OP-3fAPlsrpcOpXZEdF0OkCdI8qqR93OyS4YwMgWS80uzxgFVwa-a"/>
                  <div className="absolute top-4 left-4 bg-tertiary-fixed px-3 py-1 rounded-full">
                    <span className="font-label text-[10px] uppercase tracking-widest text-on-tertiary-fixed">In Transit</span>
                  </div>
                </div>
                
                <div className="md:w-2/3 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Order #VG-99281</p>
                        <h3 className="font-headline text-2xl text-on-surface">The Grand Celebration Trunk</h3>
                      </div>
                      <span className="font-mono text-lg text-secondary">$345.00</span>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Contains: Vintage Champagne, Artisan Truffles, Gold-trimmed Crystal Flutes, and Seasonal Preserves.</p>
                    
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full border-2 border-surface bg-secondary-container flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs">check</span>
                        </div>
                        <div className="w-8 h-8 rounded-full border-2 border-surface bg-secondary-container flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs">check</span>
                        </div>
                        <div className="w-8 h-8 rounded-full border-2 border-surface bg-secondary flex items-center justify-center animate-pulse">
                          <span className="material-symbols-outlined text-xs text-white">local_shipping</span>
                        </div>
                        <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center">
                          <span className="material-symbols-outlined text-xs text-outline-variant">door_front</span>
                        </div>
                      </div>
                      <p className="text-xs font-label text-on-surface-variant">Estimated Delivery: <span className="text-on-surface font-semibold">Oct 24th</span></p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="gold-shimmer flex-1 bg-secondary text-on-secondary px-6 py-3 rounded-lg font-label text-sm font-semibold transition-all flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-sm">map</span>
                      Track Order
                    </button>
                    <button className="flex-1 border-b border-outline-variant hover:border-primary px-6 py-3 font-label text-sm text-on-surface-variant hover:text-primary transition-all">
                      Order Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-2xl text-primary italic">Saved Addresses</h3>
                <span className="material-symbols-outlined text-secondary cursor-pointer">add_circle</span>
              </div>
              <div className="space-y-4">
                <div className="bg-surface-container-lowest p-4 rounded-lg border-l-2 border-secondary">
                  <p className="font-label text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Primary Residence</p>
                  <p className="text-sm text-on-surface">1224 Belgravia Square, Flat 4B<br/>London, SW1X 8PG<br/>United Kingdom</p>
                </div>
                <div className="bg-surface-container-lowest/50 p-4 rounded-lg">
                  <p className="font-label text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">The Lake House</p>
                  <p className="text-sm text-on-surface">76 Water's Edge Lane<br/>Windermere, LA23 1AS</p>
                </div>
              </div>
            </div>
            
            <div className="bg-surface-container-low p-8 rounded-xl space-y-6 flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-2xl text-primary italic">Personal Concierge</h3>
                <span className="material-symbols-outlined text-secondary">auto_awesome</span>
              </div>
              <div className="flex-grow flex flex-col justify-center items-center text-center p-6 bg-surface-container-lowest rounded-lg border-2 border-dashed border-outline-variant">
                <p className="font-accent text-xl text-secondary mb-2">Need a bespoke curation?</p>
                <p className="text-xs text-on-surface-variant mb-6 px-4">Contact your dedicated gifting expert for custom orders and events.</p>
                <button className="text-xs font-label uppercase tracking-widest text-primary border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-all">Message Concierge</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
