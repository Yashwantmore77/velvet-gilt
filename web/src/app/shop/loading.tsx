import React from 'react';

export default function ShopLoading() {
  return (
    <div className="min-h-screen pt-20 px-6 md:px-12 bg-background">
      {/* Category Filter Skeleton */}
      <div className="flex gap-4 overflow-x-auto pb-8 mb-12 scrollbar-hidden">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-10 w-24 bg-surface-container-low animate-pulse rounded-full flex-shrink-0" />
        ))}
      </div>

      {/* Grid Header Skeleton */}
      <div className="flex justify-between items-end mb-16 border-b border-outline-variant pb-8">
        <div className="space-y-4 w-1/3">
          <div className="h-4 w-24 bg-surface-container-low animate-pulse" />
          <div className="h-12 w-full bg-surface-container-low animate-pulse" />
        </div>
        <div className="h-4 w-32 bg-surface-container-low animate-pulse" />
      </div>

      {/* Products Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="space-y-6">
            <div className="aspect-[4/5] w-full bg-surface-container-low animate-pulse rounded-2xl" />
            <div className="space-y-2">
              <div className="h-4 w-1/4 bg-surface-container-low animate-pulse" />
              <div className="h-6 w-3/4 bg-surface-container-low animate-pulse" />
              <div className="h-4 w-1/2 bg-surface-container-low animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
