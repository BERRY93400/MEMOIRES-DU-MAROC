import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');

test('SEO/partage : titre VIP Marocain, referrer, og:image dimensionnée', () => {
  assert.match(html, /<title>VIP Marocain/);
  assert.match(html, /name="referrer" content="strict-origin-when-cross-origin"/);
  assert.match(html, /og:image:width/);
  assert.match(html, /og:image:alt/);
});

test('performance : hero dimensionné, images paresseuses décodées en async', () => {
  assert.match(html, /width="1280" height="960"/);
  assert.match(html, /id="vip-hero-img" width="800" height="380" loading="lazy"/);
});

test('sitemap sans doublon', () => {
  const locs = [...readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(locs).size, locs.length);
});

test('aucun secret apparent dans le code public', () => {
  const files = ['index.html', ...readdirSync('src').filter((f) => f.endsWith('.js')).map((f) => `src/${f}`)];
  for (const f of files) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /(api[_-]?key|secret|password|token)\s*[:=]\s*["'][A-Za-z0-9_-]{16,}["']/i, f);
  }
});

test('sitemap complet : chaque article publié y figure', () => {
  const src = readFileSync('src/actualites.js', 'utf8');
  const ids = [...src.matchAll(/fichier["']?\s*:\s*["']actualites\/([a-z0-9-]+)\.md["']/g)].map((m) => m[1]);
  const sitemap = readFileSync('sitemap.xml', 'utf8');
  assert.ok(ids.length > 0);
  for (const id of new Set(ids)) assert.ok(sitemap.includes(`#article-${id}`), `article absent du sitemap : ${id}`);
});
