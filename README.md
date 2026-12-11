# Model Me Pro

Marketing site for Model Me Pro LLC, a coaching program. Model Me Pro is not an agency.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173).

```bash
npm run build
npm run preview
```

The production preview serves at [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Demo checkout

Live card processing is not connected. No card is charged.

The flagship program is **$1,200**. On the program page, choose:

- **Pay in full** — one payment of $1,200, or
- **Four-payment plan** — four payments of $300 (at enrollment, then at 30, 60, and 90 days). The total is still $1,200. The schedule is the plan, not an added fee.

The demo stores that choice in `localStorage` in this browser and unlocks the lessons. Use **Reset demo purchase** in the top bar to lock the lessons again.

## Android

The same site is a Capacitor app in `android/`, package `com.modelmepro.app`. Build a release bundle with:

```bash
npm run android:bundle
```

Play Console, upload-key, and store-listing steps are in [docs/google-play.md](docs/google-play.md).
