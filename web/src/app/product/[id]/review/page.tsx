import { Metadata } from 'next';
import { getProductById, PRODUCTS } from '../../../../data/products';
import { notFound } from 'next/navigation';
import ReviewSubmitClient from './ReviewSubmitClient';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  return {
    title: `Write a Review — ${product?.title || 'Product'} | Velvet & Gilt`,
    description: `Share your experience with ${product?.title}. Your reflection helps our community discover the art of curated gifting.`,
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ReviewSubmitClient product={product} />;
}
