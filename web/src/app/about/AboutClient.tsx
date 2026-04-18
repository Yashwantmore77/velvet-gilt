'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import BoutiqueImage from '@/components/ui/BoutiqueImage';

const ARTISANS = [
  {
    name: 'Elena Rossi',
    role: 'Master Florist',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG6y8GVHyuX82xoTKJh6fZCruILoZ2gn89GGKL_4G7GIpecKzZp8Y2C-gtU8WmzPfCBEV1MY2chKvqnrCGy30_okD-qvydrje5HMOfqaJ8B-4LcKhFpA48BjrU_NEtQIJICA97HlZRS2fDafk3IPXfLU3WTMgJqW3Y5wE1xscRn-ilApE2EMGOwiRiuSLEKKMiwPC14TjqxUFRSTUNaE2SUFiBQnvAIQ6LKFhRaMwo0q7kLo7xH0nENSUAn42bMxXlIbv1ANAtOaKj',
    bio: 'Elena ensures that every botanical element in our hampers is chosen for its symbolic meaning and lasting beauty.',
  },
  {
    name: 'Julian Thorne',
    role: 'Packaging Designer',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEnEVjDsNSAifIeXRhSivJ4h44rP9C7KICfAlTu6ubvbXeMx-9xIpBMXnnZldAGseWJXkda8sDBqbt1K-7UKdJMyg1IWemko2Qic00kFhmGjNkuzG3qj2_CqOyu8On4_XuatiJRd8yyWxICIl2hQYgTS89U6z4IaMjmyy2XGhq_8jq6KE7Iv_bbGR6jiheebbaOmCtZjuuQWKH-ShUbCbiNs6W4tTW3bTdo08pmnFh9Kp2VFigP7FKUH99a-_VN823WwdgUyYbYkeP',
    bio: 'Julian engineers our bespoke wooden crates, balancing structural integrity with aesthetic grace.',
  },
  {
    name: 'Sarah Chen',
    role: 'Lead Calligrapher',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_-I6w_1Id_I1wE7-RhQAiENZMilpRGiHvAuzOard38yOThOro-dwl2rzA9bp9CD4QEF7845-2nhpHuN0q6980WkvvbSQzH2gaU1XO93v-ddcQ0wdBVMT-uD9D_GpYJWo18Pt1xnuwpAVCkGiVG1elkbWImBuLeEdamFRaYJWTNtwIq1CvA1ficRF_bStqLY461iTzuTfOLMppRjenLq_yqVPtd2VniZQSL5DUDwEsAoJFoEBUF8U4TID_NYcbyoHq5DYLXdlfbSK9',
    bio: 'Sarah transforms your sentiments into beautiful hand-scripted keepsakes using traditional nib and ink.',
  },
];

export default function AboutClient() {
  return (
    <main>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden px-8 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl text-center z-10"
          >
            <span className="font-accent text-3xl text-[#795900] block mb-4">A Note from Our Founder</span>
            <h1 className="font-display text-5xl md:text-8xl text-[#9e2016] leading-tight italic mb-8">
              We believe every gift should <br className="hidden md:block" /> feel like a hug.
            </h1>
            <p className="font-body text-xl text-[#59413d] max-w-2xl mx-auto leading-relaxed">
              Velvet & Gilt was born from the quiet joy of a hand-wrapped parcel. We curate moments of connection through artisanal elegance and the timeless art of the concierge.
            </p>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div 
            initial={{ opacity: 0, rotate: -15, scale: 0.9 }}
            animate={{ opacity: 0.8, rotate: -6, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="absolute top-20 left-10 w-64 h-80 rounded-xl overflow-hidden opacity-20 md:opacity-100 shadow-2xl z-0"
          >
            <BoutiqueImage 
              fill
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdDINuiuYv-pZLKm5d-PMLMxUDEQch6HzGQ1PFawD7wZ6HerQmWOmnGOJFs_mX8oaJgNVuiJdqQXpCgIp1VMvkhToxwgjVLM1-oYS6wwMOY0StUgOZsM-7ICJRQgNoI-awoaUhz0h1uLPtwq4wjuKfOyJn3F0KNi0nkHxdth8sGtf1RnOfze5JXfND8OpA-wr_Nh4yeqaPqNecnvPwGI2W28Ofbc8Mq97wL73fyb-cEMFJnW2H-rb-Ge7Jo6Axhv80jZXIao3hadAB" 
              alt="Luxury Gift Wrap"
              className="object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, rotate: 15, scale: 0.9 }}
            animate={{ opacity: 0.8, rotate: 4, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="absolute bottom-10 right-10 w-72 h-96 rounded-xl overflow-hidden opacity-20 md:opacity-100 shadow-2xl z-0"
          >
            <BoutiqueImage 
              fill
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLlq83VmfFgVbgWb0a5H7oEopLxQcoqGtm5kMQCuVf6VdhguWLXvOMcfkQPY7I6VkYZM8HYVOMcfkQPY7I6VkYZM8HYVNCNAJtjQzFFiAqhXoML5jEu3vlX-ERfcDkYkjt_3prou4bdExZb0awwqp7xlNcFQ8fdJSIIK1XXzZ6UK-Z_3Ud4W_8cfrdPZTNkebcFFUNblhpNzQRoNW2WhaxqhxrDr_q17EtnA30-bVnQmIhvpsyiZvUe50SVdiX0ZuNBzz7EE5zxGHINRAQgZOcDfaMb8pGt15q" 
              alt="Champagne Hamper"
              className="object-cover"
            />
          </motion.div>
        </section>

        {/* Our Journey Editorial Section */}
        <section className="py-24 bg-[#f9f2f2]">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-6 relative">
              <div className="rounded-xl overflow-hidden shadow-xl aspect-[4/5] relative z-20">
                <BoutiqueImage 
                  fill
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNqbHiTl4pI_AeURfZUqsjnGLPu-mMa_yKvWLphXLWftYvofFwaUHuHUD1IdHmy7SN0Dmw1mv4-wUseIl6V6U9Q6IWDtmrjkclTjxaE1glxBN0XwBve2nJdjkyiTQL4IusvIIHSr9aVz9Xj_mPKrxUfvAK3I0A8Sn8aFhwzwnzJ_7Zel4I5n46uwUKoIei9z4AfJ4nMGFiGI5uJIA0ahkOpAmT_QuLA12Hpp_arc0B7yPLQwCq_-KdY3p86KCb22BK5_gA4qybY8Bb" 
                  alt="Artisan Hands"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#fff8f8] rounded-xl p-4 shadow-lg z-30 hidden lg:block">
                <BoutiqueImage 
                  fill
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS1zWEf-0eLYDpRBfME82yTuo60G9m4oZrNNB8zr659hcpIAUsZaX1E_tuDsqwNpra6ep_VHiphyvxl7-vnIRLzCEYvrso4mwBQ4fz_8exymim3SSRxzwSriMomhZ7S4m9C7GCZ1zrcjPhqR7thqs1KNbMX7NC6llt6TyhBy5EFGIBBXMJ6AZGW92_oBReHwiydc2t9liZQGWjmosy8DwaJfhqxuTDxAVJVo6pMy9rFJqQ6QEUSTXqHTWYbxEHucih_w9TfQBcO_io" 
                  alt="Premium Stationery"
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="md:col-span-6 space-y-8">
              <span className="font-accent text-2xl text-[#795900]">Est. 2018</span>
              <h2 className="font-display text-5xl text-[#9e2016] leading-tight">Our Journey: From a Single Ribbon to a Global Embrace</h2>
              <div className="space-y-6 text-[#59413d] font-body text-lg leading-relaxed">
                <p>
                  What began in a small studio in Mayfair has grown into a sanctuary for those who value the language of giving. Every hamper we craft is a testament to the artisans who pour their soul into the details.
                </p>
                <p>
                  We travel the globe to source only the finest—from the silkiest ribbons of Lyon to the most decadent chocolates of Brussels. Our purpose is simple: to make the distance between you and your loved ones feel just a little bit shorter.
                </p>
              </div>
              <button className="group flex items-center space-x-2 text-[#9e2016] font-bold transition-all">
                <span className="font-accent text-2xl underline decoration-[#795900] underline-offset-8">Explore our process</span>
                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* The Art of the Unboxing */}
        <section className="py-24 px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="font-display text-4xl text-[#9e2016] mb-2">The Art of the Unboxing</h2>
              <div className="w-24 h-0.5 bg-[#795900] mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-8">
                <div className="rounded-xl overflow-hidden h-80 group relative">
                  <BoutiqueImage 
                    fill
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4C-Wq8gm5mWTSOBakEhg7fsV3OMTPKEQabYo5uGIBCDGEFd2WJZm1QlhKuyVjIfFOeTwRfiUN8ZE4Q6Ql4QE2dnPnivAkQ7H0W4sfXzKEgjEVg-0_2i15pgkVIQYlUk3KIMUZd7QujUxGrNRk2ZG6z6cOGD50DjDaqOifqbQg_wsMNJLvMsziaLGuzGjDVC9JX1jie4-rY4lm8-2sNR3X6qtbSFdWBPGLYOM9_LnB9jTWgE0huODnsg6tkhZfTRyPEitqushWbLnd" 
                    alt="Ribbons"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 bg-[#f9f2f2] rounded-xl">
                  <h3 className="font-headline text-2xl text-[#9e2016] mb-4 italic">Material Honesty</h3>
                  <p className="text-[#59413d] italic">&quot;We only use materials that feel good to the touch. If it doesn&apos;t evoke a smile, it doesn&apos;t make the box.&quot;</p>
                </div>
              </div>
              <div className="md:pt-16">
                <div className="rounded-xl overflow-hidden h-[500px] group shadow-2xl relative">
                  <BoutiqueImage 
                    fill
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD32z_y8Cgo_rIJ5rL1CheTdno-7Z-P0vYOKyd7UqCACN8bU_ro_0NlOamcJDfoxX2YG7erithQgNzsZjOlBtoCUgx9ubhU_BWGsT5ak_TZ_eygH7w687ikttWv51u_jmMbMMkJBNIZ7xj_PPIurpC6KoJ7kjVGr34XFw42sS5oYtdbMtyjRDaLdEybz6JLTsjhRooxhRdoEXMywA1mWjnn_ya8hUka8astNWjYbe_FUx4k3QOcu4jKDAl-AYT5Pl0XbbeJqb8fhGAo" 
                    alt="Packing Station"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/60 backdrop-blur-md rounded-lg">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#795900] font-bold">In the Studio</p>
                  </div>
                </div>
              </div>
              <div className="space-y-8 md:-mt-8">
                <div className="p-8 bg-[#9e2016] text-white rounded-xl">
                  <span className="material-symbols-outlined text-4xl mb-4">auto_awesome</span>
                  <h3 className="font-headline text-2xl mb-4 italic">The Final Touch</h3>
                  <p className="opacity-90">Every gift is finished with a personalized calligraphy note and our signature gold wax seal.</p>
                </div>
                <div className="rounded-xl overflow-hidden h-80 group relative">
                  <BoutiqueImage 
                    fill
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRcxC6st77O2Ez6TQ_D9YCDTfQ7R7yStQrVarciIAaFUuE2i3K2AXjdIKaLAJd6K1FD6Ts7SjGWtsj4UJwKXV-IeqdWJGe3BAPyd7MP_4YZFb3zB9WjRjvOXoZiq7ZFARynMB9pN5VYq6WYxMJIsWxPq0ab7a9SpqTuVbMf7fqMljGgE2PT5iAnZYvM7Uwvkk8d6cP4adGkxTAvBSnyJG7Bur21mRIMWrn3NfwsaWFZLBdm3SN-eTsvLPmSq9knOGGGLTpiIge_z4o" 
                    alt="Stacked hampers"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Artisans */}
        <section className="py-24 bg-[#fff8f8]">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <span className="font-accent text-2xl text-[#795900] block mb-2">The Hands Behind the Magic</span>
                <h2 className="font-display text-5xl text-[#9e2016] italic">Meet Our Artisans</h2>
              </div>
              <p className="font-body text-[#59413d] max-w-sm italic">
                The heartbeat of Velvet & Gilt lies in the hands of our master packers and curators.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {ARTISANS.map((artisan, index) => (
                <div key={artisan.name} className={`space-y-6 group ${index === 1 ? 'md:mt-12' : ''}`}>
                  <div className="aspect-[3/4] rounded-xl overflow-hidden relative">
                    <BoutiqueImage 
                      fill
                      src={artisan.image} 
                      alt={artisan.name}
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div>
                    <h4 className="font-headline text-2xl text-[#9e2016]">{artisan.name}</h4>
                    <p className="text-[#795900] font-mono text-sm uppercase tracking-widest mb-4">{artisan.role}</p>
                    <p className="text-[#59413d] text-sm leading-relaxed">{artisan.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 bg-[#9e2016] text-white text-center px-8">
          <div className="max-w-2xl mx-auto">
            <span className="font-accent text-3xl mb-4 block">Ready to share the love?</span>
            <h2 className="font-display text-5xl italic mb-10 leading-tight">Create a memory that lasts <br className="hidden md:block" /> long after the box is opened.</h2>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Link 
                href="/shop"
                className="px-10 py-4 bg-[#795900] text-white rounded-lg font-bold text-lg hover:brightness-110 transition-all duration-300 shadow-xl"
              >
                Shop Collections
              </Link>
              <Link 
                href="/contact"
                className="px-10 py-4 border border-white text-white rounded-lg font-bold text-lg hover:bg-white/10 transition-all"
              >
                Consult a Concierge
              </Link>
            </div>
          </div>
        </section>
    </main>
  );
}
