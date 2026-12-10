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

Tokens Studio is connected to `sushanta2018/attendance`, branch `main`, using the single-file source `attendance.json`. The Figma Attendly variables and text styles were imported through the plugin. The importer maps the Attendly semantic colors and metrics from that file to `packages/design-tokens/tokens.json` using `packages/design-tokens/tokens-studio/mapping.json`. `global.json` supplies only the remaining unmapped starter font-size values. Simple aliases in the imported semantic colors are resolved against the Attendly primitive set.

For automatic updates to the existing Figma color and metric variables while Figma is open, use the [Attendly Color Sync plugin](tools/figma-color-sync/README.md). Independent text and effect styles are recorded in the export but do not control UI tokens; foundation variables are authoritative. For newly added or renamed variables, open Tokens Studio, import the changed variables and/or text styles again, and push the changes to GitHub. The `.github/workflows/figma-tokens.yml` workflow watches `attendance.json`, generates shared tokens, runs checks, and proposes the result in a pull request. Merge the pull request and deploy the app to apply the update. The foundation sync plugin runs only while its window is open; other Figma edits do not trigger a Tokens Studio import or push automatically. GitHub Actions must be enabled and permitted to create pull requests. Do not commit credentials.

Run `pnpm tokens:sync && pnpm tokens:build` locally to regenerate after pulling token updates. Mapped colors and spacing drive the existing Tailwind theme. Imported typography metrics are exposed as semantic utilities such as `text-body`, `text-label` and `text-page-heading`; existing components must use these utilities to inherit the associated size and line height. Other hard-coded or unmapped values do not automatically update. Tokens Studio imports styles and variables separately; changes may need reference checks after re-import.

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
