# Tushar Salampuria — Portfolio

Personal portfolio for Tushar Salampuria, built with the Next.js App Router, Tailwind CSS v4, and the Ember Ledger design system.

## Commands

```bash
npm ci           # install dependencies
npm run dev      # start the local dev server at http://localhost:3000
npm run build    # create a production build
npm start        # serve the production build
npx eslint .     # lint the codebase
```

## Audit

```bash
node scripts/audit.mjs
```

## Swapping a project cover image

Place the image file in `public/projects/` (for example, `public/projects/my-project.png`).
Set `cover: "/projects/my-project.png"` on the matching entry in `data/projects.js` to replace its specimen plate with the cover image (`object-fit: cover`, `6px` radius).
