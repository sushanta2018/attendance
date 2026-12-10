import test from 'node:test';
import assert from 'node:assert/strict';
import { convertTokens } from './sync-tokens-studio.mjs';

test('imports colors, aliases, spacing and typography while preserving other tokens', () => {
  const source = {
    primary: { value: '#123456', type: 'color' },
    alias: { value: '{primary}', type: 'color' },
    gap: { value: 12, type: 'spacing' },
    body: {
      value: { fontFamily: 'Open Sans', fontSize: '14px' },
      type: 'typography',
    },
  };
  const mapping = {
    'color.primary': { path: 'alias' },
    'space.3': { path: 'gap', unit: 'px' },
    'font.family': { path: 'body', property: 'fontFamily' },
    'font-size.sm': { path: 'body', property: 'fontSize' },
  };
  assert.deepEqual(convertTokens(source, mapping, { radius: { sm: '8px' } }), {
    radius: { sm: '8px' },
    color: { primary: '#123456' },
    space: { 3: '12px' },
    font: { family: 'Open Sans' },
    'font-size': { sm: '14px' },
  });
});

test('rejects missing values, circular aliases and unsafe CSS', () => {
  const mapping = { 'color.primary': { path: 'x' } };
  assert.throws(() => convertTokens({}, mapping, {}), /Missing/);
  assert.throws(
    () => convertTokens({ x: { value: '{x}' } }, mapping, {}),
    /Circular/,
  );
  assert.throws(
    () => convertTokens({ x: { value: 'red; color: blue' } }, mapping, {}),
    /Unsafe/,
  );
});

test('resolves imported semantic aliases against the Attendly primitive set', () => {
  const source = {
    'Attendly / Primitives/Base': { blue: { 600: { $value: '#2454db' } } },
    'Attendly / Semantic/Light': { primary: { $value: '{blue.600}' } },
  };
  assert.equal(
    convertTokens(
      source,
      { 'color.primary': { path: 'Attendly / Semantic/Light.primary' } },
      {},
    ).color.primary,
    '#2454db',
  );
});
