import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetandgilt.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/account/',
          '/cart',
          '/checkout',
          '/build',
          '/login',
          '/signup',
          '/forgot-password',
          '/reset-password',
          '/order-confirmed',
          '/wishlist',
          '/track-order',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
