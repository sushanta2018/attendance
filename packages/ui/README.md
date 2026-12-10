# @attendly/ui

Shared, domain-independent React components for Attendly applications.

- `src/components/` contains component implementations styled with Tailwind utilities.
- `src/index.tsx` defines the public component exports.
- `src/fonts.css` and `src/fonts/` provide the supplied Open Sans font and license.

Import components from `@attendly/ui`, and load `@attendly/design-tokens/tokens.css`, `@attendly/ui/fonts.css`, and the app Tailwind stylesheet in the consuming app. Components use the shared semantic tokens and do not include attendance-specific logic.

Run `pnpm storybook` at the repository root to review the component variants, input states, and interactive dialog and popover examples. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` after changes.

Color utilities use the consuming app’s Tailwind theme backed by shared Figma tokens. The primary button uses `brand` for its background and `on-brand` for its foreground; both follow their independently mapped semantic Figma colors. A transparent background is intentional for the ghost button.
