'use client';

import { useEffect } from 'react';

export default function AboutError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('About Page Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-background">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8 border-2 border-primary/20">
        <span className="material-symbols-outlined text-primary text-5xl">person_search</span>
      </div>
      
      <span className="font-accent text-2xl text-secondary block mb-4">A story interrupted</span>
      <h2 className="font-headline text-4xl text-on-background italic mb-6 tracking-tight">Our Narrative is offline</h2>
      
      <p className="font-body text-on-surface-variant max-w-md leading-relaxed mb-10 italic">
        The studio's digital archives are currently being curated. 
        Please allow us a moment to restore the collection.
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
