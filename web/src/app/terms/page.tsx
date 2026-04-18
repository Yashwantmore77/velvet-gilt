import { Metadata } from 'next';
import TermsClient from './TermsClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Legal Etiquette | Velvet & Gilt',
  description: 'By engaging with our concierge services and curated collection, you enter into a partnership of mutual respect and excellence. Read our full terms of service.',
  openGraph: {
    title: 'Terms & Conditions | Velvet & Gilt',
    description: 'Read our full terms of service for luxury gift hamper orders, personalization, and delivery.',
  },
};

export default function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Terms & Conditions', item: '/terms' },
  ];

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <TermsClient />
    </>
  );
}
