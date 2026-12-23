import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from '@/components/Breadcrumbs';

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="page-hero" aria-labelledby="page-heading">
      <div className="container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <p className="page-eyebrow">{eyebrow}</p>
        <h1 id="page-heading">{title}</h1>
        {intro && <p className="page-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
