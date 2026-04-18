'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const subjects = [
  'Bespoke Hamper Enquiry',
  'Corporate & Bulk Orders',
  'Order Tracking & Support',
  'Press & Partnerships',
  'General Enquiry',
];

export default function ContactClient() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    'w-full bg-white border border-[#e1bfb9] rounded-xl px-5 py-4 font-body text-[#1d1b1b] placeholder:text-[#c5a09b] focus:outline-none focus:border-[#9e2016] focus:ring-2 focus:ring-[#9e2016]/10 transition-all duration-200';

  return (
    <main className="min-h-screen bg-[#fff8f8]">
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-[#1d1b1b] py-40 px-6 text-center">
        {/* ambient blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-[#9e2016]/20 blur-[120px]" />
          <div className="absolute -bottom-32 right-1/4 h-[320px] w-[320px] rounded-full bg-[#795900]/20 blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-3xl space-y-6"
        >
          <span className="inline-block font-bold text-[10px] uppercase tracking-[0.4em] text-[#ffdfa0]">
            Velvet &amp; Gilt · Concierge
          </span>
          <h1 className="font-display text-6xl italic text-white md:text-8xl leading-tight">
            Speak with Your<br />
            <em className="text-[#ffdfa0]">Concierge</em>
          </h1>
          <p className="font-body text-xl text-stone-400 leading-relaxed max-w-xl mx-auto">
            Every enquiry deserves a thoughtful reply. Our gift specialists respond within 4 hours on business days.
          </p>
        </motion.div>

        {/* Decorative divider */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#fff8f8] [clip-path:ellipse(55%_100%_at_50%_100%)]" />
      </section>

      {/* ─── Main Content ─── */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_420px]">

          {/* ── Left: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="space-y-2">
                    <h2 className="font-display text-4xl italic text-[#9e2016]">Send a Message</h2>
                    <p className="font-body text-[#59413d]">
                      Fill in the form below and a member of our gifting team will be in touch shortly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="font-bold text-[10px] uppercase tracking-widest text-[#795900]">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Priya Mehta"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-bold text-[10px] uppercase tracking-widest text-[#795900]">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="hello@example.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="font-bold text-[10px] uppercase tracking-widest text-[#795900]">Phone (Optional)</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-bold text-[10px] uppercase tracking-widest text-[#795900]">Subject</label>
                      <select
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="" disabled>Select a subject…</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-[10px] uppercase tracking-widest text-[#795900]">Your Message</label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      placeholder="Tell us about your gifting vision, occasion, recipient preferences, budget…"
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#9e2016] py-5 font-bold text-[11px] uppercase tracking-[0.3em] text-white shadow-xl shadow-[#9e2016]/30 transition-all duration-300 hover:bg-[#7a1a11] disabled:opacity-70"
                  >
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.span
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-3"
                        >
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Sending…
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-3"
                        >
                          <span className="material-symbols-outlined text-xl">send</span>
                          Send Message
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center space-y-8 rounded-3xl bg-white py-24 px-12 text-center shadow-xl"
                >
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#9e2016]/10">
                    <span className="material-symbols-outlined text-5xl text-[#9e2016]">favorite</span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-display text-4xl italic text-[#9e2016]">Message Received</h3>
                    <p className="font-body text-lg text-[#59413d] leading-relaxed">
                      Thank you, <strong>{form.name.split(' ')[0]}</strong>. A member of our concierge team
                      will reply to <strong>{form.email}</strong> within 4 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="font-body text-sm text-[#9e2016] underline underline-offset-4 hover:text-[#795900] transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ── Right: Concierge Info Panel ── */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Card 1: Contact Details */}
            <div className="rounded-3xl bg-[#1d1b1b] p-8 text-white space-y-8">
              <div>
                <span className="font-bold text-[10px] uppercase tracking-[0.4em] text-[#ffdfa0]">Concierge Line</span>
                <h3 className="font-display text-3xl italic mt-2">Direct Access</h3>
              </div>

              {[
                { icon: 'chat_bubble', label: 'WhatsApp', value: '+91 98765 43210', sub: 'Mon – Sat, 9am – 7pm IST' },
                { icon: 'mail', label: 'Email', value: 'hello@velvetandgilt.in', sub: 'Reply within 4 hours' },
                { icon: 'storefront', label: 'Studio', value: 'Bandra West, Mumbai', sub: 'By appointment only' },
              ].map(({ icon, label, value, sub }) => (
                <div key={label} className="flex gap-4 items-start">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <span className="material-symbols-outlined text-xl text-[#ffdfa0]">{icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-[10px] uppercase tracking-widest text-[#ffdfa0]/70">{label}</p>
                    <p className="font-body font-semibold text-white">{value}</p>
                    <p className="font-body text-xs text-stone-400">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Card 2: Response Promise */}
            <div className="rounded-3xl bg-white border border-[#e1bfb9] p-8 space-y-4">
              <span className="material-symbols-outlined text-3xl text-[#9e2016]">schedule</span>
              <h4 className="font-display text-2xl italic text-[#9e2016]">Our Promise</h4>
              <ul className="space-y-3">
                {[
                  { time: '&lt; 4 hours', detail: 'Email responses' },
                  { time: '&lt; 1 hour', detail: 'WhatsApp responses (business hours)' },
                  { time: 'Same day', detail: 'Corporate enquiry acknowledgements' },
                ].map(({ time, detail }) => (
                  <li key={detail} className="flex items-center gap-3 font-body text-sm text-[#59413d]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9e2016] flex-shrink-0" />
                    <strong className="text-[#1d1b1b]" dangerouslySetInnerHTML={{ __html: time }} />
                    — {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Social */}
            <div className="rounded-3xl bg-[#f9f2f2] p-8 space-y-4">
              <p className="font-body text-sm text-[#59413d]">Find us on social for daily gifting inspiration:</p>
              <div className="flex gap-4">
                {['Instagram', 'Pinterest', 'WhatsApp'].map((s) => (
                  <button
                    key={s}
                    className="flex-1 rounded-xl bg-white border border-[#e1bfb9] py-3 text-center font-bold text-[10px] uppercase tracking-widest text-[#9e2016] hover:bg-[#9e2016] hover:text-white hover:border-[#9e2016] transition-all duration-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* ─── FAQ Teaser ─── */}
      <section className="bg-[#1d1b1b] py-20 px-6 text-center">
        <div className="mx-auto max-w-2xl space-y-6">
          <span className="font-bold text-[10px] uppercase tracking-[0.4em] text-[#ffdfa0]">Quick Answers</span>
          <h2 className="font-display text-4xl italic text-white">Have a Question?</h2>
          <p className="font-body text-stone-400">
            Browse our frequently asked questions for instant answers about shipping, customisation, and corporate orders.
          </p>
          <a
            href="/faq"
            className="inline-flex items-center gap-2 rounded-xl border border-[#ffdfa0]/30 px-8 py-4 font-bold text-[11px] uppercase tracking-widest text-[#ffdfa0] hover:bg-[#ffdfa0]/10 transition-colors duration-200"
          >
            <span className="material-symbols-outlined text-lg">help_outline</span>
            Visit Our FAQ
          </a>
        </div>
      </section>
    </main>
  );
}
