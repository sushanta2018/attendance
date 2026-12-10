import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
test('generated CSS contains each canonical token', async () => {
  execFileSync(process.execPath, [
    new URL('./generate.mjs', import.meta.url).pathname,
  ]);
  const tokens = JSON.parse(
    await readFile(new URL('../tokens.json', import.meta.url), 'utf8'),
  );
  const css = await readFile(
    new URL('../src/tokens.css', import.meta.url),
    'utf8',
  );
  for (const [group, entries] of Object.entries(tokens))
    for (const [name, value] of Object.entries(entries))
      assert.ok(css.includes(`--${group}-${name}: ${value};`));
});
