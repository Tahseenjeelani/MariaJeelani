# JMT Core

A dark-first, responsive corporate website for **JMT Core**, a multidisciplinary business and
technology solutions company. Built with Next.js App Router, React, TypeScript, Tailwind CSS,
Framer Motion and a lazy-loaded Three.js artwork experience.

The site presents currently available digital services separately from future logistics,
supply-chain, business-administration and operational-management capabilities. Portfolio entries
are explicitly labelled concept previews with fictional sample data; no clients, testimonials,
certifications, office locations or business results are invented.

## Run locally

Requirements: Node.js **20.11+** (Node 22 recommended) and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The development server binds to `0.0.0.0` so it also works in hosted
previews.

```bash
npm run lint
npm run typecheck
npm run test:unit
npm test
npm run build
npm start
```

`npm test` runs Playwright end-to-end tests and starts a separate server on port 3100. On Linux it
uses the bundled Chromium binary from `@sparticuz/chromium`; its runtime libraries are extracted to
the OS temporary directory. On macOS/Windows, run `npx playwright install chromium` once if a
browser is not already installed. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an existing browser
binary. The E2E suite covers navigation, theme persistence, portfolio filters, demos, enquiry
submission, the local guide, legal/SEO routes, mobile overflow and accessibility.

## Project structure

```text
src/
  app/                    Routes, metadata, API handlers and global styles
  components/             Homepage, demos, enquiry, guide and reusable UI
  lib/                    Typed content, branding configuration and integration boundaries
public/
  brand/                  Optimized JMT Core transparent lockup and standalone mark
  images/                 Original artwork used by the optional 3D experience
  icon.png                Favicon
  apple-touch-icon.png    Application icon
  og-image.png            Social sharing image
  site.webmanifest        Application identity and icons
assets/brand/             Authoritative transparent source used by the brand generator
scripts/                  Brand asset generation and browser test setup
tests/                    Unit and Playwright end-to-end tests
```

## Branding configuration

`src/lib/site.ts` is the single source of truth for the company name, short name, description,
logo assets, brand colors, social image and optional contact/social fields. Unknown contact details
and social profiles are intentionally `null` or empty. Pages use this configuration for visible
branding and metadata where appropriate.

The supplied PNG is the authoritative logo. `scripts/generate-brand.mjs` uses it to create cropped
transparent PNG and WebP lockups, a standalone mark, favicon/apple icons and the Open Graph image.
It does not approximate the logo with an inaccurate SVG. Run:

```bash
npm run brand
```

The generator reads `assets/brand/jmt-core-logo-original.png`; keep that source file when updating
the brand assets. The logo is flattened raster artwork, so its rings and globe cannot be separated
and animated independently without damaging the supplied geometry. The site therefore keeps the
navigation and hero lockup static, respects reduced motion, and preserves the separate optional
Three.js artwork interaction rather than rotating a distorted approximation.

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real secrets. Only variables prefixed with
`NEXT_PUBLIC_` are exposed to the browser; all integration credentials remain server-side.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Verified canonical public URL. Leave blank until a production domain is supplied. Canonical links and sitemap URLs are omitted when it is blank. |
| `ENQUIRY_WEBHOOK_URL` | Optional private endpoint for project enquiries. Receives a JSON POST containing `reference`, `receivedAt`, and validated enquiry fields. |
| `ENQUIRY_WEBHOOK_TOKEN` | Optional bearer token for the enquiry webhook. Server-side only. |
| `ENQUIRY_STORAGE_PATH` | Local JSONL storage path. Defaults to `./data/enquiries.jsonl`, which is ignored by Git. Use a persistent volume on Node hosts. |
| `AI_CONCIERGE_URL` | Optional AI integration endpoint. Receives `{ message, history }` and must return `{ reply: string }`. |
| `AI_CONCIERGE_TOKEN` | Optional bearer token for the AI endpoint. Server-side only. |
| `TRUST_PROXY` | Set to `true` only behind a trusted proxy that supplies the real client IP. Defaults to `false`. |

The Playwright configuration uses `http://127.0.0.1:3100` only as its local test origin so sitemap
and robots behavior can be tested without inventing a production domain.

## Enquiry handling

The enquiry API validates requests with Zod, checks same-origin requests, limits payload size, uses
a honeypot and a minimum interaction time, and applies a per-process rate limit. It does not expose
a public endpoint to read enquiries. Records are written with restrictive file permissions. Errors
are logged without enquiry contents or credentials. References use the JMT prefix.

- **No webhook configured:** enquiries are saved locally and the UI explicitly says email
  notifications are not connected.
- **Webhook configured:** a successful response is acknowledged as forwarded. If the webhook fails,
  the API falls back to local storage and reports that fallback honestly.
- **Serverless deployments:** local files are ephemeral. Configure a durable webhook or replace the
  storage adapter with a database before accepting production enquiries.
- **Multiple instances:** the current rate limiter is in-memory per process. Use shared rate
  limiting (for example Redis) if deploying multiple instances. PostgreSQL is not required for the
  current site.

## JMT Core guide / AI integration

The guide is explicitly labelled **Local preview / AI not connected** until
`AI_CONCIERGE_URL` is configured. Local replies explain services, process, budgets, timelines and
future business expansion. The API boundary supports a private AI backend later; it is not a
pretend AI service. If the backend fails, the UI falls back to the labelled local guide.

## Portfolio integrity

The three project categories are categories supplied for this website, but detailed project
information was not supplied. They are clearly labelled **concept previews / sample data**. The
demos are local browser interactions, not production applications. No client names, logos,
testimonials, business results or unverified project technologies are claimed. Each reusable
case-study page explains the concept, requirements, design, engineering, demo functionality and
missing verified information.

Update `src/lib/projects.ts` with verified content when available. Original project screenshots and
production integrations can then replace the presentation previews. The communication demo does
not claim real-time messaging; the education demo does not claim calling functionality.

## Runtime and browser diagnostics

The reported `options.factory` / `undefined.call` stack is a Webpack client-chunk loading failure,
not a `ProjectCard` rendering error by itself. This repository keeps the client boundary explicit,
avoids circular project imports, pins Next.js/React versions, and lazy-loads Three.js only after the
3D control is selected. The production build and bundled Chromium checks exercise the homepage and
project demos.

If the error occurs only in a local Chrome installation, use this precise diagnostic procedure:

1. Stop all Next.js development servers and remove `.next`, then run `npm ci && npm run dev`.
2. In Chrome DevTools, open **Application → Service Workers** and unregister any entry for the local
   origin. Open **Application → Storage → Clear site data** and hard-reload. Brave and Chrome can
   have different extension, cache and service-worker state for the same origin.
3. Check **Network → Disable cache**, then inspect failed `/_next/static/chunks/*.js` requests and
   the browser console before reloading. A missing or stale chunk can produce this stack even when
   the server compilation succeeds.
4. Compare a hard navigation with client-side navigation and test both `npm run dev` and
   `npm run build && npm start`. Record the Next.js, React and browser versions.
5. If it persists, temporarily disable Chrome extensions in an incognito profile and compare with
   Brave. Do not treat a browser switch as the application fix.

No service worker is registered by this application. Actual Chrome, Brave, Edge and Firefox
verification must be performed on the user's installed browsers; the sandbox Chromium result is not
a claim about those products.

## Deployment

### Vercel

1. Import the GitHub repository and select the current branch.
2. Framework preset: **Next.js**. Build command: `npm run build`.
3. Set `NEXT_PUBLIC_SITE_URL` to the verified public domain and configure a durable enquiry webhook.
4. Add optional AI environment variables only when a real integration is ready.
5. Attach the domain and configure DNS in your hosting provider. No DNS credentials are stored in
   this repository.

### Node.js / Docker / VPS

```bash
npm ci
npm run build
npm start
```

The production server binds to `0.0.0.0:3000`. Set `PORT` if your platform requires another port.
Mount persistent storage at `ENQUIRY_STORAGE_PATH` (for example `/var/lib/jmt/enquiries.jsonl`) or
configure the webhook. Place the process behind HTTPS and a trusted reverse proxy. Do not expose
the storage directory publicly.

## SEO, accessibility and performance

- Semantic landmarks and headings, skip link, keyboard navigation, labelled forms and native modal
  focus handling.
- Dark theme is the default; the light preference is persisted in local storage under `jmt-theme`.
- Reduced-motion preferences disable entrance/continuous animations and the live sculpture.
- Local variable fonts, optimized WebP/PNG brand assets, Next.js Image optimization, lazy-loaded
  Three.js, and scroll-triggered motion without hiding content from non-JavaScript users.
- Unique page metadata, Open Graph/Twitter image, Organization JSON-LD, sitemap and robots routes.
  Absolute canonical/sitemap URLs require a verified `NEXT_PUBLIC_SITE_URL`.
- Security headers, server-side validation, same-origin checks, request size limits and no
  hardcoded secrets.

## Outstanding before a public business launch

- Supply a verified production domain for canonical URLs, sitemap and robots output.
- Supply verified contact email/phone and social profiles if they should appear in the footer. No
  contact details or accounts have been invented.
- Configure a durable enquiry delivery channel and, if desired, a real AI backend.
- Confirm final legal wording and privacy/retention requirements for the operating business.
- Connect the domain and hosting account; DNS/hosting credentials were not provided.
- Verify Chrome, Brave, Edge and Firefox on the target devices, including development and production
  modes.
- Logistics Technology, Supply Chain Solutions, Business Administration Solutions and Operational
  Management Systems remain **Coming Soon**, not operational divisions.
