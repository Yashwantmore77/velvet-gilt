import { Metadata } from 'next';
import RefundPolicyClient from './RefundPolicyClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Returns & Refunds | Refined Care | Velvet & Gilt',
  description: 'Should your experience be anything less than exquisite, we are here to ensure your satisfaction. Learn about our return conditions for perishables and non-perishables.',
  openGraph: {
    title: 'Returns & Refunds | Velvet & Gilt',
    description: 'Learn about our return conditions for perishable and non-perishable luxury gift items.',
  },
};

export default function RefundPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Assurance & Refunds', item: '/refund-policy' },
  ];
  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <RefundPolicyClient />
    </>
  );
}
