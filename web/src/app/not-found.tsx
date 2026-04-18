import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | Velvet & Gilt',
  description: "The page you're looking for doesn't exist. Browse our luxury hamper collection instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#1d1b1b] flex flex-col items-center justify-center text-center px-6 overflow-hidden relative">
      {/* Ambient background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-[#9e2016]/15 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-[#795900]/10 blur-[120px]" />
      </div>

      {/* Decorative ribbon icon */}
      <div className="relative z-10 mb-10">
        <div className="flex items-center justify-center h-36 w-36 rounded-full bg-white/5 border border-white/10 mx-auto">
          <span className="material-symbols-outlined text-7xl text-[#ffdfa0]" style={{ fontSize: '72px' }}>
            redeem
          </span>
        </div>
        {/* Floating sparkles */}
        <div className="absolute -top-2 -right-2 h-3 w-3 rounded-full bg-[#ffdfa0] animate-ping opacity-60" />
        <div className="absolute -bottom-3 -left-3 h-2 w-2 rounded-full bg-[#9e2016] animate-pulse opacity-80" />
      </div>

      <div className="relative z-10 max-w-2xl space-y-8">
        {/* Large 404 */}
        <p
          className="font-display italic leading-none select-none"
          style={{
            fontSize: 'clamp(120px, 20vw, 200px)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,223,160,0.2)',
          }}
        >
          404
        </p>

        <div className="space-y-4 -mt-8">
          <span className="inline-block font-bold text-[10px] uppercase tracking-[0.4em] text-[#ffdfa0]">
            Oh dear — this happens
          </span>
          <h1 className="font-display text-5xl md:text-6xl italic text-white leading-tight">
            The Page Has Been<br />
            <em className="text-[#ffdfa0]">Gifted Away</em>
          </h1>
          <p className="font-body text-xl text-stone-400 leading-relaxed max-w-md mx-auto">
            The page you&apos;re looking for has been lovingly wrapped up and sent somewhere else.
            Let us guide you back to the atelier.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl bg-[#9e2016] px-8 py-4 font-bold text-[11px] uppercase tracking-widest text-white shadow-xl shadow-[#9e2016]/30 hover:bg-[#7a1a11] transition-all duration-200"
          >
            <span className="material-symbols-outlined text-lg">home</span>
            Back to Home
          </Link>
          <Link
            href="/shop"
            className="flex items-center gap-2 rounded-xl border border-[#ffdfa0]/30 px-8 py-4 font-bold text-[11px] uppercase tracking-widest text-[#ffdfa0] hover:bg-[#ffdfa0]/10 transition-all duration-200"
          >
            <span className="material-symbols-outlined text-lg">storefront</span>
            Browse the Shop
          </Link>
          <Link
            href="/build"
            className="flex items-center gap-2 rounded-xl border border-white/10 px-8 py-4 font-bold text-[11px] uppercase tracking-widest text-stone-400 hover:text-white hover:border-white/30 transition-all duration-200"
          >
            <span className="material-symbols-outlined text-lg">inventory_2</span>
            Build a Hamper
          </Link>
        </div>

        <p className="font-body text-sm text-stone-600 pt-4">
          Need help? {' '}
          <Link href="/contact" className="text-[#ffdfa0] underline underline-offset-4 hover:text-white transition-colors">
            Contact our concierge
          </Link>
        </p>
      </div>
    </main>
  );
}
