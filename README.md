# Felix Plaza Christmas Carnival 2026

Official event landing page and complimentary entry pass registration portal for **Felix Plaza Christmas Carnival 2026** (24–25 December 2026, 12:00 PM – 10:00 PM IST, Sector 82A, Gurugram).

## Technology Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations**: Motion (`motion/react`)
- **Icons**: Lucide React (`lucide-react`)
- **Package Manager / Runtime**: Bun & Node.js 22.x

## Project Structure

```text
├── app/
│   ├── api/register/route.ts    # Server-side validation, rate limiting, duplicate check, signed webhook delivery
│   ├── apple-icon.png           # Apple touch icon
│   ├── globals.css              # Tailwind v4 setup, festive surface styles & animations
│   ├── icon.png                 # Site favicon
│   ├── layout.tsx               # Root layout, SEO metadata, Event JSON-LD, preconnected fonts, Meta Pixel
│   ├── page.tsx                 # Main landing page assembly
│   ├── robots.ts                # Dynamic robots.txt
│   └── sitemap.ts               # Dynamic sitemap.xml
├── components/
│   ├── CountdownTimer.tsx       # Live IST (Asia/Kolkata) countdown with upcoming/live/ended states
│   ├── DestinationFooter.tsx    # Venue address, directions CTA, and copyright strip
│   ├── FestiveArtwork.tsx       # Reusable garlands, bells, snowflakes, satin bow & snowfall overlay
│   ├── FestiveFindsCarousel.tsx # Responsive 2-up/1-up touch & keyboard slider
│   ├── HeroSection.tsx          # 100svh festive hero poster
│   ├── MetaPixel.tsx            # Deduplicated Meta Pixel PageView & CompleteRegistration tracking
│   ├── PromotionalBanner.tsx    # "Shop Local. Celebrate Christmas." campaign banner
│   └── RegistrationSection.tsx  # Complimentary pass registration form, Carnival Details & privacy modal
├── public/
│   └── og-image.jpg             # 1200x630 social share card image
├── src/assets/images/           # Optimized WebP knit textures, transparent festive PNGs & carnival photos
├── .env.example                 # Environment variable template
├── next.config.ts               # AVIF/WebP image optimization & production security headers
└── package.json                 # Dependencies and scripts (Node 22.x)
```

## Getting Started

### Prerequisites

- Node.js `22.x`
- Bun (`>= 1.2`)

### Installation

```bash
bun install --frozen-lockfile
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure values:

| Variable | Scope | Required | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Client & Server | Recommended | Canonical production domain (e.g. `https://felixplaza.in`) used for Open Graph, canonical links, `robots.txt`, and `sitemap.xml`. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Client | Optional | Meta Pixel ID (defaults to `2641809386279360`). Must be numeric. |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Client | Optional | Reserved for optional Google Maps API integrations (directions link works without an API key). |
| `REGISTRATION_WEBHOOK_URL` | Server only | Recommended for production | HTTPS endpoint receiving confirmed registrations via `POST`. Private/loopback hosts are blocked. |
| `REGISTRATION_WEBHOOK_SECRET` | Server only | Recommended with webhook | Shared secret sent in `X-Webhook-Secret` and used to compute HMAC-SHA256 `X-Webhook-Signature: sha256=<hex>`. |

### Commands

```bash
# Development server
bun run dev

# Type checking
bunx tsc --noEmit

# Lint check
bun run lint

# Production build
bun run build

# Start production server
bun run start
```

## Registration Backend Architecture

`POST /api/register` handles all pass reservations on the server:

1. **Request Hygiene**: Enforces `application/json`, an 8 KB payload limit, per-IP sliding-window rate limiting (`429`), and an invisible honeypot anti-spam field.
2. **Validation & Sanitization**: Strips control characters, validates full name, 10-digit Indian mobile numbers (`^[6-9]\d{9}$`), email format, allowlisted guest counts (`1`–`5`, `6+`), allowlisted carnival interests, city, and optional WhatsApp number.
3. **Duplicate Handling**: Prevents duplicate mobile/email reservations (`409 Conflict`) without returning another registrant's personal data.
4. **Reliable Webhook Delivery**: When `REGISTRATION_WEBHOOK_URL` is set, the server verifies HTTPS and blocks private/internal addresses, signs the payload with `REGISTRATION_WEBHOOK_SECRET` if configured, and requires a `2xx` confirmation before returning a `201 Created` pass ID (`FPCC-26-XXXXXX`). If delivery fails, the API responds with `502` and no false success screen is shown.
5. **No Caching**: All `/api/*` responses include `Cache-Control: no-store, no-cache, must-revalidate, private`.

> **Note for serverless scale**: In-memory duplicate tracking resets across cold starts on serverless instances. For persistent cross-instance storage in production, point `REGISTRATION_WEBHOOK_URL` at your CRM, Google Apps Script, or database-backed webhook receiver.

## Meta Pixel Integration

- Initialized once via `next/script` (`afterInteractive`) with a duplicate-init guard to prevent repeated `PageView` events.
- `CompleteRegistration` fires **only** after `/api/register` returns confirmed success, is deduplicated per `passId`, and transmits **no PII** (only event name, category, status, and numeric guest count).

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket and import it in Vercel.
2. Select **Next.js** as the Framework Preset and ensure **Node.js 22.x** is selected in Project Settings.
3. Keep Install Command as `bun install --frozen-lockfile` and Build Command as `bun run build`.
4. Add the environment variables listed above in **Project Settings → Environment Variables** (`REGISTRATION_WEBHOOK_URL` and `REGISTRATION_WEBHOOK_SECRET` must remain server-only).
5. Deploy and verify `/`, `/robots.txt`, `/sitemap.xml`, and `POST /api/register`.

## Troubleshooting

- **Webhook returns `503 DELIVERY_MISCONFIGURED`**: Ensure `REGISTRATION_WEBHOOK_URL` uses `https://` and points to a public hostname (not `localhost` or a private IP).
- **Webhook returns `502 DELIVERY_FAILED`**: Check that your downstream webhook responds with HTTP `2xx` within 6 seconds and verifies `X-Webhook-Signature` / `X-Webhook-Secret` if configured.
- **Fonts fall back to system serif/sans**: Verify outbound access to `fonts.googleapis.com` and `fonts.gstatic.com` is permitted by your network/CSP.
