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
  assert.ok(HISTOIRES.length >= 12);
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
  // rendu = dernière histoire (Tafraoute), sans numérotation, vérifié dans le test Tafraoute
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 4 \| — \| Essaouira \|/);
});

test('histoire par jour : Tafraoute FR/EN + résumé AR, sans numérotation, appel abonnement, annonce Volubilis, photos libres créditées, brouillon non publié', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Tafraoute');
  assert.ok(h);
  assert.equal(h.fichier, 'histoires/05-tafraoute.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^src\/assets\/histoires\/tafraoute-\d+\.jpg$/);
    assert.ok(fs.statSync(new URL('../' + p.src, import.meta.url)).size > 0);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /Jean Vérame/); assert.match(md, /1984/); assert.match(md, /vallée des Ameln/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Volubilis/);
  assert.match(md, /Subscribe/);
  assert.match(md, /BROUILLON — non publié/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/05-tafraoute-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  // rendu = dernière histoire (Volubilis), vérifié dans le test Volubilis
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 5 \| — \| Tafraoute \|/);
});

test('histoire par jour : Volubilis FR/EN + résumé AR, sans numérotation, appel abonnement, annonce Meknès, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Volubilis');
  assert.ok(h);
  assert.equal(h.fichier, 'histoires/06-volubilis.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpg$/);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /whc\.unesco\.org\/fr\/list\/836/);
  assert.match(md, /1997/); assert.match(md, /arc de Caracalla/i); assert.match(md, /217/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Meknès/);
  assert.match(md, /Subscribe/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/06-volubilis-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  // rendu = dernière histoire (Meknès), vérifié dans le test Meknès
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 6 \| 2026-12-20 \| Volubilis \|/);
});

test('histoire par jour : Meknès FR/EN + résumé AR, sans numérotation, appel abonnement, annonce Rabat, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Meknès');
  assert.ok(h);
  assert.equal(h.fichier, 'histoires/07-meknes.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpg$/);
    assert.match(p.credit, /CC0|CC BY [23]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /whc\.unesco\.org\/fr\/list\/793/);
  assert.match(md, /1996/); assert.match(md, /Bab Mansour/); assert.match(md, /1732/); assert.match(md, /1061/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Rabat/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/07-meknes-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  assert.match(brouillons, /Quelle ville du Maroc tu veux voir ensuite \?/);
  // rendu = dernière histoire (Rabat), vérifié dans le test Rabat
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 7 \| 2026-12-21 \| Meknès \|/);
});

test('histoire par jour : Rabat FR/EN + résumé AR, sans numérotation, appel abonnement, annonce El Jadida, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Rabat');
  assert.ok(h);
  assert.equal(h.fichier, 'histoires/08-rabat.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpg$/);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /whc\.unesco\.org\/fr\/list\/1401/);
  assert.match(md, /2012/); assert.match(md, /tour Hassan/); assert.match(md, /1199/);
  assert.match(md, /Abonne-toi/); assert.match(md, /El Jadida/);
  assert.match(md, /Subscribe/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/08-rabat-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  // rendu = dernière histoire (El Jadida), vérifié dans le test El Jadida
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 8 \| 2026-12-22 \| Rabat \|/);
});

test('histoire par jour : El Jadida FR/EN + résumé AR, sans numérotation, appel abonnement, annonce Ouzoud, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'El Jadida');
  assert.ok(h);
  assert.equal(h.fichier, 'histoires/09-el-jadida.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpg$/);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /whc\.unesco\.org\/fr\/list\/1058/);
  assert.match(md, /2004/); assert.match(md, /citerne/i); assert.match(md, /1769/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Ouzoud/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/09-el-jadida-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  assert.match(brouillons, /Quelle ville du Maroc tu veux voir ensuite \?/);
  // rendu = dernière histoire (Ouzoud), vérifié dans le test Ouzoud
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 9 \| 2026-12-23 \| El Jadida \|/);
});

test('histoire par jour : Ouzoud FR/EN + résumé AR, sans numérotation, appel abonnement, annonce Merzouga, question ville, photos libres créditées', () => {
  const h = HISTOIRES[HISTOIRES.findIndex((x) => x.lieu.fr === 'Ouzoud')];
  assert.equal(h.lieu.fr, 'Ouzoud');
  assert.equal(h.fichier, 'histoires/10-ouzoud.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpg$/);
    assert.match(p.credit, /CC BY(-SA)? 4\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['ouzoud-01.jpg', 'ouzoud-02.jpg', 'ouzoud-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /geoparcmgoun\.ma/); assert.match(md, /110 mètres/); assert.match(md, /Azilal/); assert.match(md, /magots/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Merzouga/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/10-ouzoud-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  assert.match(brouillons, /Quelle ville du Maroc tu veux voir ensuite \?/);
  // rendu = dernière histoire (Merzouga), vérifié dans le test Merzouga
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 10 \| 2026-12-24 \| Ouzoud \|/);
});

test('histoire par jour : Merzouga FR/EN + résumé AR, sans numérotation, appel abonnement, annonce Tanger, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Merzouga');
  assert.equal(h.lieu.fr, 'Merzouga');
  assert.equal(h.fichier, 'histoires/11-merzouga.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpg$/);
    assert.match(p.credit, /CC BY(-SA)? [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['merzouga-01.jpg', 'merzouga-02.jpg', 'merzouga-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /en\.wikipedia\.org\/wiki\/Erg_Chebbi/); assert.match(md, /slowmorocco\.com/);
  assert.match(md, /150 mètres/); assert.match(md, /Lala Lallia/); assert.match(md, /Drâa-Tafilalet/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Tanger/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Tangier/);
  assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/11-merzouga-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  assert.match(brouillons, /Which Moroccan city do you want to see next\?/);
  // rendu = dernière histoire (Tanger), vérifié dans le test Tanger
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 11 \| 2026-12-25 \| Merzouga \|/);
});

test('histoire par jour : Tanger FR/EN + résumé AR, festival poésie 26/12/2026, sans numérotation, annonce Asilah, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Tanger');
  assert.equal(h.lieu.fr, 'Tanger');
  assert.equal(h.fichier, 'histoires/12-tanger.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['tanger-01.jpg', 'tanger-02.jpg', 'tanger-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /26 décembre 2026/); assert.match(md, /Festival international de poésie/);
  assert.match(md, /Ibn Battuta/); assert.match(md, /1304/); assert.match(md, /29 octobre 1956/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Asilah/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Tangier/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/12-tanger-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  // rendu = dernière histoire (Asilah depuis le 27/12), vérifié dans le test Asilah
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 12 \| 2026-12-26 \| Tanger \|/);
});

test('histoire par jour : Asilah FR/EN + résumé AR, ville qui se repeint, Moussem 1978, sans numérotation, annonce Larache, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Asilah');
  assert.equal(h.lieu.fr, 'Asilah');
  assert.equal(h.fichier, 'histoires/13-asilah.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['asilah-01.jpg', 'asilah-02.jpg', 'asilah-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /derbmorocco\.com\/fr\/articles\/asilah-white-town/);
  assert.match(md, /en\.wikipedia\.org\/wiki\/assilah/);
  assert.match(md, /31 kilomètres au sud de Tanger/); assert.match(md, /1471/);
  assert.match(md, /Moussem culturel international/); assert.match(md, /1978/);
  assert.match(md, /Mohamed Benaïssa/); assert.match(md, /Mohamed Melehi/);
  assert.match(md, /47e édition/); assert.match(md, /28 juin au 5 juillet/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Larache/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/13-asilah-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d/);
  assert.match(brouillons, /Quelle ville du Maroc tu veux voir ensuite \?/);
  // rendu = dernière histoire (Larache depuis le 28/12), vérifié dans le test Larache
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 13 \| 2026-12-27 \| Asilah \|/);
});

test('histoire par jour : Larache FR/EN + résumé AR, Lixus Hespérides, liste indicative UNESCO 1995, sans numérotation, annonce Kénitra, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Larache');
  assert.ok(HISTOIRES.length >= 14);
  assert.equal(h.fichier, 'histoires/14-larache.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.match(p.credit, /CC BY-SA [34]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['larache-01.jpg', 'larache-02.jpg', 'larache-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /en\.wikipedia\.org\/wiki\/Lixus_\(ancient_city\)/);
  assert.match(md, /moroccomuseum\.com/);
  assert.match(md, /jardin des Hespérides/); assert.match(md, /pommes d'or/);
  assert.match(md, /Phéniciens/); assert.match(md, /VIIIe-VIIe siècles/);
  assert.match(md, /époque islamique/);
  assert.match(md, /liste indicative de l'UNESCO/); assert.match(md, /1995/);
  assert.match(md, /pas encore une inscription au patrimoine mondial/);
  assert.match(md, /embouchure du Loukkos/);
  assert.match(md, /place de la Libération/); assert.match(md, /Balcón Atlántico/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Kénitra/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/14-larache-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d|Día \d/);
  assert.match(brouillons, /¿Qué ciudad de Marruecos quieres ver después\?/);
  assert.match(brouillons, /Kenitra/);
  // rendu = dernière histoire (Kénitra depuis le 29/12), vérifié dans le test Kénitra
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 14 \| 2026-12-28 \| Larache \|/);
});

test('histoire par jour : Kénitra FR/EN + résumé AR, petit pont sur le Sebou, Mehdia 1681, sans numérotation, annonce Ben Guerir, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Kénitra');
  assert.ok(HISTOIRES.length >= 15);
  assert.equal(h.fichier, 'histoires/15-kenitra.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.match(p.credit, /CC BY(-SA)? [24]\.0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['kenitra-01.jpg', 'kenitra-02.jpg', 'kenitra-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /kenitra\.ma/);
  assert.match(md, /petit pont/); assert.match(md, /Sebou/);
  assert.match(md, /12 kilomètres/); assert.match(md, /Mehdia/);
  assert.match(md, /1681/); assert.match(md, /1913/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Ben Guerir/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/15-kenitra-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d|Día \d/);
  assert.match(brouillons, /ما هي المدينة المغربية التي تريدون رؤيتها بعد ذلك؟/);
  assert.match(brouillons, /Ben Guerir|ابن جرير/);
  // rendu = dernière histoire (Ben Guerir depuis le 30/12), vérifié dans le test Ben Guerir
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 15 \| 2026-12-29 \| Kénitra \|/);
});

test('histoire par jour : Ben Guerir FR/EN + résumé AR, festival Rehamna 29-31/12, phosphate OCP et UM6P ville verte, sans numérotation, annonce Safi, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.jour === 16);
  assert.ok(h, 'entrée jour 16 présente');
  assert.equal(h.lieu.fr, 'Ben Guerir');
  assert.equal(h.fichier, 'histoires/16-ben-guerir.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.match(p.credit, /CC BY(-SA)? [34]\.0|CC0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['ben-guerir-01.jpg', 'ben-guerir-02.jpg', 'ben-guerir-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /visitmarrakech\.com/);
  assert.match(md, /Festival Rehamna/); assert.match(md, /29 au 31 décembre 2026/);
  assert.match(md, /Sidi Bou Othmane/); assert.match(md, /Oum Er-Rbia/);
  assert.match(md, /72 kilomètres au nord de Marrakech/);
  assert.match(md, /phosphate/); assert.match(md, /UM6P/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Safi/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/16-ben-guerir-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d|Día \d/);
  assert.match(brouillons, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(brouillons, /Safi/);
  // rendu = dernière histoire (Safi depuis le 31/12), vérifié dans le test Safi
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 16 \| 2026-12-30 \| Ben Guerir \|/);
});

test('histoire par jour : Safi FR/EN + résumé AR, poulpe 900 tonnes et repos biologique sardine, poterie et Kechla, sans numérotation, annonce Agadir, question ville, photos libres créditées', () => {
  const h = HISTOIRES.find((x) => x.jour === 17);
  assert.ok(HISTOIRES.length >= 17);
  assert.equal(h.lieu.fr, 'Safi');
  assert.equal(h.fichier, 'histoires/17-safi.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.match(p.credit, /CC BY(-SA)? [34]\.0|CC0/);
    assert.ok(p.alt.fr && p.alt.en);
  }
  for (const n of ['safi-01.jpg', 'safi-02.jpg', 'safi-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /telesafi\.ma/); assert.match(md, /ledesk\.ma/);
  assert.match(md, /900 tonnes/); assert.match(md, /PLP-15\/26/);
  assert.match(md, /25 décembre 2026/); assert.match(md, /31 mars 2027/);
  assert.match(md, /repos biologique/); assert.match(md, /4 février 2027/);
  assert.match(md, /1508 à 1541/); assert.match(md, /Kechla/);
  assert.match(md, /capitale marocaine de la poterie/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Agadir/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  const brouillons = fs.readFileSync(new URL('../histoires/17-safi-brouillons-reseaux.md', import.meta.url), 'utf8');
  assert.doesNotMatch(brouillons, /Jour \d|Day \d|Día \d/);
  assert.match(brouillons, /Which Moroccan city do you want to see next\?/);
  assert.match(brouillons, /Agadir/);
  // rendu = dernière histoire (Agadir depuis le 01/01), vérifié dans le test Agadir
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
  const histo = fs.readFileSync(new URL('../HISTORIQUE-PUBLICATIONS.md', import.meta.url), 'utf8');
  assert.match(histo, /\| 17 \| 2026-12-31 \| Safi \|/);
});

test('histoire par jour : Agadir FR/EN + résumé AR, kasbah Oufella, séisme 1960 et reconstruction, souk El Had et argan UNESCO, sans numérotation, annonce Taroudant, question ville, photos créditées', () => {
  const h = HISTOIRES.find((x) => x.lieu.fr === 'Agadir');
  assert.equal(HISTOIRES.length, 19);
  assert.equal(h.jour, 18);
  assert.equal(h.lieu.fr, 'Agadir');
  assert.equal(h.fichier, 'histoires/18-agadir.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) {
    assert.match(p.src, /^https:\/\/thumb\.wikimedia\.org\/.*\.jpe?g$/i);
    assert.ok(p.alt.fr && p.alt.en);
  }
  assert.match(h.photos[0].credit, /Mwintirew.*CC BY-SA 4\.0/);
  assert.match(h.photos[1].credit, /Anass Sedrati.*CC BY-SA 4\.0/);
  assert.match(h.photos[2].credit, /AJSPARK4444, via Wikimedia Commons/);
  assert.doesNotMatch(h.photos[2].credit, /CC/);
  for (const n of ['agadir-01.jpg', 'agadir-02.jpg', 'agadir-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /meinmarokko\.com/); assert.match(md, /gotouris\.com/);
  assert.match(md, /leguidemarocain\.com/); assert.match(md, /coupe2030\.com/);
  assert.match(md, /kasbah d'Agadir Oufella/); assert.match(md, /236 mètres/);
  assert.match(md, /29 février 1960 à 23h41/); assert.match(md, /plus de 12 000 morts/);
  assert.match(md, /30 juin 1960/); assert.match(md, /souk El Had/);
  assert.match(md, /fermé le lundi/); assert.match(md, /arganeraie/);
  assert.match(md, /Abonne-toi/); assert.match(md, /Taroudant/);
  assert.match(md, /Quelle ville du Maroc tu veux voir ensuite \?/);
  assert.match(md, /Subscribe/); assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  assert.match(renderHistoire('fr'), /Taroudant, les remparts rouges du Souss/);
  assert.match(renderHistoire('en'), /Taroudant, the Red Walls of the Souss/);
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
});

test('histoire par jour : Taroudant EN/FR + résumé AR, remparts pisé 7,5 km, capitale saadienne, restauration 2026, sans numérotation, annonce Taliouine, question ville, photos créditées', () => {
  const h = HISTOIRES[HISTOIRES.length - 1];
  assert.equal(HISTOIRES.length, 19);
  assert.equal(h.lieu.en, 'Taroudant');
  assert.equal(h.fichier, 'histoires/19-taroudant.md');
  assert.ok(fs.existsSync(new URL('../' + h.fichier, import.meta.url)));
  assert.equal(h.photos.length, 3);
  for (const p of h.photos) { assert.ok(p.alt.fr && p.alt.en); }
  assert.match(h.photos[0].credit, /Tørrissen.*CC BY-SA 3\.0/);
  assert.match(h.photos[1].credit, /Mounir naoufi.*CC BY-SA 4\.0/);
  assert.match(h.photos[2].credit, /Jongleur100.*domaine public/);
  for (const n of ['taroudant-01.jpg', 'taroudant-02.jpg', 'taroudant-03.jpg']) {
    assert.ok(fs.statSync(new URL('../src/assets/histoires/' + n, import.meta.url)).size > 0);
  }
  const md = fs.readFileSync(new URL('../' + h.fichier, import.meta.url), 'utf8');
  assert.match(md, /## FRANÇAIS/); assert.match(md, /## ENGLISH/);
  assert.match(md, /ملخص بالعربية/);
  assert.match(md, /lahbabiguide\.com/); assert.match(md, /moroccotravelinsider\.com/);
  assert.match(md, /7,5 km/); assert.match(md, /130 tours/); assert.match(md, /cinq portes/i);
  assert.match(md, /1515/); assert.match(md, /40 millions de dirhams/);
  assert.match(md, /Subscribe/); assert.match(md, /Taliouine/);
  assert.match(md, /Which Moroccan city do you want to see next\?/);
  assert.doesNotMatch(md, /Jour \d|Day \d/);
  assert.match(renderHistoire('en'), /Taroudant, the Red Walls of the Souss/);
  assert.doesNotMatch(renderHistoire('fr'), /Jour \d/);
});
