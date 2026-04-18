import { Metadata } from 'next';
import PrivacyPolicyClient from './PrivacyPolicyClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Privacy Policy | Commitment to Trust | Velvet & Gilt',
  description: 'Your privacy is as delicate and valuable as our curated gifts. Learn how we protect your personal identifiers and handle your status with discretion.',
  openGraph: {
    title: 'Privacy Policy | Velvet & Gilt',
    description: 'Learn how we protect your personal data and handle your information with the utmost discretion.',
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Privacy Policy', item: '/privacy-policy' },
  ];

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <PrivacyPolicyClient />
    </>
  );
}
