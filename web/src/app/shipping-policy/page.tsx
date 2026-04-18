import { Metadata } from 'next';
import ShippingPolicyClient from './ShippingPolicyClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Shipping & Delivery | The Journey of Excellence | Velvet & Gilt',
  description: 'Every gift is treated with reverence. Learn about our Standard, Express, and Same-Day delivery services across the UK and internationally.',
  openGraph: {
    title: 'Shipping & Delivery | Velvet & Gilt',
    description: 'Learn about our Standard, Express, and Same-Day delivery services across the UK and internationally.',
  },
};

export default function ShippingPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Shipping Concierge', item: '/shipping-policy' },
  ];
  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <ShippingPolicyClient />
    </>
  );
}
