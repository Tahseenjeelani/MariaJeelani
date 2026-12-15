import Link from 'next/link';

export function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M7 47V17h8l13 16 13-16h8v30h-8V29L28 45 15 29v18H7Z" fill="currentColor" />
      <path
        d="M49 17h8v29c0 8-5 13-13 13-5 0-9-2-12-6l6-5c2 2 3 3 6 3 3 0 5-2 5-5V17Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? 'brand-footer' : ''}`}
      aria-label="Maria Jeelani home"
    >
      <Monogram className="brand-mark" />
      <span className="brand-type">
        <span>
          maria jeelani<span className="brand-dot">.</span>
        </span>
        <small>DIGITAL</small>
      </span>
    </Link>
  );
}
