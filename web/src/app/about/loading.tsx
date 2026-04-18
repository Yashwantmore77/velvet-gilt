import React from 'react';

export default function AboutLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Skeleton */}
      <section className="h-[70vh] w-full bg-surface-container-low animate-pulse border-b border-outline-variant" />
      
      {/* Narrative Skeleton */}
      <div className="max-w-[1440px] mx-auto px-12 py-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-12 h-16 w-1/3 bg-surface-container-low animate-pulse mb-8" />
        <div className="lg:col-span-8 space-y-6">
          <div className="h-4 w-full bg-surface-container-low animate-pulse" />
          <div className="h-4 w-full bg-surface-container-low animate-pulse" />
          <div className="h-4 w-2/3 bg-surface-container-low animate-pulse" />
        </div>
        <div className="lg:col-span-4 h-96 bg-surface-container-low animate-pulse rounded-2xl" />
      </div>
    </div>
  );
}
