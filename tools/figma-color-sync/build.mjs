import { build } from 'esbuild';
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
await writeFile(
  new URL('dist/ui.html', root),
  html.replace(
    '/* PLUGIN_SCRIPT */',
    ui.outputFiles[0].text.replaceAll('</script', '<\\/script'),
  ),
);
