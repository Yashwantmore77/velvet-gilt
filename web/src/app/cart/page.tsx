import { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import CartClient from './CartClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: "Your Shopping Bag | Velvet & Gilt",
  description: "Review your quintessential artisanal selections before the final checkout.",
  robots: { index: false, follow: false }, // Transactional page — no indexing
};

export default function ShoppingCart() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Shop', item: '/shop' },
    { name: 'Shopping Bag', item: '/cart' },
  ];

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <main className="max-w-7xl mx-auto px-8 py-12 lg:py-20">
        <CartClient products={PRODUCTS} />
      </main>
    </>
  );
}
