import { Metadata } from 'next';
import AboutClient from './AboutClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Our Story | The Mayfair Atelier | Velvet & Gilt',
  description: 'Discover the artisanal heart of Velvet & Gilt. Born in Mayfair, London, we curate moments of profound connection through bespoke elegance and the timeless art of the concierge.',
  openGraph: {
    title: 'Our Story | Velvet & Gilt',
    description: 'Every gift should be an experience. Explore our journey from a single silk ribbon to a global standard of artisanal gifting.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBNqbHiTl4pI_AeURfZUqsjnGLPu-mMa_yKvWLphXLWftYvofFwaUHuHUD1IdHmy7SN0Dmw1mv4-wUseIl6V6U9Q6IWDtmrjkclTjxaE1glxBN0XwBve2nJdjkyiTQL4IusvIIHSr9aVz9Xj_mPKrxUfvAK3I0A8Sn8aFhwzwnzJ_7Zel4I5n46uwUKoIei9z4AfJ4nMGFiGI5uJIA0ahkOpAmT_QuLA12Hpp_arc0B7yPLQwCq_-KdY3p86KCb22BK5_gA4qybY8Bb'],
  },
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Our Story', item: '/about' },
  ];

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <AboutClient />
    </>
  );
}
