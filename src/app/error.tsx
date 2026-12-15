'use client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className="not-found">
      <div className="container">
        <span className="eyebrow">SOMETHING DIDN’T GO TO PLAN</span>
        <h1>
          Let’s try that again<span>.</span>
        </h1>
        <p>An unexpected error occurred. Please reload or try again.</p>
        <button type="button" className="button button-primary" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
