import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

test('every mapped icon has source SVGs and a nonempty TTF glyph', async () => {
  const manifest = JSON.parse(
    await readFile(new URL('icon-manifest.json', root), 'utf8'),
  );
  const font = await readFile(
    new URL('src/generated/attendly-icons.ttf', root),
  );
  const tables = {};
  for (let i = 0; i < font.readUInt16BE(4); i++) {
    const record = 12 + i * 16;
    tables[font.toString('ascii', record, record + 4)] = font.readUInt32BE(
      record + 8,
    );
  }
  for (const name of ['cmap', 'head', 'loca', 'glyf'])
    assert.ok(tables[name], `missing ${name} table`);
  const cmap = tables.cmap;
  let format4;
  for (let i = 0; i < font.readUInt16BE(cmap + 2); i++) {
    const subtable = cmap + font.readUInt32BE(cmap + 4 + i * 8 + 4);
    if (font.readUInt16BE(subtable) === 4) {
      format4 = subtable;
      break;
    }
  }
  assert.ok(format4, 'missing Unicode cmap format 4');
  const segments = font.readUInt16BE(format4 + 6) / 2;
  const ends = format4 + 14;
  const starts = ends + 2 * segments + 2;
  const deltas = starts + 2 * segments;
  const ranges = deltas + 2 * segments;
  const longLoca = font.readInt16BE(tables.head + 50) === 1;
  const glyphOffset = (index) =>
    longLoca
      ? font.readUInt32BE(tables.loca + index * 4)
      : font.readUInt16BE(tables.loca + index * 2) * 2;
  assert.equal(
    new Set(Object.values(manifest)).size,
    Object.keys(manifest).length,
  );
  for (const [name, code] of Object.entries(manifest)) {
    assert.ok(
      (await stat(new URL(`assets/svg/${name}.svg`, root))).size > 0,
      `${name} source missing`,
    );
    assert.ok(
      (await stat(new URL(`assets/outlined/${name}.svg`, root))).size > 0,
      `${name} outline missing`,
    );
    let glyph = 0;
    for (let i = 0; i < segments; i++) {
      if (
        code < font.readUInt16BE(starts + 2 * i) ||
        code > font.readUInt16BE(ends + 2 * i)
      )
        continue;
      const delta = font.readInt16BE(deltas + 2 * i);
      const range = font.readUInt16BE(ranges + 2 * i);
      glyph =
        range === 0
          ? (code + delta) & 0xffff
          : font.readUInt16BE(
              ranges +
                2 * i +
                range +
                2 * (code - font.readUInt16BE(starts + 2 * i)),
            );
      if (range && glyph) glyph = (glyph + delta) & 0xffff;
      break;
    }
    assert.ok(glyph > 0, `${name} missing from font cmap`);
    assert.ok(
      glyphOffset(glyph + 1) > glyphOffset(glyph),
      `${name} has an empty glyph`,
    );
  }
});
