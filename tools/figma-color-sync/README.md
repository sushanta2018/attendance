# Attendly Color Sync

This development plugin watches the existing Attendly color and metric variables in the Attendance-app Figma file. While its window is open and syncing is started, it checks every 30 seconds and updates `attendance.json` on the `main` branch of `sushanta2018/attendance` when those variables change. The existing GitHub Actions workflow generates shared design tokens and opens a pull request; merge that pull request and deploy the app to apply the colors. Components must use the mapped shared tokens to reflect updates.

## Setup

1. From the repository root, run `pnpm install` and `pnpm figma-plugin:build` using the project's Node version.
2. In Figma Desktop, open the Attendance-app file. Choose **Plugins → Development → Import plugin from manifest…** and select `tools/figma-color-sync/manifest.json` from this repository.
3. Create a GitHub fine-grained personal access token restricted to the `sushanta2018/attendance` repository, with **Contents: Read and write** permission and an appropriate expiration. This permission grants access to repository contents, not just the token file. Never commit the token or share it in chat.
4. Open **Plugins → Development → Attendly Color Sync**, enter the token in the plugin, and select **Start syncing**. Keep the plugin window open. The first check compares the current Figma values to GitHub; later checks run roughly every 30 seconds.
5. Review the generated pull request in GitHub, merge it, and deploy the app. GitHub Actions must be enabled and allowed to create pull requests.

Select **Stop** or close the plugin to stop watching. The token is kept in memory for the current session and is not saved by the plugin. An update already accepted by GitHub can still finish after stopping. The plugin writes `attendance.json` directly to `main`; branch protection or insufficient token permissions can prevent the update.

The plugin supports the existing primitive and semantic color collections and the metric collection in their configured modes. Metrics include spacing, radii, typography variables, borders, icon sizes, breakpoints, and shadow values. All metrics are exported as foundation tokens; only mapped tokens used by components affect the UI. It preserves non-color token data and refuses unexpected, missing, or renamed color tokens to avoid silently damaging the source. Use Tokens Studio to import and push additions or renames and update the mapping and plugin as needed. Independent Attendly text and effect styles are recorded separately under `$extensions["com.attendly.figma.styles"]` in the export. Foundation variables remain authoritative for generated UI tokens; changing an independent style alone will not change the UI. Figma changes made while the plugin is closed sync on the next successful start.

Run `pnpm figma-plugin:typecheck` and `pnpm figma-plugin:test` to check the plugin. Tests simulate Figma and GitHub; they do not use a real credential or write to GitHub.
