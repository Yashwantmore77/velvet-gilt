'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/auth/admin-login`, {
        email,
        password,
      });

      const { user, token } = response.data;
      login(user, token);
      router.push('/admin');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F9FA] px-6 selection:bg-primary/20">
      <div className="max-w-[360px] w-full space-y-8 animate-fade-in">
        
        {/* Brand Identity */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
             <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
          </div>
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-[18px] font-medium tracking-tight text-[#1A1A1A]">Velvet & Gilt</h1>
              <span className="bg-primary-tint text-primary text-[10px] px-2 py-0.5 rounded font-medium">Admin</span>
            </div>
            <p className="text-[12px] text-neutral">The Gilded Command Center</p>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white border-refined rounded-[10px] p-8 space-y-6 shadow-sm">
          {error && (
            <div className="bg-danger-tint border border-danger/10 text-danger p-3 rounded-lg text-[11px] font-medium italic">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-medium uppercase tracking-wider text-neutral ml-1">Administrative Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 bg-[#F8F9FA] border border-black/[0.04] rounded-lg px-4 text-[13px] text-foreground outline-none focus:border-primary/30 focus:bg-white transition-all placeholder:text-neutral/30"
                placeholder="admin@velvetandgilt.com"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                 <label className="text-[10px] font-medium uppercase tracking-wider text-neutral">Secret Key</label>
                 <button type="button" className="text-[9px] text-primary font-medium hover:underline">Forgot?</button>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 bg-[#F8F9FA] border border-black/[0.04] rounded-lg px-4 text-[13px] text-foreground outline-none focus:border-primary/30 focus:bg-white transition-all placeholder:text-neutral/30"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full h-10 bg-primary text-white text-[12px] font-medium rounded-lg shadow-md shadow-primary/10 hover:bg-primary-dark transition-all transform active:scale-[0.98] mt-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Establishing Session...' : 'Enter the Atelier'}
            </button>
          </form>

          <div className="pt-2">
            <div className="flex items-center gap-3">
               <div className="flex-grow h-[0.5px] bg-black/[0.04]"></div>
               <span className="text-[9px] text-neutral uppercase tracking-widest font-medium">Verified Access</span>
               <div className="flex-grow h-[0.5px] bg-black/[0.04]"></div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <footer className="text-center space-y-4">
           <div className="flex justify-center gap-6">
              <span className="text-[10px] text-neutral hover:text-primary cursor-pointer transition-colors">Security Policy</span>
              <span className="text-[10px] text-neutral hover:text-primary cursor-pointer transition-colors">System Status</span>
           </div>
           <p className="text-[9px] text-neutral/40 uppercase tracking-[0.2em] font-medium">
             © 2024 Velvet & Gilt • Administrative Environment
           </p>
        </footer>
      </div>
    </div>
  );
}
