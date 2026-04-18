'use client';
import Image, { ImageProps } from 'next/image';

/**
 * Velvet & Gilt Signature Luxury Placeholder
 * Used for artisanal items that are still undergoing resolution or have missing imagery.
 */
const LUXURY_PLACEHOLDER = "https://images.unsplash.com/photo-1549463595-b0724cf7a23f?auto=format&fit=crop&q=80&w=800";

/**
 * BoutiqueImage
 * 
 * A premium wrapper for next/image that prevents the "empty string passed to src" error
 * and ensures a consistent brand aesthetic across all dynamic catalogue views.
 */
export default function BoutiqueImage({ src, alt, ...props }: ImageProps) {
  // Check if the source is missing or empty
  const isImageMissing = !src || (typeof src === 'string' && src.trim() === "");
  
  // Use our signature placeholder as the safe fallback
  const safeSrc = isImageMissing ? LUXURY_PLACEHOLDER : src;
  
  // Ensure accessibility with a branded fallback alt text
  const safeAlt = alt || "Velvet & Gilt Artisanal Detail";

  return (
    <Image 
      {...props} 
      src={safeSrc} 
      alt={safeAlt}
    />
  );
}
