# AGENTS.md

## Overview
Static, single-page portfolio for a UI/UX designer, deployed on Vercel. There is no package manager, build step, test runner, lint, or CI. `index.html` contains all markup, CSS, and client JS inline; `api/contact.js` is the only server code (a Vercel Function). Do not introduce a framework, bundler, or external stylesheet without being asked.

## Canonical files
- `index.html` — the single production page and only home. `avp-portafolio.html` was consolidated into it; the old file remains in git history.
- `api/contact.js` — `POST /api/contact`: validates input, ignores the honeypot, then forwards to `CONTACT_WEBHOOK_URL` or sends via Resend. Returns `503` until one is configured.
- `Imagenes/`, `logo-avp.png`, `favicon.svg` — deployed assets. `logo-avp.png` is the optimized 320 px logo; the original `mtci0m16-Logo_2-IMG_5187.PNG` (1254 px, 437 KB) is source only.
- `README.md`, `.env.example` — local setup, Vercel deploy, and form configuration. Keep them in sync with code.
- `DESIGN-HANDOFF.md`, `DESIGN-MANIFEST.json`, `mtcfv4zk-prompt-portafolio-open-design-1.md` — export metadata and the original brief. Their generic "launcher + separate routes" advice is stale, and the manifest still names the removed `avp-portafolio.html`; the real deliverable is one scroll page.
- `mtcggtwk-image.png`, `mtchfjqo-image.png`, `mtchqw3q-Fondo-de-IMG_5186-eliminado.png` — unused references, excluded from deployment. Do not wire them in without asking.
- `.vercelignore` — keeps docs, screenshots, the original logo, and unused references out of deployments. Add new non-deployed files there.

## Commands
- Static preview (no form): `python -m http.server 8000` → `http://localhost:8000`.
- Full local preview with the API: `vercel dev` (Vercel CLI).
- Server syntax check: `node --check api/contact.js`.
- No automated tests. Verify visually at 1440×900 against `_shot_index.png`, plus 390×844 and 820×1180, with no horizontal scroll. Breakpoints are `max-width:900px` and `max-width:560px`.

## Vercel
- Import the repo with framework preset **Other**, no build command, output directory `.`.
- Form env vars (project dashboard, never committed): `CONTACT_WEBHOOK_URL` **or** `RESEND_API_KEY` plus `CONTACT_TO`/`CONTACT_FROM`.
- The endpoint accepts JSON `{ name, email, message, website }`; `website` is the hidden honeypot and must stay empty for real users.

## Conventions and gotchas
- All user-facing copy is Spanish; preserve the existing voice and project descriptions.
- Design tokens live in `index.html`'s `:root` (espresso `#1F1A17`, cream `#FCEDD6`, caramel `#C07F45`, baby blue `#97C6E0`). Project mockups contain intentional literal colors.
- Keep Playfair Display (headings), Quicksand (body), and Parisienne (script accent) unless asked for a redesign.
- The contact form uses native validation plus `fetch`, with loading, success, error, `aria-live`, and disabled-button states. If the API is unconfigured, the UI tells the user to email directly; don't restore the old fake-success demo.
- Placeholders are intentional: `href="#"` social links, reserved testimonials, and "Ver caso completo" pointing to `#contacto`. Don't invent URLs or quotes.
- Asset paths are case-sensitive on Vercel: keep `Imagenes/`, `logo-avp.png`, and other exact names.
- Google Fonts load from a CDN; offline preview uses the declared fallbacks.
