# Monorepo package rules

- Build reusable packages with TypeScript and explicit public exports. Keep app-specific logic in the application features.
- Style React UI with Tailwind utilities and shared semantic design tokens; do not add custom component CSS or SCSS.
- Generated token styles, `@font-face` declarations, and generated icon-font styles are infrastructure required to load assets and may remain CSS. Never edit generated files directly.
- Keep shared interface icons in `@attendly/icons` and general React components in `@attendly/ui`.
- Preserve accessibility, keyboard behavior, and existing public APIs unless a requested change requires otherwise.
- Verify changes with relevant lint, formatting, type checks, tests, and consuming app builds.
