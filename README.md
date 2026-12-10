# Attendly

A demo school attendance frontend in a pnpm monorepo. Attendance and settings live in browser memory; WhatsApp is not connected and no messages are sent. The visual design and sample data are placeholders pending the Figma file.

## Getting started

Requires Node.js 22.22.2 and pnpm 11. If you use nvm, run `nvm use` from the repository root to select the version in `.nvmrc`. Run `pnpm install`, `pnpm tokens:build`, and `pnpm dev`. Run `pnpm build`, `pnpm typecheck`, and `pnpm tokens:test` to verify. Run `pnpm storybook` for the component showcase.

## Packages

- `apps/web`: React application.
- `packages/design-tokens`: canonical token JSON, generated CSS/SCSS, and Figma sync script.
- `packages/ui`: reusable components and accessible Radix dialog/popover wrappers.
- `packages/icons`: custom icon component, ready for an IcoMoon export.

Use the shared semantic design tokens through the Tailwind theme for application and component styling. Update the Tokens Studio source and mapping, then run `pnpm tokens:sync` and `pnpm tokens:build`; never edit generated files. Unmapped values remain in `tokens.json`.

## Tokens Studio and Figma synchronization

The Professional-plan workflow uses Tokens Studio's GitHub integration rather than Figma's Enterprise-only Variables REST API. The repository starts with `packages/design-tokens/tokens-studio/global.json`, a **starter based on the current app values**, not a verified export of the entire Figma file. `mapping.json` explicitly connects its token paths to shared CSS token names; edit mappings when the imported Figma names differ. The original Enterprise script is retained as `pnpm tokens:sync:figma-enterprise` and is not used by the workflow.

1. Create or connect a GitHub repository for this project and push these files. In repository settings, enable GitHub Actions and allow Actions to create pull requests.
2. In the Figma file, open Tokens Studio and import the relevant color and spacing variables and typography styles. Configure its [GitHub sync provider](https://docs.tokens.studio/token-storage/remote/sync-git-github) to use `packages/design-tokens/tokens-studio/global.json` as the single-file token destination. Keep credentials in the plugin or GitHub secret storage, never in the repository. Figma Professional and Tokens Studio are separate products; check plugin plan and theme limits for your setup.
3. Compare the exported names and format with `mapping.json`, adjust paths and verify that every intended token is mapped. The starter uses a single token set named `global`. A mapping points to a token object with `value` or `$value` and includes the set name in its path. For a typography composite, specify a `property`, for example `{"path":"global.typography.body","property":"fontSize"}`; use `"unit":"px"` for numeric Figma dimensions that need units. Simple full-value `{path.to.token}` aliases are resolved. Composite aliases, multi-file token sets and theme/mode switching are not supported by this importer.
4. Import and push token changes using the plugin. Once the source JSON change reaches the repository default branch, the `Generate design tokens` workflow builds the shared token files, runs tests and opens a separate generated-changes pull request. For changes pushed to another branch, merge that branch first. Merge the generated PR to apply its outputs; deploy the app separately. The workflow can also be run manually.

Locally, run `pnpm tokens:sync && pnpm tokens:build`, then `pnpm tokens:test`. The importer fails if a mapped token is missing or contains unsafe CSS syntax, preserving other canonical tokens. The starter maps 19 colors, eight spacing values, the font family and common Tailwind font sizes. The starter font sizes are existing Tailwind defaults, not verified Figma typography. Font weight, line height, non-tokenized utility values, and components using hard-coded or unmapped values do not automatically follow Figma. Add and use explicit mappings for additional properties. Figma changes do not automatically run the plugin: import and push them before the GitHub workflow can start.

Tokens Studio notes that importing styles backed by variables does not preserve those links automatically; check references and names after import. See its [import guide](https://docs.tokens.studio/figma/import/) and [style limitations](https://docs.tokens.studio/figma/import/styles).

## Figma Code Connect

The requested component selection did not return components that can be connected: Figma reported that Code Connect mappings require edit access to the component library. Publish the shared design components to an editable Figma team library and provide access; then match each component's actual variants to `packages/ui` before creating Code Connect templates. Code Connect maps designs to existing code; it does not rewrite React components when a design changes. Figma Professional supports Code Connect UI for eligible Dev or Full seats; see [Figma's setup guide](https://developers.figma.com/docs/code-connect/code-connect-ui-setup/).

## Typography

The shared UI package includes the supplied Open Sans font files and their SIL Open Font License. The app and Storybook load `@attendly/ui/fonts.css`; the design-token font family applies the font across the interface. Normal and italic weights from 300 to 800 are available. Other apps in the monorepo can import the same font stylesheet and design tokens.

## Icons

`packages/icons` contains the 26 utility icons exported from the linked Figma file. Their original SVGs live in `assets/svg`, and `icon-manifest.json` assigns stable private-use codepoints. Run `pnpm icons:build` to convert the SVG strokes to outlines and rebuild the font, CSS, and TypeScript mapping. Commit the generated files with their source changes.

Use `import { Icon } from '@attendly/icons'` and `<Icon name="home" />`. Icons are decorative by default; add a `label` for an icon that conveys meaning on its own. The font inherits text color and size. The generated filled SVGs in `packages/icons/assets/outlined` can be imported into IcoMoon to create an IcoMoon project. The generated font was produced locally and is not an IcoMoon export; an IcoMoon `selection.json` is not included.

## Limitations

This is an initial demo, not a connected school system. Authentication, persistent storage, export, WhatsApp delivery, consent management, and full Figma fidelity require further implementation. Storybook includes examples for each currently exported shared UI component and the icon set.

## Application structure

- `apps/web/src/app`: app composition, route definitions in `router.tsx`, and the root layout. `src/main.tsx` initializes React and global styles.
- `apps/web/src/assets/styles`: the Tailwind entry point and token theme mappings.
- `apps/web/src/mockData`: clearly labeled mock data, separate from production features.
- `apps/web/src/features`: attendance, dashboard, students, reports, messaging, and settings. Each feature exports its public API through `index.ts` and owns its feature-specific components and types.
- `packages/ui`: reusable, domain-independent React components, organized by component and styled with Tailwind utilities. See `packages/ui/README.md`. `packages/icons` contains the IcoMoon integration.

Add global hooks, API clients, route pages, or utility folders when the application needs them; avoid empty scaffolding. Feature-specific hooks and services belong within their feature.

Run `pnpm lint` to check JavaScript, TypeScript, and React Hooks, or `pnpm lint:fix` to apply safe ESLint fixes. Run `pnpm format` to format project files and `pnpm format:check` to check formatting. Generated token files, build output, dependencies, and font assets are excluded. Run `pnpm test:structure` to validate feature boundaries. The demo state is held in the app and resets on reload; a backend integration should replace the demo data and persistence.

ESLint 9 is currently configured; the project Node version supports a future upgrade to a supported ESLint major.

## VS Code

Install the workspace-recommended ESLint and Prettier extensions. The workspace settings format supported files with Prettier and apply available ESLint fixes on save. Prettier respects `.prettierignore`; generated token files should be regenerated instead of edited. If fixes do not run, open the monorepo root in VS Code and check the ESLint and Prettier extension output.
