export function backendUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '');
  if (!base) throw new Error('The backend URL is not configured.');

  try {
    const url = new URL(`${base}${path}`);
    if (
      (url.protocol !== 'https:' && url.protocol !== 'http:') ||
      url.username ||
      url.password
    ) {
      throw new Error('Invalid backend URL');
    }
    return url.toString();
  } catch {
    throw new Error('The backend URL is not configured correctly.');
  }
}
