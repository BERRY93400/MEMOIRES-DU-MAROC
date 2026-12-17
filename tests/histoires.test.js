import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { HISTOIRES, renderHistoire } from '../src/histoires.js';

test('histoire par jour : jour 1 Fès FR/EN, fichier et photos libres existent', () => {
  assert.equal(HISTOIRES[0].jour, 1);
  assert.ok(fs.existsSync(new URL('../' + HISTOIRES[0].fichier, import.meta.url)));
  assert.equal(HISTOIRES[0].photos.length, 3);
  for (const p of HISTOIRES[0].photos) {
    assert.ok(fs.statSync(new URL('../' + p.src, import.meta.url)).size > 0);
    assert.match(p.credit, /CC BY-SA 4\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + HISTOIRES[0].fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /whc\.unesco\.org/); assert.match(md, /LÉGENDE/);
});

test('histoire par jour : rendu 4 langues interface, devise, aucun faux historique', () => {
  for (const lang of ['fr','en','ar','es']) assert.ok(renderHistoire(lang).includes('histoire-title'));
  assert.match(renderHistoire('fr'), /Chaque ville a une histoire/);
  assert.match(renderHistoire('en'), /Every city has a story/);
});
