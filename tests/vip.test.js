import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { COLLECTIONS, PRODUCTS, PRODUCT_VISUALS, COLLECTION_VISUALS, productVisual, validateVipEntry, sanitizeVipList, vipStats, vipToCsv } from '../src/boutique-core.js';

test('VIP : 9 collections ont un visuel de présentation existant', () => {
  for (const c of COLLECTIONS) {
    assert.ok(COLLECTION_VISUALS[c.id], c.id);
    assert.ok(fs.existsSync(new URL('../' + COLLECTION_VISUALS[c.id], import.meta.url)), COLLECTION_VISUALS[c.id]);
  }
});
test('VIP : 18 visuels produits dédiés, maroquinerie complète, fichiers présents', () => {
  assert.equal(Object.keys(PRODUCT_VISUALS).length, 18);
  for (const p of PRODUCTS.filter((v) => v.collection === 'maroquinerie'))
    assert.ok(PRODUCT_VISUALS[p.id], p.id);
  for (const path of Object.values(PRODUCT_VISUALS)) {
    assert.ok(path.startsWith('src/assets/vip/') && path.endsWith('.webp'), path);
    assert.ok(fs.existsSync(new URL('../' + path, import.meta.url)), path);
  }
  for (const p of PRODUCTS) assert.ok(productVisual(p).startsWith('src/assets/'), p.id);
});
test('VIP : validation — consentement obligatoire, e-mail, produit souhaité', () => {
  const base = { firstName: 'Lina', email: 'lina@example.com', wanted: ['mar-sac-main'], consent: true, lang: 'fr' };
  assert.equal(validateVipEntry(base).ok, true);
  assert.ok(validateVipEntry({ ...base, consent: false }).errors.includes('consent'));
  assert.ok(validateVipEntry({ ...base, email: 'pas-un-email' }).errors.includes('email'));
  assert.ok(validateVipEntry({ ...base, email: 'a@b' }).errors.includes('email'));
  assert.ok(validateVipEntry({ ...base, wanted: [] }).errors.includes('wanted'));
  assert.ok(validateVipEntry({ ...base, wanted: ['inconnu'] }).errors.includes('wanted'));
  assert.ok(validateVipEntry({ ...base, firstName: '  ' }).errors.includes('firstName'));
  assert.equal(validateVipEntry({ ...base, email: '"><script>@x.com' }).ok, false);
});
test('VIP : sanitize + statistiques de demande + CSV', () => {
  const list = sanitizeVipList([
    { firstName: 'A', email: 'a@example.com', wanted: ['mar-sac-main', 'fem-caftan'], consent: true, lang: 'fr', at: '2026-12-17' },
    { firstName: 'B', email: 'b@example.com', wanted: ['mar-sac-main'], consent: true, lang: 'ar', at: '2026-12-17' },
    { firstName: 'C', email: 'invalide', wanted: ['uni-mug'], consent: true },
    { firstName: 'D', email: 'd@example.com', wanted: ['uni-mug'], consent: false },
    'garbage', null,
  ]);
  assert.equal(list.length, 2);
  const stats = vipStats(list);
  assert.equal(stats.total, 2);
  assert.equal(stats.ranking[0].id, 'mar-sac-main');
  assert.equal(stats.ranking[0].count, 2);
  const csv = vipToCsv(list);
  assert.ok(csv.startsWith('date;prenom;email;langue;produits_souhaites'));
  assert.ok(csv.includes('a@example.com') && csv.includes('mar-sac-main,fem-caftan'));
  assert.deepEqual(sanitizeVipList('non-tableau'), []);
});
test('VIP : interface — section, formulaire, mentions 4 langues, aucun faux commerce', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const needle of ['id="vip"', 'id="vip-form"', 'id="vip-consent"', 'id="vip-wanted-list"', 'id="admin-vip-csv"', 'src/assets/vip/mar-sac-main.webp'])
    assert.ok(html.includes(needle), needle);
  const js = fs.readFileSync(new URL('../src/boutique.js', import.meta.url), 'utf8');
  for (const needle of ['Collection en préparation — disponibilité prévisionnelle sous 2 mois, à confirmer',
    'Collection in preparation — expected availability within 2 months, to be confirmed',
    'المجموعة قيد التحضير', 'Colección en preparación — disponibilidad prevista en 2 meses, por confirmar',
    'Visuel de présentation — produit en préparation', 'Rejoindre la liste VIP',
    "save('mm-vip-list'", 'validateVipEntry'])
    assert.ok(js.includes(needle), needle);
  assert.ok(!/price:\s*\d/.test(js), 'prix chiffré interdit');
});
