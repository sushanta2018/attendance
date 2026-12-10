export const PRIMITIVES = 'Attendly / Primitives/Base';
export const SEMANTICS = 'Attendly / Semantic/Light';
export const METRICS = 'Attendly / Metrics/Base';
export const STYLES = 'Attendly / Styles';
export const COLLECTIONS = [
  { id: 'VariableCollectionId:2:34', modeId: '2:3', set: PRIMITIVES },
  { id: 'VariableCollectionId:2:35', modeId: '2:4', set: SEMANTICS },
  { id: 'VariableCollectionId:2:36', modeId: '2:5', set: METRICS },
] as const;

export type Snapshot = Record<string, Record<string, string | number>>;
type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
type JsonObject = { [key: string]: Json };

function object(value: Json | undefined, label: string): JsonObject {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error(`Expected an object at ${label}.`);
  return value;
}

export function mergeColors(
  source: Json,
  snapshot: Snapshot,
): { data: Json; changed: boolean } {
  const data = structuredClone(source);
  const root = object(data, 'token file');
  let changed = false;
  for (const collection of COLLECTIONS) {
    const target = object(root[collection.set], collection.set);
    const entries = snapshot[collection.set];
    if (!entries || Object.keys(entries).length === 0)
      throw new Error(`No variables for ${collection.set}.`);
    const seen = new Set<string>();
    const visit = (node: JsonObject, path: string[]) => {
      for (const [name, value] of Object.entries(node)) {
        if (name.startsWith('$')) continue;
        const next = [...path, name];
        if (!value || typeof value !== 'object' || Array.isArray(value))
          continue;
        if (
          ['color', 'number', 'text'].includes(
            String(value.$type ?? value.type),
          )
        ) {
          const key = next.join('/');
          const nextValue = entries[key];
          if (nextValue === undefined)
            throw new Error(
              `Figma variable missing or renamed: ${collection.set} / ${key}.`,
            );
          const valueKey = '$value' in value ? '$value' : 'value';
          if (value[valueKey] !== nextValue) {
            value[valueKey] = nextValue;
            changed = true;
          }
          seen.add(key);
        } else visit(value as JsonObject, next);
      }
    };
    visit(target, []);
    for (const key of Object.keys(entries))
      if (!seen.has(key))
        throw new Error(
          `Variable not found in token export: ${collection.set} / ${key}. Import newly added or renamed variables with Tokens Studio first.`,
        );
  }
  const styles = snapshot[STYLES];
  if (
    !styles ||
    typeof styles.text !== 'string' ||
    typeof styles.effects !== 'string'
  )
    throw new Error('Figma styles snapshot is missing.');
  const extensions =
    root.$extensions === undefined
      ? {}
      : object(root.$extensions, '$extensions');
  const key = 'com.attendly.figma.styles';
  const nextStyles = {
    text: JSON.parse(styles.text) as Json,
    effects: JSON.parse(styles.effects) as Json,
  };
  if (JSON.stringify(extensions[key]) !== JSON.stringify(nextStyles)) {
    extensions[key] = nextStyles;
    root.$extensions = extensions;
    changed = true;
  }
  return { data, changed };
}

export function formatColor(color: {
  r: number;
  g: number;
  b: number;
  a?: number;
}): string {
  const values = [color.r, color.g, color.b, color.a ?? 1];
  if (values.some((n) => !Number.isFinite(n) || n < 0 || n > 1))
    throw new Error('Invalid Figma color.');
  const bytes = values.map((n) =>
    Math.round(n * 255)
      .toString(16)
      .padStart(2, '0'),
  );
  return `#${bytes.slice(0, 3).join('')}${bytes[3] === 'ff' ? '' : bytes[3]}`;
}
