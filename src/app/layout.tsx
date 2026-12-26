import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { REPO_URL, SITE_URL } from '../lib/site';
import './globals.css';

const TITLE = 'Hesaplı İzin | Yıllık izin planlayıcı';
const DESCRIPTION =
  'Resmî tatilleri, bayramları ve hafta sonlarını birleştirerek hangi günlerde yıllık izin almanız gerektiğini hesaplar. Ücretsiz, açık kaynak ve çevrimdışı çalışır.';

// One family; the width axis separates headings from the dense planner grid.
const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'Hesaplı İzin',
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/manifest.json`,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Hesaplı İzin',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}social-card.png`,
        width: 1200,
        height: 630,
        alt: 'Hesaplı İzin yıl planı ve örnek tatil',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
  appleWebApp: {
    title: 'Hesaplı İzin',
    capable: true,
    statusBarStyle: 'black-translucent',
  },
};

export const viewport: Viewport = {
  themeColor: '#0F2A33',
  width: 'device-width',
  initialScale: 1,
};

// Runs before first paint so a stored dark theme does not flash light.
const themeScript = `try{if(JSON.parse(localStorage.getItem('hesapli-izin-storage')).state.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Hesaplı İzin',
  url: SITE_URL,
  description: DESCRIPTION,
  inLanguage: 'tr',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
  license: `${REPO_URL}/blob/main/LICENSE`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={archivo.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
