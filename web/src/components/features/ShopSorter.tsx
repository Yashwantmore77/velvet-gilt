'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SORT_OPTIONS = [
  { name: 'Curated Selection', sortBy: '', order: 'asc' },
  { name: 'Price: High to Low', sortBy: 'price', order: 'desc' },
  { name: 'Price: Low to High', sortBy: 'price', order: 'asc' },
  { name: 'Title: A-Z', sortBy: 'title', order: 'asc' },
];

export default function ShopSorter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentSortBy = searchParams.get('sortBy') || '';
  const currentOrder = searchParams.get('order') || 'asc';

  const activeOption = SORT_OPTIONS.find(
    (opt) => opt.sortBy === currentSortBy && opt.order === currentOrder
  ) || SORT_OPTIONS[0];

  const handleSort = (sortBy: string, order: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sortBy) {
      params.set('sortBy', sortBy);
      params.set('order', order);
    } else {
      params.delete('sortBy');
      params.delete('order');
    }
    params.set('page', '1'); // Reset to first page on sort change
    router.push(`${pathname}?${params.toString()}`);
    setIsOpen(false);
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-surface-container-low border border-outline-variant/30 hover:border-secondary transition-all group"
      >
        <span className="font-mono text-[10px] tracking-widest text-outline uppercase">Sort By:</span>
        <span className="font-body text-sm text-on-surface font-bold">{activeOption.name}</span>
        <span className={`material-symbols-outlined text-outline-variant transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 mt-3 w-64 bg-surface-container-high border border-outline-variant/20 rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="py-2">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={`${opt.sortBy}-${opt.order}`}
                  onClick={() => handleSort(opt.sortBy, opt.order)}
                  className={`w-full text-left px-6 py-4 text-sm transition-colors flex items-center justify-between group ${
                    activeOption.sortBy === opt.sortBy && activeOption.order === opt.order
                      ? 'bg-secondary/10 text-primary font-bold'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <span>{opt.name}</span>
                  {activeOption.sortBy === opt.sortBy && activeOption.order === opt.order && (
                    <span className="material-symbols-outlined text-primary text-sm">check</span>
                  )}
                </button>
              ))}
            </div>
            {/* Subtle Gradient Bottom */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
