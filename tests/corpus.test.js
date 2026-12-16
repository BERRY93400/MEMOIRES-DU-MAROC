import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { filterEntries } from '../src/search.js';
import { googleMapsSearchUrl } from '../src/maps.js';
import { localizedSourceType, renderSourceType } from '../src/source-types.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'src/data/entries.json'), 'utf8'));
const sourceTypeLabels = JSON.parse(fs.readFileSync(path.join(root, 'src/data/source-type-labels.json'), 'utf8'));
const periodLabel = (id, lang) => data.periods.find((item) => item.id === id)?.label[lang] || id;
const categoryLabel = (id, lang) => data.categories.find((item) => item.id === id)?.label[lang] || id;
const search = (options = {}) => filterEntries(data.entries, {
  lang: 'fr', periodLabel: (id) => periodLabel(id, options.lang || 'fr'),
  categoryLabel: (id) => categoryLabel(id, options.lang || 'fr'), ...options
});

test('every entry has four complete language versions and at least one source', () => {
  for (const item of data.entries) {
    for (const lang of ['fr', 'en', 'ar', 'es']) {
      assert.ok(item.translations[lang]?.title, `${item.id} missing ${lang} title`);
      assert.ok(item.translations[lang]?.summary, `${item.id} missing ${lang} summary`);
      assert.ok(item.translations[lang]?.body?.length, `${item.id} missing ${lang} body`);
      assert.ok(item.dateLabel[lang], `${item.id} missing ${lang} date`);
    }
    assert.ok(item.sourceIds.length > 0, `${item.id} missing references`);
    assert.ok(['BROUILLON', 'EN VÉRIFICATION', 'VALIDÉE'].includes(item.editorialStatus), `${item.id} missing valid editorial status`);
  }
});

test('homepage fallback counts match the bundled corpus', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, new RegExp(`id="stats-notices">${data.entries.length}<`));
  assert.match(html, new RegExp(`id="stats-sources">${data.sources.length}<`));
});

test('French, English, Arabic and Spanish queries find translated entries', () => {
  assert.ok(search({query:'Jebel Irhoud'}).some((item) => item.id === 'jebel-irhoud'));
  assert.ok(search({lang:'en',query:'Marrakesh'}).some((item) => item.id === 'almoravids'));
  assert.ok(search({lang:'ar',query:'فاس'}).some((item) => item.id === 'fez'));
  assert.ok(search({lang:'es',query:'batalla'}).some((item) => item.id === 'three-kings'));
});

test('period and category filters combine with search', () => {
  const rows = search({period:'saadian',category:'conflict'});
  assert.ok(rows.some((item) => item.id === 'three-kings'));
  assert.ok(rows.some((item) => item.id === 'songhai'));
  assert.ok(search({period:'contemporary',category:'institutions'}).some((item) => item.id === 'constitution-2011'));
  assert.equal(search({period:'saadian',category:'institutions'}).length, 0);
});

test('timeline is chronologically sorted and favorites view restricts the corpus', () => {
  const rows = search({view:'timeline'});
  assert.deepEqual(rows.map((item) => item.yearStart), rows.map((item) => item.yearStart).slice().sort((a,b) => a-b));
  const favorites = new Set(['volubilis', 'constitution-2011']);
  const saved = search({view:'favorites',favorites});
  assert.deepEqual(new Set(saved.map((item) => item.id)), favorites);
});

test('all references and related-entry identifiers resolve', () => {
  const sourceIds = new Set(data.sources.map((source) => source.id));
  const entryIds = new Set(data.entries.map((item) => item.id));
  for (const item of data.entries) {
    for (const source of item.sourceIds) assert.ok(sourceIds.has(source), `${item.id} has unknown source ${source}`);
    for (const related of item.related) assert.ok(entryIds.has(related), `${item.id} has unknown related entry ${related}`);
  }
});

test('all source.type values retain their originals and have four localized labels', () => {
  const types = [...new Set(data.sources.map((source) => source.type))];
  assert.equal(types.length, 37);
  assert.deepEqual(new Set(Object.keys(sourceTypeLabels)), new Set(types));
  for (const source of data.sources) {
    for (const lang of ['fr', 'en', 'ar', 'es']) {
      assert.ok(sourceTypeLabels[source.type]?.[lang], `missing ${lang} label for ${source.type}`);
      assert.equal(typeof localizedSourceType(source.type, lang, sourceTypeLabels), 'string');
      if (lang !== 'fr') assert.notEqual(sourceTypeLabels[source.type][lang], source.type, `${source.type} not localized to ${lang}`);
    }
  }
  assert.ok(data.sources.every((source) => typeof source.type === 'string' && source.type.length > 0));
});

test('source-type localization renders the active language and escapes HTML', () => {
  const app = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
  const type = data.sources.find((source) => source.id === 'fenwick-idrisids-2022').type;
  for (const lang of ['fr', 'en', 'ar', 'es']) {
    const fragment = renderSourceType(type, lang, sourceTypeLabels);
    assert.ok(fragment.includes(sourceTypeLabels[type][lang]), `${lang} label not rendered`);
  }
  assert.match(app, /renderSourceType\(source\.type, state\.lang, state\.sourceTypeLabels\)/);
  assert.equal(
    renderSourceType('<script>&"\'type', 'en', { '<script>&"\'type': { en: '<img src=x onerror="bad()"> & text' } }),
    '<small class="source-type">&lt;img src=x onerror=&quot;bad()&quot;&gt; &amp; text</small>'
  );
});

test('detail bibliography keeps source.type escaped even when localization is unavailable', () => {
  const app = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
  assert.match(app, /source\.type \? renderSourceType\(source\.type, state\.lang, state\.sourceTypeLabels\)/);
  assert.equal(localizedSourceType('unknown type', 'fr', sourceTypeLabels), 'unknown type');
});

test('Google Maps searches are limited to explicitly selected place notices', () => {
  const expected = new Map([
    ['jebel-irhoud', 'Jebel Irhoud'],
    ['volubilis', 'Volubilis'],
    ['fez', 'Fez'],
    ['alaouites', 'Meknes'],
    ['lixus', 'Lixus archaeological site Larache']
  ]);
  for (const item of data.entries) {
    assert.equal(item.mapQuery ?? null, expected.get(item.id) ?? null, `${item.id} map query scope`);
  }
  const url = new URL(googleMapsSearchUrl('Jebel Irhoud'));
  assert.equal(url.origin, 'https://www.google.com');
  assert.equal(url.pathname, '/maps/search/');
  assert.equal(url.searchParams.get('api'), '1');
  assert.equal(url.searchParams.get('query'), 'Jebel Irhoud, Morocco');
  assert.throws(() => googleMapsSearchUrl('  '), TypeError);
});

test('new prehistoric notices are present, dated and linked to sources', () => {
  const expected = ['thomas-quarry', 'taforalt', 'neolithic-transition', 'oued-beht', 'bizmoune-cave'];
  for (const id of expected) {
    const item = data.entries.find((row) => row.id === id);
    assert.ok(item, `missing new entry ${id}`);
    assert.ok(item.yearStart <= item.yearEnd, `${id} has invalid date range`);
    assert.equal(item.editorialStatus, 'EN VÉRIFICATION');
    assert.ok(item.sourceIds.length > 0, `${id} has no references`);
  }
});

test('antiquity entries include the named rulers and archaeological centres', () => {
  const expected = ['baga-mauri', 'bocchus-i', 'bocchus-ii', 'juba-ii', 'ptolemy-mauretania', 'mauretania-punic-rome', 'lixus', 'tingitana-cities'];
  for (const id of expected) {
    const item = data.entries.find((row) => row.id === id);
    assert.ok(item, `missing antiquity entry ${id}`);
    assert.equal(item.period, 'antiquity');
    assert.equal(item.editorialStatus, 'EN VÉRIFICATION');
    assert.deepEqual(Object.keys(item.translations).sort(), ['ar','en','es','fr']);
  }
});

test('Roman transition and early Idrisid additions are sourced and remain under review', () => {
  const expected = ['mauretania-annexation', 'aedemon-revolt', 'tingitana-civic-life', 'sala-chellah-roman', 'islamization-western-maghrib', 'idris-i', 'idris-ii'];
  const sourceIds = new Set(data.sources.map((source) => source.id));
  for (const id of expected) {
    const item = data.entries.find((row) => row.id === id);
    assert.ok(item, `missing new history entry ${id}`);
    assert.equal(item.editorialStatus, 'EN VÉRIFICATION');
    assert.ok(item.sourceIds.length > 0, `${id} has no references`);
    for (const sourceId of item.sourceIds) assert.ok(sourceIds.has(sourceId), `${id} has unknown source ${sourceId}`);
    assert.deepEqual(Object.keys(item.translations).sort(), ['ar','en','es','fr']);
  }
  const aedemon = data.entries.find((row) => row.id === 'aedemon-revolt');
  assert.ok(aedemon.translations.fr.note.includes('Dion ne nomme'));
});

test('Idrisid succession entry distinguishes central chronology from regional branches', () => {
  const item = data.entries.find((row) => row.id === 'idrisid-succession');
  assert.ok(item, 'missing Idrisid succession entry');
  assert.equal(item.editorialStatus, 'EN VÉRIFICATION');
  assert.deepEqual(Object.keys(item.translations).sort(), ['ar','en','es','fr']);
  assert.ok(item.sourceIds.includes('bosworth-idrisids-2004'));
  assert.ok(item.translations.fr.note.includes('restreint'));
  assert.ok(item.related.includes('idrisids'));
});

test('Idrisid succession uses the newly consulted sources without claiming full regnal dates', () => {
  const item = data.entries.find((row) => row.id === 'idrisid-succession');
  const sources = new Map(data.sources.map((source) => [source.id, source]));
  assert.ok(item.sourceIds.includes('benchekroun-rashid-2014'));
  assert.ok(item.sourceIds.includes('bakri-description-slane'));
  assert.match(sources.get('benchekroun-rashid-2014').type, /texte intégral consulté/);
  assert.match(sources.get('benchekroun-rashid-2014').author, /pp\. 7–37/);
  assert.match(sources.get('bakri-description-slane').type, /transcription en ligne secondaire/);
  assert.equal(item.editorialStatus, 'EN VÉRIFICATION');
  for (const lang of ['fr', 'en', 'ar', 'es']) {
    assert.ok(item.translations[lang].body[0].length > 100, `${lang} succession detail missing`);
  }
  assert.ok(item.translations.fr.body[0].includes('Fès'));
  assert.ok(item.translations.en.body[0].includes('Fez'));
});
