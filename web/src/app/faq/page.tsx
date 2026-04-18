import { Metadata } from 'next';
import FAQClient from './FAQClient';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: 'Concierge Support | Your Questions, Answered | Velvet & Gilt',
  description: 'Find answers to common questions about our curated collections, bespoke gifting, logistics, and policies. Our concierge team is at your service.',
  openGraph: {
    title: 'Frequently Asked Questions | Velvet & Gilt',
    description: 'Find answers about our curated collections, bespoke gifting, logistics, and policies.',
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does shipping take within the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our signature hampers are prepared with the utmost care. Standard shipping typically takes 3-5 business days, while our Express Concierge delivery guarantees next-day arrival for orders placed before 1 PM GMT.",
      },
    },
    {
      "@type": "Question",
      name: "Can I track my gift in real-time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, once your order departs our atelier, you will receive a tracking link via email and SMS. You can monitor the journey of your gift from our door to theirs.",
      },
    },
    {
      "@type": "Question",
      name: "Can I swap items in a pre-curated collection?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "To maintain the aesthetic integrity of our collections, we don't offer swaps on pre-curated hampers. However, our 'Bespoke' service allows you to build a gift from scratch with your chosen products.",
      },
    },
    {
      "@type": "Question",
      name: "Is handwritten calligraphy available for notes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Every Velvet & Gilt gift includes an optional handwritten note, penned by our in-house calligrapher on premium 300gsm cardstock.",
      },
    },
    {
      "@type": "Question",
      name: "What is your return policy for perishable items?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Due to the delicate nature of our food and floral collections, we cannot accept returns on perishable items. If your gift arrives in less than perfect condition, please contact us within 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer volume discounts for bulk orders?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we offer bespoke pricing structures for orders exceeding 20 hampers. Please contact our corporate concierge team for a custom quote.",
      },
    },
  ],
};

export default function FAQPage() {
  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Concierge FAQ', item: '/faq' },
  ];

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FAQClient />
    </>
  );
}
