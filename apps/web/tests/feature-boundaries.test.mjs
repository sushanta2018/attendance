import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const featureRoot = fileURLToPath(new URL('../src/features/', import.meta.url));

async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      return entry.isDirectory() ? filesIn(target) : [target];
    }),
  );
  return files.flat().filter((file) => /\.(ts|tsx)$/.test(file));
}

test('features use public APIs and have no circular dependencies', async () => {
  const featureNames = (await readdir(featureRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const graph = new Map(featureNames.map((name) => [name, new Set()]));
  for (const file of await filesIn(featureRoot)) {
    const owner = path.relative(featureRoot, file).split(path.sep)[0];
    const source = await readFile(file, 'utf8');
    for (const match of source.matchAll(
      /(?:import|export)\s+(?:type\s+)?[\s\S]*?\sfrom\s*['"]([^'"]+)['"]/g,
    )) {
      const specifier = match[1];
      if (!specifier.startsWith('.')) continue;
      const target = path.resolve(path.dirname(file), specifier);
      const relative = path.relative(featureRoot, target);
      const [feature, ...internalPath] = relative.split(path.sep);
      if (!graph.has(feature) || feature === owner) continue;
      assert.equal(
        internalPath.length,
        0,
        `${path.relative(featureRoot, file)} must import ${feature} via its public index`,
      );
      graph.get(owner).add(feature);
    }
  }
  const visiting = new Set();
  const visited = new Set();
  function visit(feature) {
    assert.ok(
      !visiting.has(feature),
      `Circular feature dependency involving ${feature}`,
    );
    if (visited.has(feature)) return;
    visiting.add(feature);
    for (const dependency of graph.get(feature)) visit(dependency);
    visiting.delete(feature);
    visited.add(feature);
  }
  for (const feature of featureNames) visit(feature);
});
