'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { JournalArticle } from '@/data/journal';

interface ArticleClientProps {
  article: JournalArticle;
  allArticles: JournalArticle[];
}

export default function ArticleClient({ article, allArticles }: ArticleClientProps) {
  const currentIndex = allArticles.findIndex(a => a.slug === article.slug);
  const nextArticle = allArticles[currentIndex + 1];
  const prevArticle = allArticles[currentIndex - 1];

  return (
    <main>
        {/* Article Hero */}
        <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0 z-0"
          >
            <BoutiqueImage 
              fill
              priority
              src={article.image} 
              alt={article.title} 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          </motion.div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-center gap-4 text-[10px] uppercase font-bold tracking-[0.4em]"
            >
              <span>{article.category}</span>
              <span className="w-1.5 h-1.5 bg-[#ffdfa0] rounded-full"></span>
              <span>{article.date}</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-display text-5xl md:text-8xl italic leading-tight"
            >
              {article.title}
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-accent text-3xl text-[#ffdfa0] italic"
            >
              by {article.author}
            </motion.div>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 group cursor-pointer" onClick={() => window.scrollTo({ top: window.innerHeight * 0.8, behavior: 'smooth' })}>
            <span className="material-symbols-outlined text-white text-4xl animate-bounce">expand_more</span>
          </div>
        </section>

        {/* Content Section */}
        <article className="max-w-4xl mx-auto px-6 py-32 space-y-16">
          <div className="prose prose-stone prose-lg max-w-none">
            <p className="text-2xl md:text-3xl font-display italic text-[#1d1b1b] leading-relaxed mb-16 border-l-4 border-[#9e2016] pl-8">
              {article.content}
            </p>
            
            <div className="font-body text-[#59413d] text-xl leading-relaxed space-y-12 first-letter:text-6xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-[#9e2016] first-letter:italic">
              <p>
                The mastery of the fold is not merely a technical skill; it is a meditation on the recipient's joy. Every crease must be intentional, every corner sharp enough to suggest the precision of an architect, yet softened by the warmth of human touch.
              </p>
              
              <h2 className="font-display text-4xl italic text-[#9e2016] mt-24 mb-12">The Architecture of the Bow</h2>
              
              <p>
                Beyond the paper lies the final flourish: the ribbon. We source our double-faced silk and velvet ribbons from heritage mills in Lyon and Florence. Choosing the right weight is paramount—a delicate gold string for a small jewelry box, or a four-inch wide velvet sash for our signature hampers. 
              </p>
              
              <blockquote className="font-display italic text-3xl text-[#795900] py-16 px-12 bg-[#f9f2f2] rounded-xl relative">
                <span className="material-symbols-outlined absolute top-4 left-4 text-7xl opacity-10">format_quote</span>
                &quot;In the hands of a master, the wrapping is never discarded; it is untied with reverence.&quot;
              </blockquote>

              <p>
                Finally, we consider the sensory finishing. A sprig of dried lavender, a custom-stamped wax seal, or a handwritten note on cream-laid paper. These are the elements that elevate a simple box into a memory. 
              </p>
            </div>
          </div>

          {/* Shop the Story Integration */}
          <section className="bg-[#f9f2f2] rounded-3xl p-12 md:p-16 mt-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffd9e4]/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 relative z-10 gap-6">
              <div className="space-y-4">
                <span className="font-bold text-[10px] uppercase tracking-widest text-[#795900]">Atelier Finds</span>
                <h3 className="font-display text-4xl italic text-[#9e2016]">Shop the Story</h3>
              </div>
              <Link href="/shop" className="font-display italic text-lg text-[#9e2016] border-b border-[#9e2016]/20 py-1 flex items-center gap-2 group">
                View Collection 
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {[
                { name: 'Lyon Silk Ribbon', price: '$42.00', color: 'Deep Rose / 25mm' },
                { name: 'The Grand Concierge', price: '$285.00', color: 'Signature Gift Hamper' },
                { name: 'Heirloom Seal Kit', price: '$115.00', color: 'Brass & Rosewood' }
              ].map((product, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-shadow group cursor-pointer">
                  <div className="aspect-square bg-stone-100 rounded-xl mb-6 overflow-hidden">
                    <div className="w-full h-full bg-[#ede7e7] group-hover:scale-105 transition-transform"></div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 font-mono">{product.price}</p>
                    <h4 className="font-display italic text-xl text-[#9e2016] group-hover:text-[#795900] transition-colors">{product.name}</h4>
                    <p className="text-xs text-[#59413d]">{product.color}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Social / Sharing */}
          <div className="flex flex-col items-center py-24 border-t border-[#e1bfb9]/30 mt-32 space-y-8">
            <p className="font-display italic text-2xl text-[#9e2016]">Share this story</p>
            <div className="flex gap-12">
              {['Facebook', 'Pinterest', 'WhatsApp', 'Email'].map(social => (
                <button key={social} className="text-[#59413d] hover:text-[#9e2016] transition-colors font-bold text-[10px] uppercase tracking-widest">
                  {social}
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* Article Navigation */}
        <section className="grid grid-cols-1 md:grid-cols-2 border-t border-[#e1bfb9]/30">
          {prevArticle ? (
            <Link href={`/journal/${prevArticle.slug}`} className="group p-16 text-center border-b md:border-b-0 md:border-r border-[#e1bfb9]/30 hover:bg-[#9e2016]/5 transition-colors">
              <span className="font-bold text-[10px] uppercase tracking-[0.3em] text-[#795900] mb-4 block">PREVIOUS CHRONICLE</span>
              <h4 className="font-display text-3xl italic text-[#9e2016] group-hover:text-[#795900] transition-colors">{prevArticle.title}</h4>
            </Link>
          ) : <div className="p-16 border-r border-[#e1bfb9]/30 bg-stone-50/50"></div>}
          
          {nextArticle ? (
            <Link href={`/journal/${nextArticle.slug}`} className="group p-16 text-center hover:bg-[#9e2016]/5 transition-colors">
              <span className="font-bold text-[10px] uppercase tracking-[0.3em] text-[#795900] mb-4 block">NEXT CHRONICLE</span>
              <h4 className="font-display text-3xl italic text-[#9e2016] group-hover:text-[#795900] transition-colors">{nextArticle.title}</h4>
            </Link>
          ) : <div className="p-16 bg-stone-50/50"></div>}
        </section>
    </main>
  );
}
