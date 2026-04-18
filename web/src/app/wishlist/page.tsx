import { Metadata } from 'next';
import WishlistClient from './WishlistClient';

export const metadata: Metadata = {
  title: "Your Curated Wishlist | Velvet & Gilt",
  description: "A selection of your most desired treasures, curated for future celebrations.",
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return <WishlistClient />;
}
