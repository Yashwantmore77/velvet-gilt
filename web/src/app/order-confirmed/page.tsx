import Link from 'next/link';
import { Metadata } from 'next';
import BoutiqueImage from '@/components/ui/BoutiqueImage';

export const metadata: Metadata = {
  title: "Order Confirmed | Velvet & Gilt",
  description: "Thank you for your purchase. Your luxury curation is being prepared.",
  robots: { index: false, follow: false },
};

export default function OrderConfirmed() {
  return (
    <main className="min-h-screen pt-12 pb-24 px-6">
      {/* Success Content Canvas */}
      <div className="max-w-4xl mx-auto">
        
        {/* Hero Celebration Section */}
        <div className="relative text-center mb-16">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none">
            <span className="font-accent text-9xl text-secondary select-none">Cheers</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-headline italic text-primary leading-tight mb-4 relative z-10">
            Your Gift is on its Way!
          </h1>
          <p className="text-on-surface-variant font-body text-lg max-w-lg mx-auto">
            We've received your order and our artisans are now preparing your curation with the utmost care and elegance.
          </p>
        </div>

        {/* Bento Layout for Order Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Column: Visual & ID */}
          <div className="md:col-span-7 flex flex-col gap-8">
            {/* Featured Image Card */}
            <div className="relative h-64 md:h-full min-h-[300px] overflow-hidden group">
              <BoutiqueImage fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" alt="Luxury Gift Wrapping" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkV_kp6JUnTycHyn-IiegAHqnX5vv26J6_y2Il--M4rGk6WWoD4Dh9iFiuKSCdkMR1JvfHLFNiYXSLxoJ8z437mMsKn7RhmlEoqgQ0nFUSc0kZM1v5XQmsVZv5XlvrBDMy1WBVnPWdzvPN_cJNgQusVE4qPk63cazEatUQ60YAIPiOJFSmwLC2Bea0y0eJfNVZeYmaScxjUv4GrsoA9h0AFEQbaAbWQHOrnh1nBXfth5cD4VGPg7MgXzlDvNRmxbr_YnhTkTmk_0H1" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
              <div className="absolute bottom-8 left-8">
                <span className="font-accent text-4xl text-surface-bright drop-shadow-md">Handcrafted for you</span>
              </div>
            </div>

            {/* Order Identity Card */}
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/15">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-on-surface-variant font-medium mb-1">Order Identifier</h3>
                  <p className="font-mono text-2xl text-secondary">#MC-8829-2024</p>
                </div>
                <div className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-4 py-1.5 rounded-full text-sm font-medium">
                  Processing
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-on-surface-variant font-medium mb-1">Estimated Arrival</h3>
                  <p className="font-body font-bold text-on-surface">Oct 24, 2024</p>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-on-surface-variant font-medium mb-1">Delivery Method</h3>
                  <p className="font-body font-bold text-on-surface">Concierge Express</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Summary & Actions */}
          <div className="md:col-span-5 flex flex-col gap-8">
            {/* Summary Card */}
            <div className="bg-surface-container-low p-8 rounded-xl h-fit">
              <h2 className="font-headline text-2xl text-primary mb-6 border-b border-outline-variant/20 pb-4">Gift Summary</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 relative bg-surface-container-low">
                    <BoutiqueImage fill sizes="64px" className="object-cover" alt="Artisan chocolates and a bottle of wine" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCofbEp1dm0dnhtTTdDgmJe40W8D7Ds6F0esd-mI2bmv8eaE32htDzloxQdsIguiEKVjeFtybg7m7Hymwl--3_XsUHyGiOqKmj5UI-zwUD5lEUJMF_C9n6OIkgTvLlxgGzMdOcCCMSlqDG3CDK4ejXRQa5oxKfVqyGwhhKNMrY7O_FeaCHM9obrsTIsdVz94_8IYOtxx59jJUbeeDgaSK9RK3_CjOiRjre6b3iCffE_iFU7276ladUIaECbKGqzkb8WLsoZR34kBYZv" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-on-surface">The Midnight Soirée</h4>
                    <p className="text-sm text-on-surface-variant">Includes Artisan Truffles, Vintage Rosé &amp; Scented Candle</p>
                  </div>
                </div>
                
                <div className="space-y-3 pt-4 border-t border-outline-variant/20">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Subtotal</span>
                    <span className="font-mono">$245.00</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Shipping</span>
                    <span className="font-mono text-secondary">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 text-lg font-bold">
                    <span className="text-primary">Total Amount</span>
                    <span className="font-mono">$245.00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4">
              <Link href="/" className="bg-secondary text-on-secondary px-8 py-5 rounded-lg font-medium text-lg gold-shimmer transition-all flex items-center justify-center gap-3 shadow-md hover:shadow-lg scale-100 active:scale-95 duration-200">
                <span className="material-symbols-outlined">local_shipping</span>
                Track Your Order
              </Link>
              <button className="flex items-center justify-center gap-3 py-4 text-on-surface-variant hover:text-primary transition-all font-medium border-b border-transparent hover:border-primary/20">
                <span className="material-symbols-outlined">share</span>
                Share on WhatsApp
              </button>
            </div>

            {/* Helpful Note */}
            <div className="p-6 bg-surface-container-highest/40 rounded-xl border border-dashed border-outline-variant/40">
              <h4 className="font-headline text-lg italic text-secondary mb-2">A Personal Touch</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                A confirmation email has been sent to <span className="font-bold">hello@customer.com</span>. Need to make a change? Contact our concierge within 2 hours.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
