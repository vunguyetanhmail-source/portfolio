# Vũ Nguyệt Ánh — Personal portfolio

A responsive personal website built with React, TypeScript, Vite and CSS.

[Website on Vercel](https://portfolio-react-iota-topaz.vercel.app/)

## Run locally

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Test and build

```sh
npm test
npm run build
npm run preview
```

The build runs the TypeScript checker before Vite writes its production files to `dist/`. The preview command serves that build locally.

## Structure

- `src/App.tsx` assembles the single-page layout.
- `src/data/` contains the profile, technical skills and project entries.
- `src/components/` contains the section components, navigation, and theme controls.
- `src/styles/global.css` defines the color, type and layout rules.
- `src/lib/theme.ts` and `index.html` handle theme preference and initialization.

The project section and its navigation link render only when entries are available. The light/dark preference is restored before React loads. Both the responsive menu and theme button support keyboard interaction. Inter Variable is served locally; the display name uses a system serif with Vietnamese coverage.
