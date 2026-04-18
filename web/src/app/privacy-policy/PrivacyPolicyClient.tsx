'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function PrivacyPolicyClient() {
  return (
    <main className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        {/* Header Section */}
        <header className="mb-24 relative">
          <div className="absolute -top-12 -left-8 text-[#795900]/10 pointer-events-none select-none">
            <span className="font-accent text-9xl">Privacy</span>
          </div>
          <div className="relative z-10">
            <span className="font-accent text-[#9e2016] text-2xl mb-4 block">A note on our values</span>
            <h1 className="font-display text-5xl md:text-7xl text-[#9e2016] leading-tight tracking-tight italic">
              Privacy Policy: Our Commitment to Your Trust
            </h1>
            <div className="mt-8 flex items-center gap-4 text-stone-400 uppercase tracking-widest text-xs font-mono">
              <span>Effective Date:</span>
              <span>12 . 10 . 2024</span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="space-y-24">
          {/* Information We Collect */}
          <section className="group">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="w-full md:w-1/3">
                <h2 className="font-display text-3xl text-[#9e2016] sticky top-32 italic">Information We Collect</h2>
                <div className="h-px bg-[#e1bfb9] mt-4 w-12"></div>
              </div>
              <div className="w-full md:w-2/3 text-stone-800 leading-relaxed space-y-6">
                <p>
                  At Velvet & Gilt, we believe your personal details are as delicate and valuable as the gifts we curate. We collect only what is necessary to craft your unique shopping experience.
                </p>
                <ul className="space-y-4">
                  {[
                    { id: '01.', title: 'Personal Identifiers', desc: 'Name, shipping address, and email coordinates provided during bespoke ordering or account creation.' },
                    { id: '02.', title: 'Gift Recipient Data', desc: 'Names and messages for those you wish to celebrate, handled with the utmost discretion.' },
                    { id: '03.', title: 'Digital Footprint', desc: 'Subtle browsing preferences and interaction data to refine our concierge recommendations.' },
                  ].map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <span className="font-mono text-[#795900] text-sm">{item.id}</span>
                      <span>
                        <strong className="text-on-surface">{item.title}:</strong> {item.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="bg-[#f9f2f2] p-12 rounded-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row gap-12 items-start">
              <div className="w-full md:w-1/3">
                <h2 className="font-display text-3xl text-[#9e2016] italic">How We Use Your Information</h2>
              </div>
              <div className="w-full md:w-2/3 text-stone-800 leading-relaxed space-y-6">
                <p>Your information serves a singular purpose: the seamless orchestration of luxury. We utilize your data to:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 text-[#795900]">
                  <div className="space-y-2">
                    <span className="material-symbols-outlined">auto_awesome</span>
                    <p className="text-sm font-medium text-stone-800">Personalize your journey through our seasonal collections.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="material-symbols-outlined">local_shipping</span>
                    <p className="text-sm font-medium text-stone-800">Ensure the swift and secure transit of your gilded selections.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="material-symbols-outlined">mail</span>
                    <p className="text-sm font-medium text-stone-800">Deliver curated &apos;Journal&apos; entries and exclusive invitations.</p>
                  </div>
                  <div className="space-y-2">
                    <span className="material-symbols-outlined">support_agent</span>
                    <p className="text-sm font-medium text-stone-800">Provide dedicated concierge support for your bespoke inquiries.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Data Security */}
          <section>
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="w-full md:w-1/3">
                <h2 className="font-display text-3xl text-[#9e2016] sticky top-32 italic">Data Security</h2>
              </div>
              <div className="w-full md:w-2/3">
                <div className="bg-white p-8 border-l-4 border-[#795900]/20 space-y-4">
                  <p className="text-stone-800 italic">
                    &quot;The protection of your identity is our most sacred transaction.&quot;
                  </p>
                  <p className="text-stone-700 leading-relaxed">
                    We employ industry-leading SSL encryption and secure payment processing gateways. Your financial information is never stored on our servers; instead, it is handled by world-class payment partners who adhere to rigorous PCI-DSS standards.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    {['Encrypted', 'PCI-DSS Compliant', 'Secure Vaulting'].map((tag) => (
                      <div key={tag} className="bg-[#f3ecec] px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase text-stone-500">
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section>
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="w-full md:w-1/3">
                <h2 className="font-display text-3xl text-[#9e2016] sticky top-32 italic">Your Rights</h2>
              </div>
              <div className="w-full md:w-2/3 space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { title: 'Access & Portability', desc: 'Request a digital dossier of the personal information we maintain regarding your account.' },
                    { title: 'Correction & Rectification', desc: 'Update your preferences or correct any inaccuracies in your profile with ease.' },
                    { title: 'The Right to Erasure', desc: 'You may request the deletion of your data at any time, subject to legal and contractual obligations.' },
                  ].map((right) => (
                    <div key={right.title} className="group border-b border-[#e1bfb9]/20 pb-6 transition-all hover:pl-2">
                      <h3 className="font-display text-xl text-[#1d1b1b] mb-2 italic">{right.title}</h3>
                      <p className="text-stone-600 text-sm">{right.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="pt-24 border-t border-[#e1bfb9]/20 text-center">
            <div className="max-w-xl mx-auto space-y-6">
              <span className="font-accent text-[#795900] text-3xl">How to Contact Us</span>
              <p className="text-stone-800 text-lg">Should you have any inquiries regarding our privacy practices or wish to exercise your rights, our concierge team is at your disposal.</p>
              <div className="pt-4 space-y-2">
                <p className="font-mono text-sm tracking-widest text-[#9e2016]">PRIVACY@VELVETANDGILT.COM</p>
                <p className="text-stone-500 text-xs uppercase tracking-widest">Atelier London | Mayfair District</p>
              </div>
              <div className="pt-12">
                <button className="bg-[#9e2016] text-white px-10 py-4 rounded-lg font-body font-medium hover:bg-[#795900] transition-all duration-500 shadow-sm">
                  Contact Our Concierge
                </button>
              </div>
            </div>
          </section>
        </div>
    </main>
  );
}
