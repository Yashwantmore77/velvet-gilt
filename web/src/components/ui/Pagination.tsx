'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  if (totalPages <= 1) return null;

  // Simple rendering of pages. 
  // In a real app we might do advanced `1 ... 4 5 6 ... 10` logic.
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="mt-24 flex justify-center items-center gap-4">
      {currentPage > 1 ? (
        <Link 
          href={createPageURL(currentPage - 1)} 
          className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low text-outline-variant hover:bg-secondary hover:text-white transition-all duration-300"
        >
          <span className="material-symbols-outlined">chevron_left</span>
        </Link>
      ) : (
        <button disabled className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low text-outline-variant/30 cursor-not-allowed">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
      )}

      <div className="flex items-center gap-2">
        {pages.map((page) => {
          const isActive = page === currentPage;
          return (
            <Link 
              key={page}
              href={createPageURL(page)}
              className={`w-12 h-12 flex items-center justify-center rounded-full font-mono text-sm transition-colors ${
                isActive 
                  ? 'bg-secondary text-white' 
                  : 'bg-transparent text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {page.toString().padStart(2, '0')}
            </Link>
          );
        })}
      </div>

      {currentPage < totalPages ? (
        <Link 
          href={createPageURL(currentPage + 1)} 
          className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface hover:bg-secondary hover:text-white transition-all duration-300"
        >
          <span className="material-symbols-outlined">chevron_right</span>
        </Link>
      ) : (
        <button disabled className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low text-outline-variant/30 cursor-not-allowed">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      )}
    </nav>
  );
}
