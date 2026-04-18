'use client';

import React from 'react';
import { motion } from 'framer-motion';
import BoutiqueImage from '@/components/ui/BoutiqueImage';

export default function ShippingPolicyClient() {
  return (
    <main className="pt-32 pb-16 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.8, x: 0 }}
            className="absolute -top-12 left-0 font-accent text-[#9e2016] text-3xl"
          >
            With care and elegance
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-6xl md:text-8xl text-[#9e2016] leading-tight tracking-tighter mb-8"
          >
            Shipping & <br /><span className="italic pl-12 md:pl-24">Delivery</span>
          </motion.h1>
          <p className="max-w-xl text-lg text-[#59413d] leading-relaxed">
            Every gift from Velvet & Gilt is treated with the same reverence as the moment it celebrates. We ensure your selection arrives with impeccable timing and grace.
          </p>
        </section>

        {/* Delivery Times Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24">
          {/* Standard Delivery */}
          <div className="md:col-span-4 bg-[#f9f2f2] p-10 rounded-xl relative overflow-hidden group border border-[#e1bfb9]/10">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-700 text-[#9e2016]">
              <span className="material-symbols-outlined text-8xl">local_shipping</span>
            </div>
            <h3 className="font-display text-3xl text-[#9e2016] mb-4 italic">Standard Delivery</h3>
            <p className="text-[#59413d] mb-8">Thoughtful curation takes time. Perfect for planned celebrations.</p>
            <div className="font-mono text-2xl text-[#795900] mb-2 tracking-tighter">3-5 BUSINESS DAYS</div>
            <div className="bg-[#ffd9e4] px-4 py-1 rounded-full inline-block text-xs font-bold uppercase tracking-widest text-[#330f1f]">Complimentary</div>
          </div>

          {/* Express Delivery */}
          <div className="md:col-span-4 bg-white p-10 rounded-xl shadow-sm border border-[#e1bfb9]/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-700 text-[#9e2016]">
              <span className="material-symbols-outlined text-8xl">bolt</span>
            </div>
            <h3 className="font-display text-3xl text-[#9e2016] mb-4 italic">Express Courier</h3>
            <p className="text-[#59413d] mb-8">Prioritized fulfillment and expedited transit for urgent gestures.</p>
            <div className="font-mono text-2xl text-[#795900] mb-2 tracking-tighter">1-2 BUSINESS DAYS</div>
            <p className="text-sm font-medium text-[#59413d]">Calculated at checkout</p>
          </div>

          {/* Same Day Card */}
          <div className="md:col-span-4 bg-[#9e2016] p-10 rounded-xl relative overflow-hidden text-white shadow-xl">
            <div className="relative z-10">
              <span className="font-accent text-[#ffdfa0] text-3xl block mb-2">The Modern Concierge</span>
              <h3 className="font-display text-3xl mb-4 italic">Same-Day Delivery</h3>
              <p className="opacity-90 mb-6">Available in London, Paris, and New York for orders placed before 11AM local time.</p>
              <button className="bg-[#795900] text-white px-6 py-3 rounded-lg font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all shadow-lg">Check Eligibility</button>
            </div>
            <div className="absolute -bottom-8 -right-8 opacity-20 transform rotate-12 text-white">
              <span className="material-symbols-outlined text-[180px]">auto_awesome</span>
            </div>
          </div>
        </section>

        {/* Visual Timeline & Map Hint */}
        <section className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-4xl text-[#9e2016] mb-6 italic">Tracking Your Gift</h2>
              <p className="text-[#59413d] leading-relaxed">
                Transparency is part of our service. From the moment your gift leaves our studio to the signature at the door, you will receive real-time SMS and email updates.
              </p>
            </div>
            {/* Timeline Visualization */}
            <div className="relative pl-8 border-l border-[#e1bfb9]/30 space-y-10">
              {[
                { time: 'Hour 0-4: Quality check and ritual packaging', title: 'Hand-Packed with Care', active: true },
                { time: 'Hour 4-24: Secure collection and sorting', title: 'Courier Dispatch', active: false },
                { time: 'Hour 24+: Hand-delivered to the recipient', title: 'Final Mile Elegance', active: false },
              ].map((step, idx) => (
                <div key={idx} className="relative">
                  <div className={`absolute -left-[41px] top-0 w-4 h-4 rounded-full ring-4 ring-[#fff8f8] ${step.active ? 'bg-[#795900]' : 'bg-[#e1bfb9]'}`}></div>
                  <div className="font-display text-xl text-[#9e2016] italic">{step.title}</div>
                  <p className="text-sm text-[#59413d] italic">{step.time}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden aspect-square border border-[#e1bfb9]/10 shadow-2xl">
            <BoutiqueImage 
              fill
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXLy2yAydKJ0SyzeU5xX8MWYoCdmmfHxEqFK7HJUskMTNz7FlCX9uGk_-NoUwy8P_ITXPRjwQS0ujYcuOTr0vQURQ2qXhJqFFtVOSTKJHIZBtAPupiJeoeFcrSTkIY9XAfRVagbZ4jFRJHv4KnBeImPSxeurYshGCugwqFZDQSMDMkO2q1BgJCc3Utt8djy0jHzhWIYwXojjGl873-qJbmB-REl8cOpB94zHpU4oDdKWR0x2dD-r6GfPxUw3tC56acXgriGD9WH5tq" 
              className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
              alt="Global Map" 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#9e2016]/5 backdrop-blur-[1px]">
              <span className="material-symbols-outlined text-[#9e2016] text-6xl mb-4">public</span>
              <h4 className="font-display text-3xl text-[#9e2016] mb-2 italic">International Shipping</h4>
              <p className="max-w-xs text-[#59413d] font-medium leading-relaxed">
                We deliver to over 40 countries. Duty and taxes are calculated upfront for a seamless recipient experience.
              </p>
            </div>
          </div>
        </section>

        {/* Packaging Care */}
        <section className="bg-[#f9f2f2] rounded-xl p-12 md:p-20 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <div className="font-accent text-[#795900] text-4xl mb-4">Our Ritual</div>
            <h2 className="font-display text-5xl text-[#9e2016] mb-8 tracking-tight italic">The Art of the Arrival</h2>
            <p className="text-[#59413d] text-lg leading-relaxed mb-12">
              Every Velvet & Gilt box is engineered for both beauty and resilience. We use temperature-controlled liners for delicacies and custom-molded recycled card for crystal, ensuring that the unboxing is as pristine as intended.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#795900]">eco</span>
                <div>
                  <h5 className="font-display text-2xl text-[#9e2016] mb-1 italic">Sustainable Luxury</h5>
                  <p className="text-sm text-[#59413d]">90% of our packaging is biodegradable or endlessly recyclable.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#795900]">verified</span>
                <div>
                  <h5 className="font-display text-2xl text-[#9e2016] mb-1 italic">Damage Guarantee</h5>
                  <p className="text-sm text-[#59413d]">In the rare event of transit damage, we offer immediate white-glove replacement.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative Image */}
          <div className="hidden lg:block absolute top-12 -right-12 w-1/3 aspect-[4/5] rounded-xl overflow-hidden shadow-2xl transform rotate-3 border-8 border-white">
            <BoutiqueImage 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDimbJqqkrO6CE7vLR9FBU_LOA215wnaego1Y2pV_mR0adCwBlZUWJCA2Tzz5mBA2YtgdMPXrqBq-U8Q0qj2acMdfKWhXCfBKUgLqtI82USTYzgVYX9P8tx_D21yFWmkWuYNl91_lNxWP5BZvfGWQr2hpVWNZKP4_KukP2ig1ICJW4orM5mGIOh_tzV2ID1uKxc1Q3nBK2-Htoq8bPMOVR7a7DbccEQqI2ODtR3X81XZ37OBACRTJjV_aFPKudjxQZKRTD5w5oUjvO4" 
              className="w-full h-full object-cover" 
              alt="Packing Ritual" 
            />
          </div>
        </section>
    </main>
  );
}
