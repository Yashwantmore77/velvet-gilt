import React from 'react';

export default function ProductLoading() {
  return (
    <div className="min-h-screen pt-20 px-6 md:px-12 bg-background">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Gallery Skeleton */}
        <div className="lg:col-span-12 h-16 w-32 bg-surface-container-low animate-pulse mb-8" />
        <div className="lg:col-span-7 space-y-8">
          <div className="aspect-square w-full bg-surface-container-low animate-pulse rounded-3xl" />
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-surface-container-low animate-pulse rounded-xl" />
            ))}
          </div>
        </div>

        {/* Details Skeleton */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-4">
            <div className="h-4 w-24 bg-surface-container-low animate-pulse" />
            <div className="h-16 w-full bg-surface-container-low animate-pulse" />
            <div className="h-8 w-1/4 bg-surface-container-low animate-pulse" />
          </div>
          
          <div className="space-y-4 pt-12 border-t border-outline-variant">
            <div className="h-24 w-full bg-surface-container-low animate-pulse rounded-xl" />
            <div className="h-12 w-full bg-surface-container-low animate-pulse rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
