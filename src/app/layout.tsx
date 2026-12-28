import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Concierge } from '@/components/Concierge';
import { canonical, site, socialImages } from '@/lib/site';

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    site.name,
    site.shortName,
    'business and technology solutions',
    'website development',
    'progressive web applications',
    'custom business software',
    'business process automation',
  ],
  alternates: canonical('/'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    ...(site.url ? { url: '/' } : {}),
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: socialImages(`${site.name} — Digital solutions. Real business impact.`),
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: site.url ? [site.ogImage] : undefined,
  },
  icons: { icon: '/icon.png', shortcut: '/icon.png', apple: '/apple-touch-icon.png' },
  manifest: '/site.webmanifest',
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: site.themeColor,
};

// Read the new key first; the old key is only a one-time preference migration.
const themeScript = `try{var t=localStorage.getItem('jmt-theme')||localStorage.getItem('mj-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
          <Concierge />
        </ThemeProvider>
      </body>
    </html>
  );
}
