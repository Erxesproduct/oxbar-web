import type { Metadata } from 'next';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { StoreProvider } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import './globals.css';

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description: BRAND.description,
  icons: {
    icon: BRAND.faviconUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <SiteHeader />
          <div className="min-h-[70vh]">{children}</div>
          <SiteFooter />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
