import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderSolidarite, ETAT_COLLECTE } from '../src/solidarite.js';

test('solidarité : aucune collecte ouverte, état honnête dans les 4 langues', () => {
  assert.equal(ETAT_COLLECTE, 'aucune');
  assert.match(renderSolidarite('fr'), /Aucune collecte ouverte à ce jour/);
  assert.match(renderSolidarite('en'), /No fundraising is open/);
  assert.match(renderSolidarite('ar'), /لا توجد أي عملية جمع مفتوحة/);
  assert.match(renderSolidarite('es'), /Ninguna colecta abierta/);
});

test('solidarité : pas une association caritative, aucune coordonnée bancaire', () => {
  const fr = renderSolidarite('fr');
  assert.match(fr, /pas une association caritative/);
  assert.match(fr, /aucune coordonnée bancaire/);
  assert.match(fr, /compte personnel/);
  assert.doesNotMatch(fr, /IBAN|iban|paypal\.com\/donate|helloasso|leetchi|gofundme/i);
});

test('solidarité : charte de transparence et bilan vide honnête', () => {
  const fr = renderSolidarite('fr');
  for (const m of ['identité juridique', 'montant recherché', 'sommes collectées', 'justificatifs', 'Aucun projet soutenu à ce jour']) assert.match(fr, new RegExp(m));
});

test('solidarité : participation gratuite via communauté et partage', () => {
  const fr = renderSolidarite('fr');
  assert.match(fr, /href="#vip-maroc"/);
  assert.match(fr, /wa\.me/);
  assert.match(fr, /facebook\.com\/sharer/);
  assert.match(fr, /Solidarité Maroc — Ensemble pour le Maroc/);
});
