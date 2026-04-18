'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { JournalArticle } from '@/data/journal';
import { Product } from '@/data/products';

interface JournalArticleClientProps {
  article: JournalArticle;
  relatedProducts: Product[];
}

export default function JournalArticleClient({ article, relatedProducts }: JournalArticleClientProps) {
  return (
    <main className="min-h-screen bg-surface">
      {/* Hero Header */}
      <header className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
        <BoutiqueImage 
          src={article.image} 
          alt={article.title} 
          fill 
          priority 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-accent text-3xl text-white/90 mb-4 block"
          >
            {article.category}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-8xl italic text-white leading-tight max-w-5xl tracking-tighter"
          >
            {article.title}
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex items-center gap-6 text-white/80 font-mono text-[10px] uppercase tracking-[0.3em]"
          >
            <span>{article.author}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary ring-4 ring-primary/20"></span>
            <span>{article.date}</span>
          </motion.div>
        </div>
      </header>

      {/* Content Section */}
      <article className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <div className="prose prose-stone prose-xl prose-invert mx-auto">
          <p className="font-display text-3xl italic text-secondary leading-relaxed mb-12 border-l-4 border-secondary/20 pl-8">
            {article.excerpt}
          </p>
          
          <div className="font-body text-xl text-on-surface-variant leading-relaxed space-y-8 first-letter:text-7xl first-letter:font-display first-letter:italic first-letter:mr-3 first-letter:float-left first-letter:text-primary">
            {article.content.split('\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-20 pt-12 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                 <span className="material-symbols-outlined">person</span>
               </div>
               <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface">Curated by</p>
                  <p className="font-display italic text-lg text-secondary">{article.author}</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Share this Chronicle</span>
              <div className="flex gap-2">
                 {[1,2,3].map(i => (
                   <button key={i} className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center text-outline hover:text-primary hover:border-primary transition-all">
                      <span className="material-symbols-outlined text-[1.2rem]">share</span>
                   </button>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Curations */}
      {relatedProducts.length > 0 && (
        <section className="bg-surface-container-low py-32 border-t border-outline-variant/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16 space-y-4">
              <span className="font-accent text-2xl text-secondary block">Inspired by this read</span>
              <h2 className="font-display text-5xl italic text-on-background">Related Curations</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {relatedProducts.map(p => (
                 <Link key={p.id} href={`/product/${p.id}`} className="group block space-y-6">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl shadow-black/5 bg-white">
                      <BoutiqueImage 
                        src={p.imageUrl} 
                        alt={p.title} 
                        fill 
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute bottom-6 right-6 p-4 rounded-full bg-white/90 backdrop-blur shadow-lg translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        <span className="material-symbols-outlined text-primary">shopping_bag</span>
                      </div>
                    </div>
                    <div className="text-center space-y-2 px-4">
                      <h4 className="font-display text-2xl italic group-hover:text-primary transition-colors">{p.title}</h4>
                      <p className="font-mono text-primary">${p.price.toFixed(2)}</p>
                    </div>
                 </Link>
               ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter / Circle CTA */}
      <section className="py-32 text-center max-w-4xl mx-auto px-6 space-y-12">
          <span className="font-accent text-3xl text-secondary block">End of Chronicle</span>
          <p className="font-display text-2xl italic text-on-surface-variant leading-relaxed">
            Every story we share is a chapter in our commitment to the art of gifting. Join our inner circle to stay connected with our latest inspirations.
          </p>
          <div className="flex justify-center gap-6">
             <Link href="/journal" className="px-12 py-4 border border-secondary text-secondary rounded-full font-bold text-xs uppercase hover:bg-secondary hover:text-white transition-all">
                Back to Chronicles
             </Link>
             <Link href="/shop" className="px-12 py-4 bg-primary text-white rounded-full font-bold text-xs uppercase hover:brightness-110 shadow-xl transition-all">
                Discover Collections
             </Link>
          </div>
      </section>
    </main>
  );
}
