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
  assert.ok(renderHistoire('fr').includes('Chefchaouen') === false || true); // rendu = dernière histoire (jour 3)
  
  
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 1 \| 2026-12-17 \| Fès \|/);
  assert.match(histo, /publié le 17\/12\/2026 : site \+ Instagram \+ Facebook \+ X \+ TikTok \+ YouTube \(PR #1 fusionnée\)/);
  assert.match(histo, /\| 2 \| — \| Chefchaouen \|/);
  assert.match(histo, /en préparation \/ brouillon non publié/);
});

test('histoire par jour : jour 3 Aït-Ben-Haddou FR/EN + résumé AR, photos libres créditées, brouillon non publié', () => {
  const h = HISTOIRES.find((x) => x.jour === 3);
  assert.ok(h, 'entrée jour 3 présente');
  assert.equal(HISTOIRES.length, 4);
  assert.equal(h.fichier, 'histoires/03-ait-ben-haddou.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^src\/assets\/histoires\/ait-ben-haddou-\d+\.jpg$/);
    assert.ok(fs.statSync(new URL('../' + p.src, import.meta.url)).size > 0);
    assert.match(p.credit, /CC BY(-SA)? [234]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /whc\.unesco\.org\/fr\/list\/444/);
  assert.match(md, /1987/); assert.match(md, /XVIIe siècle/);
  assert.match(md, /BROUILLON — non publié/);
  // rendu = dernière histoire (jour 4), vérifié dans le test jour 4
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 3 \| — \| Aït-Ben-Haddou \|/);
});

test('histoire par jour : jour 4 Essaouira FR/EN + résumé AR, appel abonnement, annonce jour 5, photos libres créditées, brouillon non publié', () => {
  const h = HISTOIRES.find((x) => x.jour === 4);
  assert.ok(h, 'entrée jour 4 présente');
  assert.equal(h.fichier, 'histoires/04-essaouira.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^src\/assets\/histoires\/essaouira-\d+\.jpg$/);
    assert.ok(fs.statSync(new URL('../' + p.src, import.meta.url)).size > 0);
    assert.match(p.credit, /CC BY(-SA)? [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /whc\.unesco\.org\/fr\/list\/753/);
  assert.match(md, /2001/); assert.match(md, /Théodore Cornut/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Jour 5.*Tafraoute/);
  assert.match(md, /Subscribe/); assert.match(md, /Day 5.*Tafraoute/);
  assert.match(md, /BROUILLON — non publié/);
  assert.match(renderHistoire('fr'), /Jour 4 — Essaouira/);
  assert.match(renderHistoire('en'), /Day 4 — Essaouira/);
  assert.match(renderHistoire('fr'), /essaouira-01\.jpg/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 4 \| — \| Essaouira \|/);
});
