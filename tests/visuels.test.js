import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { PRODUCTS, PRODUCT_VISUALS, COLLECTION_VISUALS, UNIVERS_VISUALS, HERO_VISUAL, productVisual } from '../src/boutique-core.js';

test('chaque concept (38) a son propre visuel dédié, sans répétition', () => {
  assert.equal(PRODUCTS.length, 38);
  const visuals = PRODUCTS.map((p) => PRODUCT_VISUALS[p.id]);
  assert.ok(visuals.every(Boolean), 'visuel manquant');
  assert.equal(new Set(visuals).size, 38, 'visuels en double');
  for (const p of PRODUCTS) assert.equal(productVisual(p), PRODUCT_VISUALS[p.id]);
});

test('tous les fichiers visuels existent et sont non vides', () => {
  const all = [...Object.values(PRODUCT_VISUALS), ...Object.values(COLLECTION_VISUALS),
    ...UNIVERS_VISUALS.map((u) => u.img), HERO_VISUAL, 'src/assets/volubilis.jpg'];
  for (const f of new Set(all)) {
    assert.ok(existsSync(f), `manquant: ${f}`);
    assert.ok(statSync(f).size > 1000, `trop petit: ${f}`);
  }
});

test('univers direction artistique : médina, riad/zellige, streetwear en 4 langues', () => {
  assert.equal(UNIVERS_VISUALS.length, 3);
  for (const u of UNIVERS_VISUALS) for (const l of ['fr', 'en', 'ar', 'es']) assert.ok(u.name[l]);
});
