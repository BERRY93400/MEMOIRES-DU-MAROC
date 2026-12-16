# Reprise — Mémoires du Maroc

Dernière mise à jour : 15 décembre 2026. Projet existant : `/home/ubuntu/marocpedia`, Webdev ID `wdp_d575116b5c6afc0725ef220b`. Application statique; données dans `src/data/entries.json`.

## Objectif et règles

Continuer chronologiquement l’encyclopédie historique en français, anglais, arabe RTL et espagnol. Budget 0 €. Préserver les notices, le code et l’historique Git. Ne pas publier, déployer, fusionner ni créer de checkpoint sans autorisation explicite. Ne déclarer aucune notice validée sans contrôle documenté. Distinguer la Maurétanie antique du Maroc actuel, attribuer les dates aux sources et distinguer les données consultées directement des extraits et métadonnées.

## État courant au début du lot de localisation

Le corpus comprenait 36 notices et 50 références, réparties dans 10 périodes et 7 catégories. Chaque notice avait quatre versions linguistiques et demeurait `EN VÉRIFICATION`; les traductions n’étaient pas relues par des spécialistes. Dernière notice créée : `idrisid-succession`; elle avait été enrichie sans ajouter de notice souveraine. Bosworth (2004) restait contrôlé par métadonnées et aperçu; Benchekroun (2014) avait été lu intégralement; un passage d’al-Bakrī avait été lu dans une traduction française transcrite sur un site secondaire, avec métadonnées confirmées par la BnF. Les 47 références antérieures avaient été auditées individuellement, sans valider toutes les affirmations. Voir `AUDIT_REFERENCES.md`, `SOURCES.md` et les dossiers de recherche idrisside datés du 15 décembre.

## Fichiers touchés dans les lots précédents

- `src/data/entries.json` : notices quadrilingues; références Bosworth, Benchekroun et al-Bakrī reliées.
- `src/app.js`, `src/styles.css` : affichage du type/niveau de consultation des sources dans la fiche détaillée, avec échappement HTML.
- `requirements.md`, `INVENTAIRE.md` : exigences et inventaire.
- `tests/corpus.test.js` : tests du corpus et du rendu bibliographique.
- `index.html`, `README.md` : compteurs du corpus.
- `SOURCES.md`, `AUDIT_REFERENCES.md`, `CHRONOLOGIE.md`, `INVENTAIRE.md`, `AVANCEMENT.md`, `QUALITE.md`, `RAPPORT_TESTS.md`, `REPRISE.md` : registres précédents.
- `research/` : notes documentaires, conservées hors archive livrable.
- ZIP précédent : contrôlé avec les fichiers et compteurs du lot précédent; il a été reconstruit dans le lot courant.

## Limites documentaires persistantes

Le corpus n’est pas exhaustif. La préhistoire, l’âge du Bronze et du Fer, l’Antiquité tardive, les souverains idrissides individuellement, les Almoravides et les dynasties suivantes demandent des notices supplémentaires et une vérification de sources assertion par assertion. Il manque aussi des cartes historiques sourcées, un référentiel exhaustif des localités et des contrôles d’accessibilité/performance approfondis. L’audit de 47 références antérieures n’a pas consisté en 47 lectures intégrales; Bosworth reste un contrôle partiel, Benchekroun a été lu intégralement et le passage d’al-Bakrī provient d’une transcription secondaire.

Continuer les vérifications des successeurs idrissides avec des éditions ou traductions universitaires accessibles et des sources spécifiques aux pouvoirs régionaux; ne pas tirer des règnes complets du seul tableau OCR de Bosworth. Terminer ensuite la période idrisside avant les Almoravides. Mettre à jour les registres et vérifier le ZIP à chaque lot. Ne pas publier, déployer, fusionner ni dépenser.

## Historique de contrôles — 15 décembre 2026

Le lot antérieur avait validé `npm run check:data`, 13 tests, les vérifications de syntaxe, `git diff --check`, le build et l’intégrité ZIP. L’archive antérieure comptait 36 membres (30 fichiers et 6 dossiers); `research/`, `dist/`, `.git/` et `node_modules/` étaient exclus. Aucune publication, fusion, checkpoint ni dépense n’avait eu lieu.

L’interface montrait déjà `source.type` avec échappement HTML, mais les valeurs restaient françaises dans les quatre langues. Le contrôle visuel navigateur et Safari/iPhone n’avait pas été fait.

## État de reprise le plus récent — 15 décembre 2026

Ce bloc est l’état de référence le plus récent et remplace les anciens nombres de tests ou d’archive consignés dans les historiques ci-dessus.

### Corpus et recherche

Le corpus conserve 36 notices et 50 références. Les 36 notices gardent le statut `EN VÉRIFICATION`. La notice `idrisid-succession` a été enrichie dans les quatre langues après consultation intégrale du chapitre de Corisande Fenwick, « How to Found an Islamic State », DOI 10.1163/9789004525245_006. Fenwick rapporte deux dirhams frappés à al-ʿAliyya en 216/831–832 au nom de Muhammad ibn Idris avec le titre d’amīr. Cette attestation documente une émission située; elle ne date pas un règne complet et ne délimite pas le contrôle territorial. Fenwick souligne aussi la dépendance des récits détaillés envers des chroniques mérinides tardives et relève des traditions divergentes.

Benchekroun (2014) a été lu intégralement; sa pagination est corrigée en pp. 7–37. Al-Bakrī est utilisé à partir d’un passage de la traduction française consulté dans une transcription secondaire. L’original arabe et la version numérisée Gallica n’ont pas été consultés. Bosworth (2004) reste contrôlé par métadonnées et aperçu de tableau seulement; les dates mal alignées ne servent pas à attribuer des règnes individuels. Aucune notice ni chronologie de souverain ne doit être marquée validée sur cette base. Voir `research/idrisid-succession-followup-2026-12-15.md`, `SOURCES.md` et `AUDIT_REFERENCES.md`.

### Localisation des références

Les valeurs originales de `source.type` restent dans `src/data/entries.json`. `src/data/source-type-labels.json` fournit 37 types de descriptions en français, anglais, arabe et espagnol. `src/source-types.js` effectue la sélection par langue et l’échappement HTML. `src/app.js` charge la ressource avec le corpus et l’affiche dans la fiche active. Le service worker v4 la précache pour l’utilisation hors ligne. Le validateur de données et les tests contrôlent la couverture exacte, l’absence de repli linguistique, l’échappement et les liens des sources.

### Contrôles et livrables

`npm run check:data` passe : 36 notices, 50 références, 37 types localisés, 4 langues, 10 périodes et 7 catégories. `npm test` passe : 15/15. `node --check` passe pour l’application, les modules modifiés, le test, le validateur et le service worker. `git diff --check` et `npm run build` passent.

L’archive `/home/ubuntu/marocpedia/memoires-du-maroc.zip` a été reconstruite et vérifiée avec `unzip -t` : 33 membres. Elle contient les deux nouveaux fichiers, les tests, le corpus et les registres; les comptes internes sont 36 notices, 50 références et 37 types localisés. `research/`, `dist/`, `.git/` et `node_modules/` sont exclus. L’archive contrôlée contient 36 notices et 50 références; les notes de recherche restent dans le projet de travail et ne sont pas incluses dans l’archive.

Aucun contrôle visuel de la nouvelle interface sur Safari/iPhone, test physique hors ligne ou relecture linguistique par spécialistes n’a été effectué. Aucune publication, fusion, checkpoint ou dépense n’a eu lieu.

### Prochaine étape documentaire

Poursuivre la vérification des successions régionales après 828 à partir d’éditions accessibles directement, en commençant par la lecture manuelle du scan d’Ibn ʿIdhārī si le temps le permet et par l’accès au texte de « Légitimité et villes idrissides ». Ces deux contenus ne sont pas encore consultés. Recouper chaque branche, filiation et date avec des sources spécifiques aux autorités régionales; ne pas convertir les jalons de monnaies en dates de règne. Terminer le dossier idrisside avant d’ajouter la dynastie suivante. Maintenir les 36 notices en vérification et reconstruire les registres et le ZIP à chaque lot. Ne pas publier, fusionner ni créer de checkpoint sans autorisation.


## Reprise après continuation documentaire idrisside

Le corpus compte désormais 36 notices et 51 références. La notice `idrisid-succession` a été enrichie en fr/en/ar/es à partir de sections consultées dans le PDF CSIC de García-Arenal et Manzano Moreno (1998); le niveau est partiel. Cette étude contextualise les récits sur Fès, la légitimité et la perte de centres septentrionaux, mais ne documente pas la succession familiale complète. Le scan d’Ibn ʿIdhārī reste non consulté pour les passages idrissides. Ne pas déclarer le dossier achevé ni passer aux Almoravides avant de résoudre ou de documenter les lacunes sur les branches et dates. Tout reste EN VÉRIFICATION; aucune publication, fusion ou checkpoint.


## Reprise de la boutique — 15 décembre 2026
Lire `REPRISE_BOUTIQUE.md` puis `ETAT_COLLECTIONS.md` pour l’état consolidé, la portée et les limites; ne pas partir du nombre ancien de notices/tests dans les historiques. Poursuivre l’architecture audience/collection sans modifier le corpus historique; ajouter des tests d’interaction; vérifier RTL/Safari; mettre à jour registres et ZIP. Garder le contact non public et ne rien publier/déployer/fusionner/dépenser sans autorisation.


## Audit de clôture 15-12-2026
Résultats finaux : 19/19 tests, `npm run check:data`, syntaxe des modules, `git diff --check`, `npm run build` réussis. ZIP 43 membres, intégrité Python `testzip() = None`. Contrôle de motifs de secrets connus sans résultat; ce n’est pas un audit de sécurité exhaustif. État Git observé : branche `main` avec modifications locales non commitées; aucun commit/push. Voir `AUDIT_FINAL_COLLECTIONS.md`.


## Extension audiences — branche dédiée 15-12-2026
Collections conceptuelles filtrables homme, enfant, adolescent, famille/couple et unisexe intégrées dans `src/audiences.js`, affichées dans `index.html`, styles dans `src/styles.css`; test dans `tests/audiences.test.js`. État Git : `work/collections-finalize-2026-12-15`; modifications locales conservées, aucune commise/poussée/fusionnée. Lire `AUDIT_FINAL_COLLECTIONS.md`.


## Contrôle après branche dédiée — 15-12-2026
Le premier passage du nouveau test audience a échoué sur la casse de l’assertion anglaise; assertion corrigée. Rejeu final : 20/20 tests, check:data OK, node --check modules concernés OK, git diff --check OK, build OK, ZIP 45 membres et intégrité testzip=None. Branche actuelle `work/collections-finalize-2026-12-15`, pas de commit/push/fusion. Pas d’audit CVE de dépendances tierces (aucune dépendance npm déclarée), ni scan professionnel/securité ou revue RGPD.


## Clôture boutique — reprise 15 décembre 2026
Branche vérifiée: `work/collections-finalize-2026-12-15`. Les cartes audience comprennent des champs conceptuels quadrilingues/public/catégorie/style/variantes à définir et une recherche locale; enfants: les tranches d’âge précises restent à concevoir et à valider. Tests: 20/20; `check:data`, syntaxe ciblée, diff check et build OK. ZIP 45 membres contrôlé (`testzip() = None`). Corpus historique inchangé, SHA-256 `ba4573c5e74d071fa050abb79b7320772c192c82fbb54dcd882084d3cb46a734`. Modifications locales uniquement, aucun commit/push/fusion/déploiement. Le catalogue global n’est pas exhaustif: sous-catégories Marocco Leather, Bijoux, Artisanat/Maison et autres restent partiellement décrites; pas de validation navigateur/Safari/iPhone.
