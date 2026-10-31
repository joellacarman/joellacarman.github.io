# Repository Instructions

## Project
- This is a React 18 portfolio built with Vite and Sass.
- The app entry is `src/main.jsx`; the page composition is in `src/App.jsx`.
- Reusable UI is in `src/components/`. Component styles are generally colocated as matching `.scss` files and imported by the component.
- Shared Sass variables, mixins, and typography are defined in `src/_variables.scss` and `src/_fonts.scss`; global styles are in `src/index.scss` and `src/index.css`.
- Publication and article content is maintained in `src/data/publications.js`. Static assets are under `public/assets/`; source or oversized files may be under `large-files/`.
- Header state is shared through `src/context/HeaderContext.jsx`.

## Working Conventions
- Follow the existing React component and Sass patterns; keep changes scoped to the feature being changed.
- Preserve the portfolio's existing visual language, custom fonts, and responsive behavior when changing UI.
- Keep publication data and presentation logic in their existing layers; avoid duplicating article content in components.
- Do not add dependencies unless the task needs them.

## Validation and Commands
- Start the local development server with `npm run dev`.
- Build the production site with `npm run build`.
- Preview a production build with `npm run preview`.
- `npm run deploy` builds and publishes the `dist/` directory to GitHub Pages; do not run it for routine validation.