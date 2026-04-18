'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#8B0000] text-[#FDFCF0] w-full py-16 px-8 mt-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
        
        {/* Brand & Tagline */}
        <div className="md:col-span-1 text-center sm:text-left">
          <span className="text-4xl font-accent text-[#FDFCF0] mb-4 block">Velvet &amp; Gilt</span>
          <p className="text-[#FDFCF0]/80 font-body text-sm italic mb-6">Made with 💛 for every gifting moment.</p>
          <div className="flex space-x-4 justify-center sm:justify-start">
            <a aria-label="Visit our website" className="text-[#FDFCF0]/80 hover:text-white transition-transform hover:-translate-y-1" href="/about" rel="noopener">
              <span className="material-symbols-outlined" data-icon="public">public</span>
            </a>
            <a aria-label="Follow us on Instagram" className="text-[#FDFCF0]/80 hover:text-white transition-transform hover:-translate-y-1" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <span className="material-symbols-outlined" data-icon="camera">camera</span>
            </a>
            <a aria-label="Email us" className="text-[#FDFCF0]/80 hover:text-white transition-transform hover:-translate-y-1" href="/contact">
              <span className="material-symbols-outlined" data-icon="mail">mail</span>
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="text-center sm:text-left">
          <h4 className="text-[#FDFCF0] font-headline italic text-xl mb-6">Shop</h4>
          <ul className="space-y-4">
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/shop">All Gifts</Link></li>
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/shop">New Arrivals</Link></li>
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/shop">Best Sellers</Link></li>
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/shop">Subscription Boxes</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="text-center sm:text-left">
          <h4 className="text-[#FDFCF0] font-headline italic text-xl mb-6">Support</h4>
          <ul className="space-y-4">
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/shipping-policy">Shipping</Link></li>
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/refund-policy">Returns</Link></li>
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="text-[#FDFCF0]/80 hover:text-white transition-transform duration-200 hover:translate-x-1 inline-block font-body text-sm tracking-wide" href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-1 text-center sm:text-left">
          <h4 className="text-[#FDFCF0] font-headline italic text-xl mb-6">Newsletter</h4>
          <p className="text-[#FDFCF0]/80 font-body text-xs mb-4">Join our inner circle for exclusive previews and gifting tips.</p>
          <div className="relative max-w-xs mx-auto sm:mx-0">
            <input 
              aria-label="Newsletter email address"
              className="w-full bg-white/10 border-b border-[#FDFCF0]/30 text-[#FDFCF0] py-3 px-4 focus:outline-none focus:border-[#FDFCF0] transition-colors text-sm rounded-t-lg placeholder:text-[#FDFCF0]/50" 
              placeholder="Your email" 
              type="email"
            />
            <button aria-label="Subscribe to newsletter" className="absolute right-2 top-1/2 -translate-y-1/2 text-[#FDFCF0] hover:scale-110 transition-transform">
              <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </div>
          <div className="mt-8 flex justify-center sm:justify-start space-x-4 opacity-60">
            <span className="material-symbols-outlined text-2xl" data-icon="credit_card">credit_card</span>
            <span className="material-symbols-outlined text-2xl" data-icon="account_balance">account_balance</span>
            <span className="material-symbols-outlined text-2xl" data-icon="potted_plant">potted_plant</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-10 mt-12 border-t border-[#FDFCF0]/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="text-[#FDFCF0]/60 font-body text-xs text-center md:text-left">&copy; {new Date().getFullYear()} Velvet &amp; Gilt. Curated with Love.</span>
        
        <div className="flex space-x-6 items-center">
          <span className="text-[#FDFCF0]/40 font-mono text-[10px] tracking-[0.2em] uppercase">Authentic Luxury</span>
          <span className="w-1 h-1 rounded-full bg-[#FDFCF0]/20 hidden sm:block"></span>
          <span className="text-[#FDFCF0]/40 font-mono text-[10px] tracking-[0.2em] uppercase">EST. 2021</span>
        </div>
      </div>
    </footer>
  );
}
