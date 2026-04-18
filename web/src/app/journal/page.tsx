import { Metadata } from 'next';
import JournalClient from './JournalClient';
import { fetchPosts } from '@/lib/api';
import { adaptManyPostsToArticles } from '@/lib/adapter';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'The Journal | Stories of Craft & Curated Living | Velvet & Gilt',
  description: 'Chronicles from the heart of our Mayfair studio. Exploring the intersection of tradition and contemporary gifting, from artisanal craft to the art of curated living.',
};

export default async function JournalPage() {
  const { posts } = await fetchPosts(10);
  const articles = adaptManyPostsToArticles(posts);

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Journal', item: '/journal' },
  ];

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <JournalClient articles={articles} />
    </>
  );
}
