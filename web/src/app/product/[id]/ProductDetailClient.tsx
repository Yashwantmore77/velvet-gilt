'use client';

import React, { useState, useRef } from 'react';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import NextLink from 'next/link';
import { motion, AnimatePresence, useReducedMotion, Variants, useScroll, useTransform } from 'framer-motion';
import { Product } from '../../../data/products';
import { useCartStore } from '../../../store/useCartStore';
import { audio } from '@/utils/audio';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  communityQuotes?: any[];
}

export default function ProductDetailClient({ product, relatedProducts, communityQuotes = [] }: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(product.imageUrl);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const shouldReduceMotion = useReducedMotion();
  
  // Parallax Setup
  const galleryRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const images = product.gallery && product.gallery.length > 0 ? product.gallery : [product.imageUrl];

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    audio.playConfirm();
  };

  // Animation Variants
  const pageEntranceVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const fadeInUpVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const lidVariants: Variants = {
    hidden: { rotateX: 0, y: 0, z: 0, scale: 1, opacity: 1 },
    visible: { 
      rotateX: -95, 
      y: -180, 
      z: 150,
      scale: 1.05,
      opacity: 0,
      transition: { 
        duration: 2.5, 
        ease: [0.32, 0, 0.67, 0], // Cubic-bezier for 'magnetic' weight
        opacity: { delay: 1.6, duration: 0.8 }
      } 
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.12,
        delayChildren: 1.4 // Wait for the lid to lift and clear
      } 
    }
  };

  const itemVariants: Variants = {
    hidden: shouldReduceMotion 
      ? { opacity: 0 } 
      : { y: 80, opacity: 0, scale: 0.95, rotateX: 5 },
    visible: { 
      y: 0, 
      opacity: 1, 
      scale: 1, 
      rotateX: 0,
      transition: { 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1] // Apple-style 'smooth' entrance
      } 
    }
  };

  const iconVariants: Variants = {
    idle: { 
      y: [0, -4, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={pageEntranceVariants}
      className="min-h-screen bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 lg:py-16">
        
        {/* Breadcrumb - Subtle & Mono */}
        <motion.nav variants={fadeInUpVariants} className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-outline uppercase mb-12">
          <NextLink href="/" className="hover:text-primary transition-colors">Home</NextLink>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <NextLink href="/shop" className="hover:text-primary transition-colors">Collections</NextLink>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span className="text-secondary font-bold">{product.title}</span>
        </motion.nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: The Gallery Experience */}
          <section ref={galleryRef} className="space-y-8 sticky top-24">
            <motion.div 
              variants={fadeInUpVariants}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container-lowest shadow-2xl group"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{ y: imageY }}
                  className="w-full h-full"
                >
                  <BoutiqueImage 
                    fill 
                    priority 
                    sizes="(max-width: 1024px) 100vw, 50vw" 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt={product.title} 
                    src={activeImage}
                  />
                </motion.div>
              </AnimatePresence>
              
              {product.badge && (
                <div className="absolute top-8 right-8 bg-[#9e2016] text-white px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg">
                  {product.badge}
                </div>
              )}
            </motion.div>

            {/* Thumbnails */}
            <motion.div variants={fadeInUpVariants} className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-300 border-2 ${activeImage === img ? 'border-secondary scale-95 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <BoutiqueImage fill sizes="25vw" className="object-cover" alt={`Gallery ${idx + 1}`} src={img}/>
                </button>
              ))}
            </motion.div>
          </section>

          {/* Right Column: Editorial Details */}
          <section className="flex flex-col pt-4">
            <div className="space-y-8">
              <motion.div variants={fadeInUpVariants} className="relative">
                <span className="font-accent text-3xl text-secondary block mb-2">
                  A gift for you
                </span>
                <h1 className="font-headline text-5xl md:text-7xl text-on-background italic leading-[1.1] mb-6">
                  {product.title}
                </h1>
                
                <div className="flex items-center gap-6 mb-8">
                  <span className="font-mono text-3xl text-primary font-light">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-1 text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                    <span className="font-mono text-[10px] tracking-widest text-outline ml-2">(24 REVIEWS)</span>
                  </div>
                </div>

                <p className="font-body text-lg text-on-surface-variant leading-relaxed max-w-xl">
                  {product.longDescription || product.description}
                </p>
              </motion.div>

              {/* Selection & Action */}
              <motion.div variants={fadeInUpVariants} className="space-y-10 pt-8 border-t border-outline-variant/30">
                
                {/* Quantity Custom Selector */}
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold">Adjust Quantity</label>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center border border-outline-variant/60 rounded-full px-4 py-2 bg-surface-container-low">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 flex items-center justify-center text-secondary hover:text-primary transition-colors text-xl font-light"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-mono text-lg">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 flex items-center justify-center text-secondary hover:text-primary transition-colors text-xl font-light"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-outline italic">Individual curation available for orders over 10</span>
                  </div>
                </div>

                <button 
                  onClick={handleAddToCart}
                  className="w-full bg-primary text-white py-6 rounded-xl font-label font-bold text-lg tracking-[0.1em] gold-shimmer-hover shadow-2xl transform transition-all active:scale-95 flex items-center justify-center gap-4 group"
                >
                  <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">shopping_bag</span>
                  Add to Shopping Bag
                </button>
                
                {/* Concierge Bar */}
                <div className="bg-surface-container-low/50 border border-outline-variant/20 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-secondary">local_shipping</span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-on-surface">Delivery Estimate</p>
                      <p className="text-[10px] text-outline italic">Complimentary white-glove service in London</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <input className="flex-grow bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-secondary transition-all" placeholder="Enter post code for dates..."/>
                    <button className="bg-secondary text-white px-6 py-3 rounded-lg text-xs font-bold uppercase transition-all hover:brightness-110">Check</button>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>

        {/* Sections for "What's Inside" & "Client Reflections" */}
        <div className="mt-24 lg:mt-40 space-y-32">
          
          {/* What's Inside Section — Literal 3D Unboxing Experience */}
          <section className="relative overflow-visible" style={{ perspective: '2000px' }}>
            <motion.div variants={fadeInUpVariants} className="text-center mb-24">
              <span className="font-accent text-3xl text-secondary block mb-2">The artisanal heart</span>
              <h2 className="font-headline text-5xl text-on-background italic">What&apos;s Inside</h2>
              <div className="w-12 h-px bg-secondary/30 mx-auto mt-6"></div>
            </motion.div>

            {/* The 3D Box Lid */}
            {!shouldReduceMotion && (
              <motion.div 
                variants={lidVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                onAnimationComplete={(definition) => {
                  if (definition === 'visible') audio.playTwinkle();
                }}
                style={{ transformOrigin: 'top' }}
                className="absolute inset-x-0 -top-12 bottom-0 z-20 bg-on-surface flex items-center justify-center rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] pointer-events-none overflow-hidden"
              >
                <div className="text-center border-2 border-secondary/20 p-16 rounded-lg relative z-10">
                  <span className="font-headline text-6xl text-white italic block mb-6 tracking-tight">Velvet & Gilt</span>
                  <div className="w-16 h-px bg-secondary mx-auto"></div>
                  <span className="font-mono text-[10px] text-outline tracking-[0.5em] uppercase mt-6 block opacity-60">Mayfair • London</span>
                </div>
                {/* Surface Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-30"></div>
                {/* Internal magnetic catch shadow */}
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/40 to-transparent"></div>
              </motion.div>
            )}
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
            >
              {(product.contents || []).map((item, idx) => (
                <motion.div 
                  key={idx} 
                  variants={itemVariants}
                  className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10 hover:border-secondary/20 transition-all group overflow-hidden relative shadow-sm"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-1000"></div>
                  
                  <motion.span 
                    variants={iconVariants}
                    animate="idle"
                    className="material-symbols-outlined text-secondary text-5xl mb-6 group-hover:text-primary transition-colors block"
                  >
                    {item.icon}
                  </motion.span>
                  <h4 className="font-headline text-2xl text-primary mb-4">{item.name}</h4>
                  <p className="text-on-surface-variant text-base leading-relaxed italic">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Client Reflections Section */}
          <motion.section variants={fadeInUpVariants} className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-16 border-b border-outline-variant/30 pb-12">
              <div>
                <h2 className="font-headline text-4xl text-on-background italic">Client Reflections</h2>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <span className="font-mono text-xl text-primary">4.9 / 5.0</span>
                </div>
              </div>
              <NextLink href={`/product/${product.id}/review`} className="px-8 py-3 border border-secondary text-secondary rounded-lg font-bold text-xs uppercase hover:bg-secondary hover:text-white transition-all">Write Reflection</NextLink>
            </div>

            <div className="space-y-12">
              {(product.reviews || []).map((review, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-headline text-xl text-on-background">{review.author}</p>
                      <p className="font-mono text-[10px] text-outline tracking-widest uppercase mt-1">{review.date}</p>
                    </div>
                    <div className="flex text-secondary/40">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: i < review.rating ? "'FILL' 1" : "'FILL' 0" }}>star</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-on-surface-variant italic leading-relaxed text-lg">&quot;{review.comment}&quot;</p>
                </div>
              ))}
            </div>

            {/* Global/Community Highlights */}
            {communityQuotes.length > 0 && (
              <div className="mt-24 pt-16 border-t border-outline-variant/20">
                <span className="font-accent text-2xl text-secondary block mb-6">From the Gilded Circle</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {communityQuotes.map((q, idx) => (
                    <div key={idx} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 shadow-sm relative overflow-hidden group">
                      <span className="material-symbols-outlined absolute -top-2 -right-2 text-6xl text-primary/5 group-hover:text-primary/10 transition-colors">format_quote</span>
                      <p className="text-on-surface-variant italic text-sm leading-relaxed mb-6 block relative z-10">
                        &quot;{q.quote}&quot;
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-outline">— {q.author}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.section>

          {/* Related Products Section */}
          <motion.section variants={fadeInUpVariants}>
            <div className="flex items-end justify-between mb-16">
              <div>
                <span className="font-accent text-2xl text-secondary block mb-2">Curated with similar soul</span>
                <h2 className="font-headline text-4xl text-on-background italic">The Complete Collection</h2>
              </div>
              <NextLink href="/shop" className="text-primary font-bold border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-all">View All</NextLink>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {relatedProducts.slice(0, 3).map((p) => (
                <NextLink key={p.id} href={`/product/${p.id}`} className="group space-y-6">
                  <div className="aspect-[4/5] relative rounded-2xl overflow-hidden bg-surface-container-low shadow-lg">
                    <BoutiqueImage fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" alt={p.title} src={p.imageUrl}/>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-headline text-2xl italic group-hover:text-primary transition-colors">{p.title}</h4>
                    <p className="font-mono text-primary">${p.price.toFixed(2)}</p>
                  </div>
                </NextLink>
              ))}
            </div>
          </motion.section>
        </div>

      </div>
    </motion.div>
  );
}
