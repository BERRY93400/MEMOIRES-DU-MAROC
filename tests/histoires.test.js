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

test('histoire par jour : jour 2 Chefchaouen FR/EN + résumé AR, photos libres créditées, brouillon non publié', () => {
  const h = HISTOIRES.find((x) => x.jour === 2);
  assert.ok(h, 'entrée jour 2 présente');
  assert.equal(h.fichier, 'histoires/02-chefchaouen.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^src\/assets\/histoires\/chefchaouen-\d+\.jpg$/);
    assert.ok(fs.statSync(new URL('../' + p.src, import.meta.url)).size > 0);
    assert.match(p.credit, /CC0|CC BY(-SA)? [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /1471/); assert.match(md, /diète méditerranéenne/);
  assert.match(md, /pas\*\* la médina de Chefchaouen qui est inscrite au patrimoine mondial/);
  assert.match(md, /BROUILLON — non publié/);
  assert.match(renderHistoire('fr'), /Jour 2 — Chefchaouen/);
  assert.match(renderHistoire('en'), /Day 2 — Chefchaouen/);
  assert.match(renderHistoire('fr'), /chefchaouen-01\.jpg/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 1 \| 2026-12-17 \| Fès \|/);
  assert.match(histo, /publié le 17\/12\/2026 : site \+ Instagram \+ Facebook \+ X \+ TikTok \+ YouTube \(PR #1 fusionnée\)/);
  assert.match(histo, /\| 2 \| — \| Chefchaouen \|/);
  assert.match(histo, /en préparation \/ brouillon non publié/);
});
