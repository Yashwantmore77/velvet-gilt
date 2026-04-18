import { Metadata } from 'next';
import { PRODUCTS } from '../../data/products';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: "Secure Checkout | Velvet & Gilt",
  description: "Complete your secure purchase and prepare your luxury gift for white-glove delivery.",
  robots: { index: false, follow: false },
};

export default function SecureCheckout() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-12">
      <CheckoutClient products={PRODUCTS} />
    </main>
  );
}
