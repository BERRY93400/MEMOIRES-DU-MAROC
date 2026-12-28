import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ARTICLES, CATEGORIES, renderRubrique } from '../src/actualites.js';

test('actualités + Maroc 2030 : 11 + 5 articles FR/EN sourcés, fichiers et images existent', () => {
  assert.equal(ARTICLES.filter((a) => a.rubrique === 'actualites').length, 11);
  assert.equal(ARTICLES.filter((a) => a.rubrique === 'maroc2030').length, 5);
  const ids = new Set(ARTICLES.map((a) => a.id));
  assert.equal(ids.size, ARTICLES.length);
  for (const a of ARTICLES) {
    assert.ok(CATEGORIES[a.categorie], a.id);
    assert.match(a.publie, /^\d{4}-\d{2}-\d{2}$/); assert.match(a.maj, /^\d{4}-\d{2}-\d{2}$/);
    for (const l of ['fr', 'en']) {
      assert.ok(a.titre[l] && a.resume[l] && a.corps[l].length >= 3, `${a.id} ${l}`);
      assert.ok(a.image.alt[l]);
    }
    assert.ok(a.sources.length >= 2 && a.sources.every((s) => s.titre && s.url), a.id);
    for (const r of a.associes) assert.ok(ids.has(r), `${a.id} -> ${r}`);
    assert.ok(fs.statSync(new URL('../' + a.image.src, import.meta.url)).size > 0, a.image.src);
    const md = fs.readFileSync(new URL('../' + a.fichier, import.meta.url), 'utf8');
    assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/); assert.match(md, /## Sources/);
  }
});

test('faits clés : UNESCO caftan 10/12/2025, FIFA 2030 confirmé vs en attente', () => {
  const all = JSON.stringify(ARTICLES);
  assert.match(all, /10 décembre 2025/); assert.match(all, /02077/);
  assert.match(all, /11 décembre 2024/);
  assert.match(all, /aucune décision finale/);
  assert.doesNotMatch(all, /finale au Grand Stade Hassan II confirmée/);
  assert.match(all, /17,38 millions/); assert.match(all, /21,8 millions/); assert.match(all, /dossier.*2027|2027.*UNESCO/); assert.doesNotMatch(all, /zellige marocain inscrit.*UNESCO.*2026/);
  assert.match(all, /16 décembre 2026/); assert.match(all, /Tareq Bakari/); assert.match(all, /24 sites/); assert.match(all, /sauvegarde urgente/); assert.match(all, /12 décembre 2026/); assert.match(all, /quatrième mandat/);
  assert.match(all, /meilleur arrière droit du monde/); assert.match(all, /267 points/);
  assert.match(all, /29 au jeudi 31 décembre 2026/); assert.match(all, /plus de 160 artisans/);
  assert.match(all, /26 février 2027/); assert.match(all, /18 mars 2027/);
  assert.doesNotMatch(all, /finale du Mondial 2030 (?:est|sera) au Grand Stade/);
});

test('rendu rubriques 4 langues interface, catégories et filtre', () => {
  for (const lang of ['fr', 'en', 'ar', 'es']) {
    assert.match(renderRubrique('actualites', lang), /actualites-title/);
    assert.match(renderRubrique('maroc2030', lang), /maroc2030-title/);
  }
  assert.match(renderRubrique('actualites', 'fr'), /Actualités du Maroc/);
  assert.match(renderRubrique('maroc2030', 'en'), /Morocco 2030/);
  const filtered = renderRubrique('actualites', 'fr', 'patrimoine');
  assert.match(filtered, /caftan/); assert.doesNotMatch(filtered, /id="article-fes-jour-1"/);
});
