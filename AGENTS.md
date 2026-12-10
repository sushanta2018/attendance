# Project rules

## Application structure

- Keep application composition, routing, providers, and the root layout in `apps/web/src/app`. `main.tsx` initializes React and global styles; `app/router.tsx` owns route definitions.
- Keep application assets and global styles in `apps/web/src/assets`.
- Organize domain-specific code in `apps/web/src/features/<feature>`. Keep route-level screens and their feature-specific components, hooks, services, types, and tests within that feature as needed. Expose the feature public API through `index.ts`.
- Import other features through their public API. Keep implementation details private to the owning feature and avoid circular dependencies.
- Put reusable, domain-independent UI components and their styles in the monorepo UI package; keep icons in the shared icons package. Keep attendance and other domain logic in the application features.
- Put mock data in `apps/web/src/mockData`, separate from feature implementation and production services. Do not embed sample records or illustrative datasets in feature components. Label mock behavior clearly and never claim real WhatsApp delivery without provider confirmation.
- Add app-wide hooks, API clients, route pages, or pure utilities in appropriately named `hooks`, `services`, `pages`, or `utils` folders when needed. Avoid creating empty scaffolding.

## Implementation

- Use TypeScript and functional React components. Avoid `any` unless justified.
- Style the application and shared UI with Tailwind utilities and semantic design tokens. Do not add custom component CSS or SCSS. Keep generated token and font/icon-loading styles as infrastructure, and never edit generated files directly.
- Keep Tailwind theme values connected to the shared token source.
- Use the custom IcoMoon font only for interface icons; do not add icon libraries.
- Use accessible React primitives, semantic HTML, keyboard support, and focus management.
- Support desktop, tablet, and mobile layouts.
- Never commit secrets or credentials.
- Run relevant ESLint, Prettier, type checks, builds, and meaningful tests. Update documentation when behavior changes.
- Preserve existing work and follow established conventions.
