# Stripe Integration TODO

## 1. Local dev secret (`STRIPE_SECRET_KEY`)
- Add `STRIPE_SECRET_KEY` to your gitignored `.env.local` file for local testing (server-only; do **not** prefix with `VITE_` and never commit `.env.local`).
- Without `STRIPE_SECRET_KEY`, `POST /api/checkout` returns HTTP `500` with `{"error":"The payment form could not be opened."}` and does not crash.

## 2. `ui_mode` note (`hosted_page`)
- `server/stripeCheckout.ts` calls Stripe's REST API (`/v1/checkout/sessions`) directly without a Stripe SDK, so `ui_mode` is set to `hosted_page`.
- If your Stripe account's default API version does not yet recognize `hosted_page`, either update your default API version in Stripe or switch `ui_mode` to `hosted`.

## 3. Automatic tax and `integration_identifier`
- `automatic_tax[enabled]` is `"true"` in `server/stripeCheckout.ts`. Before going live, set up tax in the Stripe account: tax registrations for every region you sell into, and tax behavior (inclusive or exclusive pricing). Without these, Checkout will not calculate tax correctly.
- `integration_identifier` is `hosted_web_0002`.

## 4. Production backend required before real payments work
- `/api/checkout` and `/api/checkout/session` currently exist **only** inside Vite's local dev middleware (`server/stripeCheckout.ts` via `configureServer`).
- Before accepting real payments in hosted production, deploy a server endpoint (for example, a Supabase Edge Function with `STRIPE_SECRET_KEY` stored in Supabase Secrets plus a Stripe webhook handler) and point `CheckoutPage.tsx` at it.
