# AI Recall website

The site at [airecall.app](https://airecall.app): Next.js on Vercel, plus the Stripe checkout and webhook that hand out license keys. A push to `main` goes live.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint && npm run build
```

Copy `.env.local.example` to `.env.local` to work on checkout. The pages don't need it.

## Where things are

| What | Where |
|---|---|
| Coming soon switch, prices, app version, support address | `lib/site.ts` |
| Supported AI apps: test status, notes and setup steps | `lib/apps.ts` |
| Install guide for AI agents, and the note people add to their AI app | `public/install.md` |
| Colors, type and components | `app/globals.css` |

## Before launch

- `COMING_SOON = false` in `lib/site.ts` turns on the buy buttons and download links.
- `CHECKOUT_ENABLED=true` in Vercel opens checkout itself. Until then `/api/checkout` answers 503, whatever the pages show.
- `PORTAL_URL` in `lib/site.ts`: the link to Stripe's customer portal, so people can cancel by themselves.
- `TERMS_DATE` and `PRIVACY_DATE` in `lib/site.ts`, once both pages have been reviewed. Set them before checkout opens.
- The terms and privacy addresses in Stripe's public details: checkout needs the first one for its "I agree" box.

AI Recall is only sold in the United States for now. `lib/country.ts` has the rule; the checkout, webhook and success page use it.
