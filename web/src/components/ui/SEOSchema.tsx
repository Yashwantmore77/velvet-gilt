import React from 'react';

interface BreadcrumbItem {
  name: string;
  item: string;
}

interface SEOSchemaProps {
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: object;
}

/**
 * A utility component to inject JSON-LD schema into the head of the page.
 * Strictly for SEO purposes.
 */
export default function SEOSchema({ breadcrumbs, jsonLd }: SEOSchemaProps) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://velvetandgilt.com';

  const breadcrumbJsonLd = breadcrumbs ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.item.startsWith('http') ? crumb.item : `${baseUrl}${crumb.item}`,
    })),
  } : null;

  return (
    <>
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
