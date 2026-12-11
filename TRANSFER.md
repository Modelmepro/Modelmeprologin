# Model Me Pro — transfer brief

Paste this into a new Cursor chat after you unpack the zip.

## What the site is

Model Me Pro is the site for Model Me Pro LLC, a coaching program. Model Me Pro is not an agency. The app is Vite and React. Models create a profile, agents register, and the founder signs in at `/admin/login`. The night sky and Venus stay on the right. Form boxes stay short, in a left column, with the words left-aligned. The slide puzzle stays on those sign-in forms.

## Branch

The working branch is `cursor/meeting-days-52c8`. This zip is a snapshot of that checkout at commit `fa3e46f` (Sign models, agents, and the admin in with Supabase Auth). The `.git` directory is not in the zip. Do not push.

## How to run

```bash
npm install
npm run dev
```

The dev server is http://127.0.0.1:5173.

## Accounts

Accounts use the Supabase project https://lscfldoykavmsuaxwhqj.supabase.co

Put only the publishable key in a gitignored `.env.local`. That file is not in this zip. `.gitignore` already ignores `*.local`.

```bash
VITE_SUPABASE_URL=https://lscfldoykavmsuaxwhqj.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_MbF8e90hSRIcTQo5HwMENg_aTVtrvud
```

Restart `npm run dev` after you create `.env.local`. Do not commit `.env.local`. Do not put a service-role key in the client, in `.env.local`, or in a commit.

`public.profiles` already exists. A trigger creates a row on signup. Pass raw user metadata `role` as `model`, `agent`, or `admin`, and `display_name` as the account name. The first signup that requests role `admin` becomes admin. Later admin requests become model. Agent requests become agent. Everyone else is model. Profiles are readable only by that user.

Model create-profile, agent register, and admin login call `supabase.auth.signUp` and `supabase.auth.signInWithPassword`. After sign-in, the Supabase session is who is logged in. If the admin authenticator is already set up, the current 6-digit code is a second step after the Supabase password succeeds. Do not store passwords in localStorage, source, or a commit.

Email confirmation is still on. If Supabase returns a user and no session, say plainly that the person must confirm their email, and do not treat the account as signed in.

Supabase agent skills are in `.agents/skills/supabase` and `.agents/skills/supabase-postgres-best-practices`.

## Stripe

The Stripe secret stays out of this zip and out of chat. `server/stripeCheckout.ts` reads `STRIPE_SECRET_KEY` from the environment when a checkout server is used. Do not paste that secret. Do not invent one.

## Left out of this zip

`node_modules`, `dist`, Android build outputs, `.gradle`, the AAB, `.git`, `.env`, `.env.local`, keystores, and `keystore.properties`.

The upload keystore is not in this dump. Keep it private if you still have it.

## Do not push

Work locally. Do not push unless the founder asks.
