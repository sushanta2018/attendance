# Shared UI package rules

- Build reusable, domain-independent React components with TypeScript.
- Style components using Tailwind utilities and shared semantic design tokens. Do not add custom component CSS or SCSS.
- Keep component-specific implementation under `src/components` and expose the supported API from `src/index.tsx`.
- Use `@attendly/icons` for icons and preserve accessible names, focus states, and keyboard behavior.
- Preserve the font and generated token/icon declarations needed to load assets; do not edit generated files manually.
- Verify changes with lint, formatting, type checks, relevant tests, and app and Storybook builds.
