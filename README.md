# Personal Portfolio — React

Single-page portfolio built with React, Vite, TypeScript and plain CSS. Academic Editorial × Developer Portfolio design.

## Run locally

Use Node.js 22.12+ (or 20.19+) and npm. From this folder:

```sh
npm install
npm run dev
```

Open the URL printed by Vite. To check types and build:

```sh
npm test
npm run typecheck
npm run build
npm run preview
```

`npm install` generates `package-lock.json`; commit it after a successful install. The build output is `dist/`.

## Structure

- `src/App.tsx`: composes the single page.
- `src/components`: section components, navigation and theme interaction.
- `src/data`: profile, skills, research interests and the optional project list.
- `src/styles/global.css`: shared design tokens and responsive styling.
- `src/lib/theme.ts`: theme preference helpers.

Project entries are empty until approved. The navigation and hero CTA adapt automatically. Fonts are imported through Fontsource (Instrument Serif, Inter Variable, JetBrains Mono), with system fallbacks. Actual font loading and Vietnamese glyph coverage still need verification. No backend, database or authentication is needed.

## Development status

- Local development: working.
- Unit tests: 4/4 passed.
- TypeScript type checking: passed.
- Production build: passed.
- Manual and responsive testing: completed.
- Deployment: pending.
