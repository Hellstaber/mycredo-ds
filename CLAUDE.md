# MyCredo Design System site

Documentation site for the MyCredo mobile banking design system (Credo Bank). Next.js 16 App Router, React 19, TypeScript (strict), static export to GitHub Pages.

## Talking to the owner

- Reply in **Georgian**. The site's own content stays in **English**, except Georgian UI examples.
- Keep answers short. Say what changed, not how.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/; must pass before any commit
npx tsc --noEmit
```

Every push to `main` deploys to https://hellstaber.github.io/mycredo-ds/ through `.github/workflows/deploy.yml`.

## Structure

- `app/` one route per page; `app/components/[slug]/` renders every component page from `lib/data.json`.
- `components/` site UI in TSX. `Shell.tsx` holds the sidebar, top bar, theme context (`useTheme`) and the `data-copy` click-to-copy handler.
- `lib/site.ts` data types, navigation, WCAG contrast helpers and the Apple HIG checks (`HIG`).
- Generated from the MyCredo Figma library, do not rewrite by hand: `lib/mycredo.js` (components), `lib/demos.js` (live previews), `lib/data.json`, `app/mycredo.css`, `app/tokens.css`. Small fixes are fine; keep `lib/mycredo.types.d.ts` in sync with any prop change.

## Rules

- TypeScript only for new code (`.ts` / `.tsx`); no `any`, no new `.js` files.
- No HTML strings in data. Component text in `data.json` is light markdown (`` `code` ``, `**bold**`) rendered by `components/Md.tsx`. Never use `dangerouslySetInnerHTML`.
- Colours, spacing, radius, shadows and gradients come from tokens as CSS variables (`var(--secondary-500)`, `var(--space-16)`). No raw hex in components; site chrome uses the variables in `app/globals.css`.
- Every page must work in light and dark. Check both before finishing.
- Links: use `next/link` with trailing slashes (`/components/button/`); the site runs under a base path on Pages.

## Design rules (Apple HIG, applied to MyCredo)

- Text contrast at least 4.5:1 (3:1 for 18pt+ or bold). The 500 steps of positive, notice and informative fail on white; `secondary-500` fails as link text in dark.
- Touch targets at least 44×44pt. Known gaps: small button (40px), checkbox/radio (20px, make the row tappable), dropdown rows (32px).
- Text at least 11pt. Known gaps: `subtitle-4`, `body-4`, `overline-3`, tab bar label (all 10px).
- Never rely on colour alone: income keeps its "+", statuses keep icon and label.
- One or two prominent (gradient) buttons per view; never give a destructive action the primary style.

## Georgian copy

- Buttons start with a verb (გადარიცხვა, not კარგი).
- Errors say how to fix it, right under the field; no "we" (ჩვენ), no "oops".
- Confirm with specific labels (ბარათის დაბლოკვა · გაუქმება), never კი/არა.
- Uppercase styles are for Latin only, never Georgian.
