import type { Metadata } from "next";
import { Newsreader, Be_Vietnam_Pro, Dancing_Script, DM_Mono, Pinyon_Script, Great_Vibes } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import CartProvider from "@/components/features/CartProvider";
import SEOSchema from "@/components/ui/SEOSchema";
import "./globals.css";
import { Suspense } from "react";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  variable: "--font-be-vietnam-pro",
  weight: ["300", "400", "500", "700"],
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  weight: ["400", "700"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-pinyon-script",
  weight: ["400"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-great-vibes",
  weight: ["400"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://velvetandgilt.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Velvet & Gilt | Bespoke Luxury Hampers & Curated Gifting",
    template: "%s | Velvet & Gilt",
  },
  description: "Bespoke luxury hampers and curated gifting experiences. Build your perfect gift box with premium artisanal items, handcrafted with love. Born in Mayfair, London.",
  keywords: ["luxury hampers", "curated gifts", "bespoke gifting", "premium gift boxes", "artisan hampers", "Mayfair London", "corporate gifts", "gift delivery"],
  authors: [{ name: "Velvet & Gilt" }],
  creator: "Velvet & Gilt",
  publisher: "Velvet & Gilt",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Velvet & Gilt | Bespoke Luxury Hampers & Curated Gifting",
    description: "Bespoke luxury hampers and curated gifting experiences. Build your perfect gift box with premium artisanal items. Born in Mayfair, London.",
    url: siteUrl,
    siteName: "Velvet & Gilt",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoi9o3HetDxYDcamyJHYG-UiWsUY4gLXOKlw-By5VfUDxVs3c8fA9qnI7X3spwEG-vnNolOQZVlN_sD2R8QtghnbZA2txhcLw0fPheCEQIcQmeFiksOqc9ToSD3jEqPr-X__MCEfVTP5DniPE-w9vGLt1EfXJgSloG3YbXdvtDyG3XxfeD7zHEyP-E3heZoW2nDhAm0ndRRVSS3n98yXCNyL2Gz6v-FsQvLS96FCNA9CqfY71IBstNkS6gZZfsSDN9ot3OR2k5hUqJ",
        width: 1200,
        height: 630,
        alt: "Velvet & Gilt - Bespoke Luxury Gift Hampers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvet & Gilt | Bespoke Luxury Hampers & Curated Gifting",
    description: "Bespoke luxury hampers and curated gifting experiences. Born in Mayfair, London.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Velvet & Gilt",
  url: siteUrl,
  description: "Bespoke luxury hampers and curated gifting experiences. Born in Mayfair, London.",
  foundingDate: "2021",
  address: {
    "@type": "PostalAddress",
    addressLocality: "London",
    addressRegion: "Mayfair",
    addressCountry: "GB",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${beVietnamPro.variable} ${dancingScript.variable} ${dmMono.variable} ${pinyonScript.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        <Suspense fallback={<div className="h-20 bg-surface-container-low" />}>
          <Header />
        </Suspense>
        <div className="flex-grow">
          <CartProvider>
            {children}
          </CartProvider>
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
