'use client';

import React from 'react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'service', title: 'Use of Service', num: '01' },
  { id: 'products', title: 'Product Descriptions', num: '02' },
  { id: 'pricing', title: 'Pricing & Payments', num: '03' },
  { id: 'intellectual', title: 'Intellectual Property', num: '04' },
  { id: 'law', title: 'Governing Law', num: '05' },
];

export default function TermsClient() {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
        {/* Header Section */}
        <header className="relative mb-20 text-center lg:text-left">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-accent text-[#9e2016] text-3xl mb-2 block lg:ml-2"
          >
            Legal Etiquette
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl text-[#9e2016] font-medium tracking-tight leading-none italic"
          >
            Terms & Conditions
          </motion.h1>
          <p className="mt-8 font-body text-[#59413d] max-w-xl text-lg leading-relaxed">
            By engaging with our concierge services and curated collection, you enter into a partnership of mutual respect and excellence.
          </p>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 relative">
          {/* Sticky Aside Navigation */}
          <aside className="hidden lg:block col-span-3 sticky top-40 self-start">
            <nav className="flex flex-col gap-4 border-l border-[#9e2016]/10 pl-6">
              {SECTIONS.map((section) => (
                <a 
                  key={section.id} 
                  href={`#${section.id}`} 
                  className="font-display italic text-lg text-[#795900] hover:text-[#9e2016] transition-colors"
                >
                  {section.title}
                </a>
              ))}
            </nav>
            <div className="mt-12 p-6 bg-[#f9f2f2] rounded-lg relative overflow-hidden">
              <div className="relative z-10">
                <span className="font-accent text-[#795900] text-xl">Need Assistance?</span>
                <p className="text-xs uppercase tracking-widest mt-2 font-medium opacity-70">Our Concierge is here</p>
              </div>
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <span className="material-symbols-outlined text-5xl text-[#9e2016]">support_agent</span>
              </div>
            </div>
          </aside>

          {/* Main Legal Content */}
          <div className="md:col-span-12 lg:col-span-9 space-y-20">
            {/* 01. Use of Service */}
            <section className="scroll-mt-40" id="service">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-mono text-sm text-[#795900]/60">01</span>
                <h2 className="font-display text-3xl md:text-4xl text-[#9e2016] italic">Use of Service</h2>
              </div>
              <div className="bg-[#f9f2f2] p-8 md:p-12 rounded-xl shadow-[0_20px_40px_rgba(142,19,12,0.06)]">
                <p className="text-lg leading-relaxed text-[#59413d] mb-6">
                  Velvet & Gilt provides a bespoke platform for the discovery and acquisition of fine luxury goods and concierge experiences. Users agree to provide accurate, truthful information for all registrations and transactions.
                </p>
                <ul className="space-y-4 list-none">
                  <li className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#795900] pt-1">verified</span>
                    <span className="text-[#1d1b1b]">Eligibility is restricted to individuals aged 18 or older with valid payment credentials.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-[#795900] pt-1">verified</span>
                    <span className="text-[#1d1b1b]">Prohibited use includes any form of unauthorized commercial scraping, bot-based purchasing, or site interference.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* 02. Product Descriptions */}
            <section className="scroll-mt-40" id="products">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-mono text-sm text-[#795900]/60">02</span>
                <h2 className="font-display text-3xl md:text-4xl text-[#9e2016] italic">Product Descriptions</h2>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-[#f3ecec]/30 rounded-2xl blur-lg transition group-hover:bg-[#f3ecec]/50"></div>
                <div className="relative bg-white p-8 md:p-12 border-l-2 border-[#9e2016]/20">
                  <p className="text-lg leading-relaxed text-[#59413d] mb-6 italic font-display">
                    &quot;We strive for visual and textual precision in every curation.&quot;
                  </p>
                  <p className="text-[#59413d] leading-relaxed">
                    While we attempt to display product colors and textures with absolute fidelity, the atmospheric lighting and varying display calibrations mean slight nuances may occur. Each artisan product is unique; variations are a hallmark of bespoke quality, not a defect.
                  </p>
                </div>
              </div>
            </section>

            {/* 03. Pricing & Payments */}
            <section className="scroll-mt-40" id="pricing">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-mono text-sm text-[#795900]/60">03</span>
                <h2 className="font-display text-3xl md:text-4xl text-[#9e2016] italic">Pricing & Payments</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#f9f2f2] p-8 rounded-xl">
                  <h3 className="font-display text-xl text-[#9e2016] mb-4 italic">Currency & Taxes</h3>
                  <p className="text-sm text-[#59413d] leading-relaxed">
                    All prices are presented in the currency determined by your regional concierge settings. Taxes and duties are calculated at checkout based on the final destination of the gilding.
                  </p>
                </div>
                <div className="bg-white border border-[#e1bfb9]/15 p-8 rounded-xl shadow-[0_20px_40px_rgba(142,19,12,0.06)]">
                  <h3 className="font-display text-xl text-[#9e2016] mb-4 italic">Secure Transactions</h3>
                  <p className="text-sm text-[#59413d] leading-relaxed mb-4">
                    Payments are processed through encrypted, high-security gateways. We accept all major credit partners and premium digital wallets.
                  </p>
                  <div className="flex gap-2 opacity-30 text-[#9e2016]">
                    <span className="material-symbols-outlined">payments</span>
                    <span className="material-symbols-outlined">account_balance</span>
                    <span className="material-symbols-outlined">contactless</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 04. Intellectual Property */}
            <section className="scroll-mt-40" id="intellectual">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-mono text-sm text-[#795900]/60">04</span>
                <h2 className="font-display text-3xl md:text-4xl text-[#9e2016] italic">Intellectual Property</h2>
              </div>
              <div className="bg-[#9e2016]/5 p-8 md:p-12 rounded-2xl border border-[#9e2016]/10">
                <p className="text-lg leading-relaxed text-[#1d1b1b] mb-6">
                  The visual identity, including photography, editorial copy, and the &quot;Velvet & Gilt&quot; mark, are protected under international copyright and trademark laws.
                </p>
                <p className="text-[#59413d] leading-relaxed">
                  No part of this digital experience may be reproduced, mirrored, or utilized for commercial purposes without the explicitly written signature of our executive office.
                </p>
              </div>
            </section>

            {/* 05. Governing Law */}
            <section className="scroll-mt-40" id="law">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-mono text-sm text-[#795900]/60">05</span>
                <h2 className="font-display text-3xl md:text-4xl text-[#9e2016] italic">Governing Law</h2>
              </div>
              <div className="bg-[#f9f2f2] p-8 md:p-12 rounded-xl relative overflow-hidden">
                <p className="text-[#59413d] leading-relaxed relative z-10">
                  These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Velvet & Gilt is headquartered, without regard to its conflict of law provisions. Any disputes arising shall be handled with the utmost discretion and professional mediation.
                </p>
                <div className="absolute -bottom-10 -right-10 opacity-[0.03] rotate-12 text-[#9e2016]">
                  <span className="material-symbols-outlined text-[15rem]">gavel</span>
                </div>
              </div>
            </section>

            {/* Acceptance Callout */}
            <div className="pt-12 text-center">
              <p className="font-accent text-2xl text-[#795900] mb-4">Warmly,</p>
              <p className="font-display italic text-3xl text-[#9e2016]">The Velvet & Gilt Team</p>
              <p className="mt-8 text-xs uppercase tracking-[0.3em] font-medium text-[#59413d]">Last updated October 2024</p>
            </div>
          </div>
        </div>
    </main>
  );
}
