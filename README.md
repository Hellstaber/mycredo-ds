# MyCredo Design System

Documentation site for the MyCredo mobile banking design system, built with **Next.js and TypeScript**: foundations, 58 components with live previews in light and dark, and a review against Apple's Human Interface Guidelines.

**Live:** https://hellstaber.github.io/mycredo-ds/

## Run locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/Hellstaber/mycredo-ds.git
cd mycredo-ds
npm install
npm run dev      # open http://localhost:3000
```

`npm run build` makes the static site in `out/`.

Every push to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).

## Structure

| Path | What's there |
| --- | --- |
| `app/` | One route per page: overview, foundations, accessibility, writing, changelog, `components/[slug]` |
| `components/` | Site UI in TSX: shell and sidebar, component page, colour and type views |
| `lib/site.ts` | Data types, navigation, contrast maths and the HIG checks |
| `lib/mycredo.js` + `.d.ts` | The MyCredo React components, generated from the Figma library, with full TypeScript types |
| `lib/demos.js` + `.d.ts` | Live preview for each component (generated) |
| `lib/data.json` | Tokens, text styles and component docs |
| `app/tokens.css` | Colour, spacing, radius, shadow and gradient tokens as CSS variables, light and dark |

## Tour

A one-minute walkthrough: [`public/media/mycredo-ds-tour.mp4`](public/media/mycredo-ds-tour.mp4).

Source of truth: the MyCredo Design System Figma library.
