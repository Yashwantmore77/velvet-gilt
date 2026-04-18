import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchPostById, fetchPosts, fetchProducts } from '@/lib/api';
import { adaptPostToArticle, adaptManyToVelvet } from '@/lib/adapter';
import JournalArticleClient from '../JournalArticleClient';
import SEOSchema from '@/components/ui/SEOSchema';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const id = slug.split('-')[0];
  
  if (!id || isNaN(parseInt(id))) {
    return { title: 'Article Not Found | Velvet & Gilt' };
  }

  try {
    const post = await fetchPostById(id);
    const article = adaptPostToArticle(post);
    
    return {
      title: `${article.title} | Luxury Chronicles | Velvet & Gilt`,
      description: article.excerpt,
      openGraph: {
        title: article.title,
        description: article.excerpt,
        images: [article.image],
        type: 'article',
      },
    };
  } catch (error) {
    return { title: 'Article Not Found | Velvet & Gilt' };
  }
}

export async function generateStaticParams() {
  // Pre-generate paths for the first 10 posts
  const { posts } = await fetchPosts(10);
  return posts.map((post) => ({
    slug: `${post.id}-${post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
  }));
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const id = slug.split('-')[0];

  if (!id || isNaN(parseInt(id))) {
    notFound();
  }

  let post;
  try {
    post = await fetchPostById(id);
  } catch (e) {
    notFound();
  }

  const article = adaptPostToArticle(post);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetandgilt.com';

  // 1. BlogPosting Schema
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.excerpt,
    "image": article.image,
    "datePublished": (function() {
      try {
        const d = new Date(article.date);
        return (d instanceof Date && !isNaN(d.getTime())) ? d.toISOString() : new Date().toISOString();
      } catch {
        return new Date().toISOString();
      }
    })(),
    "author": {
      "@type": "Person",
      "name": article.author,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Velvet & Gilt",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/logo.png`,
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteUrl}/journal/${slug}`,
    }
  };

  // 2. Breadcrumb Items
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Journal', item: '/journal' },
    { name: article.title, item: `/journal/${slug}` },
  ];

  // Fetch related products based on first tag if available
  const tag = post.tags && post.tags.length > 0 ? post.tags[0] : '';
  const productData = await fetchProducts({ 
    search: tag, 
    limit: 4 
  });
  
  // If no products found by tag, just get recent hampers
  let relatedProducts = adaptManyToVelvet(productData.products);
  if (relatedProducts.length === 0) {
    const fallbackData = await fetchProducts({ limit: 3 });
    relatedProducts = adaptManyToVelvet(fallbackData.products);
  }

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} jsonLd={articleJsonLd} />
      <JournalArticleClient 
        article={article} 
        relatedProducts={relatedProducts.slice(0, 3)} 
      />
    </>
  );
}
