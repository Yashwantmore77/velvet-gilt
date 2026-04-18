'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import Link from 'next/link';
import { useAuthStore } from '../../../store/useAuthStore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ChangePasswordClient() {
  const { isLoggedIn, logout } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  useEffect(() => {
    setMounted(true);
    if (!isLoggedIn) {
       router.push('/login');
    }
  }, [isLoggedIn, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) return;
    // Simulate change
    alert('Password updated successfully');
    router.push('/account');
  };

  if (!mounted || !isLoggedIn) return <div className="min-h-screen"></div>;

  return (
    <main className="max-w-7xl mx-auto px-8 py-16 min-h-[716px] pt-32">
      <div className="flex flex-col md:flex-row gap-16">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 space-y-10">
          <div className="space-y-2">
            <span className="font-accent text-primary text-xl px-4">The Concierge</span>
            <h2 className="font-headline text-2xl font-semibold px-4">My Account</h2>
          </div>
          <nav className="flex flex-col space-y-2">
            <Link className="flex items-center space-x-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors duration-300" href="/account">
              <span className="material-symbols-outlined text-sm">shopping_basket</span>
              <span className="font-medium">My Orders</span>
            </Link>
            <Link className="flex items-center space-x-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors duration-300" href="#">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span className="font-medium">Addresses</span>
            </Link>
            <Link className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-surface-container-low text-primary border-l-4 border-primary" href="/account/change-password">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              <span className="font-medium">Change Password</span>
            </Link>
            <Link className="flex items-center space-x-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors duration-300" href="#">
              <span className="material-symbols-outlined text-sm">favorite</span>
              <span className="font-medium">Wishlist</span>
            </Link>
            <div className="pt-8 px-4">
              <button onClick={logout} className="text-sm font-mono uppercase tracking-widest text-outline hover:text-primary transition-colors">Sign Out</button>
            </div>
          </nav>
        </aside>

        {/* Content Canvas */}
        <section className="flex-1">
          <div className="relative mb-12">
            <span className="font-accent text-secondary text-2xl absolute -top-6 -left-2 transform -rotate-6">Security First</span>
            <h1 className="font-headline text-5xl font-light text-on-surface tracking-tight">Update Your Security</h1>
            <p className="mt-4 text-on-surface-variant max-w-lg leading-relaxed">
              To maintain the privacy of your curated experience, please ensure your password is unique and updated regularly.
            </p>
          </div>
          
          <div className="bg-surface-container-low p-8 md:p-12 rounded-xl max-w-2xl border-none">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="relative group">
                <label className="block text-xs font-mono uppercase tracking-widest text-outline mb-2 group-focus-within:text-primary transition-colors" htmlFor="current_password">Current Password</label>
                <input 
                  required
                  value={passwords.current}
                  onChange={e => setPasswords({...passwords, current: e.target.value})}
                  className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:border-secondary focus:ring-0 transition-all text-on-surface outline-none" 
                  id="current_password" 
                  name="current_password" 
                  placeholder="••••••••••••" 
                  type="password"
                />
              </div>
              
              <div className="relative group">
                <label className="block text-xs font-mono uppercase tracking-widest text-outline mb-2 group-focus-within:text-primary transition-colors" htmlFor="new_password">New Password</label>
                <input 
                  required
                  value={passwords.new}
                  onChange={e => setPasswords({...passwords, new: e.target.value})}
                  className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:border-secondary focus:ring-0 transition-all text-on-surface outline-none" 
                  id="new_password" 
                  name="new_password" 
                  placeholder="••••••••••••" 
                  type="password"
                />
              </div>
              
              <div className="relative group">
                <label className="block text-xs font-mono uppercase tracking-widest text-outline mb-2 group-focus-within:text-primary transition-colors" htmlFor="confirm_password">Confirm New Password</label>
                <input 
                  required
                  value={passwords.confirm}
                  onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                  className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:border-secondary focus:ring-0 transition-all text-on-surface outline-none" 
                  id="confirm_password" 
                  name="confirm_password" 
                  placeholder="••••••••••••" 
                  type="password"
                />
              </div>
              
              <div className="pt-6 flex flex-col sm:flex-row items-center gap-6">
                <button className="w-full sm:w-auto px-10 py-4 bg-primary-container text-on-primary rounded-lg font-medium tracking-wide gold-shimmer transition-all duration-300 flex items-center justify-center space-x-2" type="submit">
                  <span>Save Changes</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <Link className="text-sm font-medium text-secondary hover:text-primary transition-colors duration-300 underline underline-offset-8 decoration-outline-variant/40 hover:decoration-primary" href="/forgot-password">
                  Forgot current password?
                </Link>
              </div>
            </form>
          </div>

          {/* Secondary Visual Element */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block bg-tertiary-fixed text-on-tertiary-fixed px-4 py-1 rounded-full text-xs font-mono uppercase tracking-widest mb-4">Pro Tip</div>
              <p className="font-headline italic text-xl text-outline leading-snug">
                "True luxury is peace of mind. Use a combination of symbols, letters, and numbers that only you would know."
              </p>
            </div>
            <div className="order-1 md:order-2 flex justify-end">
              <div className="relative w-48 h-64 rounded-xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500 shadow-sm">
                <BoutiqueImage fill sizes="192px" className="object-cover" alt="Luxury stationery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD5Jr4ySrx1fTD4WVAJJr6mnQG7DCrstVrM6QQMD2JhuAlt6bqnMTwjd6ZziNNtLIGR_ya48s1Hg4on6tFKxjGhnTDX2QdDstfFlMpM8z-ZPGmGzFIMBei5tOTBTGeQfFYIDVGf7fkmviuWFPcx5PjTRc4KFDq22k3AByv1gJxfuuEClyhPjxsa96VEgnmqHdqI6yDPMRKUnJt5cRfNFFiQEry49Z0zcmWM9XrzWPI0rMN9-jF9sBk5tVKKn5pDaN2De_Gjif-icOd"/>
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
