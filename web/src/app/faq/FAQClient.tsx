'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import BoutiqueImage from '@/components/ui/BoutiqueImage';

const FAQ_DATA = [
  {
    id: 'orders',
    category: 'Logistics',
    title: 'Orders & Delivery',
    items: [
      {
        question: 'How long does shipping take within the UK?',
        answer: 'Our signature hampers are prepared with the utmost care. Standard shipping typically takes 3-5 business days, while our Express Concierge delivery guarantees next-day arrival for orders placed before 1 PM GMT.'
      },
      {
        question: 'Can I track my gift in real-time?',
        answer: 'Yes, once your order departs our atelier, you will receive a tracking link via email and SMS. You can monitor the journey of your gift from our door to theirs.'
      }
    ]
  },
  {
    id: 'customization',
    category: 'Artisan',
    title: 'Hamper Customization',
    items: [
      {
        question: 'Can I swap items in a pre-curated collection?',
        answer: "To maintain the aesthetic integrity of our collections, we don't offer swaps on pre-curated hampers. However, our 'Bespoke' service allows you to build a gift from scratch with your chosen products."
      },
      {
        question: 'Is handwritten calligraphy available for notes?',
        answer: 'Absolutely. Every Velvet & Gilt gift includes an optional handwritten note, penned by our in-house calligrapher on premium 300gsm cardstock.'
      }
    ]
  },
  {
    id: 'returns',
    category: 'Policy',
    title: 'Returns & Refunds',
    items: [
      {
        question: 'What is your return policy for perishable items?',
        answer: 'Due to the delicate nature of our food and floral collections, we cannot accept returns on perishable items. If your gift arrives in less than perfect condition, please contact us within 24 hours.'
      }
    ]
  },
  {
    id: 'corporate',
    category: 'Partnerships',
    title: 'Corporate Services',
    items: [
      {
        question: 'Do you offer volume discounts for bulk orders?',
        answer: 'Yes, we offer bespoke pricing structures for orders exceeding 20 hampers. Please contact our corporate concierge team for a custom quote.'
      }
    ]
  }
];

export default function FAQClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredData = FAQ_DATA.map(cat => ({
    ...cat,
    items: cat.items.filter(item => 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0);

  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="bg-[#fff8f8] py-24 md:py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-accent text-2xl text-[#795900] block mb-2"
            >
              Concierge Support
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-5xl md:text-7xl italic text-[#9e2016] leading-tight tracking-tight mb-12"
            >
              Your Questions, Answered
            </motion.h1>
            <div className="relative max-w-2xl mx-auto">
              <input 
                type="text"
                placeholder="Search our archives..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border-b-2 border-[#795900]/40 focus:border-[#795900] px-6 py-4 text-lg outline-none transition-all placeholder:text-stone-400 font-body shadow-sm"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#795900]">
                <span className="material-symbols-outlined text-3xl">search</span>
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Categories Grid */}
        <section className="max-w-7xl mx-auto px-6 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            {/* Sidebar Navigation */}
            <aside className="hidden md:block md:col-span-3 sticky top-32">
              <nav className="space-y-6">
                {FAQ_DATA.map((cat) => (
                  <a 
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="block font-display text-xl text-stone-500 hover:text-[#9e2016] transition-all pb-2 border-b border-transparent hover:border-[#9e2016]/20"
                  >
                    {cat.title}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Accordion Content */}
            <div className="md:col-span-9 space-y-24">
              {filteredData.map((category) => (
                <div key={category.id} className="space-y-8 scroll-mt-32" id={category.id}>
                  <div className="flex items-center gap-4">
                    <span className="bg-[#ffd9e4] px-4 py-1 rounded-full text-[#330f1f] font-bold text-xs uppercase tracking-widest text-center">
                      {category.category}
                    </span>
                    <h2 className="font-display text-3xl italic text-[#9e2016]">{category.title}</h2>
                  </div>
                  <div className="space-y-0 bg-[#f9f2f2] rounded-xl overflow-hidden shadow-sm">
                    {category.items.map((item, idx) => {
                      const itemId = `${category.id}-${idx}`;
                      const isOpen = openItems.includes(itemId);
                      return (
                        <div key={itemId} className="border-b border-[#e1bfb9]/20 last:border-0">
                          <button 
                            onClick={() => toggleItem(itemId)}
                            className="w-full flex justify-between items-center p-8 cursor-pointer text-left group"
                          >
                            <h3 className="font-display text-xl md:text-2xl text-[#1d1b1b] italic group-hover:text-[#9e2016] transition-colors">
                              {item.question}
                            </h3>
                            <span className={`material-symbols-outlined text-[#795900] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                              add
                            </span>
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="overflow-hidden"
                              >
                                <div className="px-8 pb-8 text-[#59413d] leading-relaxed max-w-3xl text-lg">
                                  {item.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Asymmetric Image Break */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-xl">
                  <BoutiqueImage 
                    fill
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBID5ir89YKHtbje0FR15slguIL806tOSl0LVWubMjLh6K7-owmqaK8DobXiS7cj152jImYVYxm0aHe_Kj-wZ4MRogMk1JQwE67-ENxXVbhdX7Vsd8EsKTH6VTz4-V99hLh77xpISnnMYrG_H3zvzOO76YgNhOiIGWUg-XmJMOJAIqGtkerlMs83-vgHJSPhy_0uodldHdtqQ9zyaHFLaxbVjkKjpV7TGVwnZ9MMiuV9iF4aDWHd3oDjwPFrB2RkUO8hksPu_E46a0P" 
                    alt="Gift Packaging Detail" 
                    className="object-cover"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-xl shadow-lg max-w-xs hidden md:block border border-[#e1bfb9]/20">
                    <p className="font-display italic text-[#9e2016] text-xl">
                      &quot;The details are not the details. They make the design.&quot;
                    </p>
                  </div>
                </div>
                <div className="md:pl-12">
                  <span className="font-bold text-xs uppercase tracking-[0.2em] text-[#795900] mb-4 block">The Experience</span>
                  <h3 className="font-display text-4xl italic text-[#9e2016] mb-6">A sensory journey in every box.</h3>
                  <p className="text-[#59413d] leading-relaxed mb-8 text-lg">
                    Each element of our packaging is chosen for its tactile quality, from the weighted cardstock to the scent of dried botanicals nestled within the tissue.
                  </p>
                  <button className="inline-flex items-center font-display italic text-lg text-[#795900] group mt-4">
                    Learn about our craft 
                    <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="bg-[#f3ecec] py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-display text-4xl italic text-[#9e2016] mb-6">Can&apos;t Find Your Answer?</h2>
            <p className="text-[#59413d] text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Our dedicated concierge team is available seven days a week to assist you with any bespoke requests or technical inquiries.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a 
                href="https://wa.me/concierge" 
                className="inline-flex items-center justify-center px-10 py-4 bg-[#795900] text-white rounded-lg font-display text-xl italic hover:brightness-110 transition-all duration-300 shadow-lg"
              >
                <span className="material-symbols-outlined mr-2">chat</span>
                WhatsApp Concierge
              </a>
              <a 
                href="mailto:hello@velvetandgilt.com" 
                className="inline-flex items-center justify-center px-10 py-4 border-2 border-[#9e2016] text-[#9e2016] hover:bg-[#9e2016] hover:text-white rounded-lg font-display text-xl italic transition-all duration-300"
              >
                <span className="material-symbols-outlined mr-2">mail</span>
                Email Our Atelier
              </a>
            </div>
            <div className="mt-16 flex justify-center items-center gap-12 text-stone-400">
              <div className="flex flex-col items-center">
                <span className="font-bold text-[10px] uppercase tracking-widest mb-2">Response Time</span>
                <span className="font-display italic text-[#1d1b1b] text-2xl">Under 2 Hours</span>
              </div>
              <div className="w-px h-16 bg-[#e1bfb9]/30"></div>
              <div className="flex flex-col items-center">
                <span className="font-bold text-[10px] uppercase tracking-widest mb-2">Service Hours</span>
                <span className="font-display italic text-[#1d1b1b] text-2xl">9AM - 9PM GMT</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
