'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ResetPasswordClient() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password !== confirmPassword) return;
    
    // Simulate updating password and push to login
    router.push('/login');
  };

  return (
    <main className="min-h-[calc(100vh-280px)] flex flex-grow items-center justify-center px-6 py-20 bg-surface relative">
      <div className="relative w-full max-w-lg z-10">
        
        <div className="absolute -top-12 -left-8 font-headline italic text-7xl opacity-5 select-none pointer-events-none text-primary">V&G</div>
        
        <div className="bg-surface-container-low rounded-xl p-10 md:p-16 relative overflow-hidden group shadow-[0_20px_40px_rgba(142,19,12,0.04)]">
          
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-tertiary-fixed/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
          
          <div className="relative z-10 text-center">
            
            <span className="font-accent text-2xl text-secondary mb-2 block">Secure your account</span>
            <h1 className="font-headline text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
              Create New Password
            </h1>
            <p className="text-on-surface-variant font-body font-light text-base mb-10 max-w-sm mx-auto leading-relaxed">
              Please choose a strong password that you haven't used before for Velvet & Gilt.
            </p>
            
            <form className="space-y-8 text-left" onSubmit={handleUpdate}>
              <div className="space-y-6">
                <div className="relative">
                  <label className="block text-[#1A1A1A] text-xs font-label font-semibold tracking-widest uppercase mb-3" htmlFor="password">New Password</label>
                  <input 
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary py-3 px-0 transition-all duration-300 text-on-surface font-label" 
                    id="password" 
                    placeholder="••••••••" 
                    type="password"
                  />
                </div>
                <div className="relative">
                  <label className="block text-[#1A1A1A] text-xs font-label font-semibold tracking-widest uppercase mb-3" htmlFor="confirm_password">Confirm Password</label>
                  <input 
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:ring-0 focus:border-secondary py-3 px-0 transition-all duration-300 text-on-surface font-label" 
                    id="confirm_password" 
                    placeholder="••••••••" 
                    type="password"
                  />
                </div>
              </div>
              <button disabled={password !== confirmPassword && confirmPassword.length > 0} className={`w-full bg-primary-container text-on-primary py-4 rounded-lg font-label font-medium tracking-wide uppercase text-sm shimmer-hover transition-all duration-300 shadow-sm active:scale-95 ${password !== confirmPassword && confirmPassword.length > 0 ? 'opacity-50' : ''}`} type="submit">
                Update Password
              </button>
            </form>
            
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
