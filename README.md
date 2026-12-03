# Beelio Systems

The repository contains Beelio Technologies' public website and two related, separately run projects:

- The root project is the production-facing website, built with Next.js 14.
- [`whatsapp-bot`](./whatsapp-bot) is a standalone Express service for the WhatsApp Business Cloud API.
- [`beeflow`](./beeflow) is an independent Next.js app and is not part of the root website build.

## Website quick start

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

The website is available at `http://localhost:3000`. To create and run a production build:

```bash
npm run build
npm run start
```

## Optional API proxy

The root website can proxy `/api/*` and `/webhook/*` requests to a separately hosted backend. Rewrites are disabled unless `API_BACKEND_URL` is set. Add this to `.env.local` when a backend is available:

```dotenv
API_BACKEND_URL=http://localhost:5000
```

The value is the backend origin only (no `/api` or `/webhook` suffix). Restart the Next.js server after changing it during development; rebuild and redeploy after changing it for production. The standalone `whatsapp-bot` service is not automatically used as this proxy; it listens on its own configured `PORT`.

## WhatsApp bot

Run this service separately from the website:

```bash
cd whatsapp-bot
npm ci
npm start
```

Create a local `.env` from `.env.example` and configure the WhatsApp Business Cloud API credentials and webhook verification token before running it. Do not commit credentials.

## Repository map

```text
app/                 Root website routes, metadata, and static site handlers
components/          Website sections and shared UI
lib/                 SEO, blog, and schema helpers
pages/dashboard/     Legacy Pages Router dashboard
public/              Website assets
whatsapp-bot/        Standalone Express WhatsApp bot
beeflow/             Independent Next.js application
```

The root website currently has `dev`, `build`, and `start` npm scripts. The production build also performs Next.js lint and type validation.
