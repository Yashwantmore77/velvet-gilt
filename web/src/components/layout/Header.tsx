'use client';

import Link from 'next/link';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function Header() {
  const items = useCartStore((state) => state.items);
  const { items: wishlistItems } = useWishlistStore();
  const { isLoggedIn, user, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Build a Hamper', href: '/build' },
    { label: 'Occasions', href: '/shop?occasion=birthday', query: { key: 'occasion', value: 'birthday' } },
    { label: 'Corporate', href: '/shop?type=corporate', query: { key: 'type', value: 'corporate' } },
  ];

  const isActive = (link: typeof navLinks[0]) => {
    const { href, query } = link;
    const [linkPath] = href.split('?');

    // Case 1: Exact match for Home or base path
    if (href === '/') return pathname === '/';
    
    // Case 2: Link with specific query parameters (Occasions, Corporate)
    if (query) {
      return pathname === linkPath && searchParams.get(query.key) === query.value;
    }

    // Case 3: Base Shop path (active only if NO relevant query params exist)
    if (href === '/shop') {
      const hasOtherQueries = searchParams.has('occasion') || searchParams.has('type');
      return pathname === '/shop' && !hasOtherQueries;
    }

    // Case 4: Other paths (Build a Hamper, etc)
    return pathname.startsWith(linkPath);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 w-full z-50 bg-[#fff8f8]/90 dark:bg-[#1A1A1A]/90 backdrop-blur-md shadow-[0_20px_40px_rgba(142,19,12,0.06)]">
      <div className="flex justify-between items-center h-20 px-8 max-w-full mx-auto relative">
        
        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center pr-4">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="text-[#9e2016] dark:text-[#ffb4ab] hover:scale-105 transition-transform"
          >
            <span className="material-symbols-outlined text-2xl">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Brand Logo */}
        <div className="flex items-center flex-grow md:flex-grow-0 justify-center md:justify-start">
          <Link href="/" className="text-3xl font-headline italic text-[#9e2016] dark:text-[#ffb4ab] tracking-tight hover:opacity-80 transition-opacity">
            Velvet &amp; Gilt
          </Link>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex space-x-10 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-headline italic text-lg transition-all ${
                isActive(link)
                  ? 'text-[#795900] dark:text-[#ffc641] border-b-2 border-[#795900] pb-1'
                  : 'text-[#1A1A1A] dark:text-[#f9f2f2] hover:text-[#9e2016]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Trailing Icons */}
        <div className="flex items-center space-x-4 md:space-x-6 text-[#9e2016] dark:text-[#ffb4ab]">
          <button aria-label="Search products" className="hidden sm:block hover:scale-105 transition-transform duration-300">
            <span className="material-symbols-outlined">search</span>
          </button>
          <Link href="/wishlist" aria-label="Your wishlist" className="hover:scale-105 transition-transform duration-300 relative">
            <span className="material-symbols-outlined relative top-[2px]">favorite</span>
            {mounted && wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-secondary text-on-secondary text-[9px] font-mono w-4 h-4 flex items-center justify-center rounded-full border border-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          {mounted && isLoggedIn && user ? (
            <div className="flex items-center gap-4">
              <Link href="/account" className="flex items-center gap-3 group px-4 py-1.5 rounded-full bg-surface-container-low/50 border border-outline-variant/10 hover:border-secondary/20 transition-all">
                <div className="text-right hidden lg:block">
                  <p className="text-[10px] text-outline uppercase tracking-widest font-bold">Private Client</p>
                  <p className="text-xs text-on-surface italic font-headline">Greetings, {user.firstName}</p>
                </div>
                <div className="relative w-8 h-8 rounded-full overflow-hidden border border-secondary/30 group-hover:scale-110 transition-transform">
                  <BoutiqueImage 
                    fill 
                    src={user.image || `https://ui-avatars.com/api/?background=9e2016&color=fff&name=${user.firstName}+${user.lastName}`} 
                    alt={`${user.firstName}'s Artisanal Avatar`} 
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
              </Link>
              <button 
                onClick={() => useAuthStore.getState().logout()}
                className="text-[#9e2016] hover:opacity-70 transition-opacity flex items-center gap-1 font-headline italic"
                aria-label="Sign out"
              >
                <span className="material-symbols-outlined text-xl">logout</span>
              </button>
            </div>
          ) : (
            <Link href="/login" aria-label="Your account" className="hidden sm:block hover:scale-105 transition-transform duration-300 relative">
              <span className="material-symbols-outlined relative top-[2px]">person</span>
            </Link>
          )}
          <Link href="/cart" aria-label="Shopping cart" className="hover:scale-105 transition-transform duration-300 relative">
            <span className="material-symbols-outlined relative top-[2px]">shopping_bag</span>
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-2 bg-secondary text-on-secondary text-[9px] font-mono w-4 h-4 flex items-center justify-center rounded-full border border-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#fff8f8] dark:bg-[#1A1A1A] border-t border-red-900/10 shadow-xl z-40">
          <nav className="flex flex-col p-6 space-y-6 text-center">
            {navLinks.map((link) => (
              <Link 
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-headline italic text-xl transition-all ${
                  isActive(link)
                    ? 'text-[#795900] dark:text-[#ffc641]'
                    : 'text-[#1A1A1A] dark:text-[#f9f2f2]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="pt-4 border-t border-[#9e2016]/10 flex justify-center gap-6 text-[#9e2016]">
              <Link href={mounted && isLoggedIn ? "/account" : "/login"} onClick={() => setIsMobileMenuOpen(false)}>
                <span className="material-symbols-outlined">person</span>
              </Link>
              <button aria-label="Search">
                <span className="material-symbols-outlined">search</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
