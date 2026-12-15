import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <div className="container">
        <span className="eyebrow">404 / A LITTLE OFF THE MAP</span>
        <h1>
          Even good ideas
          <br />
          take a wrong turn<span>.</span>
        </h1>
        <p>This page doesn’t exist, but there’s plenty to explore.</p>
        <Link href="/" className="button button-primary">
          <ArrowLeft size={18} /> Back to home
        </Link>
      </div>
    </main>
  );
}
