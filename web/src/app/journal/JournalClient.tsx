'use client';
 
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import { JournalArticle } from '@/data/journal';
 
interface JournalClientProps {
  articles: JournalArticle[];
}
 
export default function JournalClient({ articles }: JournalClientProps) {
  const [featured, ...others] = articles;
 
  return (
    <main className="pt-20">
        {/* Editorial Hero */}
        <section className="px-12 py-24 text-center max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-accent text-3xl text-[#795900] block mb-4"
          >
            The Gilded Chronicles
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl italic text-[#9e2016] leading-tight tracking-tighter mb-8"
          >
            Stories of Craft & Curated Living
          </motion.h1>
          <p className="text-[#59413d] text-lg max-w-2xl mx-auto leading-relaxed border-t border-[#e1bfb9]/30 pt-8 italic font-display">
            Exploring the intersection of tradition and contemporary gifting. Stories from the heart of our Mayfair studio to your doorstep.
          </p>
        </section>
 
        {/* Featured Chronicle */}
        {featured && (
          <section className="px-6 md:px-12 mb-32 max-w-[1920px] mx-auto">
            <article className="group relative block overflow-hidden rounded-2xl shadow-2xl shadow-[#9e2016]/5">
              <Link href={`/journal/${featured.slug}`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center bg-[#f9f2f2]">
                  <div className="lg:col-span-8 relative aspect-[16/9] overflow-hidden">
                    <BoutiqueImage 
                      fill
                      src={featured.image} 
                      alt={featured.title} 
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                  <div className="lg:col-span-4 p-8 md:p-16 space-y-6">
                    <span className="font-bold text-[10px] uppercase tracking-[0.3em] text-[#795900] block">{featured.category}</span>
                    <h2 className="font-display text-4xl md:text-5xl italic text-[#9e2016] leading-tight group-hover:text-[#795900] transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-[#59413d] text-lg leading-relaxed">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-8 border-t border-[#e1bfb9]/20">
                      <span className="font-accent text-[#795900] text-2xl">Read Chronicle</span>
                      <span className="material-symbols-outlined text-[#9e2016] group-hover:translate-x-2 transition-transform">arrow_forward</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          </section>
        )}
 
        {/* The Chronicles Grid */}
        <section className="px-6 md:px-12 max-w-7xl mx-auto mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {others.map((article, idx) => (
              <motion.article 
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={`/journal/${article.slug}`} className="group space-y-8 block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg ring-1 ring-black/5">
                    <BoutiqueImage 
                      fill
                      src={article.image} 
                      alt={article.title} 
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#9e2016]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#59413d]">
                      <span>{article.category}</span>
                      <span className="w-1 h-1 bg-[#795900] rounded-full"></span>
                      <span>{article.date}</span>
                    </div>
                    <h3 className="font-display text-3xl italic text-[#9e2016] leading-snug group-hover:text-[#795900] transition-colors max-w-md">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>
 
        {/* Newsletter / Inner Circle */}
        <section className="bg-[#f3ecec] py-32 mt-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#ffd9e4]/10 rounded-full blur-3xl -ml-32 -mt-32"></div>
          <div className="max-w-4xl mx-auto px-6 text-center space-y-12 relative z-10">
            <span className="font-accent text-3xl text-[#795900]">The Gilded Circle</span>
            <h3 className="font-display text-5xl md:text-7xl italic text-[#9e2016] leading-tight">
              A Direct Connection to Our Atelier
            </h3>
            <p className="text-[#59413d] text-xl max-w-2xl mx-auto leading-relaxed italic font-display">
              Join our inner circle for exclusive stories from the atelier, early access to new collections, and a dash of seasonal inspiration.
            </p>
            <form className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4 pt-8">
              <input 
                type="email" 
                placeholder="Entrust us with your email address..."
                className="flex-1 bg-white border-b-2 border-[#795900]/30 focus:border-[#795900] outline-none px-6 py-4 font-body text-lg transition-all placeholder:italic"
              />
              <button className="bg-[#795900] text-white px-10 py-4 font-display italic text-xl hover:brightness-110 transition-all shadow-lg rounded-sm">
                Join Us
              </button>
            </form>
            <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">
              London — Mayfair | est. 2018
            </p>
          </div>
        </section>
    </main>
  );
}
