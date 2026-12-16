import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { LANGS, COLLECTIONS, PRODUCTS, filterProducts, cartAdd, cartSet, cartCount, sanitizeCart, sanitizeOverrides, esc } from '../src/boutique-core.js';

test('9 collections demandées présentes', () => {
  assert.deepEqual(COLLECTIONS.map((c) => c.id),
    ['femmes', 'hommes', 'enfants', 'adolescents', 'familles', 'unisexe', 'maison', 'artisanat', 'maroquinerie']);
});
test('maroquinerie : 6 concepts cuir demandés', () => {
  const ids = PRODUCTS.filter((p) => p.collection === 'maroquinerie').map((p) => p.id);
  assert.deepEqual(ids, ['mar-sac-main', 'mar-bandouliere', 'mar-pochette', 'mar-portefeuille', 'mar-porte-cartes', 'mar-ceinture']);
});
test('chaque collection a au moins 3 concepts, ids uniques', () => {
  for (const c of COLLECTIONS) assert.ok(PRODUCTS.filter((p) => p.collection === c.id).length >= 3, c.id);
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
});
test('4 langues complètes pour collections et produits', () => {
  for (const c of COLLECTIONS) for (const l of LANGS) assert.ok(c.name[l]?.length > 1, `${c.id}/${l}`);
  for (const p of PRODUCTS) for (const l of LANGS) assert.ok(p.name[l]?.length > 3, `${p.id}/${l}`);
});
test('aucun produit achetable : concept, prix et stock null', () => {
  for (const p of PRODUCTS) { assert.equal(p.status, 'concept'); assert.equal(p.price, null); assert.equal(p.stock, null); }
});
test('filtres collection + recherche multilingue + favoris', () => {
  assert.ok(filterProducts(PRODUCTS, { collection: 'maroquinerie' }).length === 6);
  assert.ok(filterProducts(PRODUCTS, { query: 'portefeuille' }).some((p) => p.id === 'mar-portefeuille'));
  assert.ok(filterProducts(PRODUCTS, { query: 'wallet' }).some((p) => p.id === 'mar-portefeuille'));
  assert.ok(filterProducts(PRODUCTS, { query: 'محفظة' }).length >= 1);
  assert.deepEqual(filterProducts(PRODUCTS, { favoritesOnly: true, favorites: ['uni-mug'] }).map((p) => p.id), ['uni-mug']);
  assert.equal(filterProducts(PRODUCTS, { query: 'zzz-introuvable' }).length, 0);
});
test('panier local : ajout, quantité, retrait, plafond', () => {
  let cart = {}; cart = cartAdd(cart, 'uni-mug'); cart = cartAdd(cart, 'uni-mug'); cart = cartAdd(cart, 'mar-ceinture');
  assert.equal(cartCount(cart), 3);
  cart = cartSet(cart, 'uni-mug', 5); assert.equal(cart['uni-mug'], 5);
  cart = cartSet(cart, 'uni-mug', 0); assert.equal(cart['uni-mug'], undefined);
  cart = cartSet(cart, 'mar-ceinture', 500); assert.equal(cart['mar-ceinture'], 99);
  cart = cartSet(cart, 'mar-ceinture', -3); assert.equal(cartCount(cart), 0);
});
test('sanitizeCart rejette ids inconnus et valeurs invalides', () => {
  assert.deepEqual(sanitizeCart({ 'uni-mug': 2, inconnu: 5, 'uni-tee': 'x', 'uni-tote': -1 }), { 'uni-mug': 2 });
  assert.deepEqual(sanitizeCart(null), {}); assert.deepEqual(sanitizeCart([1, 2]), {});
});
test('admin locale : surcouches sanitisées, pas de prix publiable', () => {
  const o = sanitizeOverrides({ 'uni-mug': { hidden: true, note: 'x'.repeat(300), price: 10 }, pirate: { hidden: true } });
  assert.equal(o['uni-mug'].hidden, true); assert.equal(o['uni-mug'].note.length, 200);
  assert.equal(o['uni-mug'].price, undefined); assert.equal(o.pirate, undefined);
});
test('échappement HTML anti-injection', () => {
  assert.equal(esc('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');
});
test('index : SEO, boutique, aucun chemin absolu cassé, aucun TikTok', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const needle of ['og:title', 'id="boutique"', 'id="cart-panel"', 'id="admin"', 'id="legal"', 'src/boutique.js', 'rel="canonical"'])
    assert.ok(html.includes(needle), needle);
  assert.ok(!/(?:src|href)="\/(?:src|icons|manifest)/.test(html), 'chemin absolu restant');
  assert.ok(!html.toLowerCase().includes('tiktok'));
  assert.ok(!html.includes('manus-storage'));
});
test('fichiers SEO présents et cohérents', () => {
  const robots = fs.readFileSync(new URL('../robots.txt', import.meta.url), 'utf8');
  const sitemap = fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
  assert.ok(robots.includes('sitemap.xml')); assert.ok(sitemap.includes('MEMOIRES-DU-MAROC'));
});
test('responsive : breakpoints mobiles et cibles tactiles', () => {
  const css = fs.readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.ok(css.includes('@media (max-width:640px)')); assert.ok(css.includes('min-height:44px'));
  assert.ok(css.includes('prefers-reduced-motion'));
});

test('audit PR1 : badge store scopé, gardes localStorage, anti-zoom iOS', async () => {
  const { readFile } = await import('node:fs/promises');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  const boutique = await readFile(new URL('../src/boutique.js', import.meta.url), 'utf8');
  const app = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.ok(css.includes('.store-card-visual .store-status{position:absolute'));
  assert.ok(!/(^|\n)\.store-status\{position:absolute/.test(css));
  assert.ok(css.includes('input,select,textarea{font-size:16px}'));
  assert.ok(boutique.includes("Array.isArray(rawFavs)"));
  assert.ok(boutique.includes("Array.isArray(rawMsgs)"));
  assert.ok(!/[^y] localStorage\.setItem/.test(app.replace(/try \{ localStorage\.setItem/g, '')));
});
