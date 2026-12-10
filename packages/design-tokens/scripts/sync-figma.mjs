import { readFile, writeFile } from 'node:fs/promises';
import { resolveColor } from './resolve-figma.mjs';
const root = new URL('../', import.meta.url);
const file = process.env.FIGMA_FILE_KEY || 'sspo3xrZ78xtOL1JZ8KLdV',
  token = process.env.FIGMA_ACCESS_TOKEN;
if (!token) {
  console.error('Set FIGMA_ACCESS_TOKEN. See README.');
  process.exit(1);
}
const mapping = JSON.parse(
  await readFile(new URL('figma-map.json', root), 'utf8'),
);
if (!Object.keys(mapping).length) throw new Error('Configure figma-map.json.');
const response = await fetch(
  `https://api.figma.com/v1/files/${encodeURIComponent(file)}/variables/local`,
  { headers: { 'X-Figma-Token': token } },
);
if (!response.ok)
  throw new Error(
    `Figma variables request failed: ${response.status} ${response.statusText}`,
  );
const data = await response.json();
const tokens = JSON.parse(await readFile(new URL('tokens.json', root), 'utf8'));
for (const [path, config] of Object.entries(mapping)) {
  const parts = path.split('.');
  if (
    parts.length !== 2 ||
    !tokens[parts[0]] ||
    !(parts[1] in tokens[parts[0]])
  )
    throw new Error(`Unknown token ${path}`);
  tokens[parts[0]][parts[1]] = resolveColor(
    data.meta,
    config.variableId,
    config.modeId,
  );
}
await writeFile(
  new URL('tokens.json', root),
  JSON.stringify(tokens, null, 2) + '\n',
);
