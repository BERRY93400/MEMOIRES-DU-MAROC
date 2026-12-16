import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../src/store.js', import.meta.url), 'utf8');
const required = ['magnet','sticker','bracelet','bookmark','postcard','patch','luggage-tag','keychain','badge','gift-box'];

test('ten small accessory concepts exist with four-language product fields and no sales claims', () => {
  for (const id of required) {
    const marker = `id:'accessory-${id}'`;
    const start = src.indexOf(marker);
    assert.notEqual(start, -1, `missing ${id}`);
    const card = src.slice(start, src.indexOf('\n', start));
    for (const lang of ['fr','en','ar','es']) assert.ok(card.includes(`${lang}:`), `${id} missing ${lang}`);
    assert.match(card, /cat:6/);
    assert.match(card, /entry:/);
  }
  assert.match(src, /'Petits accessoires'/);
  assert.match(src, /'Small accessories'/);
  assert.match(src, /'إكسسوارات صغيرة'/);
  assert.match(src, /'Pequeños accesorios'/);
  assert.match(src, /Prix non défini/);
  assert.match(src, /no products available/);
});
