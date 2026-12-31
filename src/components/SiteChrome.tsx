'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Concierge } from '@/components/Concierge';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { VisitorTracker } from '@/components/VisitorTracker';

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin) return <>{children}</>;

  return (
    <>
      <VisitorTracker />
      <Header />
      {children}
      <Footer />
      <Concierge />
    </>
  );
}
