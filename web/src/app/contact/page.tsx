import { Metadata } from 'next';
import ContactClient from './ContactClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Contact Us | Velvet & Gilt',
  description:
    'Speak with our gift concierge team. Whether it\'s a bespoke hamper, a corporate order, or a general enquiry — we respond within 4 hours.',
  openGraph: {
    title: 'Contact Our Concierge | Velvet & Gilt',
    description: 'Speak with our gift concierge team. We respond within 4 hours.',
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Contact Our Concierge', item: '/contact' },
  ];
  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <ContactClient />
    </>
  );
}
