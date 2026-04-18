'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ForgotPasswordClient() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate sending email and push to reset
    router.push('/reset-password');
  };

  return (
    <main className="min-h-[calc(100vh-280px)] flex flex-grow items-center justify-center px-6 py-20 bg-surface relative">
      <div className="relative w-full max-w-lg z-10">
        {/* Decorative Accent */}
        <div className="absolute -top-12 -left-8 font-headline italic text-7xl opacity-5 select-none pointer-events-none text-primary">V&G</div>
        
        <div className="bg-surface-container-low rounded-xl p-10 md:p-16 relative overflow-hidden group shadow-[0_20px_40px_rgba(142,19,12,0.04)]">
          {/* Asymmetric Decorative Element */}
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-tertiary-fixed/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
          
          <div className="relative z-10 text-center">
            {/* Accent Flourish */}
            <span className="font-accent text-2xl text-secondary mb-2 block">Gift for you</span>
            <h1 className="font-headline text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
              Let's get you back to the gifting
            </h1>
            <p className="text-on-surface-variant font-body font-light text-base mb-10 max-w-sm mx-auto leading-relaxed">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            
            <form className="space-y-8 text-left" onSubmit={handleReset}>
              <div className="relative">
                <label className="block text-[#1A1A1A] text-xs font-label font-semibold tracking-widest uppercase mb-3" htmlFor="email">Email Address</label>
                <input 
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary py-3 px-0 transition-all duration-300 text-on-surface font-label" 
                  id="email" 
                  name="email" 
                  placeholder="your@email.com" 
                  type="email"
                />
              </div>
              <button className="w-full bg-primary-container text-on-primary py-4 rounded-lg font-label font-medium tracking-wide uppercase text-sm shimmer-hover transition-all duration-300 shadow-sm active:scale-95" type="submit">
                Send Reset Link
              </button>
            </form>
            
            <div className="mt-12 text-center">
              <Link className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors duration-300 font-label text-sm uppercase tracking-tighter" href="/login">
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                Back to Login
              </Link>
            </div>
          </div>
        </div>
        
        {/* Asymmetric Editorial Image */}
        <div className="hidden lg:block absolute -right-64 top-1/4 w-48 h-64 rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(142,19,12,0.04)] transform rotate-3 hover:rotate-0 transition-transform duration-500">
          <div className="w-48 h-48 mx-auto relative rounded-2xl overflow-hidden shadow-lg border border-outline-variant/10">
            <BoutiqueImage fill sizes="192px" className="object-cover" alt="close-up of a luxury gift box wrapped in silk ribbon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmV4toB0adM8npaKzOxwFy7JyZESP8gClcll-sOnqsSy9qbKeC4GIIh-qbQi1b-8-VEsxcszMuvTiqJCv6WxKuBANRS6lv4owXR3EU2GGInJXW3rwY-92tQhu6wo4OKV0JumtIH_diAb9SA3eckuat15JN0e7jAidA9z8IKTO-FDP7PZErlY2vr7eN5qmOJVbsxI0_hnwLpvb_UrBzcnZcOcSLRZyO4Q2W6WndPDbJmgl016heMAtjTzQ5gdcFd7maAeCqh3NEfaA7" />
          </div>
        </div>
      </div>
    </main>
  );
}
