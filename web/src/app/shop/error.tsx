'use client';

import { useEffect } from 'react';

export default function ShopError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Shop Page Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-background">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8 border-2 border-primary/20">
        <span className="material-symbols-outlined text-primary text-5xl">inventory_2</span>
      </div>
      
      <span className="font-accent text-2xl text-secondary block mb-4">A boutique in repose</span>
      <h2 className="font-headline text-4xl text-on-background italic mb-6 tracking-tight">The Collection is unavailable</h2>
      
      <p className="font-body text-on-surface-variant max-w-md leading-relaxed mb-10 italic">
        Our curators are currently organizing the artisanal collection. 
        Please allow us a moment to restore the display.
      </p>

      <button
        onClick={() => reset()}
        className="bg-primary text-white px-12 py-4 rounded-xl font-bold tracking-[0.1em] text-xs uppercase shadow-xl hover:scale-105 active:scale-95 transition-all gold-shimmer"
      >
        Retry Fetch
      </button>
    </div>
  );
}
