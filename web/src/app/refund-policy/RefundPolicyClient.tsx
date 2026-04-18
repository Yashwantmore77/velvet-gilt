'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import BoutiqueImage from '@/components/ui/BoutiqueImage';

export default function RefundPolicyClient() {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        {/* Hero Section */}
        <header className="relative mb-32 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-[21/9] overflow-hidden rounded-2xl shadow-2xl mb-16"
          >
            <BoutiqueImage 
              fill
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBID5ir89YKHtbje0FR15slguIL806tOSl0LVWubMjLh6K7-owmqaK8DobXiS7cj152jImYVYxm0aHe_Kj-wZ4MRogMk1JQwE67-ENxXVbhdX7Vsd8EsKTH6VTz4-V99hLh77xpISnnMYrG_H3zvzOO76YgNhOiIGWUg-XmJMOJAIqGtkerlMs83-vgHJSPhy_0uodldHdtqQ9zyaHFLaxbVjkKjpV7TGVwnZ9MMiuV9iF4aDWHd3oDjwPFrB2RkUO8hksPu_E46a0P" 
              alt="Logistics Excellence" 
              className="object-cover opacity-60"
            />
          </motion.div>
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-accent text-[#9e2016] text-3xl block mb-2"
          >
            Refined Care
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display italic text-6xl md:text-8xl text-[#9e2016] tracking-tight leading-none"
          >
            Returns & <br className="md:hidden" /> Refunds
          </motion.h1>
          <div className="mt-8 max-w-2xl mx-auto text-[#59413d] font-body text-lg leading-relaxed">
            Our commitment to excellence extends beyond the moment of delivery. Should your experience be anything less than exquisite, we are here to ensure your satisfaction with grace and precision.
          </div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Return Conditions */}
          <section className="lg:col-span-7 space-y-12">
            <div className="relative">
              <h2 className="font-display italic text-4xl text-[#9e2016] mb-8 flex items-center">
                <span className="material-symbols-outlined mr-4 opacity-50">package_2</span>
                Return Conditions
              </h2>
              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-[#f9f2f2] p-10 rounded-xl shadow-[0_20px_40px_rgba(142,19,12,0.06)]"
                >
                  <h3 className="font-display text-2xl text-[#9e2016] mb-4 italic">Perishables</h3>
                  <p className="text-[#59413d] text-sm leading-relaxed mb-6">
                    To maintain our standards of health and freshness, artisanal foods, flowers, and fine wines are ineligible for traditional return.
                  </p>
                  <div className="font-mono text-xs uppercase tracking-tighter text-[#795900] font-bold">
                    Satisfaction Guaranteed
                  </div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-white p-10 rounded-xl border border-[#e1bfb9]/15 shadow-[0_20px_40px_rgba(142,19,12,0.06)] relative overflow-hidden"
                >
                  <h3 className="font-display text-2xl text-[#9e2016] mb-4 italic">Non-Perishables</h3>
                  <p className="text-[#59413d] text-sm leading-relaxed mb-6">
                    Silverware, linens, and accessories may be returned within 14 days of receipt, provided they remain in their original, pristine packaging.
                  </p>
                  <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-8xl text-[#9e2016]/5 rotate-12">inventory_2</span>
                </motion.div>
              </div>
            </div>

            {/* Refund Process */}
            <div className="bg-[#f9f2f2] p-12 rounded-xl relative">
              <div className="absolute -top-6 -left-6 bg-[#795900] text-white px-6 py-4 rounded-lg font-mono text-sm shadow-xl">
                Processing Timeline
              </div>
              <h2 className="font-display italic text-4xl text-[#9e2016] mt-4 mb-8">Refund Process</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <span className="font-mono text-[#795900] text-2xl">01</span>
                  <div>
                    <h4 className="font-display text-xl text-[#9e2016] italic">Inspection</h4>
                    <p className="text-[#59413d] text-sm mt-2">Upon receipt at our atelier, each item undergoes a meticulous quality review by our curation team (approx. 48 hours).</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <span className="font-mono text-[#795900] text-2xl">02</span>
                  <div>
                    <h4 className="font-display text-xl text-[#9e2016] italic">Reimbursement</h4>
                    <p className="text-[#59413d] text-sm mt-2">Approved refunds are credited to the original method of payment. Please allow 3 to 5 business days for bank processing.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sidebar Content */}
          <aside className="lg:col-span-5 space-y-12">
            {/* Damaged Items */}
            <div className="relative pt-12">
              <div className="absolute top-0 right-0 w-32 h-40 bg-[#ffd9e4] rounded-xl -rotate-6 -z-10 opacity-30"></div>
              <BoutiqueImage 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT2ClNBZFmFBIZRleZZdzUS9UphGlRdYQbOVKn98R1DwBQmObcOHDKUf7_RqrpPX8fcClaKanPidMd026Ic_cVsWL2JRjOb4EoUYLl8f0zjnQkQjaLjpTUanskfvVI-eVcCKXER8rsovfMyly803_XNuRlz97HxwMP5ztzgdJeGkdgv1m0ruB6-1SAtJGv-cXv3w2fQnG02-RaQm6HYHyT_qL_erd7iZj3hQX9xE5siJSdZHJ9PSPG6FGvLWY5I4u0eSYDvrzHQ2Ry" 
                alt="Damaged porcelain aesthetic" 
                className="w-full h-64 object-cover rounded-xl shadow-[0_20px_40px_rgba(142,19,12,0.06)] mb-8"
              />
              <h2 className="font-display italic text-4xl text-[#9e2016] mb-6">Damaged Items</h2>
              <p className="text-[#59413d] leading-relaxed mb-6">
                Should your curation arrive with any imperfections, please notify our concierge within 24 hours. A visual report (photographs) of the packaging and content is required for prompt resolution.
              </p>
              <button className="inline-flex items-center text-[#9e2016] font-display italic text-xl group">
                Report an issue 
                <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-2">arrow_right_alt</span>
              </button>
            </div>

            {/* Need Help / Concierge */}
            <div className="bg-[#9e2016] p-12 rounded-xl text-white shadow-[0_20px_40px_rgba(142,19,12,0.06)] relative overflow-hidden">
              <div className="relative z-10">
                <span className="font-accent text-2xl text-[#ffdfa0] block mb-2">At your service</span>
                <h2 className="font-display text-4xl italic mb-6">Need Assistance?</h2>
                <p className="text-white opacity-90 text-sm leading-relaxed mb-10">
                  Our personal concierge team is available to assist you with bespoke requests or unique return situations.
                </p>
                <div className="space-y-4 font-mono text-sm uppercase tracking-widest">
                  <div className="flex items-center">
                    <span className="material-symbols-outlined mr-3 text-[#ffdfa0]">call</span>
                    +1 (888) VELVET-0
                  </div>
                  <div className="flex items-center">
                    <span className="material-symbols-outlined mr-3 text-[#ffdfa0]">mail</span>
                    concierge@velvetgilt.com
                  </div>
                </div>
                <button className="mt-12 w-full bg-[#795900] text-white py-5 rounded-lg font-display italic text-xl hover:brightness-110 transition-all duration-500 shadow-lg">
                  Speak with Concierge
                </button>
              </div>
              <span className="material-symbols-outlined absolute -right-12 -bottom-12 text-[15rem] text-white opacity-5">support_agent</span>
            </div>
          </aside>
        </div>

        {/* Signature Note */}
        <div className="mt-32 text-center border-t border-[#9e2016]/5 pt-16">
          <div className="max-w-xl mx-auto">
            <span className="material-symbols-outlined text-[#795900] text-5xl mb-6">verified_user</span>
            <p className="font-display italic text-2xl text-[#9e2016]">
              &quot;Every gift is a gesture of grace. We ensure the return is handled with the same reverence.&quot;
            </p>
            <div className="mt-4 font-accent text-xl text-[#795900]">— The Curators</div>
          </div>
        </div>
    </main>
  );
}
