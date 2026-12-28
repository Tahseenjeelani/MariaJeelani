function normalizeSiteUrl(value: string | undefined): string {
  if (!value?.trim()) return '';
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    return url.toString().replace(/\/$/, '');
  } catch {
    return '';
  }
}

/**
 * Single source of truth for the public identity. Contact details, social links
 * and the production URL remain null/empty until verified values are supplied.
 */
export const siteConfig = {
  name: 'JMT Core',
  shortName: 'JMT',
  title: 'JMT Core — Digital Solutions. Real Business Impact.',
  description:
    'JMT Core is a multidisciplinary business and technology solutions company building websites, progressive web applications, custom software and workflow automation.',
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  logo: '/brand/jmt-core-logo.webp',
  logoPng: '/brand/jmt-core-logo.png',
  logoMark: '/brand/jmt-core-mark.webp',
  logoMarkPng: '/brand/jmt-core-mark.png',
  logoAlt: 'JMT Core — Innovate. Solve. Grow.',
  ogImage: '/og-image.png',
  themeColor: '#08090d',
  colors: {
    background: '#08090d',
    surface: '#0e0f15',
    text: '#f4f3f7',
    accent: '#82c7ff',
    accentRgb: '130, 199, 255',
  },
  contact: { email: null, phone: null, address: null },
  socials: [],
} as const;

// Keep the existing import name while making the centralized configuration explicit.
export const site = siteConfig;

export function absoluteUrl(path = ''): string {
  if (!site.url) return path || '/';
  return new URL(path || '/', `${site.url}/`).toString().replace(/\/$/, '');
}

/** Canonical links are emitted only when a valid public origin is configured. */
export function canonical(path: string): { canonical: string } | undefined {
  return site.url ? { canonical: path } : undefined;
}

/** Relative social images need a metadataBase; omit them until one is configured. */
export function socialImages(alt: string) {
  if (!site.url) return undefined;
  return [{ url: site.ogImage, width: 1200, height: 630, alt }];
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0].trim();
    const host = request.headers.get('host');
    const configured = site.url ? new URL(site.url).host : null;
    if (process.env.NODE_ENV !== 'production' && originHost.endsWith('.e2b.app')) return true;
    return (
      originHost === host ||
      originHost === forwarded ||
      originHost === configured ||
      originHost === new URL(request.url).host
    );
  } catch {
    return false;
  }
}
