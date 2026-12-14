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
      <body className="relative min-h-screen overflow-x-hidden antialiased">
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -top-32 left-1/4 h-[34rem] w-[34rem] rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute top-1/3 -right-24 h-[30rem] w-[30rem] rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-[32rem] w-[32rem] rounded-full bg-indigo-500/18 blur-3xl" />
        </div>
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
