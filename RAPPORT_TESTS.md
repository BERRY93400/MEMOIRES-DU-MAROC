# Rapport des tests — lot du 15 décembre 2026

## Continuation idrisside après Idris II

- `npm run check:data` : réussi — 36 notices, 50 références, 4 langues, 10 périodes et 7 catégories.
- `npm test` : réussi — 13 tests, 13 réussis, 0 échec. Les tests idrissides vérifient notamment Benchekroun/al-Bakrī et leurs niveaux de consultation; un test ajouté contrôle que `source.type` s’affiche comme texte échappé.
- `node --check` : réussi pour `src/app.js`, `src/maps.js`, `src/search.js` et `tests/corpus.test.js`.
- `git diff --check` : réussi.
- `npm run build` : réussi; la version statique est produite dans `dist/`.
- ZIP `/home/ubuntu/marocpedia/memoires-du-maroc.zip` : 36 membres (30 fichiers et 6 entrées de dossier); `unzip -t` sans erreur. Les 13 fichiers essentiels sont présents, dont les tests et scripts de build/validation. Le corpus intégré contient 36 notices et 50 références; `research/`, `dist/`, `.git/` et `node_modules/` sont absents. Archive reconstruite une dernière fois après ces mises à jour et contrôlée de nouveau.

## État documentaire et limites

La notice `idrisid-succession` a été enrichie à partir de Benchekroun (2014), lu intégralement, et d’un passage d’al-Bakrī consulté en traduction française reproduite sur un site secondaire. La notice BnF/Gallica confirme les métadonnées de l’édition/traduction, mais le manuscrit arabe et le fac-similé n’ont pas été consultés. Le chapitre Bosworth reste accessible seulement sous forme d’aperçu; ses colonnes ambiguës ne sont pas utilisées pour attribuer des règnes complets. Toutes les notices restent `EN VÉRIFICATION`.

Les 47 références antérieures ont fait l’objet d’un audit individuel : 28 textes ou passages consultés, 17 contrôles limités aux métadonnées/résumés/extraits, 2 anomalies ou contradictions signalées. Bosworth est ensuite contrôlé partiellement; les deux nouvelles sources idrissides sont documentées séparément. Ces comptes ne signifient pas que chaque source appuie toutes les assertions liées ni que les notices soient validées.

Aucun test Safari/iPhone physique, test réel hors ligne, audit spécialisé d’accessibilité/performance ou relecture linguistique par spécialistes n’a été effectué. Aucune publication, fusion, mise en ligne ou dépense n’a été effectuée dans ce lot.

## Amélioration du rendu des références

Les fiches montrent à présent `source.type` après le titre, l’auteur et l’année. Cette information peut préciser l’accès effectif (par exemple texte intégral ou extrait/transcription secondaire) sans transformer une consultation partielle en validation. Le champ est échappé avant insertion HTML et son style est discret. Le test automatisé vérifie sa présence; un contrôle visuel en navigateur et un test Safari/iPhone restent à faire. Les valeurs présentes dans le corpus sont en français et ne sont pas encore localisées selon la langue active.

## Lot suivant — types de sources quadrilingues et succession idrisside

- `npm run check:data` : réussi — 36 notices, 50 références, 37 types de source localisés, 4 langues, 10 périodes et 7 catégories.
- `npm test` : réussi — 15 tests, 15 réussis, 0 échec. Couverture des 37 types dans fr/en/ar/es, affichage selon la langue, absence de repli vers le français dans les autres langues, échappement HTML et pagination Benchekroun 7–37 contrôlés.
- `node --check` : réussi pour `src/app.js`, `src/source-types.js`, `src/search.js`, `src/maps.js`, `tests/corpus.test.js`, `scripts/check-data.js` et `sw.js`.
- `git diff --check` : réussi.
- `npm run build` : réussi; le répertoire `dist/` a été produit.
- ZIP `/home/ubuntu/marocpedia/memoires-du-maroc.zip` : `unzip -t` réussi. 38 membres, dont 32 fichiers et 6 entrées de dossier; les deux nouveaux fichiers `src/source-types.js` et `src/data/source-type-labels.json` sont présents. Le corpus du ZIP compte 36 notices, 50 références et 37 types localisés. `research/`, `dist/`, `.git/` et `node_modules/` sont exclus.

Le texte intégral du chapitre de Fenwick a été consulté. La fiche ajoute l’émission monétaire de Muhammad en 216/831–832 comme attestation située à al-ʿAliyya et n’en infère ni frontières de contrôle ni durée complète de règne. Benchekroun est désormais cité pp. 7–37. La notice reste EN VÉRIFICATION. Pas de contrôle visuel sur Safari/iPhone; aucune publication, fusion, checkpoint ou dépense.


## Contrôles boutique — 15 décembre 2026
Dernier contrôle: 17 tests réussis; `node --check src/store.js`, `node --check src/womens.js`, `npm run check:data`, `git diff --check`, `npm run build` réussis. ZIP 40 entrées, test d’intégrité réussi (avant l’ajout du présent rapport d’audit). Pas de test Safari/iPhone ni navigateur interactif. Test résumé et limitations : `ETAT_COLLECTIONS.md`.


## Audit de clôture 15-12-2026
Résultats finaux : 19/19 tests, `npm run check:data`, syntaxe des modules, `git diff --check`, `npm run build` réussis. ZIP 43 membres, intégrité Python `testzip() = None`. Contrôle de motifs de secrets connus sans résultat; ce n’est pas un audit de sécurité exhaustif. État Git observé : branche `main` avec modifications locales non commitées; aucun commit/push. Voir `AUDIT_FINAL_COLLECTIONS.md`.


## Extension audiences — branche dédiée 15-12-2026
Collections conceptuelles filtrables homme, enfant, adolescent, famille/couple et unisexe intégrées dans `src/audiences.js`, affichées dans `index.html`, styles dans `src/styles.css`; test dans `tests/audiences.test.js`. État Git : `work/collections-finalize-2026-12-15`; modifications locales conservées, aucune commise/poussée/fusionnée. Lire `AUDIT_FINAL_COLLECTIONS.md`.


## Contrôle après branche dédiée — 15-12-2026
Le premier passage du nouveau test audience a échoué sur la casse de l’assertion anglaise; assertion corrigée. Rejeu final : 20/20 tests, check:data OK, node --check modules concernés OK, git diff --check OK, build OK, ZIP 45 membres et intégrité testzip=None. Branche actuelle `work/collections-finalize-2026-12-15`, pas de commit/push/fusion. Pas d’audit CVE de dépendances tierces (aucune dépendance npm déclarée), ni scan professionnel/securité ou revue RGPD.


## Clôture audiences et archive — 15 décembre 2026
- `node --check src/audiences.js` et `node --check tests/audiences.test.js`: OK.
- `npm run check:data`: OK, 36 notices, 51 références, 37 types localisés, 4 langues.
- `npm test`: 20/20 réussis, aucun échec.
- `git diff --check`: OK; `npm run build`: OK.
- `memoires-du-maroc.zip`: 45 membres, `zipfile.testzip() = None`; `research/`, `dist/`, `.git/`, `node_modules/` exclus.
- Empreinte de `src/data/entries.json` inchangée: `ba4573c5e74d071fa050abb79b7320772c192c82fbb54dcd882084d3cb46a734`.
- Tests statiques uniquement; pas de Safari/iPhone matériel. Les catégories et sous-catégories du brief ne sont pas intégralement représentées; ne pas annoncer le catalogue comme exhaustif.
