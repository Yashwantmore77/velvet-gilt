'use client';

import { useEffect } from 'react';

export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Product Details Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-background pt-20">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8 border-2 border-primary/20">
        <span className="material-symbols-outlined text-primary text-5xl">search_off</span>
      </div>
      
      <span className="font-accent text-2xl text-secondary block mb-4">An elusive treasure</span>
      <h2 className="font-headline text-4xl text-on-background italic mb-6 tracking-tight">This piece is momentarily hidden</h2>
      
      <p className="font-body text-on-surface-variant max-w-md leading-relaxed mb-10 italic">
        The studio is currently polishing its presentation of this artisanal product. 
        Please allow us a moment to reveal its details again.
      </p>

      <button
        onClick={() => reset()}
        className="bg-primary text-white px-12 py-4 rounded-xl font-bold tracking-[0.1em] text-xs uppercase shadow-xl hover:scale-105 active:scale-95 transition-all gold-shimmer"
      >
        Retry Display
      </button>
    </div>
  );
}
