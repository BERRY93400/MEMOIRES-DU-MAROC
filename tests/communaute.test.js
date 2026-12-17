import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { IDENTITY, DISTINCTIONS, COUNTRIES, validateProfile, sanitizeProfile, validateContribution, sanitizeContributions, moderate, representedCountries, earnedDistinctions, spamScore, exportMemberData } from '../src/communaute-core.js';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('VIP MAROC : identité et devise en 4 langues', () => {
  assert.equal(IDENTITY.name, 'VIP MAROC');
  assert.equal(IDENTITY.signature, 'THE WORLD LOVES MOROCCO');
  for (const l of ['fr', 'en', 'ar', 'es']) assert.ok(IDENTITY.motto[l].length > 10, l);
});

test('VIP MAROC : 4 distinctions avec critères transparents en 4 langues', () => {
  assert.deepEqual(DISTINCTIONS.map((d) => d.id), ['ambassadeur', 'gardien', 'explorateur', 'contributeur']);
  for (const d of DISTINCTIONS) for (const l of ['fr', 'en', 'ar', 'es']) {
    assert.ok(d.name[l] && d.criteria[l].length > 20, `${d.id}/${l}`);
  }
});

test('VIP MAROC : profil — consentement obligatoire, pays valide, aucun mot de passe', () => {
  const base = { displayName: 'Lina', country: 'FR', link: 'Famille originaire du Souss', consent: true };
  assert.equal(validateProfile(base).ok, true);
  assert.ok(validateProfile({ ...base, consent: false }).errors.includes('consent'));
  assert.ok(validateProfile({ ...base, country: 'XX' }).errors.includes('country'));
  assert.ok(validateProfile({ ...base, country: 'other' }).errors.includes('countryOther'));
  assert.equal(validateProfile({ ...base, country: 'other', countryOther: 'Islande' }).ok, true);
  assert.ok(COUNTRIES.some((c) => c.code === 'MA'));
  const core = read('src/communaute-core.js') + read('src/communaute.js');
  assert.ok(!core.includes('type="password"') && !core.includes("type='password'"), 'aucun champ mot de passe');
  assert.equal(sanitizeProfile({ ...base, photo: 'javascript:alert(1)' }).photo, '');
  assert.equal(sanitizeProfile('garbage'), null);
});

test('VIP MAROC : contributions — types, consentement, anti-spam, modération', () => {
  const base = { type: 'village', place: 'Tafraout', title: 'Mon village', body: 'Un souvenir documenté de mon village et de ses traditions.', consent: true };
  assert.equal(validateContribution(base).ok, true);
  assert.ok(validateContribution({ ...base, consent: false }).errors.includes('consent'));
  assert.ok(validateContribution({ ...base, place: '' }).errors.includes('place'));
  assert.ok(validateContribution({ ...base, body: 'court' }).errors.includes('body'));
  assert.ok(validateContribution({ ...base, body: 'voir https://a.example https://b.example https://c.example maintenant vite' }).errors.includes('spam'));
  assert.ok(spamScore('https://a.example https://b.example https://c.example') >= 3);
  const list = sanitizeContributions([{ ...base, id: 'c1', author: 'Lina', country: 'FR' }, 'garbage', { ...base, consent: false }]);
  assert.equal(list.length, 1);
  assert.equal(list[0].status, 'pending');
  assert.equal(moderate(list, 'c1', 'approved')[0].status, 'approved');
  assert.equal(moderate(list, 'c1', 'pending')[0].status, 'pending');
});

test('VIP MAROC : aucun membre inventé, pays réels, distinctions gagnées', () => {
  assert.deepEqual(representedCountries(null, []), []);
  const profile = { displayName: 'Lina', country: 'FR', sharePublic: false };
  assert.deepEqual(representedCountries(profile, []), [], 'rien affiché sans consentement public');
  assert.deepEqual(representedCountries({ ...profile, sharePublic: true }, []), ['FR']);
  assert.deepEqual(earnedDistinctions([]), []);
  const mk = (type, n) => Array.from({ length: n }, (_, i) => ({ type, status: 'approved', id: `${type}${i}` }));
  assert.ok(earnedDistinctions(mk('village', 3)).includes('explorateur'));
  assert.ok(earnedDistinctions(mk('souvenir', 3)).includes('gardien'));
  assert.ok(earnedDistinctions(mk('connaissance', 1)).includes('contributeur'));
  assert.ok(!earnedDistinctions(mk('village', 3).map((c) => ({ ...c, status: 'pending' }))).includes('explorateur'));
  const data = exportMemberData({ ...profile, photo: 'data:image/png;base64,xxx' }, [], ['Volubilis']);
  assert.equal(data.profile.photo, '[photo locale]');
});

test('SEO : sitemap, robots, Open Graph, JSON-LD, indexation non bloquée', () => {
  const html = read('index.html');
  assert.ok(html.includes('VIP MAROC — THE WORLD LOVES MOROCCO'));
  assert.ok(html.includes('property="og:image"') && html.includes('name="twitter:card"'));
  assert.ok(html.includes('application/ld+json') && html.includes('hreflang="ar"'));
  assert.ok(html.includes('id="vip-maroc"') && html.includes('src/communaute.js'));
  assert.ok(!html.includes('noindex'));
  const robots = read('robots.txt');
  assert.ok(robots.includes('Allow: /') && !robots.includes('Disallow: /'));
  assert.ok(robots.includes('sitemap.xml'));
  const sitemap = read('sitemap.xml');
  assert.ok(sitemap.includes('https://berry93400.github.io/MEMOIRES-DU-MAROC/'));
  assert.ok(sitemap.includes('hreflang="en"') && sitemap.includes('hreflang="ar"'));
});

test('VIP MAROC : interface 4 langues, état vide honnête, docs présentes', () => {
  const ui = read('src/communaute.js');
  for (const s of ['Rejoignez la famille VIP MAROC', 'Join the VIP MAROC family', 'انضموا إلى عائلة VIP MAROC', 'Únete a la familia VIP MAROC']) assert.ok(ui.includes(s), s);
  assert.ok(ui.includes('aucun membre, aucune statistique et aucun témoignage ne sont inventés'));
  assert.ok(fs.existsSync(new URL('../ARCHITECTURE-COMMUNAUTE.md', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../CONTENUS-RESEAUX-VIP-MAROC.md', import.meta.url)));
  const social = read('CONTENUS-RESEAUX-VIP-MAROC.md');
  for (const net of ['Facebook', 'Instagram', 'TikTok', 'Snapchat', 'YouTube', 'X']) assert.ok(social.includes(net), net);
  assert.ok(social.includes('sans l\'autorisation'));
});
