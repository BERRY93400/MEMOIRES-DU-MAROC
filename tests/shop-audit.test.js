import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const store = fs.readFileSync(new URL('../src/store.js', import.meta.url), 'utf8');
const config = fs.readFileSync(new URL('../src/store-contact-config.js', import.meta.url), 'utf8');

test('all project universes are present in the single-page demo', () => {
  for (const id of ['explorer','collections','textiles','women','audiences']) assert.match(html,new RegExp(`id="${id}"`));
});

test('phone family labels cover four languages and make no compatibility claim', () => {
  for (const lang of ['fr','en','ar','es']) assert.ok(store.includes(`${lang}:['`),`missing phone family language ${lang}`);
  assert.match(html,/id="phone-family"/);
  assert.match(store,/compatibility unverified/);
  assert.match(store,/التوافق غير متحقق منه/);
  assert.match(store,/compatibilidad no verificada/);
  assert.match(store,/dimensions.*unverified/i);
});

test('collection taxonomy covers leather, zellige, jewellery, craft/home and heritage/gifts in four languages', () => {
  for (const phrase of ['Marocco Leather','Zellige','Bijoux','Artisanat & maison','Patrimoine & cadeaux','Marocco Leather','Jewellery','Craft & home','Heritage & gifts','ماروكو ليذر','الزليج','المجوهرات','الحرف والمنزل','التراث والهدايا','Marocco Leather','Artesanía y hogar','Patrimonio y regalos']) assert.ok(store.includes(phrase),`missing category ${phrase}`);
  for (const id of ['leather-bag','leather-wallet','leather-cardcase','leather-pouch','zellige-textile','jewel-bracelet','craft-tray','craft-lantern','craft-ceramic','heritage-set']) assert.ok(store.includes(`'${id}'`),`missing concept ${id}`);
  assert.match(store,/Possible variants: to be defined/);
  assert.match(store,/Público: no definido/);
});

test('private contact is absent from browser-delivered code and no insecure admin is shipped', () => {
  assert.match(config,/publicDisplayEnabled: false/);
  assert.match(config,/email: ''/);
  assert.doesNotMatch(config,/[^\s]+@[^\s]+/);
  assert.doesNotMatch(store,/[^\s]+@[^\s]+/);
  assert.doesNotMatch(html,/[^\s]+@[^\s]+/);
  assert.doesNotMatch(html,/store-admin-form/);
  assert.doesNotMatch(store,/store-admin-form/);
  assert.match(store,/cl\.hidden=true/);
});
