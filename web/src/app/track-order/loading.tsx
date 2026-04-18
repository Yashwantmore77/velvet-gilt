import React from 'react';

export default function TrackOrderLoading() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24 space-y-12 animate-pulse">
      <div className="text-center space-y-4">
        <div className="h-8 w-48 bg-surface-container mx-auto rounded-lg" />
        <div className="h-16 w-96 bg-surface-container mx-auto rounded-xl" />
      </div>

      <div className="bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10 shadow-sm space-y-8">
        <div className="space-y-2">
          <div className="h-4 w-32 bg-surface-container rounded" />
          <div className="h-12 w-full bg-surface-container rounded-xl" />
        </div>
        <div className="h-14 w-full bg-primary/20 rounded-xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 space-y-4">
            <div className="w-12 h-12 rounded-full bg-surface-container" />
            <div className="h-4 w-full bg-surface-container rounded" />
            <div className="h-4 w-2/3 bg-surface-container rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
