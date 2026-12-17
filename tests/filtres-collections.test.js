import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const src = readFileSync('src/store.js', 'utf8');

test('chaque filtre Collections affiche des concepts (aucun filtre vide)', () => {
  const cats = [...src.matchAll(/cat:(\d+)/g)].map((m) => Number(m[1]));
  const ext = [...src.matchAll(/\['[a-z-]+',(\d+),/g)].map((m) => Number(m[1]));
  const all = [...cats, ...ext];
  assert.ok(all.length >= 38, `concepts: ${all.length}`);
  for (let i = 1; i <= 11; i++) assert.ok(all.filter((c) => c === i).length > 0, `catégorie ${i} vide`);
  assert.match(src, /products\.some\(p=>p\.cat===i\)/, 'filtres vides non masqués');
});

test('chaque catégorie Collections a une vraie photo VIP existante', () => {
  const block = src.match(/const visualAssets=\{([^}]*)\}/)[1];
  const files = [...block.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.equal(files.length, 11);
  for (const f of files) {
    assert.ok(f.startsWith('src/assets/vip/') && f.endsWith('.webp'), `visuel générique: ${f}`);
    assert.ok(existsSync(f), `manquant: ${f}`);
  }
});
