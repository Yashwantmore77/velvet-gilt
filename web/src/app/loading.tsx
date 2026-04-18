import React from 'react';

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Skeleton */}
      <section className="relative overflow-hidden pt-12 pb-24 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="h-8 w-48 bg-surface-container-high animate-pulse rounded-full" />
              <div className="h-24 w-full bg-surface-container-high animate-pulse rounded-2xl" />
            </div>
            <div className="space-y-4">
              <div className="h-4 w-3/4 bg-surface-container-high animate-pulse rounded-full" />
              <div className="h-4 w-1/2 bg-surface-container-high animate-pulse rounded-full" />
            </div>
            <div className="flex gap-4 pt-4">
              <div className="h-14 w-48 bg-surface-container-high animate-pulse rounded-lg" />
              <div className="h-14 w-48 bg-surface-container-high animate-pulse rounded-lg border border-outline-variant" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="w-full aspect-square rounded-2xl bg-surface-container-high animate-pulse shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Occasion Chips Skeleton */}
      <section className="py-12 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="h-8 w-48 bg-surface-container-high animate-pulse mb-8 rounded-lg" />
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-14 w-40 flex-shrink-0 bg-white animate-pulse rounded-full shadow-sm" />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid Skeleton */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="h-12 w-64 bg-surface-container-high animate-pulse mb-12 rounded-lg" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-[4/5] bg-surface-container-high animate-pulse rounded-xl" />
              <div className="h-6 w-3/4 bg-surface-container-high animate-pulse rounded-lg" />
              <div className="h-4 w-1/4 bg-surface-container-high animate-pulse rounded-lg" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
