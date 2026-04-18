'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an analytics service or our internal console
    console.error('Global Artisanal Failure:', error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-32 bg-surface select-none">
      <div className="text-center max-w-4xl space-y-16">
        {/* Abstract "Broken Luxury" Visual */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="relative inline-block"
        >
          <div className="text-[12rem] md:text-[18rem] font-display italic text-primary/5 absolute inset-0 -top-12 leading-none">
            V&G
          </div>
          <span className="material-symbols-outlined text-[10rem] text-primary relative z-10">hand_gesture</span>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-primary/20 rounded-full animate-ping"></div>
        </motion.div>

        <div className="space-y-6 relative z-10">
          <span className="font-accent text-4xl text-secondary block">A Studio Oversight</span>
          <h1 className="font-display text-6xl md:text-8xl italic text-on-background tracking-tighter max-w-3xl mx-auto leading-tight">
            Our curators are attending to this interruption.
          </h1>
          <p className="font-body text-2xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed italic">
            Unexpected complexity has briefly eclipsed your experience. We are restoring the liquid-smooth harmony of our digital studio.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative z-10">
          <button
            onClick={reset}
            className="px-16 py-5 bg-primary text-white rounded-full font-bold text-sm uppercase hover:brightness-110 shadow-2xl transition-all w-full sm:w-auto"
          >
            Re-Synchronize Studio
          </button>
          <Link
            href="/"
            className="px-16 py-5 border border-secondary text-secondary rounded-full font-bold text-sm uppercase hover:bg-secondary hover:text-white transition-all w-full sm:w-auto"
          >
            Return to the Entrance
          </Link>
        </div>

        <div className="pt-20 opacity-20">
           <p className="font-mono text-[10px] tracking-[0.5em] uppercase text-outline">
             Ref: {error.digest || 'LUX-INTERNAL-ERR'} | Mayfair Signature Studio
           </p>
        </div>
      </div>
    </main>
  );
}
