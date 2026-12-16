import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const code = fs.readFileSync(new URL('../src/womens.js', import.meta.url), 'utf8');
test('women collection includes required apparel, leather goods, accessories and gift concepts', () => {
  for (const term of ['T-shirt zellige','Caftan contemporain','Sac à main','Sac bandoulière','Sac à dos','Porte-cartes','Boucles d’oreilles','Foulard','Babouches','Accessoire pour cheveux','Boîte à bijoux','Miroir de poche','Coffret cadeau']) assert.ok(code.includes(term), `missing ${term}`);
  for (const lang of ['fr','en','ar','es']) assert.match(code, new RegExp(`${lang}:\\{title:`));
  assert.match(code,/Matière et origine : à vérifier/);
  assert.match(code,/No cosmetic formula is offered/);
  assert.match(code,/Prix non défini/);
});
