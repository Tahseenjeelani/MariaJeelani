# JMT Core

A permanent-dark, responsive corporate website for **JMT Core**, built with Next.js, React,
TypeScript, Tailwind CSS and Framer Motion. The site presents current digital services separately
from future logistics, supply-chain, business-administration and operational-management capabilities.
Portfolio entries are labelled concept previews with fictional sample data; no clients, testimonials,
certifications, locations or business results are invented.

## Architecture

- **Frontend:** the existing Next.js App Router application in `src/`.
- **Backend:** a separate Node.js/Express service in `backend/`, deployed to Render.
- **Identity and data:** Firebase Authentication for the administrator and Firebase Firestore for
  contact submissions and aggregate visit statistics.
- **Private data path:** browser → Render Express → Firebase Admin SDK → Firestore. The frontend never
  imports the Firebase Admin SDK and never accesses Firestore directly.

The current Next.js application uses server rendering and has a Concierge API route. It is **not** a
static export. A static-only Firebase Hosting site cannot run this application without a separate
static-export migration. The Firebase configuration in this repository therefore deploys Firestore
rules and indexes only; it does not declare an incompatible Hosting public directory.

## Run locally

Requirements: Node.js **20.11+** (Node 22 recommended) and npm.

```bash
# Frontend
npm ci
cp .env.example .env.local

# Separate Render-style backend
npm ci --prefix backend
cp backend/.env.example backend/.env
```

Configure the environment values described below, then start both processes in separate terminals:

```bash
npm run dev                 # Next.js on 0.0.0.0:3000
npm start --prefix backend  # Express on 0.0.0.0:5000 by default
```

Set `NEXT_PUBLIC_API_URL` to the backend origin, for example `http://localhost:5000` during local
development. Do not append `/api/contact` to that variable. The backend listens on `process.env.PORT`
and binds to `0.0.0.0`.

## Project structure

```text
src/
  app/admin/              Private admin route and scoped dashboard styles
  components/admin/       Firebase login and dashboard interface
  components/             Existing site, enquiry forms and visitor tracker
  lib/                    Branding, validation and backend integration helpers
backend/
  src/config/             Lazy Firebase Admin initialization
  src/middleware/         Admin token verification, rate limits and safe errors
  src/routes/             Contact, visit, admin and health endpoints
  src/services/           Firestore operations and CSV formatting
  tests/                  Isolated Express/Firestore test-double tests
  .env.example            Complete backend configuration example
firestore.rules           Deny all direct client Firestore access
firestore.indexes.json    Index configuration for the current queries
firebase.json             Firebase CLI Firestore deployment configuration
render.yaml               Render Web Service blueprint
```

## Branding

`src/lib/site.ts` is the single source of truth for the JMT Core name, description, logo assets,
colors and optional public contact/social fields. The supplied PNG remains the authoritative logo;
`npm run brand` regenerates the optimized assets with `scripts/generate-brand.mjs`. The permanent
dark palette, typography, homepage, hero motion and Business Solutions layout are unchanged by the
backend integration.

## Frontend environment variables

Copy `.env.example` to `.env.local`. Only `NEXT_PUBLIC_*` values are exposed to the browser.
Set these values **before** `npm run build`; Next.js inlines `NEXT_PUBLIC_*` values at build time,
so changing them afterward requires a rebuild and redeployment.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Verified canonical public URL. Leave blank until a production domain is supplied. |
| `NEXT_PUBLIC_API_URL` | Public origin of the Render Express backend, without an endpoint path. |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Public Firebase **client** API key for administrator Authentication. |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Public Firebase client auth domain. |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID shared with the backend. |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Public Firebase web app ID. |
| `AI_CONCIERGE_URL` | Optional existing AI integration endpoint. |
| `AI_CONCIERGE_TOKEN` | Optional server-side token for that AI endpoint. |
| `TRUST_PROXY` | Existing Next.js proxy setting; use only behind a trusted proxy. |

Public Firebase client configuration identifies the web app; it is **not** a service-account
credential. Never place `FIREBASE_PRIVATE_KEY`, `FIREBASE_SERVICE_ACCOUNT_BASE64`, `ADMIN_UID` or
other Admin credentials in frontend code or `NEXT_PUBLIC_*` variables.

## Backend environment variables

Copy `backend/.env.example` to `backend/.env`. Configure **either** a base64 service account **or**
the individual credential fields:

| Variable | Purpose |
| --- | --- |
| `NODE_ENV`, `PORT` | Runtime mode and listen port. Render supplies `PORT`. |
| `FIREBASE_SERVICE_ACCOUNT_BASE64` | Base64-encoded Firebase service-account JSON. |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Alternative individual Admin credentials. Escaped `\n` private-key newlines are normalized. |
| `ADMIN_UID` | Backend-only UID allowed to access protected admin APIs. |
| `ALLOWED_ORIGINS` | Comma-separated approved browser origins, including Firebase Hosting domains and the future custom domain when known. |
| `CONTACT_RATE_LIMIT_WINDOW_MS`, `CONTACT_RATE_LIMIT_MAX` | Contact rate limit; defaults to 10 per 15 minutes. |
| `VISIT_RATE_LIMIT_WINDOW_MS`, `VISIT_RATE_LIMIT_MAX` | Visit rate limit; defaults to 60 per minute. |
| `ADMIN_RATE_LIMIT_WINDOW_MS`, `ADMIN_RATE_LIMIT_MAX` | Authenticated admin request limit. |
| `STORE_VISITOR_IP`, `STORE_VISITOR_USER_AGENT` | Optional metadata collection; both default to `false`. |
| `TRUST_PROXY` | Set to `true` only on Render/a trusted proxy that supplies `X-Forwarded-For`. |

The service account and private key must never be committed. `.gitignore` excludes environment files,
PEM/key files and service-account JSON files while retaining `.env.example` files.

## Contact integration

Both existing forms (`/contact` and `/start-project`) retain their fields, appearance and Zod
validation. Their submit handlers now call the Render endpoint `POST /api/contact` with:

```json
{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "subject": "Selected service",
  "message": "Description and any optional business, budget and timeline details",
  "website": ""
}
```

The selected service becomes `subject`. The description remains the first part of `message`; optional
business name, approximate budget and expected timeline are appended as labeled lines so no useful
information is discarded. The existing hidden `website` field is the honeypot. Client-supplied
`startedAt` is not sent or trusted by the backend.

The submit button is disabled while a request is pending, a ref guards duplicate submissions, and a
30-second timeout handles slow network/cold-start responses without automatically retrying a contact
write. Success is shown only after the backend confirms the Firestore write. Failures preserve the
entered values and allow retry. The old Next.js `/api/enquiry` local-file/webhook handler has been
removed.

The backend validates required fields, email format, lengths and a 16 KB JSON body limit, applies a
honeypot and per-IP rate limit, and writes `contact_submissions` with a Firestore server timestamp.
IP and user-agent fields are stored only when explicitly enabled. Successful and error responses use
`{ success, message }`; internal errors and stack traces are not returned.

## Administrator dashboard

`/admin` is not linked from the public header or footer. It shows a dedicated email/password login
when signed out and the dashboard after Firebase Authentication succeeds. There is no public admin
registration. The dashboard includes:

- Real total visits, total submissions and recent submissions from protected API responses.
- A responsive submissions table with newest-first cursor-based **Load more** pagination.
- Loading, empty, error and refresh states.
- A text-only submission detail view that preserves message line breaks.
- Explicit delete confirmation, authenticated deletion, refreshed totals and notifications.
- An authenticated **Download CSV** request using the Firebase ID token; the browser does not use a
  public CSV URL.
- Logout and expired-session handling. Every protected API request verifies the ID token and the
  configured `ADMIN_UID` on the backend.

The CSV endpoint exports the complete newest-first dataset, not only the current table page. It
quotes commas, quotes, multiline text and Unicode, and prefixes spreadsheet-formula-like values to
reduce formula injection risk. Optional IP/user-agent columns appear only when their collection is
enabled.

## Visitor tracking

`VisitorTracker` sends a lightweight `fetch(..., { keepalive: true })` request to `POST /api/visit`
on public pages only. It does not block rendering or navigation and does not track `/admin` activity.
A tab session is marked counted only after the backend accepts the request. `sessionStorage` provides
the normal one-visit-per-tab-session behavior; an in-flight/module guard prevents duplicate React
Strict Mode or remount requests. If storage is unavailable, an in-memory tab guard is used and the
counter remains approximate.

The total is stored atomically in `stats/site_visits` using Firestore `FieldValue.increment(1)` and a
server timestamp. It is not stored in local files or server memory. This is an approximate session
counter, **not a unique-person counter**. Counting every page load is an alternative strategy but is
not enabled by default. Daily `visits_by_day` statistics and the optional seven-day chart are also
not enabled, avoiding additional reads and writes.

## Firestore data and security

- `contact_submissions`: `name`, `email`, `subject`, `message`, server `createdAt`, and optional `ip`
  / `userAgent`.
- `stats/site_visits`: atomic `count` and server `updatedAt`.
- `visits_by_day`: reserved by the design but not written by this implementation.

All direct client reads and writes are denied by `firestore.rules`, including future collections.
Firebase Admin SDK access through Render bypasses those client rules; no public Firestore access
should be enabled. Current list/recent queries use `createdAt` descending order and document-snapshot
cursors, so the automatic single-field index is sufficient and `firestore.indexes.json` intentionally
contains no composite indexes. If a future query needs a composite index, add it there and deploy it
with Firebase CLI.

## Tests

```bash
npm run lint
npm run typecheck
npm run test:unit
npm --prefix backend test
npm test
npm run build
```

The backend tests use an isolated in-memory Firestore test double to exercise Express validation,
rate limits, authentication middleware, pagination, deletion, statistics, CSV escaping and concurrent
atomic increments. They do not require or claim access to a real Firebase project. Browser tests use
local API route mocks for contact and visit requests; they do not simulate a production delivery.
Real Firebase Authentication, Firestore writes, Render deployment and live CSV downloads require the
manual configuration and checks below.

## Firebase Console setup

1. Create or select a Firebase project and enable **Cloud Firestore**.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create the designated administrator user in Authentication and copy its UID into the backend
   `ADMIN_UID` variable. Do not enable public registration.
4. In **Project settings → Service accounts**, generate a new private key. Use either its base64 JSON
   for `FIREBASE_SERVICE_ACCOUNT_BASE64` or the individual project ID/client email/private key fields.
   Store the key only in Render secret environment variables.
5. Set the same project ID in the frontend Firebase client configuration and backend configuration.
6. Deploy the deny-all rules and indexes with Firebase CLI:

   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```

7. In Firebase Hosting, add the approved site origins to backend `ALLOWED_ORIGINS`, including the
   default `PROJECT_ID.web.app`, alternate `PROJECT_ID.firebaseapp.com`, and future custom domain when
   supplied. Do not use a production wildcard.
8. Configure the frontend `NEXT_PUBLIC_API_URL` and public Firebase client variables. Keep all Admin
   credentials on Render.
9. Test a contact submission, administrator login/logout, submission detail/deletion, authenticated
   CSV download and visitor tracking. Confirm Firestore contains only real test data and remove test
   records afterward.

## Render deployment

`render.yaml` defines a free-plan Web Service with `rootDir: backend`, lockfile-based `npm ci`,
`npm start`, and `/api/health` health checking. If the Blueprint cannot provision the requested plan,
create the Web Service manually instead:

1. Connect the repository and select `backend` as the root directory.
2. Use Node, build command `npm ci`, start command `npm start`, and health check `/api/health`.
3. Set `NODE_ENV=production`, `TRUST_PROXY=true`, and all Firebase/Admin/origin/rate-limit variables
   as secret or plain environment values as appropriate. Render provides `PORT`; do not hardcode it.
4. Deploy and verify `GET /api/health` returns `{ "success": true, "status": "ok" }` without exposing
   configuration.
5. Set the frontend backend URL to the Render service origin and test from an approved website origin.

The Express process has no local persistent database or filesystem dependency. Render cold starts can
cause the frontend's bounded wait to expire; the form remains intact and can be retried. In-memory
rate limits reset when a free instance restarts and are not shared between instances. Firestore usage,
Render plan availability and Firebase Spark quotas remain subject to their current limits. No paid
worker, Cloud Function, keep-alive service or external database is required by this implementation.

## Firebase Hosting compatibility

The existing Next.js app is SSR, not `output: 'export'`, and retains its Concierge API. Firebase Hosting
static files alone cannot serve that application. Keep the frontend on a Next-compatible Node host for
this implementation, or approve a separate static-export migration that also moves the Concierge API.
`firebase.json` is intentionally limited to Firestore rules/indexes; no incompatible Hosting routing
or public directory has been added. Private backend operations remain on Render in either case.

## Existing guides and diagnostics

The JMT Core guide remains an explicitly labelled local preview until `AI_CONCIERGE_URL` is configured.
Portfolio demonstrations remain local sample-data interactions. The reported Webpack
`options.factory` / `undefined.call` issue is not hidden or assumed to be a ProjectCard error; use the
existing Chrome development/production diagnostic procedure when it occurs. Actual Chrome, Brave,
Edge and Firefox verification must be performed on the user's installed browsers.
