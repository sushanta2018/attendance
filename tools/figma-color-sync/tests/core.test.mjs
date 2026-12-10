import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  formatColor,
  mergeColors,
  PRIMITIVES,
  SEMANTICS,
  METRICS,
  STYLES,
} from '../src/core.ts';

const tokens = JSON.parse(
  await readFile(new URL('../../../attendance.json', import.meta.url), 'utf8'),
);
tokens.$extensions ??= {};
tokens.$extensions['com.attendly.figma.styles'] ??= { text: [], effects: [] };
function snapshot() {
  const out = {};
  for (const set of [PRIMITIVES, SEMANTICS, METRICS]) {
    out[set] = {};
    const walk = (node, path = []) => {
      for (const [key, value] of Object.entries(node)) {
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          if (['color', 'number', 'text'].includes(value.$type))
            out[set][[...path, key].join('/')] = value.$value;
          else if (!key.startsWith('$') && !('$value' in value))
            walk(value, [...path, key]);
        }
      }
    };
    walk(tokens[set]);
  }
  const styles = tokens.$extensions?.['com.attendly.figma.styles'] ?? {
    text: [],
    effects: [],
  };
  out[STYLES] = {
    text: JSON.stringify(styles.text),
    effects: JSON.stringify(styles.effects),
  };
  return out;
}

test('changes Figma colors without modifying typography, spacing or input', () => {
  const colors = snapshot();
  const original = colors[PRIMITIVES]['blue/600'];
  const replacement =
    original.toLowerCase() === '#d92d20' ? '#2454db' : '#d92d20';
  colors[PRIMITIVES]['blue/600'] = replacement;
  const result = mergeColors(tokens, colors);
  assert.equal(result.changed, true);
  assert.equal(result.data[PRIMITIVES].blue['600'].$value, replacement);
  assert.equal(tokens[PRIMITIVES].blue['600'].$value, original);
  assert.deepEqual(
    result.data['Attendly / Metrics/Base'],
    tokens['Attendly / Metrics/Base'],
  );
  assert.deepEqual(
    result.data[PRIMITIVES].Attendly,
    tokens[PRIMITIVES].Attendly,
  );
  assert.equal(
    result.data[SEMANTICS].color.primary.default.$value,
    '{blue.600}',
  );
});

test('records text and effect styles separately', () => {
  const values = snapshot();
  values[STYLES].text = JSON.stringify([
    { id: 'test', name: 'Attendly / Body', fontSize: 17 },
  ]);
  const result = mergeColors(tokens, values);
  assert.equal(
    result.data.$extensions['com.attendly.figma.styles'].text[0].fontSize,
    17,
  );
  assert.deepEqual(result.data[METRICS], tokens[METRICS]);
});

test('syncs metric changes without modifying unrelated tokens', () => {
  const colors = snapshot();
  const original = colors[METRICS]['space/16'];
  colors[METRICS]['space/16'] = Number(original) + 1;
  colors[METRICS]['type/body/size'] = 18;
  const result = mergeColors(tokens, colors);
  assert.equal(result.data[METRICS].space['16'].$value, Number(original) + 1);
  assert.equal(result.data[METRICS].type.body.size.$value, 18);
  assert.equal(tokens[METRICS].space['16'].$value, original);
  assert.deepEqual(result.data[PRIMITIVES], tokens[PRIMITIVES]);
});

test('does not commit unchanged colors and rejects incomplete or renamed tokens', () => {
  const colors = snapshot();
  assert.equal(mergeColors(tokens, colors).changed, false);
  delete colors[PRIMITIVES]['blue/600'];
  assert.throws(() => mergeColors(tokens, colors), /missing or renamed/);
  const extra = snapshot();
  extra[PRIMITIVES]['new/color'] = '#fff';
  assert.throws(() => mergeColors(tokens, extra), /not found in token export/);
});

test('converts alpha and validates color channels', () => {
  assert.equal(formatColor({ r: 1, g: 0, b: 0, a: 0.5 }), '#ff000080');
  assert.throws(() => formatColor({ r: 2, g: 0, b: 0 }), /Invalid/);
});

test('GitHub sync retries an update conflict using the latest file SHA', async () => {
  const { updateGithub } = await import('../src/github.ts');
  const colors = snapshot();
  const replacement =
    colors[PRIMITIVES]['blue/600'].toLowerCase() === '#d92d20'
      ? '#2454db'
      : '#d92d20';
  colors[PRIMITIVES]['blue/600'] = replacement;
  const calls = [];
  const request = async (url, options) => {
    calls.push({ url, options });
    if (!options.method)
      return {
        ok: true,
        json: async () => ({
          sha: `sha-${calls.length}`,
          encoding: 'base64',
          content: Buffer.from(JSON.stringify(tokens)).toString('base64'),
        }),
      };
    return calls.length === 2
      ? { ok: false, status: 409 }
      : { ok: true, status: 200 };
  };
  assert.equal(
    await updateGithub(
      colors,
      'test-token',
      new AbortController().signal,
      request,
    ),
    true,
  );
  assert.equal(calls.length, 4);
  assert.equal(JSON.parse(calls[3].options.body).sha, 'sha-3');
  const committed = JSON.parse(
    Buffer.from(JSON.parse(calls[3].options.body).content, 'base64').toString(),
  );
  assert.equal(committed[PRIMITIVES].blue['600'].$value, replacement);
});

test('GitHub sync avoids writes when unchanged and reports failed reads', async () => {
  const { updateGithub } = await import('../src/github.ts');
  let calls = 0;
  const request = async () => {
    calls++;
    return {
      ok: true,
      json: async () => ({
        sha: 'original',
        encoding: 'base64',
        content: Buffer.from(JSON.stringify(tokens)).toString('base64'),
      }),
    };
  };
  assert.equal(
    await updateGithub(
      snapshot(),
      'test-token',
      new AbortController().signal,
      request,
    ),
    false,
  );
  assert.equal(calls, 1);
  await assert.rejects(
    updateGithub(
      snapshot(),
      'test-token',
      new AbortController().signal,
      async () => ({ ok: false, status: 403 }),
    ),
    /403/,
  );
});
