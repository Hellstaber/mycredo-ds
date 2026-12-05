# MyCredo Design System

Documentation site for the MyCredo mobile banking design system, built with **Next.js**: foundations, 58 components with live previews in light and dark, and a review against Apple's Human Interface Guidelines.

**Live:** https://hellstaber.github.io/mycredo-ds/

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

Every push to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

## Structure

| Path | What's there |
| --- | --- |
| `app/` | One route per page: overview, foundations, accessibility, writing, changelog, `components/[slug]` |
| `components/` | Site UI: shell and sidebar, component page, colour and type views |
| `lib/mycredo.js` | The MyCredo React components (generated from the Figma library) |
| `lib/demos.js` | Live preview for each component |
| `lib/data.json` | Tokens, text styles and component docs |
| `app/tokens.css` | Colour, spacing, radius, shadow and gradient tokens as CSS variables, light and dark |

## Tour

A one-minute walkthrough: [`public/media/mycredo-ds-tour.mp4`](public/media/mycredo-ds-tour.mp4).

Source of truth: the MyCredo Design System Figma library.
