'use client';
import Link from 'next/link';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { loginUser } from '@/lib/auth';

export default function LoginClient() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const login = useAuthStore(state => state.login);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const user = await loginUser(username, password);
      login(user);
      router.push('/shop'); // Redirect to shop after boutique entry
    } catch (err: any) {
      setError(err.message || 'The Concierge could not verify these credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-grow flex flex-col md:flex-row h-screen overflow-hidden">
      {/* Left Image Pane */}
      <aside className="hidden md:flex md:w-1/2 relative bg-surface-container-low p-12 flex-col justify-between overflow-hidden">
        <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
          <BoutiqueImage fill sizes="50vw" priority className="object-cover opacity-90 scale-105 hover:scale-100 transition-transform duration-[2000ms]" alt="luxury gift box with silk ribbon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKKO5MTvQjlPmadldAjS8Tq1rC0PUA3gpZxuUcAbsDoZGPRS-qURV1FZaR2gagZDXk4wz_1pZhBkZQ8yfZYrXRnnSfEfFd9SVpiwJzXnbC9uI2Zb_UZrq8zT_4WoQrUd29oQhhv7KQhjaWLWRw4zLaodNNLnz9fMmFqKj7dUNAkII1Y473jPH22AkpvrtuLshIbn4mF1N6yVLzyY4ZOJOjNTRXnWaNR-x_cbD0ylNG2VWYp07WYVntwYKcPhIJC44Tj_pMoSzcioyE" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="text-[#9e2016] font-headline italic text-3xl tracking-tighter">Velvet & Gilt</Link>
        </div>
        
        <div className="relative z-10 max-w-md">
          <span className="font-accent text-primary text-2xl block mb-2">Private Access</span>
          <h1 className="font-headline text-5xl lg:text-6xl text-on-surface leading-tight mb-6">
            Reconnect with <br/><span className="italic font-light">the extraordinary.</span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Welcome back to your private concierge. Your curated world of artisanal gifts and bespoke hampers awaits.
          </p>
        </div>
        
        <div className="relative z-10 flex gap-4 items-center">
          <div className="w-12 h-px bg-primary/30"></div>
          <p className="font-mono text-xs tracking-widest text-primary uppercase">Est. 2024 • Mayfair</p>
        </div>
      </aside>

      {/* Right Form Pane */}
      <section className="flex-grow md:w-1/2 bg-background flex flex-col items-center justify-center p-6 md:p-16 overflow-y-auto relative">
        <div className="w-full max-w-[440px] space-y-8">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-block bg-tertiary-fixed px-4 py-1 text-tertiary text-xs font-medium mb-2 rounded-full">Secure Entry</div>
            <h2 className="font-headline text-4xl text-on-background leading-none italic">The Boutique Portal 🗝️</h2>
            <p className="text-on-surface-variant">Sign in to your artisanal account.</p>
          </div>
          
          {error && (
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex gap-3 items-center animate-shake">
              <span className="material-symbols-outlined text-primary text-xl">error</span>
              <p className="text-primary text-xs font-medium italic">{error}</p>
            </div>
          )}
          
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-1 relative group">
              <label className="text-[10px] uppercase tracking-[0.2em] text-outline group-focus-within:text-primary transition-colors pl-1">Concierge ID (Username)</label>
              <input 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:border-secondary focus:ring-0 px-1 py-2 text-on-surface placeholder:text-outline-variant/60 transition-all font-mono" 
                placeholder="e.g. emilys" 
                type="text"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-1 relative group">
              <div className="flex justify-between items-end">
                <label className="text-[10px] uppercase tracking-[0.2em] text-outline group-focus-within:text-primary transition-colors pl-1">Private Key (Password)</label>
              </div>
              <div className="relative">
                <input 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:border-secondary focus:ring-0 px-1 py-2 text-on-surface placeholder:text-outline-variant/60 transition-all" 
                  placeholder="••••••••" 
                  type="password"
                  disabled={isLoading}
                />
              </div>
            </div>
            
            <button 
              disabled={isLoading}
              className={`w-full bg-primary text-on-primary py-4 rounded-xl font-medium tracking-wide gold-shimmer transition-all duration-500 shadow-lg shadow-primary/20 flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              type="submit"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Verifying...
                </>
              ) : 'Enter the Boutique'}
            </button>
          </form>

          {/* Concierge Hint for testing */}
          <div className="bg-surface-container-low/50 border border-outline-variant/20 p-4 rounded-xl text-center">
            <p className="text-[10px] text-outline uppercase tracking-widest mb-2 font-bold italic">Test Credentials</p>
            <div className="flex justify-center gap-4 font-mono text-[11px] text-on-surface-variant italic">
              <span>User: <span className="text-secondary font-bold select-all">emilys</span></span>
              <span>Pass: <span className="text-secondary font-bold select-all">emilyspass</span></span>
            </div>
          </div>
          
          <div className="pt-6 text-center">
            <p className="text-on-surface-variant text-sm">
              New to our house? 
              <Link className="text-primary font-medium ml-1 hover:underline decoration-secondary underline-offset-4 transition-all" href="/signup">Request Membership</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
