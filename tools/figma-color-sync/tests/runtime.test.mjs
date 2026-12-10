import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const file = JSON.parse(
  await readFile(new URL('../../../attendance.json', import.meta.url), 'utf8'),
);
const html = await readFile(
  new URL('../dist/ui.html', import.meta.url),
  'utf8',
);
const main = await readFile(
  new URL('../dist/main.js', import.meta.url),
  'utf8',
);
const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1];

test('built plugin detects a Figma change and updates GitHub without touching other tokens', async () => {
  const variables = [];
  const primitiveId = 'VariableCollectionId:2:34';
  const semanticId = 'VariableCollectionId:2:35';
  const metricsId = 'VariableCollectionId:2:36';
  function walk(node, path, collection, mode) {
    for (const [key, value] of Object.entries(node)) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      if (['color', 'number', 'text'].includes(value.$type)) {
        const name = [...path, key].join('/');
        const color = value.$value;
        const alias =
          typeof color === 'string' ? /^\{(.+)\}$/.exec(color) : null;
        const val = alias
          ? {
              type: 'VARIABLE_ALIAS',
              id: `primitive:${alias[1].replaceAll('.', '/')}`,
            }
          : value.$type !== 'color'
            ? color
            : {
                r: parseInt(color.slice(1, 3), 16) / 255,
                g: parseInt(color.slice(3, 5), 16) / 255,
                b: parseInt(color.slice(5, 7), 16) / 255,
                a: 1,
              };
        variables.push({
          id:
            collection === primitiveId
              ? `primitive:${name}`
              : `semantic:${name}`,
          name,
          variableCollectionId: collection,
          valuesByMode: { [mode]: val },
        });
      } else if (!key.startsWith('$') && !('$value' in value))
        walk(value, [...path, key], collection, mode);
    }
  }
  walk(file['Attendly / Primitives/Base'], [], primitiveId, '2:3');
  walk(file['Attendly / Semantic/Light'], [], semanticId, '2:4');
  walk(file['Attendly / Metrics/Base'], [], metricsId, '2:5');
  const spacing = variables.find((v) => v.name === 'space/16');
  spacing.valuesByMode['2:5'] = Number(spacing.valuesByMode['2:5']) + 1;
  const primary = variables.find((v) => v.name === 'blue/600');
  const original = file['Attendly / Primitives/Base'].blue['600'].$value;
  const replacement =
    original.toLowerCase() === '#d92d20' ? '#2454db' : '#d92d20';
  primary.valuesByMode['2:3'] = {
    r: parseInt(replacement.slice(1, 3), 16) / 255,
    g: parseInt(replacement.slice(3, 5), 16) / 255,
    b: parseInt(replacement.slice(5, 7), 16) / 255,
    a: 1,
  };
  const messages = [];
  const figma = {
    showUI() {},
    getLocalTextStylesAsync: async () => [],
    getLocalEffectStylesAsync: async () => [],
    variables: {
      getLocalVariablesAsync: async () => variables,
      getVariableCollectionByIdAsync: async (id) => ({
        id,
        modes: [
          {
            modeId:
              id === primitiveId ? '2:3' : id === semanticId ? '2:4' : '2:5',
          },
        ],
      }),
    },
    ui: { postMessage: (message) => messages.push(message) },
  };
  vm.runInNewContext(main, { figma, __html__: '', structuredClone });
  await figma.ui.onmessage({ type: 'read-colors', generation: 1 });
  assert.equal(
    messages[0].snapshot['Attendly / Primitives/Base']['blue/600'],
    replacement,
  );
  const events = {};
  const elements = Object.fromEntries(
    ['status', 'token', 'start', 'stop'].map((id) => [
      id,
      {
        value: '',
        disabled: false,
        textContent: '',
        addEventListener(type, fn) {
          events[`${id}:${type}`] = fn;
        },
      },
    ]),
  );
  let onMessage;
  const parent = {
    postMessage(message) {
      assert.equal(message.pluginMessage.type, 'read-colors');
    },
  };
  const requests = [];
  const fetch = async (url, options) => {
    requests.push({ url, options });
    if (!options.method)
      return {
        ok: true,
        json: async () => ({
          sha: 'known-sha',
          encoding: 'base64',
          content: Buffer.from(JSON.stringify(file)).toString('base64'),
        }),
      };
    return { ok: true, status: 200 };
  };
  const context = {
    document: { querySelector: (s) => elements[s.slice(1)] },
    window: {
      addEventListener: (type, fn) => {
        if (type === 'message') onMessage = fn;
      },
    },
    parent,
    fetch,
    AbortController,
    TextDecoder,
    TextEncoder,
    Uint8Array,
    structuredClone,
    atob,
    btoa,
    setTimeout: () => 1,
    clearTimeout,
    console,
  };
  vm.runInNewContext(script, context);
  elements.token.value = 'example-test-token';
  events['start:click']();
  assert.equal(elements.token.value, '');
  await onMessage({ source: null, data: { pluginMessage: messages[0] } });
  assert.equal(requests.length, 2);
  const body = JSON.parse(requests[1].options.body);
  assert.equal(body.sha, 'known-sha');
  const updated = JSON.parse(Buffer.from(body.content, 'base64').toString());
  assert.equal(
    updated['Attendly / Primitives/Base'].blue['600'].$value,
    replacement,
  );
  assert.equal(
    updated['Attendly / Metrics/Base'].space['16'].$value,
    file['Attendly / Metrics/Base'].space['16'].$value + 1,
  );
  assert.deepEqual(
    updated['Attendly / Metrics/Base'].type,
    file['Attendly / Metrics/Base'].type,
  );
  assert.match(elements.status.textContent, /sent to GitHub/);
});
