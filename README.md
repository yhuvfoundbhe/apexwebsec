# ApexWebSec — Enterprise Cybersecurity Website

Production-ready Next.js website for [apexwebsec.live](https://apexwebsec.live).

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **Resend** (email delivery)
- **jsPDF + html2canvas** (invoice PDF export)

## Features

- 12 pages: Home, Services, Pricing, Request Service, Thank You, About, Contact, Blog, FAQ, Privacy, Terms, Cookies
- Lead generation form with validation, ticket ID, and invoice generation
- Automated client + company email notifications
- Professional invoice with PDF download, print, and email
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD schema, sitemap, robots.txt
- Fully responsive, accessible, animated UI

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create `.env.local` from `.env.example`:

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
| `RESEND_FROM_EMAIL` | Verified sender (e.g. `ApexWebSec <contact@apexwebsec.live>`) |
| `COMPANY_NOTIFICATION_EMAIL` | Where inquiry notifications are sent |

> Forms work without Resend configured — submissions succeed and invoices generate, but emails won't send until API key is set.

## Deploy to Vercel (Free)

1. Push this repo to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Add environment variables from `.env.example`
4. Deploy
5. Add custom domain `apexwebsec.live` in Vercel → Settings → Domains
6. Update DNS at your registrar:
   - `A` record → `76.76.21.21`
   - `CNAME` for `www` → `cname.vercel-dns.com`

## Deploy to Netlify (Free)

```bash
npm run build
```

Set publish directory to `.next` is not correct for Netlify — use the Netlify Next.js plugin or deploy via Vercel (recommended).

## Resend Setup

1. Create account at [resend.com](https://resend.com)
2. Add and verify domain `apexwebsec.live`
3. Create API key
4. Add env vars to Vercel/Netlify dashboard

## Project Structure

```
src/
├── app/           # Pages and API routes
├── components/    # UI, forms, layout, invoice
├── data/          # Static content (blog, FAQs, services)
├── lib/           # Utils, SEO, email templates, validators
└── types/         # TypeScript interfaces
```

## License

Proprietary — ApexWebSec
