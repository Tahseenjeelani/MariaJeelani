# Maria Jeelani Digital

A dark-first, responsive digital solutions website for **Maria Jeelani (MJ)**. Built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion and a lazy-loaded Three.js sculpture experience.

## Run locally

Requirements: Node.js **20.11+** (Node 22 recommended) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The development server binds to `0.0.0.0` so it also works in hosted previews.

```bash
npm run lint
npm run typecheck
npm run test:unit
npm test
npm run build
npm start
```

`npm test` runs Playwright end-to-end tests and starts a separate server on port 3100. On Linux it uses the bundled Chromium binary from `@sparticuz/chromium`; its runtime libraries are extracted to the OS temporary directory. On macOS/Windows, run `npx playwright install chromium` once if a browser is not already installed. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an existing browser binary. The E2E suite covers navigation, theme persistence, portfolio filters, demos, enquiry submission, the local guide, legal/SEO routes, mobile overflow and accessibility.

## Project structure

```text
src/
  app/                    Routes, metadata, API handlers and global styles
  components/             Homepage, demos, enquiry, guide and reusable UI
  lib/                    Typed project content, validation and integration boundaries
public/
  brand/                  Original SVG monogram and outlined wordmark assets
  images/                 Optimized original hero artwork
  icon.svg                Favicon / simplified mobile identity
  og-image.png            Social sharing image
scripts/                  Brand asset generation and browser test setup
tests/                    Unit and Playwright end-to-end tests
```

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real secrets. Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser; all integration credentials remain server-side.

| Variable                | Purpose                                                                                                                                   |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Canonical public URL. Defaults to `https://mariajeelani.com`. Set to the actual domain before deployment.                                 |
| `ENQUIRY_WEBHOOK_URL`   | Optional private endpoint for project enquiries. Receives a JSON POST containing `reference`, `receivedAt`, and validated enquiry fields. |
| `ENQUIRY_WEBHOOK_TOKEN` | Optional bearer token for the enquiry webhook. Server-side only.                                                                          |
| `ENQUIRY_STORAGE_PATH`  | Local JSONL storage path. Defaults to `./data/enquiries.jsonl`, which is ignored by Git. Use a persistent volume on Node hosts.           |
| `AI_CONCIERGE_URL`      | Optional AI integration endpoint. Receives `{ message, history }` and must return `{ reply: string }`.                                    |
| `AI_CONCIERGE_TOKEN`    | Optional bearer token for the AI endpoint. Server-side only.                                                                              |
| `TRUST_PROXY`           | Set to `true` only behind a trusted proxy that supplies the real client IP. Defaults to `false`.                                          |

## Enquiry handling

The enquiry API validates requests with Zod, checks same-origin requests, limits payload size, uses a honeypot and a minimum interaction time, and applies a per-process rate limit. It does not expose a public endpoint to read enquiries. Records are written with restrictive file permissions. Errors are logged without enquiry contents or credentials.

- **No webhook configured:** enquiries are saved locally and the UI explicitly says email notifications are not connected.
- **Webhook configured:** a successful response is acknowledged as forwarded. If the webhook fails, the API falls back to local storage and reports that fallback honestly.
- **Serverless deployments:** local files are ephemeral. Configure a durable webhook or replace the storage adapter with a database before accepting production enquiries.
- **Multiple instances:** the current rate limiter is in-memory per process. Use shared rate limiting (for example Redis) if deploying multiple instances. PostgreSQL is not required for the current site.

## MJ guide / AI integration

The guide is explicitly labelled **Local preview / AI not connected** until `AI_CONCIERGE_URL` is configured. Local replies explain services, process, budgets, timelines and the future logistics division. The API boundary supports a private AI backend later; it is not a pretend AI service. If the backend fails, the UI falls back to the labelled local guide.

## Portfolio integrity

The three project categories are real categories supplied for this website, but detailed project information was not supplied. They are clearly labelled **concept previews / sample data**. The demos are local browser interactions, not production applications. No client names, logos, testimonials, business results or unverified project technologies are claimed. Each reusable case-study page explains the concept, requirements, design, engineering, demo functionality and missing verified information.

Update `src/lib/projects.ts` with verified content when available. Original project screenshots and production integrations can then replace the presentation previews. The communication demo does not claim real-time messaging; the education demo does not claim calling functionality.

## Brand and visual assets

- Original geometric MJ monogram and combined wordmark lockups: `public/brand/`.
- Wordmarks use outlined Manrope glyphs, so they do not depend on installed fonts.
- The favicon and simplified mobile identity are in `public/icon.svg`.
- The optimized hero artwork is original generated art, not a stock photograph. The live Three.js sculpture is lazy-loaded only when **Explore in 3D** is selected; a static fallback is provided for reduced-motion, mobile and unsupported WebGL contexts.
- Run `npm run brand` to regenerate outlined wordmarks and the Open Graph image. The script uses the locally installed fonts and hero artwork; it does not call an external service.

## Deployment

### Vercel

1. Import the GitHub repository and select this branch.
2. Framework preset: **Next.js**. Build command: `npm run build`.
3. Set `NEXT_PUBLIC_SITE_URL` to `https://mariajeelani.com` and configure a durable enquiry webhook.
4. Add optional AI environment variables only when a real integration is ready.
5. Attach the domain and configure DNS in your hosting provider. No DNS credentials are stored in this repository.

### Node.js / Docker / VPS

```bash
npm ci
npm run build
npm start
```

The production server binds to `0.0.0.0:3000`. Set `PORT` if your platform requires another port. Mount persistent storage at `ENQUIRY_STORAGE_PATH` (for example `/var/lib/mj/enquiries.jsonl`) or configure the webhook. Place the process behind HTTPS and a trusted reverse proxy. Do not expose the storage directory publicly.

## SEO, accessibility and performance

- Semantic landmarks and headings, skip link, keyboard navigation, labelled forms and native modal focus handling.
- Dark theme is the default; the light preference is persisted in local storage.
- Reduced-motion preferences disable entrance/continuous animations and the live sculpture.
- Local variable fonts, optimized WebP hero art, lazy-loaded Three.js, and scroll-triggered motion without hiding content from non-JavaScript users.
- Canonical metadata, Open Graph/Twitter image, Organization JSON-LD, sitemap and robots routes.
- Security headers, server-side validation, same-origin checks, request size limits and no hardcoded secrets.

## Outstanding before a public business launch

- Supply verified project screenshots, implementation details, original project stacks and outcomes if they should replace the labelled concepts.
- Supply a verified contact email/phone and social profiles if they should appear in the footer. No contact details or accounts have been invented.
- Configure a durable enquiry delivery channel and, if desired, a real AI backend.
- Confirm final legal wording and privacy/retention requirements for the operating business.
- Connect the domain and hosting account; DNS/hosting credentials were not provided.
- MJ Logistics remains a subtle **Coming Soon** preview, not an operational division.
