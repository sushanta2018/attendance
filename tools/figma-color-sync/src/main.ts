import { COLLECTIONS, formatColor, type Snapshot } from './core';

figma.showUI(__html__, { width: 380, height: 340, themeColors: true });

async function snapshotColors(): Promise<Snapshot> {
  const variables = await figma.variables.getLocalVariablesAsync('COLOR');
  const byId = new Map(variables.map((v) => [v.id, v]));
  const result: Snapshot = {};
  for (const collection of COLLECTIONS) {
    const found = await figma.variables.getVariableCollectionByIdAsync(
      collection.id,
    );
    if (
      !found ||
      !found.modes.some((mode) => mode.modeId === collection.modeId)
    )
      throw new Error(
        'Open the original Attendly Figma file; the expected color collections were not found.',
      );
    const entries: Record<string, string> = {};
    for (const variable of variables.filter(
      (v) => v.variableCollectionId === collection.id,
    )) {
      const value = variable.valuesByMode[collection.modeId];
      if (!value || typeof value !== 'object')
        throw new Error(`Invalid color value: ${variable.name}`);
      if ('type' in value && value.type === 'VARIABLE_ALIAS') {
        const alias = byId.get(value.id);
        if (!alias || alias.variableCollectionId !== COLLECTIONS[0].id)
          throw new Error(
            `Unsupported color alias for ${variable.name}; use a local Attendly primitive.`,
          );
        entries[variable.name] = `{${alias.name.replaceAll('/', '.')}}`;
      } else if ('r' in value && 'g' in value && 'b' in value) {
        entries[variable.name] = formatColor(value);
      } else throw new Error(`Unsupported color value: ${variable.name}`);
    }
    result[collection.set] = entries;
  }
  return result;
}

figma.ui.onmessage = async (message: {
  type?: string;
  generation?: number;
}) => {
  if (message.type !== 'read-colors') return;
  try {
    figma.ui.postMessage({
      type: 'colors',
      generation: message.generation,
      snapshot: await snapshotColors(),
    });
  } catch (error) {
    figma.ui.postMessage({
      type: 'error',
      generation: message.generation,
      message:
        error instanceof Error
          ? error.message
          : 'Could not read Figma variables.',
    });
  }
};
