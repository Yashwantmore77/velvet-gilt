import { Metadata } from 'next';
import ReviewsClient from './ReviewsClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'The Wall of Love | Stories of Delight | Velvet & Gilt',
  description: 'Every curated box is a chapter in a story of connection. Explore our Wall of Love and see why we have a 4.9/5 satisfaction rating from our gilded community.',
  openGraph: {
    title: 'Customer Reviews | Velvet & Gilt',
    description: '4.9/5 satisfaction rating. Read what our gilded community says about our curated gift hampers.',
  },
};

export default function ReviewsPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Wall of Love', item: '/reviews' },
  ];
  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <ReviewsClient />
    </>
  );
}
