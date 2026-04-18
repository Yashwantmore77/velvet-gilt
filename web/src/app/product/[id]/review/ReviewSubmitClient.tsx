'use client';

import React, { useState, useRef, useCallback } from 'react';
import BoutiqueImage from '@/components/ui/BoutiqueImage';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../../../data/products';
import { useRouter } from 'next/navigation';

interface ReviewSubmitClientProps {
  product: Product;
}

const ASPECTS = [
  { key: 'quality', label: 'Quality', icon: 'diamond' },
  { key: 'presentation', label: 'Presentation', icon: 'palette' },
  { key: 'value', label: 'Value', icon: 'paid' },
  { key: 'delivery', label: 'Delivery', icon: 'local_shipping' },
];

export default function ReviewSubmitClient({ product }: ReviewSubmitClientProps) {
  const [overallRating, setOverallRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [aspectRatings, setAspectRatings] = useState<Record<string, number>>({});
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [recommend, setRecommend] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newPhotos: string[] = [];
    Array.from(files).slice(0, 4 - photos.length).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          newPhotos.push(ev.target.result as string);
          if (newPhotos.length === Math.min(files.length, 4 - photos.length)) {
            setPhotos((prev) => [...prev, ...newPhotos].slice(0, 4));
          }
        }
      };
      reader.readAsDataURL(file);
    });
  }, [photos.length]);

  const removePhoto = (idx: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAspectRating = (key: string, value: number) => {
    setAspectRatings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (overallRating === 0) return;
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const displayRating = hoverRating || overallRating;

  const ratingLabels = ['', 'Disappointing', 'Below Expectations', 'Satisfactory', 'Delightful', 'Extraordinary'];

  if (submitted) {
    return (
      <main className="min-h-screen bg-surface pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto px-6 py-32 text-center"
        >
          <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-10">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
              className="material-symbols-outlined text-secondary text-5xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </motion.span>
          </div>
          <span className="font-accent text-3xl text-secondary block mb-4">Thank you</span>
          <h2 className="font-headline text-4xl md:text-6xl text-on-background italic mb-8">
            Your Reflection Has Been Received
          </h2>
          <p className="font-body text-lg text-on-surface-variant leading-relaxed max-w-md mx-auto mb-12">
            We cherish every perspective shared by our patrons. Your review will be published after a brief curation process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/product/${product.id}`}
              className="px-10 py-4 bg-primary text-white rounded-xl font-label font-bold text-xs uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg"
            >
              Return to Product
            </Link>
            <Link
              href="/shop"
              className="px-10 py-4 border border-secondary text-secondary rounded-xl font-label font-bold text-xs uppercase tracking-[0.2em] hover:bg-secondary hover:text-white transition-all"
            >
              Continue Browsing
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-surface pt-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 lg:py-16">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-outline uppercase mb-12">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <Link href="/shop" className="hover:text-primary transition-colors">Collections</Link>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">{product.title}</Link>
          <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span className="text-secondary font-bold">Write a Review</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left: Product Context Card (sticky) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl shadow-primary/5 border border-outline-variant/10"
            >
              <div className="relative aspect-[4/5]">
                <BoutiqueImage
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                  alt={product.title}
                  src={product.imageUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="font-accent text-xl text-secondary-fixed block mb-1">You are reviewing</span>
                  <h2 className="font-headline text-3xl text-white italic leading-tight">{product.title}</h2>
                  <p className="font-mono text-sm text-white/60 mt-2">${product.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="p-8 bg-surface-container-lowest">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-secondary text-xl">info</span>
                  <h4 className="font-label font-bold text-[10px] uppercase tracking-[0.2em] text-on-surface">Review Guidelines</h4>
                </div>
                <ul className="space-y-3">
                  {[
                    'Be honest and detailed about your experience',
                    'Mention specific products or elements you loved',
                    'Photos help other patrons — share your unboxing!',
                    'Reviews are moderated for quality',
                  ].map((tip, i) => (
                    <li key={i} className="flex gap-3 text-xs text-on-surface-variant leading-relaxed">
                      <span className="material-symbols-outlined text-secondary/40 text-sm mt-0.5 shrink-0">check</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </aside>

          {/* Right: Review Form */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <span className="font-accent text-3xl text-secondary block mb-2">Share with us</span>
              <h1 className="font-headline text-4xl md:text-6xl text-on-background italic leading-[1.1] mb-4">
                Your Reflection
              </h1>
              <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed mb-12">
                Every perspective enriches our community. Take a moment to reflect on your experience with this curated creation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-16">

                {/* Overall Rating */}
                <section>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-6">
                    Overall Experience <span className="text-primary">*</span>
                  </label>
                  <div className="bg-surface-container-low rounded-2xl p-8 md:p-12 border border-outline-variant/10">
                    <div className="flex items-center justify-center gap-3 md:gap-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setOverallRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="group relative"
                        >
                          <motion.span
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            className={`material-symbols-outlined text-5xl md:text-6xl transition-all duration-300 cursor-pointer ${
                              star <= displayRating
                                ? 'text-secondary drop-shadow-[0_2px_8px_rgba(121,89,0,0.3)]'
                                : 'text-outline-variant/30 hover:text-outline-variant/60'
                            }`}
                            style={{
                              fontVariationSettings: star <= displayRating ? "'FILL' 1" : "'FILL' 0",
                            }}
                          >
                            star
                          </motion.span>
                          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[8px] text-outline tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {star}
                          </span>
                        </button>
                      ))}
                    </div>
                    <AnimatePresence>
                      {displayRating > 0 && (
                        <motion.p
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-center mt-8 font-headline text-2xl text-primary italic"
                        >
                          {ratingLabels[displayRating]}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </section>

                {/* Aspect Ratings */}
                <section>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-6">
                    Rate by Aspect
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ASPECTS.map((aspect) => (
                      <div
                        key={aspect.key}
                        className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/10 hover:border-secondary/20 transition-all group"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <span className="material-symbols-outlined text-secondary text-lg group-hover:scale-110 transition-transform">{aspect.icon}</span>
                          <span className="font-label font-bold text-xs uppercase tracking-widest text-on-surface">{aspect.label}</span>
                        </div>
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => handleAspectRating(aspect.key, star)}
                              className="group/star"
                            >
                              <motion.span
                                whileTap={{ scale: 0.8 }}
                                className={`material-symbols-outlined text-xl transition-all cursor-pointer ${
                                  star <= (aspectRatings[aspect.key] || 0) ? 'text-secondary' : 'text-outline-variant/30'
                                }`}
                                style={{
                                  fontVariationSettings: star <= (aspectRatings[aspect.key] || 0) ? "'FILL' 1" : "'FILL' 0",
                                }}
                              >
                                star
                              </motion.span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Review Title & Body */}
                <section className="space-y-8">
                  <div>
                    <label htmlFor="review-title" className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-3">
                      Title Your Reflection
                    </label>
                    <input
                      id="review-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. &quot;A symphony of elegance&quot;"
                      className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-5 font-headline text-xl text-on-background italic placeholder:text-outline-variant/40 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-body" className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-3">
                      Your Experience <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="review-body"
                        rows={6}
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Tell us about your unboxing experience, the quality of the items, and the emotions it evoked..."
                        className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-5 font-body text-base text-on-surface leading-relaxed placeholder:text-outline-variant/40 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all resize-none"
                      />
                      <span className="absolute bottom-4 right-4 font-mono text-[10px] text-outline-variant/50">
                        {body.length}/2000
                      </span>
                    </div>
                  </div>
                </section>

                {/* Photo Upload */}
                <section>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-3">
                    Share Your Moment
                  </label>
                  <p className="text-xs text-on-surface-variant italic mb-6">Upload up to 4 photos of your experience</p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {photos.map((photo, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative group"
                      >
                        <div className="relative aspect-square rounded-lg overflow-hidden border border-outline-variant/10 shadow-sm">
                          <BoutiqueImage fill sizes="25vw" className="object-cover" alt={`Upload ${idx + 1}`} src={photo} />
                        </div>
                        <button
                          type="button"
                          onClick={() => removePhoto(idx)}
                          className="absolute top-2 right-2 w-7 h-7 bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary"
                        >
                          <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                      </motion.div>
                    ))}

                    {photos.length < 4 && (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-square rounded-xl border-2 border-dashed border-outline-variant/30 hover:border-secondary/40 bg-surface-container-low/50 flex flex-col items-center justify-center gap-2 transition-all group cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-3xl text-outline-variant/40 group-hover:text-secondary group-hover:scale-110 transition-all">
                          add_photo_alternate
                        </span>
                        <span className="font-mono text-[8px] text-outline-variant/50 uppercase tracking-widest">
                          Add Photo
                        </span>
                      </button>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </section>

                {/* Would You Recommend */}
                <section>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-6">
                    Would You Recommend This?
                  </label>
                  <div className="flex gap-4">
                    {[
                      { value: true, label: 'Absolutely', icon: 'thumb_up' },
                      { value: false, label: 'Not Quite', icon: 'thumb_down' },
                    ].map((opt) => (
                      <button
                        key={String(opt.value)}
                        type="button"
                        onClick={() => setRecommend(opt.value)}
                        className={`flex-1 py-5 px-6 rounded-xl border-2 font-label font-bold text-xs uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-3 ${
                          recommend === opt.value
                            ? opt.value
                              ? 'border-secondary bg-secondary/10 text-secondary shadow-md shadow-secondary/10'
                              : 'border-primary bg-primary/5 text-primary shadow-md shadow-primary/10'
                            : 'border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/40'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-xl"
                          style={{ fontVariationSettings: recommend === opt.value ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          {opt.icon}
                        </span>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Divider */}
                <div className="flex items-center gap-6">
                  <div className="h-px flex-grow bg-outline-variant/20" />
                  <span className="font-accent text-xl text-secondary">About you</span>
                  <div className="h-px flex-grow bg-outline-variant/20" />
                </div>

                {/* Personal Details */}
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="review-name" className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-3">
                      Your Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="How should we address you?"
                      className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-5 font-body text-base text-on-background placeholder:text-outline-variant/40 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="review-email" className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold block mb-3">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      id="review-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="For verification only — never shared"
                      className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-xl px-6 py-5 font-body text-base text-on-background placeholder:text-outline-variant/40 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/10 transition-all"
                    />
                    <p className="text-[10px] text-outline-variant mt-2 italic flex items-center gap-1">
                      <span className="material-symbols-outlined text-[11px]">lock</span>
                      Your email is kept private and will never be published
                    </p>
                  </div>
                </section>

                {/* Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={overallRating === 0 || body.trim().length < 10 || !name.trim() || !email.trim() || isSubmitting}
                    className="w-full bg-primary text-white py-6 rounded-xl font-label font-bold text-lg tracking-[0.1em] gold-shimmer-hover shadow-2xl transform transition-all active:scale-95 flex items-center justify-center gap-4 group disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-primary"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="material-symbols-outlined"
                        >
                          progress_activity
                        </motion.span>
                        Submitting Your Reflection...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">send</span>
                        Submit Your Reflection
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-outline-variant mt-4 italic">
                    By submitting, you agree to our review guidelines and acknowledge that your review may be edited for clarity.
                  </p>
                </div>
              </form>

            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
