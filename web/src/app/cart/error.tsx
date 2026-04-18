'use client';

import React from 'react';
import Link from 'next/link';

export default function CartError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="w-24 h-24 rounded-full bg-error/10 flex items-center justify-center text-error mb-8">
        <span className="material-symbols-outlined text-5xl">shopping_cart_off</span>
      </div>
      <h2 className="font-headline text-4xl text-on-surface mb-4">A Hiccup in the Boutique</h2>
      <p className="text-on-surface-variant max-w-md mb-12 leading-relaxed italic">
        We encountered an unexpected deviation while curating your selections. Our concierge team has been notified.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={reset}
          className="bg-primary text-on-primary px-10 py-4 rounded-full font-label font-bold gold-shimmer shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
          Try Again
        </button>
        <Link
          href="/shop"
          className="bg-surface-container-high text-on-surface-variant px-10 py-4 rounded-full font-label font-bold border border-outline-variant hover:bg-outline-variant/10 transition-all"
        >
          Return to Collections
        </Link>
      </div>
    </div>
  );
}
