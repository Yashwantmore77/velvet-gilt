import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailClient from './ProductDetailClient';
import { fetchProductById, fetchProducts, fetchQuotes } from '@/lib/api';
import { adaptToVelvet, adaptManyToVelvet } from '@/lib/adapter';
import SEOSchema from '@/components/ui/SEOSchema';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  try {
    const rawProduct = await fetchProductById(id);
    const product = adaptToVelvet(rawProduct);
    
    return {
      title: `${product.title} | Velvet & Gilt`,
      description: product.description,
      openGraph: {
        title: `${product.title} | Velvet & Gilt`,
        description: product.description,
        images: [product.imageUrl],
        type: 'website',
      },
    };
  } catch (error) {
    return {
      title: 'Product Not Found | Velvet & Gilt',
    };
  }
}

export async function generateStaticParams() {
  // Statically generate the first 20 products for SEO and performance
  const data = await fetchProducts({ limit: 20 });
  return data.products.map((p) => ({
    id: p.id.toString(),
  }));
}

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  let rawProduct;
  try {
    rawProduct = await fetchProductById(id);
  } catch (e) {
    notFound();
  }

  const product = adaptToVelvet(rawProduct);

  // Fetch related products from the same category
  const relatedData = await fetchProducts({ 
    category: rawProduct.category, 
    limit: 4 
  });
  
  // Filter out the current product and adapt
  const relatedProducts = adaptManyToVelvet(
    relatedData.products.filter(p => p.id.toString() !== id)
  ).slice(0, 3);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetandgilt.com';

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.longDescription || product.description,
    image: product.imageUrl,
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Velvet & Gilt",
      },
    },
    ...(product.reviews && product.reviews.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1),
        reviewCount: product.reviews.length,
      },
      review: product.reviews.map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.author },
        reviewRating: { "@type": "Rating", ratingValue: r.rating },
        reviewBody: r.comment,
        ...(r.date && { datePublished: r.date }),
      })),
    }),
  };

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Shop', item: '/shop' },
    { name: product.title, item: `/product/${product.id}` },
  ];

  // Fetch community quotes for the community reflections section
  const { quotes } = await fetchQuotes(3);

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} jsonLd={productJsonLd} />
      <ProductDetailClient 
        product={product} 
        relatedProducts={relatedProducts} 
        communityQuotes={quotes}
      />
    </>
  );
}
