import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const base = new URL('../', import.meta.url);

export function convertTokens(source, mapping, current) {
  const result = structuredClone(current);
  const read = (path) => {
    const parts = path.split('.');
    const lookup = (root) => parts.reduce((entry, part) => entry?.[part], root);
    const value =
      lookup(source) ??
      lookup(source.global) ??
      lookup(source['Attendly / Primitives/Base']);
    if (value === undefined)
      throw new Error(`Missing Tokens Studio value: ${path}`);
    return value;
  };
  const resolve = (value, visited = new Set()) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      if ('value' in value || '$value' in value)
        return resolve(value.value ?? value.$value, visited);
      throw new Error('Expected a scalar token value');
    }
    if (typeof value !== 'string' && typeof value !== 'number')
      throw new Error('Unsupported token value');
    if (typeof value === 'string') {
      const alias = value.match(/^\{([^{}]+)\}$/);
      if (alias) {
        if (visited.has(alias[1]))
          throw new Error(`Circular token alias: ${alias[1]}`);
        visited.add(alias[1]);
        return resolve(read(alias[1]), visited);
      }
    }
    return value;
  };
  for (const [target, spec] of Object.entries(mapping)) {
    const [group, name, ...extra] = target.split('.');
    if (
      !name ||
      extra.length ||
      !/^[a-z0-9-]+$/.test(group) ||
      !/^[a-z0-9-]+$/.test(name)
    )
      throw new Error(`Invalid target: ${target}`);
    let value;
    if (spec.property) {
      const token = read(spec.path);
      const composite = token?.value ?? token?.$value;
      if (
        !composite ||
        typeof composite !== 'object' ||
        !(spec.property in composite)
      )
        throw new Error(
          `Missing typography property ${spec.property} in ${spec.path}`,
        );
      value = resolve(composite[spec.property]);
    } else {
      value = resolve(read(spec.path));
    }
    if (spec.unit && typeof value === 'number') value = `${value}${spec.unit}`;
    value = String(value);
    if (!value || /[;{}\n\r]/.test(value))
      throw new Error(`Unsafe value for ${target}`);
    result[group] ??= {};
    result[group][name] = value;
  }
  return result;
}

async function main() {
  const load = async (file) =>
    JSON.parse(await readFile(new URL(file, base), 'utf8'));
  const [source, fallback, mapping, current] = await Promise.all([
    JSON.parse(
      await readFile(
        new URL('../../../attendance.json', import.meta.url),
        'utf8',
      ),
    ),
    load('tokens-studio/global.json'),
    load('tokens-studio/mapping.json'),
    load('tokens.json'),
  ]);
  const output = convertTokens({ ...source, ...fallback }, mapping, current);
  await writeFile(
    new URL('tokens.json', base),
    `${JSON.stringify(output, null, 2)}\n`,
  );
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await main();
