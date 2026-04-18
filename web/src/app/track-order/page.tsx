import { Metadata } from 'next';
import TrackOrderClient from './TrackOrderClient';

export const metadata: Metadata = {
  title: "Track Your Order | Velvet & Gilt",
  description: "Follow the journey of your curated selection from our studio to your door.",
  robots: { index: false, follow: false },
};

export default function TrackOrderPage() {
  return <TrackOrderClient />;
}
