export const site = {
  name: 'Maria Jeelani',
  title: 'Maria Jeelani — Digital Solutions. Real Business Impact.',
  description:
    'Maria Jeelani builds websites, progressive web applications (PWAs), custom business software and business automation that streamline operations and help businesses grow.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://mariajeelani.com').replace(/\/$/, ''),
};

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const forwarded = request.headers.get('x-forwarded-host')?.split(',')[0].trim();
    const host = request.headers.get('host');
    const configured = new URL(site.url).host;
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
