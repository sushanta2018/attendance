import { COLLECTIONS, STYLES, formatColor, type Snapshot } from './core';

figma.showUI(__html__, { width: 380, height: 340, themeColors: true });

async function snapshotColors(): Promise<Snapshot> {
  const variables = await figma.variables.getLocalVariablesAsync();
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
    const entries: Record<string, string | number> = {};
    for (const variable of variables.filter(
      (v) => v.variableCollectionId === collection.id,
    )) {
      const value = variable.valuesByMode[collection.modeId];
      if (typeof value === 'number' && Number.isFinite(value)) {
        entries[variable.name] = value;
        continue;
      }
      if (typeof value === 'string') {
        entries[variable.name] = value;
        continue;
      }
      if (!value || typeof value !== 'object')
        throw new Error(`Invalid variable value: ${variable.name}`);
      if ('type' in value && value.type === 'VARIABLE_ALIAS') {
        const alias = byId.get(value.id);
        if (
          !alias ||
          (alias.variableCollectionId !== collection.id &&
            alias.variableCollectionId !== COLLECTIONS[0].id)
        )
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
  const text = await figma.getLocalTextStylesAsync();
  const effects = await figma.getLocalEffectStylesAsync();
  result[STYLES] = {
    text: JSON.stringify(
      text
        .filter((style) => style.name.startsWith('Attendly / '))
        .map((style) => ({
          id: style.id,
          name: style.name,
          fontName: style.fontName,
          fontSize: style.fontSize,
          lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing,
          textCase: style.textCase,
          textDecoration: style.textDecoration,
          paragraphIndent: style.paragraphIndent,
          paragraphSpacing: style.paragraphSpacing,
        }))
        .sort((a, b) => a.id.localeCompare(b.id)),
    ),
    effects: JSON.stringify(
      effects
        .filter((style) => style.name.startsWith('Attendly / '))
        .map((style) => ({
          id: style.id,
          name: style.name,
          effects: style.effects,
        }))
        .sort((a, b) => a.id.localeCompare(b.id)),
    ),
  };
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
