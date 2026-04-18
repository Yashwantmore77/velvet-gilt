import { DummyProduct, DummyProductReview, DummyPost } from './api';
import { Product } from '../data/products'; // Assuming we use and export this interface
import { JournalArticle } from '../data/journal';

// Hardcoded Dictionary Map for DummyJSON categories to Velvet & Gilt categories
const CATEGORY_MAP: Record<string, Product['category']> = {
  // Collections & Sets
  'groceries': 'hamper',
  'furniture': 'hamper',
  'home-decoration': 'hamper',
  
  // Standalone Premium Items
  'beauty': 'item',
  'fragrances': 'item',
  'skin-care': 'item',
  'laptops': 'item',
  'smartphones': 'item',
  'mens-watches': 'item',
  'womens-watches': 'item',
  'mens-shoes': 'item',
  'womens-shoes': 'item',
  
  // Smaller Add-ons
  'tops': 'build-item',
  'womens-dresses': 'build-item',
  'womens-bags': 'build-item',
  'womens-jewellery': 'build-item',
  'sunglasses': 'build-item',
  'automotive': 'build-item',
  'motorcycle': 'build-item',
  'lighting': 'build-item',
};

// Artisanal content generators for the unboxing experience
const LUXURY_CONTENTS_POOL = [
  { name: 'Satin Bow & Tissue', description: 'Hand-tied midnight satin ribbon over embossed tissue paper.', icon: 'card_giftcard' },
  { name: 'Calligraphy Card', description: 'A personalized note written in gold-leaf calligraphy.', icon: 'draw' },
  { name: 'Signature Wax Seal', description: 'Our emblematic V&G wax seal securing the envelope.', icon: 'history_edu' },
];

export const EDITORIAL_IMAGES = [
  'https://images.unsplash.com/photo-1544411047-c49158422e3b?auto=format&fit=crop&q=80&w=1200', // Ribbon/Craft
  'https://images.unsplash.com/photo-1603513492128-ba7bc9b3e143?auto=format&fit=crop&q=80&w=1200', // Scent/Botany
  'https://images.unsplash.com/photo-1512418490979-917959338e74?auto=format&fit=crop&q=80&w=1200', // Paper/Calligraphy
  'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200', // Seasonal/Winter
  'https://images.unsplash.com/photo-1506806732259-39c2d4a32127?auto=format&fit=crop&q=80&w=1200', // Mayfair/Architecture
  'https://images.unsplash.com/photo-1620987278429-ca17826dbb8c?auto=format&fit=crop&q=80&w=1200', // Ink/Pen
  'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&q=80&w=1200', // Tea/Gourmet
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200', // Studio/Meeting
];

/**
 * Transforms a generic API product into a Velvet & Gilt artisanal record.
 * SINGLE SOURCE OF TRUTH for branding rules.
 */
export function adaptToVelvet(raw: any): Product {
  // 1. Check if it's already a native Velvet Product from our new backend
  if (raw.imageUrl && !raw.thumbnail) {
    // Ensure 'id' exists (mapping from slug or _id if necessary)
    return {
      ...raw,
      id: raw.id || raw.slug || raw._id?.toString()
    } as Product;
  }

  // 2. Otherwise, treat as DummyProduct and adapt
  const dummy = raw as DummyProduct;
  
  // Determine premium category
  const mappedCategory = CATEGORY_MAP[dummy.category] || 'item';
  
  // Determine if it gets a badge (e.g. if high rating or high discount)
  let badge: string | undefined;
  if (dummy.rating && dummy.rating >= 4.8) {
    badge = 'Concierge Choice';
  } else if (dummy.discountPercentage && dummy.discountPercentage > 15) {
    badge = 'Limited Allocation';
  }

  // Enrich description for the luxury brand feel
  const longDescription = `An exquisite selection curated for our most discerning clientele. ${dummy.description} Expected to exceed standards, featuring the signature hallmark of ${dummy.brand || 'our private artisans'}. Hand-selected and inspected before discrete delivery.`;

  // Determine luxury tags
  const tags = (dummy.tags || []).map((tag: string) => tag.toUpperCase());
  if (mappedCategory === 'hamper') tags.push('CURATED COLLECTION');
  if (dummy.price > 100) tags.push('PREMIUM');

  // Map reviews
  const reviews = dummy.reviews?.map((r: DummyProductReview) => ({
    author: r.reviewerName,
    rating: r.rating,
    comment: r.comment,
    date: new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  }));

  // Only assign contents if it's a hamper, to showcase unboxing
  let contents: Product['contents'];
  if (mappedCategory === 'hamper') {
    contents = [...LUXURY_CONTENTS_POOL];
    
    // Add 1-2 items derived from tags for variety
    const secondaryTags = dummy.tags.slice(0, 2);
    secondaryTags.forEach((tag: string) => {
      contents?.push({
        name: `The ${tag.charAt(0).toUpperCase() + tag.slice(1)} Component`,
        description: `A hand-selected ${tag} essence, essential to this curation.`,
        icon: 'auto_awesome'
      });
    });

    // Final main selection
    contents.push({ 
      name: dummy.title, 
      description: 'The definitive centerpiece of this artisanal selection.', 
      icon: 'star' 
    });
  }

  return {
    id: dummy.id.toString(), // Convert number ID to string
    title: dummy.title,
    description: dummy.description,
    longDescription,
    price: dummy.price,
    imageUrl: dummy.thumbnail,
    gallery: dummy.images && dummy.images.length > 0 ? dummy.images : [dummy.thumbnail],
    tags,
    badge,
    category: mappedCategory,
    contents,
    reviews
  };
}

/**
 * Convenience function to adapt a list of raw products.
 */
export function adaptManyToVelvet(rawItems: any[]): Product[] {
  return rawItems.map(adaptToVelvet);
}

/**
 * Transforms a DummyJSON post into a Velvet & Gilt luxury chronicle.
 */
export function adaptPostToArticle(post: DummyPost): JournalArticle {
  const categories = ['The Craft', 'Sensory', 'Seasonal', 'Maison Study'];
  const authors = ['Elena Rossi', 'James Montague', 'Sienna Bloom', 'Arthur Gilt'];
  
  // Use post ID to consistently pick from pools
  const category = categories[post.id % categories.length];
  const author = authors[post.userId % authors.length] || authors[0];
  const image = EDITORIAL_IMAGES[post.id % EDITORIAL_IMAGES.length];
  
  // Create a structured but seemingly dynamic date
  const dateObj = new Date(2024, 10, 15 - (post.id % 30));
  const date = dateObj.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return {
    slug: `${post.id}-${post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
    title: post.title,
    excerpt: post.body.substring(0, 150) + '...',
    content: post.body,
    author,
    date,
    category,
    image,
    relatedProductIds: post.tags.slice(0, 2)
  };
}

/**
 * Convenience function to adapt a list of DummyJSON posts.
 */
export function adaptManyPostsToArticles(posts: DummyPost[]): JournalArticle[] {
  return posts.map(adaptPostToArticle);
}
