'use client';

import { useEffect } from 'react';

export default function JournalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Journal Page Error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-background pt-20">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8 border-2 border-primary/20">
        <span className="material-symbols-outlined text-primary text-5xl">auto_stories</span>
      </div>
      
      <span className="font-accent text-2xl text-secondary block mb-4">A chronicle paused</span>
      <h2 className="font-headline text-4xl text-on-background italic mb-6 tracking-tight">The Chronicles are resting</h2>
      
      <p className="font-body text-on-surface-variant max-w-md leading-relaxed mb-10 italic">
        Our editors are currently curating the latest chronicles from the atelier. 
        Please allow us a moment to restore the narrative.
      </p>

      <button
        onClick={() => reset()}
        className="bg-primary text-white px-12 py-4 rounded-xl font-bold tracking-[0.1em] text-xs uppercase shadow-xl hover:scale-105 active:scale-95 transition-all gold-shimmer"
      >
        Retry Chronicles
      </button>
    </div>
  );
}
