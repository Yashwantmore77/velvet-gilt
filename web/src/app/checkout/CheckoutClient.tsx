'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { useRouter } from 'next/navigation';
import { useCartStore, CartItemOptions, HamperItem } from '../../store/useCartStore';
import { Product } from '../../data/products';
import { useEffect, useState } from 'react';

import { fetchProductById } from '@/lib/api';

export default function CheckoutClient({ products }: { products: Product[] }) {
  const { items, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [resolvedProducts, setResolvedProducts] = useState<Record<string, Product>>({});
  const [isResolving, setIsResolving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Hydrate missing product details from API
  useEffect(() => {
    const missingIds = items
      .filter(item => 
        !item.productId.startsWith('hamper-') && 
        !products.find(p => p.id === item.productId) && 
        !resolvedProducts[item.productId]
      )
      .map(item => item.productId);

    if (missingIds.length > 0 && !isResolving) {
      const resolveMissing = async () => {
        setIsResolving(true);
        const newResolved = { ...resolvedProducts };
        
        try {
          const resolutions = await Promise.all(
            missingIds.map(async (id) => {
              try {
                const data = await fetchProductById(id);
                return {
                  id: data.id.toString(),
                  title: data.title,
                  description: data.description,
                  price: data.price,
                  imageUrl: data.thumbnail,
                  category: data.category,
                  tags: data.tags || [],
                  badge: data.rating && data.rating > 4.5 ? 'Artisanal Choice' : undefined
                };
              } catch (e) {
                console.warn(`CheckoutClient: Could not resolve product ${id}`, e);
                return null;
              }
            })
          );

          resolutions.forEach(res => {
            if (res) newResolved[res.id] = res;
          });

          setResolvedProducts(newResolved);
        } finally {
          setIsResolving(false);
        }
      };

      resolveMissing();
    }
  }, [items, products, resolvedProducts, isResolving]);

  if (!mounted) return <div className="min-h-screen"></div>;

  const getProductInfo = (productId: string) => {
    return products.find(p => p.id === productId) || resolvedProducts[productId];
  };

  const calculateCustomHamperPrice = (options?: CartItemOptions) => {
    const boxPrice = 24.00;
    const itemsPrice = (options?.items || []).reduce((total: number, item: HamperItem) => {
      return total + ((getProductInfo(item.productId)?.price || 0) * item.quantity);
    }, 0);
    return boxPrice + itemsPrice;
  };

  const pureSubtotal = items.reduce((sum, item) => {
    if (item.productId.startsWith('hamper-')) {
      return sum + (calculateCustomHamperPrice(item.options) * item.quantity);
    }
    const product = getProductInfo(item.productId);
    return sum + ((product?.price || 0) * item.quantity);
  }, 0);

  const subtotal = pureSubtotal;

  const shipping = subtotal > 0 ? 15.00 : 0;
  const tax = subtotal > 0 ? subtotal * 0.08 : 0;
  const total = subtotal + shipping + tax;

  const handleComplete = () => {
    if (items.length === 0) return;
    clearCart();
    router.push('/order-confirmed');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
      {/* Checkout Content (Left Column) */}
      <div className="lg:col-span-7 space-y-16">
        
        {/* Step 1: Delivery Details */}
        <section>
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-mono text-primary text-xl">01</span>
            <h2 className="font-headline text-3xl text-on-surface">Delivery Details</h2>
            <span className="font-accent text-primary text-xl ml-2">For your recipient</span>
          </div>
          
          <div className="space-y-6 bg-surface-container-low p-8 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Full Name</label>
                <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="Recipient's name" type="text"/>
              </div>
              <div className="relative">
                <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Phone Number</label>
                <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="+1 (555) 000-0000" type="tel"/>
              </div>
            </div>
            
            <div className="relative">
              <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Street Address</label>
              <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="Apartment, suite, unit, etc." type="text"/>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative">
                <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">City</label>
                <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="Paris" type="text"/>
              </div>
              <div className="relative">
                <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">State</label>
                <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="Ile-de-France" type="text"/>
              </div>
              <div className="relative">
                <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Zip Code</label>
                <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="75001" type="text"/>
              </div>
            </div>
            
            {/* Gift Option Toggle */}
            <div className="pt-4 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label font-medium text-on-surface">Gift Order</span>
                <span className="text-xs text-outline italic">Hide price from recipient and add luxury wrapping</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input className="sr-only peer" type="checkbox" defaultChecked />
                <div className="w-11 h-6 bg-surface-dim peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Step 2: Delivery Options */}
        <section>
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-mono text-primary text-xl">02</span>
            <h2 className="font-headline text-3xl text-on-surface">Delivery Speed</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="cursor-pointer group">
              <input className="hidden peer" name="shipping" type="radio" defaultChecked />
              <div className="p-6 bg-surface-container-low rounded-xl border-2 border-transparent peer-checked:border-secondary peer-checked:bg-surface-container-lowest transition-all">
                <div className="flex flex-col gap-2">
                  <span className="font-label font-semibold text-secondary">Standard</span>
                  <span className="text-xs text-outline">3-5 Business Days</span>
                  <span className="font-mono mt-4 text-on-surface">FREE</span>
                </div>
              </div>
            </label>
            <label className="cursor-pointer group">
              <input className="hidden peer" name="shipping" type="radio"/>
              <div className="p-6 bg-surface-container-low rounded-xl border-2 border-transparent peer-checked:border-secondary peer-checked:bg-surface-container-lowest transition-all">
                <div className="flex flex-col gap-2">
                  <span className="font-label font-semibold text-secondary">Express</span>
                  <span className="text-xs text-outline">1-2 Business Days</span>
                  <span className="font-mono mt-4 text-on-surface">$12.50</span>
                </div>
              </div>
            </label>
            <label className="cursor-pointer group">
              <input className="hidden peer" name="shipping" type="radio"/>
              <div className="p-6 bg-surface-container-low rounded-xl border-2 border-transparent peer-checked:border-secondary peer-checked:bg-surface-container-lowest transition-all">
                <div className="flex flex-col gap-2">
                  <span className="font-label font-semibold text-secondary">Same-Day</span>
                  <span className="text-xs text-outline">Order by 11 AM</span>
                  <span className="font-mono mt-4 text-on-surface">$25.00</span>
                </div>
              </div>
            </label>
          </div>
        </section>

        {/* Step 3: Payment Section */}
        <section>
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-mono text-primary text-xl">03</span>
            <h2 className="font-headline text-3xl text-on-surface">Payment Method</h2>
          </div>
          
          <div className="space-y-4">
            {/* Credit Card (Active/Expanded) */}
            <div className="bg-surface-container-lowest rounded-xl p-8 border-2 border-secondary shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-secondary">credit_card</span>
                  <p className="font-label font-medium text-secondary">Credit / Debit Card</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="relative">
                  <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Cardholder Name</label>
                  <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-body outline-none transition-all" placeholder="As it appears on card" type="text"/>
                </div>
                <div className="relative">
                  <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Card Number</label>
                  <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-mono outline-none transition-all tracking-widest" placeholder="0000 0000 0000 0000" type="text"/>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="relative">
                    <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">Expiry</label>
                    <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-mono outline-none transition-all" placeholder="MM / YY" type="text"/>
                  </div>
                  <div className="relative">
                    <label className="block text-xs font-label text-outline mb-1 uppercase tracking-tighter">CVV</label>
                    <input className="w-full bg-transparent border-b border-outline-variant focus:border-secondary focus:ring-0 py-2 font-mono outline-none transition-all" placeholder="123" type="password"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Order Summary (Right Column - Persistent) */}
      <aside className="lg:col-span-5 sticky top-12">
        <div className="bg-surface-container p-10 rounded-xl space-y-8">
          <h3 className="font-headline text-2xl border-b border-outline-variant pb-4">Order Summary</h3>
          
          <div className="space-y-6">
            {items.map(item => {
              const isCustom = item.productId.startsWith('hamper-');
              const product = isCustom ? null : getProductInfo(item.productId);
              
              const isResolvingThis = !product && isResolving;
              const title = isCustom 
                ? "Custom Crafted Hamper" 
                : (product?.title || (isResolvingThis ? "Curating Selection..." : "Artisanal Item"));
              
              const price = isCustom 
                ? calculateCustomHamperPrice(item.options) 
                : (product?.price || 0);
              
              const imageUrl = isCustom 
                ? "https://lh3.googleusercontent.com/aida-public/AB6AXuA1noF0tiCoYXJjGre4cR5olzRIzBdHcDQgYdpbvxZ67SaFxkzoeeMT9jmS5AerwuV9GU49iBa21Bikc0rPr9wW-8ScA6ijk7tPt9mSa1dyLHAjzB3NWxMzofwkJnOzJEADrunHfnhsBrQuj0jP-uY8S2B1yxYLaT1x_Q8F9fE_Yg9EF4CksBv2wRLyHAup9xTxBGGzUc93k_QjFgggKbFgye-Rp2DSqGG7Jl8CyO8G9l3vB7uwcBczQaG7Jg9Kv98h_LgttUZNzX1L" 
                : (product?.imageUrl || "https://images.unsplash.com/photo-1549463595-b0724cf7a23f?auto=format&fit=crop&q=80&w=800");
              
              return (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface-dim relative">
                    <BoutiqueImage 
                      fill 
                      sizes="96px" 
                      className="object-cover" 
                      alt={title} 
                      src={imageUrl}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="font-label font-semibold text-on-surface">{title} (x{item.quantity})</p>
                    <p className="text-xs text-outline italic line-clamp-1">
                      {isCustom ? `${item.options?.items?.length || 0} chosen delights` : (product?.badge || (isResolvingThis ? "Resolving Metadata" : "Signature Collection"))}
                    </p>
                    {isCustom && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.options?.box && (
                          <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full text-[10px] font-medium">
                            {item.options.box}
                          </span>
                        )}
                        {item.options?.ribbonColor && (
                          <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: item.options.ribbonColor }} />
                            Ribbon
                          </span>
                        )}
                        {item.options?.personalMessage && (
                          <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-full text-[10px] font-medium italic">
                            &ldquo;{item.options.personalMessage.length > 20 ? item.options.personalMessage.slice(0, 20) + '…' : item.options.personalMessage}&rdquo;
                          </span>
                        )}
                      </div>
                    )}
                    <p className="font-mono text-sm mt-2">${(price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="space-y-3 pt-6 border-t border-outline-variant">
            <div className="flex justify-between text-sm">
              <span className="text-outline">Subtotal</span>
              <span className="font-mono">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-outline">Shipping</span>
              <span className="font-mono">{shipping === 0 ? <span className="text-primary">FREE</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-outline">Estimated Tax</span>
              <span className="font-mono">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-semibold pt-4">
              <span className="font-headline">Total</span>
              <span className="font-mono text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
          
          <button onClick={handleComplete} className={`w-full flex items-center justify-center bg-primary text-on-primary py-5 rounded-xl font-label font-bold text-lg shimmer-hover transition-all shadow-lg shadow-primary/20 ${items.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}>
            Complete Secure Purchase
          </button>
          
          <div className="flex flex-col items-center gap-4 pt-4">
            <div className="flex gap-4 opacity-40">
              <span className="material-symbols-outlined text-3xl">verified_user</span>
              <span className="material-symbols-outlined text-3xl">policy</span>
              <span className="material-symbols-outlined text-3xl">local_police</span>
            </div>
            <p className="text-[10px] text-outline text-center uppercase tracking-widest leading-relaxed">
              Encrypted 256-bit SSL Connection <br/>
              30-Day Happiness Guarantee
            </p>
          </div>
        </div>
        
        {/* Trust Badge Floating */}
        <div className="mt-8 flex justify-center gap-6 items-center">
          <div className="flex items-center gap-2 text-[#795900]">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="text-xs font-label font-semibold">4.9/5 Elite Service</span>
          </div>
          <div className="h-4 w-px bg-outline-variant"></div>
          <div className="flex items-center gap-2 text-stone-500">
            <span className="material-symbols-outlined text-sm">support_agent</span>
            <span className="text-xs font-label">24/7 Concierge</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
