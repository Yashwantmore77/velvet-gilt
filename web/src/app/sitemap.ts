import { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/products';
import { JOURNAL_ARTICLES } from '@/data/journal';
import { fetchProducts, fetchPosts } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetandgilt.com';
  
  // Base date for static content (Atelier launch)
  const launchDate = new Date('2024-05-01');

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/build`,
      lastModified: launchDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: launchDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: launchDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/journal`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date('2024-12-01'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/shipping-policy`,
      lastModified: launchDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: launchDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: launchDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: launchDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // 1. Fetch Dynamic Artisanal Products (DummyJSON)
  let apiProductPages: MetadataRoute.Sitemap = [];
  try {
    const { products: apiProducts } = await fetchProducts({ limit: 100 });
    apiProductPages = apiProducts.map((p) => ({
      url: `${baseUrl}/product/${p.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));
  } catch (e) {
    console.error('Sitemap Error: Failed to fetch API products', e);
  }

  // 2. Local Signature Products
  const localProductPages: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: launchDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // 3. Fetch Dynamic Chronicles (Journal Posts)
  let apiJournalPages: MetadataRoute.Sitemap = [];
  try {
    const { posts: apiPosts } = await fetchPosts(50);
    apiJournalPages = apiPosts.map((post) => {
      // Create a slug from the title
      const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return {
        url: `${baseUrl}/journal/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      };
    });
  } catch (e) {
    console.error('Sitemap Error: Failed to fetch API posts', e);
  }

  // 4. Local Editorial Content
  const localJournalPages: MetadataRoute.Sitemap = JOURNAL_ARTICLES.map((article) => ({
    url: `${baseUrl}/journal/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Deduplicate by URL just in case (though IDs should be unique)
  const allPages = [
    ...staticPages, 
    ...localProductPages, 
    ...apiProductPages, 
    ...localJournalPages, 
    ...apiJournalPages
  ];

  const uniquePages = Array.from(
    new Map(allPages.map(page => [page.url, page])).values()
  );

  return uniquePages;
}

