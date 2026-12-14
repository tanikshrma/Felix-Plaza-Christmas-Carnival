import type { Metadata, Viewport } from 'next';
import './globals.css';
import MetaPixel from '@/components/MetaPixel';

function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    'https://felixplaza.in';
  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return 'https://felixplaza.in';
  }
}

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    'Felix Plaza Christmas Carnival 2026 | Gurugram’s Favourite Christmas Shopping Spot',
  description:
    'Reserve your complimentary entry pass for Felix Plaza Christmas Carnival on 24–27 December 2026, 12:00 PM – 10:00 PM IST at Sector 82A, Gurugram.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Felix Plaza Christmas Carnival',
    'Christmas Carnival Gurugram 2026',
    'Sector 82A Gurugram Christmas Event',
    'Gurugram Christmas Shopping',
    'Complimentary Entry Pass Christmas Carnival',
  ],
  openGraph: {
    title: 'Felix Plaza Christmas Carnival 2026 | Complimentary Entry Pass',
    description:
      'Join us on 24–27 December 2026 (12:00 PM – 10:00 PM IST) at Felix Plaza, Sector 82A, Gurugram for festive shopping, food, fun rides, and family activities.',
    url: '/',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Felix Plaza Christmas Carnival',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Felix Plaza Christmas Carnival 2026 — Sector 82A, Gurugram',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Felix Plaza Christmas Carnival 2026',
    description:
      'Reserve your complimentary entry pass for 24–27 December 2026 (12:00 PM – 10:00 PM IST) at Felix Plaza, Sector 82A, Gurugram.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#790709',
  width: 'device-width',
  initialScale: 1,
};

const EVENT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Felix Plaza Christmas Carnival',
  description:
    'Gurugram’s favourite Christmas shopping spot featuring local stalls, festive treats, home decor, apparel, footwear, fun rides, and family activities.',
  startDate: '2026-12-24T12:00:00+05:30',
  endDate: '2026-12-27T22:00:00+05:30',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  isAccessibleForFree: true,
  image: [`${SITE_URL}/og-image.jpg`],
  url: SITE_URL,
  location: {
    '@type': 'Place',
    name: 'Felix Plaza',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector 82A',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
  },
  organizer: {
    '@type': 'Organization',
    name: 'Felix Plaza',
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=JetBrains+Mono:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT_JSON_LD) }}
        />
      </head>
      <body
        className="knit-red-canvas min-h-screen antialiased selection:bg-[#D8B36A] selection:text-[#590609]"
        suppressHydrationWarning
      >
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
