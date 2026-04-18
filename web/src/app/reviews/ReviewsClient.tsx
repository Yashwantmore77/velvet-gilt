'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { REVIEWS, FEATURES, UGC_PHOTOS } from '@/data/reviews';

export default function ReviewsClient() {
  return (
    <main className="pt-20 bg-surface">
      {/* Hero Section */}
      <section className="px-6 md:px-12 py-24 text-center max-w-5xl mx-auto">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-accent text-3xl text-secondary mb-4 block"
        >
          A Gift for You
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-4xl md:text-8xl text-primary italic font-light tracking-tight mb-8"
        >
          Gilded Afternoon Tea
        </motion.h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Every curated box is a chapter in a story of connection. Here, we celebrate the moments of delight and the heartfelt connections forged through the art of bespoke gifting.
        </p>
      </section>

      {/* UGC Gallery: Bento Style */}
      <section className="px-6 md:px-12 py-24 bg-surface-container-low">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-primary italic mb-2">Glimpses of Your Gilded Moments</h2>
              <p className="text-on-surface-variant uppercase tracking-[0.2em] text-[10px] font-bold">Shared via @VelvetAndGilt</p>
            </div>
            <div className="h-px flex-grow bg-outline-variant/20 mx-8 hidden md:block"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:h-[800px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-xl h-[400px] md:h-auto"
            >
              <BoutiqueImage 
                fill
                src={UGC_PHOTOS[0]} 
                className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt="UGC 1" 
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-5xl">favorite</span>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative group overflow-hidden rounded-xl h-[300px] md:h-auto"
            >
              <BoutiqueImage 
                fill
                src={UGC_PHOTOS[1]} 
                className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt="UGC 2" 
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative group overflow-hidden rounded-xl h-[300px] md:h-auto"
            >
              <BoutiqueImage 
                fill
                src={UGC_PHOTOS[2]} 
                className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt="UGC 3" 
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-2 relative group overflow-hidden rounded-xl h-[300px] md:h-auto"
            >
              <BoutiqueImage 
                fill
                src={UGC_PHOTOS[3]} 
                className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt="UGC 4" 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Client Diaries Section */}
      <section className="px-6 md:px-12 py-32 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center mb-20 text-center">
            <span className="font-accent text-2xl text-secondary mb-2">Our Community</span>
            <h2 className="font-display text-5xl md:text-6xl text-primary italic mb-6">Client Diaries</h2>
            <div className="w-24 h-[1px] bg-secondary/30"></div>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                className={`break-inside-avoid p-10 rounded-2xl transition-all duration-500
                  ${review.type === 'featured' ? 'bg-primary text-white shadow-2xl shadow-primary/20 scale-105 z-10' : 
                    review.type === 'accent' ? 'bg-surface-container-low border-l-4 border-secondary' : 
                    'bg-surface-container-lowest ring-1 ring-outline-variant/10 hover:ring-primary/20'}`}
              >
                {review.type === 'featured' && (
                  <span className="material-symbols-outlined absolute -top-4 -right-4 text-9xl opacity-10 select-none">format_quote</span>
                )}
                
                <div className="flex mb-6 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`material-symbols-outlined text-sm ${review.type === 'featured' ? 'text-secondary-fixed' : 'text-secondary'} fill-current`}>star</span>
                  ))}
                </div>

                {review.title && (
                  <h3 className={`font-display text-2xl mb-4 italic ${review.type === 'featured' ? 'text-white' : 'text-primary'}`}>
                    {review.title}
                  </h3>
                )}

                <blockquote className={`font-body leading-relaxed mb-8 
                  ${review.type === 'featured' ? 'text-2xl italic font-light relative z-10' : 
                    review.type === 'accent' ? 'text-lg italic' : 'text-xl text-on-surface'}`}>
                  {review.text}
                </blockquote>

                <div className="flex items-center justify-between border-t border-current/10 pt-6">
                  <div>
                    <p className={`font-bold uppercase tracking-widest text-xs ${review.type === 'featured' ? 'text-white' : 'text-primary'}`}>
                      {review.name} {review.role && `, ${review.role}`}
                    </p>
                    <p className={`text-[10px] mt-1 opacity-60 font-mono tracking-[0.2em] ${review.type === 'featured' ? 'text-secondary-fixed' : 'text-on-surface-variant'}`}>
                      {review.date || `REF: ${review.ref}`}
                    </p>
                  </div>
                  {review.verified && (
                    <div className="flex flex-col items-end">
                      <span className="font-accent text-secondary text-xl">Verified Joy</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Share Your Experience CTA Block */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="break-inside-avoid bg-secondary-container/10 p-12 rounded-2xl flex flex-col items-center text-center border border-secondary/10"
            >
              <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center mb-8 shadow-sm">
                <span className="material-symbols-outlined text-secondary text-4xl">rate_review</span>
              </div>
              <h3 className="font-display text-3xl text-primary italic mb-4">Share Your Experience</h3>
              <p className="text-sm text-on-surface-variant mb-10 leading-relaxed font-body">We cherish every story. Tell us about your unboxing experience and help us grow our Wall of Love.</p>
              <Link href="/shop" className="inline-block bg-secondary text-white px-10 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-primary transition-all duration-500 shadow-lg shadow-secondary/20">
                Add Your Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* At a Glance Section */}
      <section className="px-6 md:px-12 py-32 bg-surface-container-high relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="flex-1">
              <h2 className="font-display text-5xl md:text-6xl text-primary italic mb-8">At a Glance</h2>
              <div className="space-y-4 max-w-xl">
                <p className="font-body text-xl text-on-surface leading-loose italic">
                  &quot;Each hamper is hand-assembled by our master concierges to ensure your gift is as beautiful as the sentiment behind it.&quot;
                </p>
                <div className="h-[2px] w-12 bg-secondary"></div>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-8">
              {FEATURES.map((feature, idx) => (
                <motion.div 
                  key={feature.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface/50 backdrop-blur-sm p-6 rounded-xl border border-white/20"
                >
                  <span className="material-symbols-outlined text-secondary text-3xl mb-4 block">{feature.icon}</span>
                  <h4 className="font-bold text-primary uppercase tracking-widest text-[10px] mb-2">{feature.label}</h4>
                  <p className="text-[10px] text-on-surface-variant leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Quote / Stats */}
      <section className="px-6 md:px-12 py-32 border-t border-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-[1px] w-16 bg-outline-variant/30"></div>
            <div className="flex text-secondary text-2xl">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined fill-current uppercase">star</span>
              ))}
            </div>
            <div className="h-[1px] w-16 bg-outline-variant/30"></div>
          </div>
          <h3 className="font-display text-3xl md:text-5xl text-primary italic mb-10 leading-tight">
            Loved by over 8,000+ patrons worldwide who value the art of connection.
          </h3>
          <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-[0.3em]">average rating 4.9/5 verified reviews</p>
        </div>
      </section>
    </main>
  );
}
