import React from 'react';

export default function JournalLoading() {
  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Editorial Hero Skeleton */}
      <section className="px-12 py-24 text-center max-w-4xl mx-auto space-y-8">
        <div className="h-10 w-48 bg-surface-container-low animate-pulse mx-auto" />
        <div className="h-20 w-full bg-surface-container-low animate-pulse" />
        <div className="h-8 w-2/3 bg-surface-container-low animate-pulse mx-auto" />
      </section>

      {/* Featured Chronicle Skeleton */}
      <section className="px-6 md:px-12 mb-32 max-w-[1920px] mx-auto">
        <div className="aspect-[21/9] w-full bg-surface-container-low animate-pulse rounded-3xl" />
      </section>

      {/* Chronicles Grid Skeleton */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-8">
            <div className="aspect-[4/3] w-full bg-surface-container-low animate-pulse rounded-2xl" />
            <div className="space-y-4">
              <div className="h-4 w-1/3 bg-surface-container-low animate-pulse" />
              <div className="h-10 w-full bg-surface-container-low animate-pulse" />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
