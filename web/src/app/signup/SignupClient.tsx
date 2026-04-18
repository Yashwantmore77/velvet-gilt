'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { registerUser } from '@/lib/auth';

export default function SignupClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore(state => state.login);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !password) return;
    
    setIsLoading(true);
    setError(null);

    const firstName = name.split(' ')[0];
    const lastName = name.split(' ').slice(1).join(' ') || '';

    try {
      const { user, token } = await registerUser({
        firstName,
        lastName,
        email,
        username: email.split('@')[0], // Use email prefix as default username
        password
      });

      login(user, token);
      router.push('/shop');
    } catch (err: any) {
      setError(err.message || 'Membership request could not be processed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center px-6 py-12 md:py-24 bg-background relative" style={{ backgroundImage: 'radial-gradient(circle at top right, rgba(255, 217, 228, 0.4) 0%, transparent 40%), radial-gradient(circle at bottom left, rgba(255, 223, 160, 0.2) 0%, transparent 40%)' }}>
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Column: Editorial Content & Brand Story */}
        <div className="hidden md:flex flex-col space-y-12 pr-8">
          <div className="relative">
            <span className="font-accent text-primary text-3xl absolute -top-8 -left-4 -rotate-12">A gift for you</span>
            <Link href="/" className="font-headline text-6xl italic text-primary leading-tight hover:opacity-80 transition-opacity">Velvet & Gilt</Link>
          </div>
          
          <div className="space-y-8">
            <div className="group relative overflow-hidden rounded-xl bg-surface-container-low p-1">
              <div className="h-full w-full relative">
                <BoutiqueImage fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" alt="Close-up of a luxury gift box wrapped in textured cream paper" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbZu-4FW2-XqaCkkuIgVbEAq8IflmLV6IAYgdqPQLXqANvqDSSe46a-9IRgv8qOwx673b6k4eRZPDvaCI3MZiqtip5Wxe0s7aFAz0DHz8z0yMhZhog_b_33i4tLZX5N21caura_PuPoCSjyVU-73jqpsJyu0v2rr6M1lICS-Z-HtsfykU3sZyiY3X1w-PxJbooI6zur7PxCVr0VDiFQWhOD4d-Wwl-6aYreakLXBpD0yx1Ur-zNNloFfha55h1u_SRWFY-i52Nct7j" />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary text-3xl">star_rate</span>
                <div>
                  <h4 className="font-headline text-xl text-on-surface">Early access to seasonal hampers</h4>
                  <p className="text-on-surface-variant text-sm mt-1">Be the first to curate limited edition collections before they are released to the public.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary text-3xl">workspace_premium</span>
                <div>
                  <h4 className="font-headline text-xl text-on-surface">Earn loyalty points on every gift</h4>
                  <p className="text-on-surface-variant text-sm mt-1">Our Gilt Rewards program honors your generosity with exclusive perks and bespoke upgrades.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sign Up Form Card */}
        <div className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-sm relative overflow-hidden border border-outline-variant/10">
          {/* Branding mobile only */}
          <div className="md:hidden mb-8">
            <Link href="/" className="font-headline text-3xl italic text-primary">Velvet & Gilt</Link>
          </div>
          
          <div className="mb-10 text-center md:text-left">
            <div className="inline-block relative">
              <span className="font-accent text-secondary text-2xl absolute -right-12 -top-4 rotate-12">🎀</span>
              <h1 className="font-headline text-4xl md:text-5xl text-on-background tracking-tight">Join the gifting family</h1>
            </div>
            <p className="text-on-surface-variant mt-3 text-lg">Step into our world of refined luxury.</p>
          </div>
          
          {/* Social Sign Up */}
          <button type="button" className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-lg border border-secondary text-on-surface font-medium hover:bg-surface-container-low transition-all duration-300 mb-8">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Continue with Google
          </button>
          
          <div className="relative flex py-5 items-center mb-8">
            <div className="flex-grow border-t border-outline-variant/30"></div>
            <span className="flex-shrink mx-4 text-outline font-label text-xs tracking-widest uppercase">or email</span>
            <div className="flex-grow border-t border-outline-variant/30"></div>
          </div>
          
          {error && (
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex gap-3 items-center mb-6 animate-shake">
              <span className="material-symbols-outlined text-primary text-xl">error</span>
              <p className="text-primary text-xs font-medium italic">{error}</p>
            </div>
          )}
          
          {/* Email Form */}
          <form className="space-y-6" onSubmit={handleSignup}>
            <div className="relative group">
              <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors">Full Name</label>
              <input 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary transition-all py-2 px-0 text-on-surface placeholder:text-surface-dim" 
                placeholder="Evelyn Gilt" 
                type="text"
                disabled={isLoading}
              />
            </div>
            
            <div className="relative group">
              <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors">Email Address</label>
              <input 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary transition-all py-2 px-0 text-on-surface placeholder:text-surface-dim" 
                placeholder="evelyn@example.com" 
                type="email"
                disabled={isLoading}
              />
            </div>
            
            <div className="relative group">
              <label className="block text-xs font-label uppercase tracking-widest text-on-surface-variant mb-1 group-focus-within:text-primary transition-colors">Create Password</label>
              <input 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary transition-all py-2 px-0 text-on-surface placeholder:text-surface-dim" 
                placeholder="••••••••" 
                type="password"
                disabled={isLoading}
              />
            </div>
            
            <div className="pt-4">
              <button 
                disabled={isLoading}
                className={`w-full bg-primary text-on-primary py-4 px-6 rounded-lg font-medium text-lg shimmer-hover shadow-lg shadow-primary/10 transition-all active:scale-95 flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`} 
                type="submit"
              >
                {isLoading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Processing...
                  </>
                ) : 'Join the Family'}
              </button>
            </div>
          </form>
          
          <div className="mt-10 text-center">
            <p className="text-on-surface-variant font-label text-sm">
              Already have an account? 
              <Link className="text-[#8d706c] hover:text-primary font-medium underline underline-offset-4 transition-colors ml-1" href="/login">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
