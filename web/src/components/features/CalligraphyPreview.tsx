'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CalligraphyPreviewProps {
  onConfirm: (message: string, style: string) => void;
  onCancel: () => void;
  initialMessage?: string;
  initialStyle?: string;
}

const STYLES = [
  { id: 'copperplate', name: 'Parisian Copperplate', font: 'var(--font-pinyon-script)', size: 'text-3xl' },
  { id: 'flourish', name: 'Modern Flourish', font: 'var(--font-great-vibes)', size: 'text-4xl' },
  { id: 'classic', name: 'Classic Serif', font: 'var(--font-newsreader)', size: 'text-2xl' },
];

export default function CalligraphyPreview({ onConfirm, onCancel, initialMessage = '', initialStyle = 'copperplate' }: CalligraphyPreviewProps) {
  const [message, setMessage] = useState(initialMessage);
  const [style, setStyle] = useState(initialStyle);
  const charLimit = 220;

  const activeStyle = STYLES.find(s => s.id === style) || STYLES[0];

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl overflow-hidden shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left: Editor */}
        <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-outline-variant/20 space-y-8">
          <div className="space-y-2">
            <span className="font-accent text-2xl text-secondary">Atelier Service</span>
            <h3 className="font-headline text-3xl text-on-surface italic">The Gift Message</h3>
            <p className="text-on-surface-variant text-sm italic leading-relaxed">
              Every word is hand-penned by our in-house calligrapher on premium 300gsm cream cardstock.
            </p>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold">Select Script Style</label>
            <div className="flex flex-wrap gap-3">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStyle(s.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all border ${
                    style === s.id 
                      ? 'bg-secondary text-white border-secondary shadow-md scale-105' 
                      : 'bg-surface-container border-outline-variant/30 text-on-surface-variant hover:border-secondary/50'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-[10px] uppercase tracking-[0.3em] text-outline font-bold">Your Sentiment</label>
              <span className={`font-mono text-[10px] ${message.length > charLimit * 0.9 ? 'text-error' : 'text-outline'}`}>
                {message.length} / {charLimit}
              </span>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, charLimit))}
              placeholder="May this token of affection bring as much joy as..."
              className="w-full bg-surface-container/50 border border-outline-variant/30 rounded-xl p-6 min-h-[160px] outline-none focus:border-secondary transition-all font-body text-on-surface leading-relaxed placeholder:italic resize-none"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => onConfirm(message, style)}
              disabled={!message.trim()}
              className="flex-1 bg-primary text-white py-4 rounded-xl font-label font-bold tracking-widest text-xs uppercase shadow-lg gold-shimmer disabled:opacity-50 disabled:pointer-events-none"
            >
              Confirm Sentiment
            </button>
            <button 
              onClick={onCancel}
              className="px-8 py-4 border border-outline-variant text-on-surface-variant rounded-xl font-label font-bold tracking-widest text-xs uppercase hover:bg-surface-container transition-all"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Right: Virtual Card Preview */}
        <div className="bg-[#fdfbf6] p-8 lg:p-16 flex items-center justify-center relative overflow-hidden">
          {/* Subtle paper texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')]"></div>
          
          <motion.div 
            layout
            className="w-full aspect-[4/3] bg-white shadow-[0_30px_60px_-12px_rgba(0,0,0,0.12),0_18px_36px_-18px_rgba(0,0,0,0.15)] rounded-sm p-10 md:p-14 border border-stone-100 flex flex-col justify-between relative transform rotate-1"
          >
            {/* Ink effect line */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-secondary/5 to-transparent rounded-bl-full pointer-events-none"></div>

            <div className="flex-grow flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={style + message}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`${activeStyle.font} ${activeStyle.size} text-on-surface/80 leading-relaxed break-words w-full`}
                  style={{ fontFamily: activeStyle.font }}
                >
                  {message || "Your message will appear here..."}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-3 pt-8 border-t border-stone-100/50">
              <div className="w-8 h-px bg-secondary/30"></div>
              <span className="font-accent text-xl text-secondary">Velvet & Gilt</span>
              <div className="w-8 h-px bg-secondary/30"></div>
            </div>
            
            {/* Small 'Handwritten' Seal */}
            <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-[#fdfbf6] border border-stone-200 flex items-center justify-center shadow-md transform rotate-12">
              <span className="material-symbols-outlined text-secondary/30 text-3xl">border_color</span>
            </div>
          </motion.div>

          {/* Decorative accents */}
          <div className="absolute top-10 right-10 flex gap-2">
            {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-secondary/10"></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
