import React from 'react';

export default function ArticleLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Article Hero Skeleton */}
      <section className="h-[80vh] w-full bg-surface-container-low animate-pulse" />
      
      {/* Content Skeleton */}
      <article className="max-w-4xl mx-auto px-6 py-32 space-y-16">
        <div className="h-24 w-full bg-surface-container-low animate-pulse rounded-r-lg border-l-4 border-outline-variant" />
        
        <div className="space-y-8">
          <div className="h-6 w-full bg-surface-container-low animate-pulse" />
          <div className="h-6 w-full bg-surface-container-low animate-pulse" />
          <div className="h-6 w-3/4 bg-surface-container-low animate-pulse" />
        </div>
        
        <div className="h-12 w-1/3 bg-surface-container-low animate-pulse" />
        
        <div className="space-y-8">
          <div className="h-6 w-full bg-surface-container-low animate-pulse" />
          <div className="h-6 w-5/6 bg-surface-container-low animate-pulse" />
        </div>
      </article>
    </div>
  );
}
