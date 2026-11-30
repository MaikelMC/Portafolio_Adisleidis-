# AGENTS.md

## Overview
Static, single-page portfolio for a UI/UX designer. There is no package manager, build, test, lint, or CI setup. Each page is a self-contained HTML file with inline `<style>` and `<script>`; do not introduce a bundler, framework, or external stylesheet without being asked.

## Files that matter
- `index.html` — entry file per `DESIGN-MANIFEST.json`; visually matches `_shot_index.png` and `_shot_sobre.png`. Uses an inline SVG "AVP" monogram and placeholder project mockups.
- `avp-portafolio.html` — enhanced full-page variant: real logo PNG, coded project mockups (phone, HC mark, La Verde pin), stronger mobile-menu accessibility. It diverges from `index.html`; when changing shared design, confirm which file is the target or apply the change to both.
- `mtcfv4zk-prompt-portafolio-open-design-1.md` — the actual content brief (palette, project copy, structure). Trust it over the generic export docs.
- `Imagenes/` — site photos referenced by relative path (`FotoAdis.jpg`, `Fit_Life.jpg`).
- `mtci0m16-Logo_2-IMG_5187.PNG` — personal logo used by `avp-portafolio.html`.
- `mtcggtwk-image.png`, `mtchfjqo-image.png`, `mtchqw3q-Fondo-de-IMG_5186-eliminado.png` — unused reference assets; do not wire them in without asking.
- `Python/` — a stray Python runtime cache, not project source. Ignore it.

## Docs caveat
`DESIGN-HANDOFF.md` and `DESIGN-MANIFEST.json` are auto-generated Open Design export metadata. Their "launcher + separate screen routes" and viewport advice is generic and stale: both HTML files are complete landing pages. The real deliverable is a single scroll page; do not split it into routes.

## Preview and verification
- Preview by opening a file directly, or run `python -m http.server 8000` from the repo root and open `http://localhost:8000/` (or `/avp-portafolio.html`).
- No automated checks exist. Verify visually at 1440×900 against `_shot_index.png`, plus 390×844 and 820×1180; confirm no horizontal scroll.
- Layout breakpoints live in CSS at `max-width:900px` and `max-width:560px`.
- Google Fonts load from a CDN; offline preview uses the declared fallback fonts.

## Conventions and gotchas
- All user-facing copy is Spanish; preserve the existing voice and project descriptions.
- Design tokens live in each file's `:root` (espresso `#1F1A17`, cream `#FCEDD6`, caramel `#C07F45`, baby blue `#97C6E0`). Reuse them; project mockups also contain intentional literal colors.
- Keep Playfair Display (headings), Quicksand (body), and Parisienne (script accent) unless asked for a redesign.
- The contact form is demo-only: `sendForm()` prevents submission, shows success, and resets after 3.2 s. It sends no network request; connect a real endpoint only when requested.
- Placeholders are intentional: `href="#"` social links, reserved testimonials, and "Ver caso completo" links pointing to `#contacto`. Don't silently replace them.
- Asset paths are deploy-sensitive: keep the `Imagenes/` capitalization and the `.PNG` extension exactly as written.
- `avp-portafolio.html` has leaked tool-call markup after `</html>` (lines ~621–623: `</arg_value:...>`, `</tool_call:...>`). Strip it before publishing.
