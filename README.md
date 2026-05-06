# Bully Bear Kennels - Spec Site

Static HTML spec build for bullybear.com. Demonstrates a mobile-first redesign of the existing Homestead-builder site.

## Stack

- Plain HTML + CSS (no build step)
- Sharp via `optimize.mjs` for image variants (WebP + JPG fallback)
- Deployed straight to Vercel

## Local preview

Any static server works:

```bash
npx http-server -p 5050 -c-1
# or
python -m http.server 5050
```

Open http://localhost:5050.

## Reservation form

Posts to `https://formsubmit.co/rift.clb.media@gmail.com` during spec phase. When the deal closes, swap the action to the breeder's preferred endpoint (their email or a Formspree/Web3Forms project).

## Image regeneration

If the source images change, drop new originals into `source-images/` and run:

```bash
node optimize.mjs
```

Map of source hash to semantic name lives at the top of `optimize.mjs`.

## Pre-launch checklist (UI/UX Pro Max)

See `../lead.md` for the prospect brief and `../scrape-notes.md` for the source content.
