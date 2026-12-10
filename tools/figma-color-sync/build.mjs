import { build } from 'esbuild';
import { compile } from 'tailwindcss';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const root = new URL('./', import.meta.url);
await mkdir(new URL('dist/', root), { recursive: true });
await build({
  entryPoints: [new URL('src/main.ts', root).pathname],
  bundle: true,
  outfile: new URL('dist/main.js', root).pathname,
  target: 'es2020',
  platform: 'browser',
});
const ui = await build({
  entryPoints: [new URL('src/ui.ts', root).pathname],
  bundle: true,
  write: false,
  target: 'es2020',
  platform: 'browser',
});
const html = await readFile(new URL('ui.html', root), 'utf8');
const require = createRequire(import.meta.url);
const tailwindDir = new URL(
  './',
  pathToFileURL(require.resolve('tailwindcss/package.json')),
);
const tailwind = await Promise.all(
  ['theme.css', 'preflight.css', 'utilities.css'].map((file) =>
    readFile(new URL(file, tailwindDir), 'utf8'),
  ),
);
const tokenCss = await readFile(
  new URL('../../packages/design-tokens/src/tokens.css', root),
  'utf8',
);
const fonts = await Promise.all(
  [
    ['Regular', 400],
    ['SemiBold', 600],
    ['Bold', 700],
  ].map(async ([name, weight]) => {
    const font = await readFile(
      new URL(
        `../../packages/ui/src/fonts/open-sans/OpenSans-${name}.ttf`,
        root,
      ),
    );
    return `@font-face { font-family: 'Open Sans'; src: url(data:font/ttf;base64,${font.toString('base64')}) format('truetype'); font-weight: ${weight}; font-style: normal; font-display: swap; }`;
  }),
);
const candidates = [...html.matchAll(/class="([^"]*)"/g)].flatMap((match) =>
  match[1].split(/\s+/),
);
const compiler = await compile(
  `@layer theme, base, components, utilities; @layer theme { ${tailwind[0]} } @layer base { ${tailwind[1]} } @layer utilities { ${tailwind[2]} } @theme inline { --font-sans: var(--font-family), sans-serif; --spacing: var(--space-1); --text-sm: var(--font-size-sm); --text-xs: var(--font-size-xs); --radius-sm: var(--radius-sm); --radius-lg: var(--radius-md); }`,
);
const styles = `${fonts.join('\n')}\n${tokenCss}\n${compiler.build(candidates)}`;
await writeFile(
  new URL('dist/ui.html', root),
  html
    .replace('/* PLUGIN_STYLES */', styles)
    .replace(
      '/* PLUGIN_SCRIPT */',
      ui.outputFiles[0].text.replaceAll('</script', '<\\/script'),
    ),
);
