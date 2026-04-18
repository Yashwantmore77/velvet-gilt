import React from 'react';

export default function CheckoutLoading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-16 animate-pulse">
      <div className="flex flex-col gap-4 mb-12">
        <div className="h-8 w-48 bg-surface-container rounded-lg" />
        <div className="h-16 w-96 bg-surface-container rounded-xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="space-y-8">
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-full bg-surface-container" />
                <div className="h-8 w-64 bg-surface-container rounded" />
              </div>
              <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="h-12 w-full bg-surface-container rounded" />
                  <div className="h-12 w-full bg-surface-container rounded" />
                </div>
                <div className="h-12 w-full bg-surface-container rounded" />
                <div className="grid grid-cols-3 gap-6">
                  <div className="h-12 w-full bg-surface-container rounded" />
                  <div className="h-12 w-full bg-surface-container rounded" />
                  <div className="h-12 w-full bg-surface-container rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-5 sticky top-12">
          <div className="bg-surface-container p-10 rounded-xl space-y-8">
            <div className="h-8 w-48 bg-surface-container rounded" />
            {[1, 2].map(i => (
              <div key={i} className="flex gap-4">
                <div className="w-24 h-24 bg-surface-dim rounded-lg" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 w-full bg-surface-container rounded" />
                  <div className="h-4 w-3/4 bg-surface-container rounded" />
                  <div className="h-6 w-1/4 bg-surface-container rounded" />
                </div>
              </div>
            ))}
            <div className="pt-6 border-t border-outline-variant space-y-3">
              <div className="flex justify-between">
                <div className="h-4 w-24 bg-surface-container rounded" />
                <div className="h-4 w-32 bg-surface-container rounded" />
              </div>
              <div className="flex justify-between pt-6">
                <div className="h-8 w-24 bg-surface-container rounded" />
                <div className="h-8 w-32 bg-surface-container rounded" />
              </div>
            </div>
            <div className="h-16 w-full bg-primary/20 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
