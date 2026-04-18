import Link from 'next/link';
import { Metadata } from 'next';
import { fetchProducts } from '@/lib/api';
import { adaptManyToVelvet } from '@/lib/adapter';
import { Product as VelvetProduct } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Velvet & Gilt | Bespoke Luxury Hampers & Curated Gifting',
  description: 'Bespoke luxury hampers and curated gifting experiences. Build your perfect gift box with premium artisanal items, handcrafted with love. Born in Mayfair, London.',
  alternates: {
    canonical: '/',
  },
};

export default async function Home() {
  // 1. Fetch Dynamic Discovery Curations (Resilient)
  let artisanalProducts: VelvetProduct[] = [];
  let bestsellerProducts: VelvetProduct[] = [];

  try {
    const [curationsRes, bestsellersRes] = await Promise.all([
      fetchProducts({ limit: 4, sortBy: 'rating', order: 'desc' }),
      fetchProducts({ limit: 4, category: 'groceries', sortBy: 'rating', order: 'desc' })
    ]);

    artisanalProducts = adaptManyToVelvet(curationsRes?.products || []);
    bestsellerProducts = adaptManyToVelvet(bestsellersRes?.products || []);
  } catch (error) {
    console.error('Home Page Concierge Error: Failed to fetch collections', error);
    // Silent fallback to empty arrays — resilience first
  }

  // 2. Synthesize Global Discovery JSON-LD
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetandgilt.com';
  const featuredProductsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "numberOfItems": artisanalProducts.length + bestsellerProducts.length,
    "itemListElement": [
      ...artisanalProducts.map((p, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": p.title,
        "url": `${siteUrl}/product/${p.id}`,
      })),
      ...bestsellerProducts.map((p, i) => ({
        "@type": "ListItem",
        "position": artisanalProducts.length + i + 1,
        "name": p.title,
        "url": `${siteUrl}/product/${p.id}`,
      })),
    ],
  };

  return (
    <>
      <SEOSchema jsonLd={featuredProductsJsonLd} />

      <main>
        {/* Hero Section */}
        <section aria-label="Hero" className="relative overflow-hidden pt-12 pb-24 px-6 md:px-12 bg-surface">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 z-10 space-y-8">
              <div className="space-y-2">
                <span className="font-accent text-primary text-2xl">A gesture of love</span>
                <h1 className="font-headline text-5xl md:text-7xl text-primary-container leading-tight font-bold italic">
                  Velvet &amp; Gilt.
                </h1>
              </div>
              <p className="font-body text-xl text-on-surface-variant max-w-lg leading-relaxed">
                Build your perfect hamper — one love-filled item at a time. Curated with care, delivered with soul.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/build">
                  <button className="bg-secondary text-white px-8 py-3.5 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all gold-shimmer-hover transform hover:-translate-y-1">
                    Build Your Hamper
                  </button>
                </Link>
                <Link href="/shop">
                  <button className="border-2 border-secondary text-secondary px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-secondary/5 transition-all transform hover:-translate-y-1">
                    Shop Ready Gifts
                  </button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="relative w-full aspect-square md:aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
                <BoutiqueImage priority alt="Premium Gift Hamper" className="object-cover scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoi9o3HetDxYDcamyJHYG-UiWsUY4gLXOKlw-By5VfUDxVs3c8fA9qnI7X3spwEG-vnNolOQZVlN_sD2R8QtghnbZA2txhcLw0fPheCEQIcQmeFiksOqc9ToSD3jEqPr-X__MCEfVTP5DniPE-w9vGLt1EfXJgSloG3YbXdvtDyG3XxfeD7zHEyP-E3heZoW2nDhAm0ndRRVSS3n98yXCNyL2Gz6v-FsQvLS96FCNA9CqfY71IBstNkS6gZZfsSDN9ot3OR2k5hUqJ" fill sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-tertiary-fixed rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-fixed rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>
        </section>

        {/* Category Chips Scroll */}
        <section className="py-12 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h3 className="font-headline text-2xl mb-8 text-on-surface-variant italic font-bold">Shop by Category</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2">
              <Link href="/shop" className="whitespace-nowrap bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-outline-variant/20 hover:border-primary/30 group"><span className="text-xl">✨</span><span className="font-medium group-hover:text-primary">All Collections</span></Link>
              <Link href="/shop?category=groceries" className="whitespace-nowrap bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-outline-variant/20 hover:border-primary/30 group"><span className="text-xl">🧀</span><span className="font-medium group-hover:text-primary">Gourmet Hampers</span></Link>
              <Link href="/shop?category=beauty" className="whitespace-nowrap bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-outline-variant/20 hover:border-primary/30 group"><span className="text-xl">💄</span><span className="font-medium group-hover:text-primary">Wellness & Beauty</span></Link>
              <Link href="/shop?category=furniture" className="whitespace-nowrap bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-outline-variant/20 hover:border-primary/30 group"><span className="text-xl">🏺</span><span className="font-medium group-hover:text-primary">Home Accents</span></Link>
              <Link href="/shop?category=fragrances" className="whitespace-nowrap bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-outline-variant/20 hover:border-primary/30 group"><span className="text-xl">🌫️</span><span className="font-medium group-hover:text-primary">Fine Fragrances</span></Link>
              <Link href="/shop?q=corporate" className="whitespace-nowrap bg-white px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 border border-outline-variant/20 hover:border-primary/30 group"><span className="text-xl">💼</span><span className="font-medium group-hover:text-primary">Corporate Gifts</span></Link>
            </div>
          </div>
        </section>

        {/* Featured Hampers Carousel */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-accent text-primary text-xl">Handpicked Excellence</span>
              <h2 className="font-headline text-4xl text-on-surface font-bold">Featured Bestsellers</h2>
            </div>
            <Link className="text-primary font-bold flex items-center gap-2 group" href="/shop">
              View All Collection 
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestsellerProducts.map((product, index) => {
              // Layout 1: Large Featured (Top Left)
              if (index === 0) {
                return (
                  <Link key={product.id} href={`/product/${product.id}`} className="md:col-span-2 relative group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all bg-white block">
                    <div className="aspect-[16/9] w-full overflow-hidden relative">
                      <BoutiqueImage alt={`${product.title} - Signature Luxury Selection`} className="object-cover group-hover:scale-110 transition-transform duration-700" src={product.imageUrl} fill sizes="(max-width: 768px) 100vw, 66vw" />
                    </div>
                    {product.badge && (
                      <div className="absolute top-4 left-4 bg-tertiary-fixed text-on-tertiary-fixed px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase z-10">{product.badge}</div>
                    )}
                    <div className="p-8 flex justify-between items-end">
                      <div>
                        <h3 className="font-headline text-2xl font-bold mb-2">{product.title}</h3>
                        <p className="text-on-surface-variant line-clamp-1">{product.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
                        <span className="block mt-2 bg-secondary-container text-on-secondary-container p-3 rounded-full gold-shimmer-hover transition-all inline-flex">
                          <span className="material-symbols-outlined">add_shopping_cart</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              }

              // Layout 2 & 3: Standard Squares (Right Column)
              if (index === 1 || index === 2) {
                return (
                  <Link key={product.id} href={`/product/${product.id}`} className="relative group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all bg-white block">
                    <div className="aspect-square w-full overflow-hidden relative">
                      <BoutiqueImage alt={`${product.title} - Curated Boutique Selection`} className="object-cover group-hover:scale-110 transition-transform duration-700" src={product.imageUrl} fill sizes="(max-width: 768px) 100vw, 33vw" />
                    </div>
                    <div className="p-6">
                      <h3 className="font-headline text-xl font-bold mb-1 truncate">{product.title}</h3>
                      <p className="text-on-surface-variant text-sm mb-4 line-clamp-1">Hand-picked Excellence.</p>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                        <span className="bg-secondary-container/20 hover:bg-secondary-container text-on-secondary-container p-2 rounded-full transition-all inline-flex">
                          <span className="material-symbols-outlined">shopping_bag</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              }

              // Layout 4: Horizontal Featured (Bottom Left)
              if (index === 3) {
                return (
                  <Link key={product.id} href={`/product/${product.id}`} className="md:col-span-2 relative group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all bg-white flex flex-col md:flex-row block">
                    <div className="md:w-1/2 overflow-hidden h-full relative aspect-square md:aspect-auto">
                      <BoutiqueImage alt={`${product.title} - Handcrafted Artisanal Hamper`} className="object-cover group-hover:scale-110 transition-transform duration-700" src={product.imageUrl} fill sizes="(max-width: 768px) 100vw, 33vw" />
                    </div>
                    <div className="md:w-1/2 p-10 flex flex-col justify-center">
                      <span className="font-accent text-primary text-lg mb-2">Artisanal Choice</span>
                      <h3 className="font-headline text-3xl font-bold mb-4 italic">{product.title}</h3>
                      <p className="text-on-surface-variant leading-relaxed mb-6 line-clamp-2">{product.description}</p>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
                        <span className="bg-secondary text-white px-6 py-2 rounded-lg font-bold gold-shimmer-hover transition-all">Discover</span>
                      </div>
                    </div>
                  </Link>
                );
              }

              return null;
            })}
          </div>
        </section>

        {/* Artisanal Curations Section */}
        <section className="py-24 bg-surface-container-lowest overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="font-accent text-primary text-xl block mb-2">Curated by our Concierge</span>
                <h2 className="font-headline text-4xl md:text-5xl text-on-surface font-bold italic tracking-tight">Artisanal Curations</h2>
              </div>
              <Link href="/shop" className="text-primary font-bold flex items-center gap-2 group border-b border-primary/20 pb-1 hover:border-primary transition-all">
                The Full Atelier
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {artisanalProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  price={product.price}
                  imageUrl={product.imageUrl}
                  tag={product.badge}
                  altText={`${product.title} - Handpicked Luxury Item`}
                />
              ))}
            </div>
            
            <div className="mt-20 p-12 bg-primary-container/10 rounded-3xl border border-primary/5 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-xl">
                <h3 className="font-headline text-3xl text-on-primary-container italic mb-4">Can't find the perfect object?</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">Our concierge team is standing by to source the rarest delicacies and objects of desire for your bespoke hamper. Private sourcing is available upon request.</p>
              </div>
              <Link href="/contact">
                <button className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-xl gold-shimmer-hover transition-all transform hover:scale-105">
                  Consult the Concierge
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-surface-container">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <span className="font-accent text-primary text-xl">The Magic Process</span>
            <h2 className="font-headline text-4xl text-on-surface font-bold mb-16">Creating Memories is Simple</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
              <div className="space-y-6 relative z-10">
                <div className="w-24 h-24 bg-white rounded-full mx-auto shadow-xl flex items-center justify-center text-secondary border-2 border-secondary/10">
                  <span className="material-symbols-outlined text-4xl">grid_view</span>
                </div>
                <h4 className="font-headline text-2xl font-bold">1. Pick Your Base</h4>
                <p className="text-on-surface-variant">Choose from our curated collection or start with a handcrafted wicker or velvet box.</p>
              </div>
              <div className="space-y-6 relative z-10">
                <div className="w-24 h-24 bg-white rounded-full mx-auto shadow-xl flex items-center justify-center text-secondary border-2 border-secondary/10">
                  <span className="material-symbols-outlined text-4xl">edit_note</span>
                </div>
                <h4 className="font-headline text-2xl font-bold">2. Personalize</h4>
                <p className="text-on-surface-variant">Add a handwritten note, custom ribbons, or select premium items one by one.</p>
              </div>
              <div className="space-y-6 relative z-10">
                <div className="w-24 h-24 bg-white rounded-full mx-auto shadow-xl flex items-center justify-center text-secondary border-2 border-secondary/10">
                  <span className="material-symbols-outlined text-4xl">auto_awesome</span>
                </div>
                <h4 className="font-headline text-2xl font-bold">3. Deliver Joy</h4>
                <p className="text-on-surface-variant">We wrap it with love and deliver it straight to their door, perfectly timed.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof & Badges */}
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mt-16 bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col md:flex-row items-center gap-8 italic">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 relative">
                <BoutiqueImage alt="Artisanal Gifting Customer - Sarah J. Miller" className="object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcSSKmmccwd1VM63YJn_KD_gG8RcBAQyySpkPiINRYGZfS3lFCBX4tGQfGqwPTROxPKcKTzbAJp8ltBr-dmTumywFe424Gx60Y24iA8_BHVVQTPr7_Xiq5yINPrQTWxJlD1nmfGH8fpmmQq0EVutE-KE_iFcmhDtYfVzsb8dCqHHmuBmQKUBGrCEJYJV5h69OmzoAUaQke8e2d8599LU1JSC4ZpCmPZO6tZgA6fvKnR6rNrDnYvBlh0r-QiM2q-JoZEbWAlPxAuUj2" fill sizes="64px" />
              </div>
              <p className="text-xl text-on-surface leading-relaxed text-center md:text-left">
                "I wanted something truly unique for my sister's wedding. The 'Build Your Hamper' option was so intuitive, and the quality of the items was just stunning. She hasn't stopped talking about it!"
              </p>
              <div className="shrink-0 text-center md:text-right">
                <span className="block font-bold not-italic">Sarah J. Miller</span>
                <span className="text-sm text-on-surface-variant not-italic">Verified Customer</span>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-12 border-y border-outline-variant/10 bg-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl group-hover:scale-110 transition-transform">local_shipping</span>
              <div>
                <h5 className="font-bold text-sm uppercase tracking-wider">Free Delivery</h5>
                <p className="text-xs text-on-surface-variant">On orders over $150</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl group-hover:scale-110 transition-transform">bolt</span>
              <div>
                <h5 className="font-bold text-sm uppercase tracking-wider">Same-Day Available</h5>
                <p className="text-xs text-on-surface-variant">Order by 12 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl group-hover:scale-110 transition-transform">edit_calendar</span>
              <div>
                <h5 className="font-bold text-sm uppercase tracking-wider">100% Customizable</h5>
                <p className="text-xs text-on-surface-variant">Make it yours</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <span className="material-symbols-outlined text-secondary text-3xl group-hover:scale-110 transition-transform">eco</span>
              <div>
                <h5 className="font-bold text-sm uppercase tracking-wider">Eco Packaging</h5>
                <p className="text-xs text-on-surface-variant">Sustainable &amp; beautiful</p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Banner */}
        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto bg-tertiary-fixed rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/20 rounded-full -mr-10 -mt-10 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full -ml-10 -mb-10 blur-2xl"></div>
            <div className="relative z-10 space-y-6">
              <h2 className="font-headline text-3xl md:text-4xl text-on-tertiary-fixed font-bold italic">Get 10% off your first hamper 🎀</h2>
              <p className="text-on-tertiary-fixed-variant text-lg max-w-lg mx-auto">Join our inner circle for exclusive gifting guides, new arrivals, and special treats.</p>
              <form aria-label="Newsletter signup" className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
                <input aria-label="Email address for newsletter" className="flex-grow bg-white/50 backdrop-blur-sm border-none rounded-lg px-6 py-4 text-on-surface placeholder:text-on-surface-variant/60 focus:ring-2 focus:ring-secondary transition-all" placeholder="Enter your email address" type="email" />
                <button className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-primary/90 transition-all shadow-md">Subscribe</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
{/* Footer extracted to layout */}
    </>
  );
}
