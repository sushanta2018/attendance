/** Resolve a mapped semantic color, following cross-collection aliases. */
export function resolveColor(meta, id, modeId, visited = new Set()) {
  if (visited.has(id)) throw new Error(`Circular Figma variable alias: ${id}`);
  visited.add(id);
  const variable = meta.variables[id];
  if (!variable) throw new Error(`Missing Figma variable: ${id}`);
  if (variable.resolvedType !== 'COLOR')
    throw new Error(
      `Unsupported Figma variable type for ${id}: ${variable.resolvedType}`,
    );
  const value = variable.valuesByMode[modeId];
  if (!value) throw new Error(`Missing mode ${modeId} for ${id}`);
  if (value.type === 'VARIABLE_ALIAS') {
    const target = meta.variables[value.id];
    if (!target) throw new Error(`Missing alias target ${value.id}`);
    const collection = meta.variableCollections[target.variableCollectionId];
    if (!collection?.defaultModeId)
      throw new Error(`Missing default mode for alias ${value.id}`);
    return resolveColor(
      meta,
      value.id,
      target.variableCollectionId === variable.variableCollectionId
        ? modeId
        : collection.defaultModeId,
      visited,
    );
  }
  if (
    ![value.r, value.g, value.b, value.a].every(
      (n) => typeof n === 'number' && n >= 0 && n <= 1,
    )
  )
    throw new Error(`Invalid color value for ${id}`);
  const hex = (n) =>
    Math.round(n * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${hex(value.r)}${hex(value.g)}${hex(value.b)}${value.a < 1 ? hex(value.a) : ''}`;
}
