import React from 'react';

export default function CartLoading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-16 animate-pulse">
      <div className="flex flex-col gap-4 mb-12">
        <div className="h-8 w-48 bg-surface-container rounded-lg" />
        <div className="h-16 w-96 bg-surface-container rounded-xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          {[1, 2].map(i => (
            <div key={i} className="bg-surface-container-low p-6 rounded-lg flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-48 bg-surface-dim rounded-lg" />
              <div className="flex-grow space-y-4 py-2">
                <div className="flex justify-between">
                  <div className="h-8 w-64 bg-surface-container rounded" />
                  <div className="h-8 w-24 bg-surface-container rounded" />
                </div>
                <div className="h-4 w-full bg-surface-container rounded" />
                <div className="h-4 w-3/4 bg-surface-container rounded" />
                <div className="pt-6 flex justify-between">
                  <div className="h-10 w-32 bg-surface-container rounded-full" />
                  <div className="h-10 w-24 bg-surface-container rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-4">
          <div className="bg-surface-container-low rounded-xl p-8 space-y-8">
            <div className="h-8 w-48 bg-surface-container rounded" />
            <div className="space-y-4">
              <div className="h-4 w-full bg-surface-container rounded" />
              <div className="h-4 w-full bg-surface-container rounded" />
              <div className="h-4 w-full bg-surface-container rounded" />
            </div>
            <div className="pt-6 border-t border-outline-variant h-12 w-full bg-surface-container rounded" />
            <div className="h-14 w-full bg-surface-container rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
