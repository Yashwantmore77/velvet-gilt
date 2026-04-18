'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

// Hand-picked categories based on dummyjson data that fit our luxury branding
const CATEGORIES = [
  { name: 'All Collections', slug: '' },
  { name: 'Gourmet Hampers', slug: 'groceries' },
  { name: 'Wellness & Beauty', slug: 'beauty' },
  { name: 'Home Accents', slug: 'furniture' },
  { name: 'Fine Fragrances', slug: 'fragrances' }
];

export default function ShopFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  
  const currentCategory = searchParams.get('category') || '';
  const currentQuery = searchParams.get('q') || '';
  
  const [searchTerm, setSearchTerm] = useState(currentQuery);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1'); // reset page
    
    if (searchTerm) {
      params.set('q', searchTerm);
      params.delete('category'); // dummyjson active search overrides categories
    } else {
      params.delete('q');
    }
    
    // Preserve sortBy and order if they exist
    const sortBy = searchParams.get('sortBy');
    const order = searchParams.get('order');
    if (sortBy) params.set('sortBy', sortBy);
    if (order) params.set('order', order);
    
    router.push(`${pathname}?${params.toString()}`);
  };

  const setCategory = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    
    if (slug) {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    
    params.delete('q'); 
    setSearchTerm(''); // Clear text
    
    // Preserve sortBy and order if they exist
    const sortBy = searchParams.get('sortBy');
    const order = searchParams.get('order');
    if (sortBy) params.set('sortBy', sortBy);
    if (order) params.set('order', order);
    
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="sticky top-32 space-y-12">
      {/* Search Section */}
      <section>
        <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-6">Concierge Search</h3>
        <form onSubmit={handleSearch} className="relative">
          <input 
            type="text" 
            placeholder="Find something exquisite..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 pr-10 text-sm font-body focus:ring-2 focus:ring-secondary focus:border-transparent outline-none text-on-surface"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[1.2rem]">search</span>
          </button>
        </form>
      </section>
      
      {/* Theme Filters */}
      <section>
        <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-6">Curations</h3>
        <ul className="space-y-3">
          {CATEGORIES.map(cat => (
            <li key={cat.slug || 'all'}>
              <button 
                onClick={() => setCategory(cat.slug)}
                className={`font-body text-sm flex justify-between w-full text-left transition-colors ${
                  (currentCategory === cat.slug) || (!currentCategory && !cat.slug && !currentQuery)
                    ? 'text-primary font-bold' 
                    : 'text-on-surface hover:text-primary'
                }`}
              >
                <span>{cat.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
