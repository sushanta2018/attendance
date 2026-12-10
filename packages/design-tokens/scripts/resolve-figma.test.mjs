import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveColor } from './resolve-figma.mjs';
const meta = {
  variables: {
    semantic: {
      resolvedType: 'COLOR',
      variableCollectionId: 's',
      valuesByMode: { light: { type: 'VARIABLE_ALIAS', id: 'primitive' } },
    },
    primitive: {
      resolvedType: 'COLOR',
      variableCollectionId: 'p',
      valuesByMode: { base: { r: 36 / 255, g: 84 / 255, b: 219 / 255, a: 1 } },
    },
  },
  variableCollections: { p: { defaultModeId: 'base' } },
};
test('resolves semantic aliases using target collection default mode', () =>
  assert.equal(resolveColor(meta, 'semantic', 'light'), '#2454db'));
test('rejects missing alias targets', () =>
  assert.throws(
    () =>
      resolveColor(
        { ...meta, variables: { semantic: meta.variables.semantic } },
        'semantic',
        'light',
      ),
    /Missing alias target/,
  ));
test('rejects cyclic aliases', () => {
  const v = {
    resolvedType: 'COLOR',
    variableCollectionId: 's',
    valuesByMode: { light: { type: 'VARIABLE_ALIAS', id: 'loop' } },
  };
  assert.throws(
    () =>
      resolveColor(
        {
          variables: { loop: v },
          variableCollections: { s: { defaultModeId: 'light' } },
        },
        'loop',
        'light',
      ),
    /Circular/,
  );
});
