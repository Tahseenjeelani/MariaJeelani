'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { backendUrl } from '@/lib/backend';

const STORAGE_KEY = 'jmt-core-visit-recorded';
let inFlight: Promise<boolean> | null = null;
let memoryCounted = false;

function alreadyCounted() {
  if (memoryCounted) return true;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    // The in-memory guard still prevents duplicate SPA requests when storage is blocked.
    return false;
  }
}

function markCounted() {
  memoryCounted = true;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    // Storage can be unavailable in privacy modes; the tab-level guard remains effective.
  }
}

async function recordVisit(): Promise<boolean> {
  if (typeof window === 'undefined' || alreadyCounted()) return true;
  if (inFlight) return inFlight;

  inFlight = (async () => {
    try {
      const response = await fetch(backendUrl('/api/visit'), {
        method: 'POST',
        keepalive: true,
        cache: 'no-store',
      });
      if (!response.ok) return false;
      const result: unknown = await response.json().catch(() => null);
      const accepted =
        response.ok &&
        !!result &&
        typeof result === 'object' &&
        'success' in result &&
        (result as { success?: unknown }).success === true;
      if (!accepted) return false;
      // Only an explicitly accepted backend response marks this tab session as counted.
      markCounted();
      return true;
    } catch {
      return false;
    }
  })().finally(() => {
    inFlight = null;
  });

  return inFlight;
}

export function VisitorTracker() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    if (pathname === '/admin' || pathname.startsWith('/admin/')) return;
    void recordVisit();
  }, [pathname]);

  return null;
}
