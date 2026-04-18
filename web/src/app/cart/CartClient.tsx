'use client';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import Link from 'next/link';
import { useCartStore, CartItemOptions, HamperItem } from '../../store/useCartStore';
import { Product } from '../../data/products';
import ProductCard from '../../components/ui/ProductCard';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchProductById } from '@/lib/api';
import CalligraphyPreview from '@/components/features/CalligraphyPreview';

export default function CartClient({ products }: { products: Product[] }) {
  const { items, updateQuantity, removeItem, giftMessage, giftStyle, setGiftMessage, setGiftStyle } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [resolvedProducts, setResolvedProducts] = useState<Record<string, Product>>({});
  const [isResolving, setIsResolving] = useState(false);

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
          // Resolve each missing product ID in parallel for performance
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
                console.warn(`CartClient: Could not resolve product ${id}`, e);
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

  const giftFee = giftMessage ? 5.00 : 0;
  const subtotal = pureSubtotal + giftFee;
  
  const shipping = subtotal > giftFee ? 15.00 : 0;
  const tax = subtotal > 0 ? subtotal * 0.08 : 0; // 8% dummy tax
  const total = subtotal + shipping + tax;

  const handleConfirmNote = (message: string, style: string) => {
    setGiftMessage(message);
    setGiftStyle(style);
    setIsEditingNote(false);
  };

  return (
    <>
      <div className="flex flex-col gap-4 mb-12">
        <span className="font-accent text-primary text-2xl">A gift for someone special</span>
        <h1 className="font-headline text-5xl md:text-6xl text-on-surface">Your Selections</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Cart Items Section */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {items.length === 0 ? (
            <div className="bg-surface-container-low p-12 text-center rounded-lg">
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">shopping_bag</span>
              <h2 className="font-headline text-3xl mb-4">Your bag is empty</h2>
              <p className="text-on-surface-variant mb-8">Ready to find something incredible?</p>
              <Link href="/shop" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label font-bold gold-shimmer">
                Explore Collections
              </Link>
            </div>
          ) : (
            items.map(item => {
              const isCustom = item.productId.startsWith('hamper-');
              const product = isCustom ? null : getProductInfo(item.productId);
              
              const isResolvingThis = !product && isResolving;
              const title = isCustom 
                ? "Custom Crafted Hamper" 
                : (product?.title || (isResolvingThis ? "Curating Artisanal Selection..." : "Boutique Item"));
              
              const price = isCustom 
                ? calculateCustomHamperPrice(item.options) 
                : (product?.price || 0);
              
              const imageUrl = isCustom 
                ? "https://lh3.googleusercontent.com/aida-public/AB6AXuA1noF0tiCoYXJjGre4cR5olzRIzBdHcDQgYdpbvxZ67SaFxkzoeeMT9jmS5AerwuV9GU49iBa21Bikc0rPr9wW-8ScA6ijk7tPt9mSa1dyLHAjzB3NWxMzofwkJnOzJEADrunHfnhsBrQuj0jP-uY8S2B1yxYLaT1x_Q8F9fE_Yg9EF4CksBv2wRLyHAup9xTxBGGzUc93k_QjFgggKbFgye-Rp2DSqGG7Jl8CyO8G9l3vB7uwcBczQaG7Jg9Kv98h_LgttUZNzX1L" 
                : (product?.imageUrl || "https://images.unsplash.com/photo-1549463595-b0724cf7a23f?auto=format&fit=crop&q=80&w=800");
              
              return (
                <div key={item.id} className="bg-surface-container-low p-6 rounded-lg flex flex-col md:flex-row gap-6 relative group transition-all duration-300">
                  <div className="w-full md:w-48 h-48 overflow-hidden rounded-lg bg-surface-dim relative shrink-0">
                    <BoutiqueImage 
                      fill 
                      sizes="(max-width: 768px) 100vw, 192px" 
                      className="object-cover mix-blend-multiply opacity-90" 
                      alt={title} 
                      src={imageUrl}
                    />
                  </div>
                  <div className="flex-grow flex flex-col justify-between py-2">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-headline text-2xl text-on-surface">{title}</h3>
                        <span className="font-mono text-lg text-primary">${price.toFixed(2)}</span>
                      </div>
                      <p className="text-on-surface-variant text-sm mt-2 max-w-md">
                        {isCustom 
                          ? `Includes: ${item.options?.items?.map((i: HamperItem) => getProductInfo(i.productId)?.title).join(', ') || 'Selection...'}` 
                          : product?.description}
                      </p>
                      {isCustom && (
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          {item.options?.box && (
                            <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-xs">inventory_2</span>
                              {item.options.box}
                            </span>
                          )}
                          {item.options?.ribbonColor && (
                            <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5">
                              <span className="w-3 h-3 rounded-full border border-outline-variant/30 inline-block" style={{ backgroundColor: item.options.ribbonColor }} />
                              {item.options.ribbonColor.charAt(0).toUpperCase() + item.options.ribbonColor.slice(1)} Ribbon
                            </span>
                          )}
                          {item.options?.personalMessage && (
                            <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-medium italic flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-xs">edit_note</span>
                              &ldquo;{item.options.personalMessage.length > 30 ? item.options.personalMessage.slice(0, 30) + '…' : item.options.personalMessage}&rdquo;
                            </span>
                          )}
                        </div>
                      )}
                      {product?.badge && (
                        <div className="mt-4 flex items-center gap-2">
                          <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-3 py-1 rounded-full text-xs font-medium">{product.badge}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center border-b border-outline-variant py-1 gap-4">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="font-mono w-8 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-on-surface-variant hover:text-error flex items-center gap-1 text-sm transition-colors">
                        <span className="material-symbols-outlined text-base">delete</span>
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {/* Atelier Service Section */}
          {items.length > 0 && (
            <div className="mt-12 space-y-6">
              <div className="flex items-end justify-between border-b border-outline-variant/30 pb-4">
                <h4 className="font-headline text-2xl italic text-on-surface">Atelier Services</h4>
                {giftMessage && !isEditingNote && (
                  <button 
                    onClick={() => setIsEditingNote(true)}
                    className="text-primary text-xs font-bold uppercase tracking-widest hover:text-secondary transition-colors flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">edit</span>
                    Edit Sentiment
                  </button>
                )}
              </div>
              
              <AnimatePresence mode="wait">
                {!isEditingNote ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-wrap gap-4"
                  >
                    {!giftMessage && (
                      <button 
                        onClick={() => setIsEditingNote(true)}
                        className="flex-grow bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 flex items-center gap-6 group hover:border-secondary transition-all text-left"
                      >
                        <div className="w-16 h-16 rounded-full bg-secondary/5 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                          <span className="material-symbols-outlined text-3xl">edit_note</span>
                        </div>
                        <div className="flex-grow">
                          <p className="font-headline text-xl italic text-primary">Handwritten Sentiment</p>
                          <p className="text-on-surface-variant text-sm mt-1">Add a personal touch panned by our in-house calligrapher.</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-lg text-secondary">$5.00</p>
                          <p className="text-[10px] text-outline uppercase tracking-widest">Added to box</p>
                        </div>
                      </button>
                    )}

                    {giftMessage && (
                      <div className="w-full bg-secondary/5 p-8 rounded-xl border border-secondary/20 flex flex-col md:flex-row items-center gap-8 group relative overflow-hidden">
                        {/* Status Badge */}
                        <div className="absolute top-0 right-0 bg-secondary text-white px-6 py-2 rounded-bl-xl text-[10px] font-bold uppercase tracking-[0.2em]">
                          Sentiment Added
                        </div>
                        
                        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-white shrink-0 shadow-lg">
                          <span className="material-symbols-outlined text-3xl">verified</span>
                        </div>
                        
                        <div className="flex-grow text-center md:text-left">
                          <p className="font-headline text-2xl italic text-secondary">Your Personal Selection</p>
                          <p className="text-on-surface-variant italic mt-2 line-clamp-2 max-w-lg">&quot;{giftMessage}&quot;</p>
                        </div>

                        <button 
                          onClick={() => setGiftMessage('')}
                          className="text-outline hover:text-error transition-colors p-2"
                          title="Remove Note"
                        >
                          <span className="material-symbols-outlined">close</span>
                        </button>
                      </div>
                    )}

                    {/* Upsell: Extra Ribbon */}
                    <div className="flex-grow md:max-w-xs bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 flex items-center gap-6 group opacity-60 hover:opacity-100 transition-all cursor-not-allowed">
                      <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-outline group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">card_giftcard</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">Extra Silk Ribbon</p>
                        <p className="font-mono text-xs text-primary">$3.50</p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <CalligraphyPreview 
                      initialMessage={giftMessage}
                      initialStyle={giftStyle}
                      onConfirm={handleConfirmNote}
                      onCancel={() => setIsEditingNote(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

        </div>

        {/* Summary Sidebar */}
        <aside className="lg:col-span-4 sticky top-28">
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col gap-8 shadow-sm">
            <h2 className="font-headline text-2xl border-b border-outline-variant pb-4">Order Summary</h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono">${pureSubtotal.toFixed(2)}</span>
              </div>
              
              <AnimatePresence>
                {giftFee > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex justify-between items-center text-secondary font-medium"
                  >
                    <span className="flex items-center gap-2 italic">
                      <span className="material-symbols-outlined text-sm">edit_note</span>
                      Atelier Service
                    </span>
                    <span className="font-mono">${giftFee.toFixed(2)}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between items-center text-on-surface-variant">
                <span>Shipping</span>
                <span className="font-mono">${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant">
                <span>Estimated Tax</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-outline-variant pt-6 flex justify-between items-center">
              <span className="font-headline text-2xl">Total</span>
              <span className="font-mono text-2xl text-primary">${total.toFixed(2)}</span>
            </div>
            
            <Link href="/checkout" className={`w-full bg-primary text-white py-4 rounded-xl font-medium shadow-lg gold-shimmer transition-all flex items-center justify-center gap-2 ${items.length === 0 ? 'opacity-50 pointer-events-none' : ''}`}>
              <span>Proceed to Checkout</span>
              <span className="material-symbols-outlined text-lg">lock</span>
            </Link>
            
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span>Secure checkout powered by LuxePay</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">local_shipping</span>
                <span>White-glove delivery in 2-3 business days</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
