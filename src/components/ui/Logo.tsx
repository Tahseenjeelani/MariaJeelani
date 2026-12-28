import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';

export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <Image
      className={`brand-mark ${className}`}
      src={site.logoMark}
      alt=""
      width={512}
      height={512}
      sizes="64px"
      aria-hidden="true"
    />
  );
}

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? 'brand-footer' : ''}`}
      aria-label={`${site.name} home`}
    >
      <Image
        className="brand-logo"
        src={site.logo}
        alt={site.logoAlt}
        width={999}
        height={423}
        sizes={footer ? '190px' : '(max-width: 767px) 110px, 124px'}
        priority={!footer}
      />
    </Link>
  );
}
