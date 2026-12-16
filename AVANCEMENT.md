# Avancement — 15 décembre 2026

## Lot Antiquité

Le corpus compte désormais 35 notices et 47 références. Huit notices antiques ont été ajoutées en français, anglais, arabe et espagnol : Baga; Bocchus Ier; Bocchus II; Maurétanie ancienne et contacts puniques/romains; Juba II; Ptolémée de Maurétanie; Lixus; et une notice comparant Volubilis, Banasa, Sala et Lixus. Les huit restent EN VÉRIFICATION.

Les textes antiques de Tite-Live, Salluste et Cassius Dion ont été consultés directement. Des études modernes consultées comprennent Chlup sur le récit de Salluste, les travaux de Roller et Kenrick sur Juba II et sa famille, Woods sur les récits concernant Ptolémée, et les études architecturales de Mugnai et Aranegui sur la Maurétanie Tingitane et Lixus. L’article de Lixus a été consulté pour ses métadonnées et son cadrage, pas pour son texte intégral; les dates affichées restent approximatives. L’entrée Bocchus II attribue explicitement à l’Oxford Classical Dictionary sa relation avec Bogud et précise que les dates proviennent d’une synthèse.

Les sept références associées aux notices préhistoriques ont été consultées directement. Les contrôles confirment les résultats principaux relatifs à Jebel Irhoud, Thomas Quarry I, Taforalt, aux données génomiques néolithiques, à Oued Beht et à Bizmoune. Ce contrôle ne valide pas les 21 références initiales individuellement.

## État du projet

Le projet existant, ses 20 notices précédentes, son interface et ses 10 périodes ont été préservés. Les huit nouvelles notices sont liées à des fiches existantes; le test de cohérence des lieux comprend désormais Lixus. La Maurétanie antique est distinguée du Maroc actuel, sans projeter de frontières contemporaines.

## Tests du lot

Après intégration des notices : `npm test` a réussi avec 8 tests; `npm run check:data` a confirmé 28 notices, 40 références, quatre langues, 10 périodes et 7 catégories. Les contrôles de syntaxe, `git diff --check`, build et intégrité ZIP ont également réussi. Safari/iPhone et relecture spécialiste restent à effectuer.

## Limites

Les 21 références d’origine n’ont pas toutes été vérifiées individuellement. Aucune notice n’est déclarée VALIDÉE. Les traductions restent à faire relire par des locuteurs spécialistes. L’âge du Bronze et l’âge du Fer, les autres sites, l’ensemble des souverains, les cartes historiques et les localités restent incomplets.

## Prochaine tâche

Continuer chronologiquement vers la transition de la Maurétanie à la province romaine, puis l’Antiquité tardive et l’arrivée de l’islam au Maghreb occidental. Vérifier d’abord les sources antiques et les chronologies de l’annexion, de Tingitane et de l’insurrection d’Aedemon; ensuite étendre les sites et la vie économique. Ne pas se reposer sur la date conventionnelle 42 apr. J.-C. sans examen des divergences.

Aucune publication ni checkpoint n’a été effectué dans ce lot.


## Lot de continuation — Tingitane et premiers Idrissides

Sept notices quadrilingues ont été ajoutées : annexion et organisation provinciale, résistance associée à Aedemon, institutions civiques de Tingitane, Sala, conquête et islamisation du Maghreb occidental, Idris Ier et Idris II. Une étude critique de Fenwick est ajoutée aux sources de la notice générale des Idrissides. Les fiches restent `EN VÉRIFICATION`. Dion ne nomme pas Aedemon; Vanacker conteste un soulèvement uniformément soutenu. La chronologie idrisside confronte récits, monnaies et archéologie.

Les 28 notices précédentes ont subi un contrôle structurel et de cohérence des références, non un audit intégral affirmation par affirmation. Les 21 références initiales ne sont pas toutes relues individuellement. L’état des contrôles directs et les références vérifiables sont décrits dans `SOURCES.md` et `research/continuation-verification-2026-12-14.md`.

## Lot d’audit documentaire — 15 décembre 2026

Audit individuel reçu pour les 47 références, organisé en quatre lots. Résultats consignés par ID dans `AUDIT_REFERENCES.md` : 28 références avec passage/texte directement consulté, 17 contrôles limités aux métadonnées, résumés ou extraits, 2 anomalies/contradictions identifiées. Les limites d’accès et l’appui réel sur les affirmations sont consignés séparément; aucune conclusion ne prétend valider globalement une notice.

Corrections factuelles et bibliographiques appliquées : référence 558PO des Archives diplomatiques; années UNESCO distinguées des années de publication; dates éditoriales 2026 non étayées supprimées; séquence diplomatique de 1955 rectifiée; décès différenciés à Ksar el-Kebir; prudence rétablie sur l’âge de la Grotte à Hominidés; chronologie de Bocchus II décomposée; alternances wattassides/saadiennes explicitées. Aucune publication, fusion ou dépense.


## Continuation — succession idrisside, 15 décembre 2026

Ajout de la notice quadrilingue `idrisid-succession` et de la référence Bosworth (2004), chapitre 3, section 8, pp. 25–59, DOI 10.1515/9781474464628-005. Les métadonnées et le tableau disponible en aperçu ont été consultés; le chapitre intégral est restreint. La fiche nomme prudemment les successeurs et centres régionaux, sans inventer de bornes de règne là où les colonnes du tableau OCR sont ambiguës. Elle distingue la borne 789–921 de Britannica de la séquence régionale Bosworth jusqu’à 985. Le corpus passe à 36 notices et 48 références; nouvelle fiche EN VÉRIFICATION.


## Continuation documentaire idrisside — 15 décembre 2026

La notice `idrisid-succession` a été enrichie dans les quatre langues, sans ajouter de règne individuel non corroboré. Le passage d’al-Bakrī consulté en traduction française transcrite nomme le partage territorial après 828, Fès comme résidence de Muhammad, puis la succession par ʿAlī. Benchekroun (2014), lu en texte intégral, apporte une analyse critique des traditions et divergences historiographiques. Ses hypothèses sur Rašid restent attribuées et ne sont pas reprises comme faits. Le tableau Bosworth demeure consulté en aperçu seulement.

Le corpus reste à 36 notices et passe à 50 références. Les notes de consultation et URLs sont dans `research/idrisid-succession-followup-2026-12-15.md`. Les registres, les traductions et le test ciblé sont actualisés. Les contrôles techniques ont réussi : `check:data`, 12 tests, vérifications de syntaxe, `git diff --check` et build. Le ZIP reste à reconstruire et à inspecter dans ce lot. Aucune publication, fusion ou dépense.

## Amélioration de la bibliographie dans les fiches — 15 décembre 2026

Les fiches détaillées affichent désormais, sous chaque référence, la valeur de `source.type`, qui peut préciser le type de document et le niveau réel de consultation. Le champ est échappé avant insertion HTML et son style reste secondaire au titre bibliographique. `requirements.md` et `INVENTAIRE.md` décrivent cette fonction. Un test de régression dédié est ajouté; la suite passe à 13/13, `check:data`, les vérifications de syntaxe, `git diff --check` et le build réussissent. Le rendu en navigateur et sur iPhone n’a pas été testé. L’archive doit être reconstruite après ces changements; aucune publication ni fusion.


## Lot de localisation bibliographique et source idrisside — 15 décembre 2026

Les 36 valeurs distinctes de `source.type` restent intactes dans `entries.json`. Le nouveau fichier `src/data/source-type-labels.json` fournit leurs descriptions en français, anglais, arabe et espagnol; l’interface affiche la langue active et le service worker met la ressource en cache hors ligne. `scripts/check-data.js` contrôle maintenant la couverture linguistique. Les tests vérifient les 36 correspondances, le rendu de chaque langue, l’échappement HTML et l’absence de retour aux libellés français en EN/AR/ES.

La notice idrisside a été enrichie avec l’attestation que Fenwick (2022), texte intégral consulté, relève des dirhams d’al-ʿAliyya au nom de Muhammad ibn Idris et portant le titre d’amīr en 216/831–832. Le texte distingue ces monnaies des chroniques mérinides tardives et des traditions divergentes. Aucune date de règne complète ni contrôle uniforme du territoire n’en a été déduit. La pagination de Benchekroun a été corrigée à pp. 7–37 selon la revue; les fiches demeurent EN VÉRIFICATION.

Résultats : 36 notices, 50 références, 37 types localisés; `npm run check:data` réussi; `npm test` 15/15; contrôles de syntaxe, `git diff --check` et `npm run build` réussis. L’archive ZIP a été reconstruite et vérifiée : 33 membres, avec les nouveaux fichiers de localisation; intégrité confirmée et dossiers de recherche, build, dépôt et dépendances exclus. Aucune publication, fusion, checkpoint ni dépense.

## Continuation idrisside — 15 décembre 2026

Ajout d’une source universitaire partiellement consultée sur la légitimité et les villes idrissides, et enrichissement des quatre traductions de la notice existante. Le chapitre nuance le récit tardif de la croissance de Fès et apporte un contexte sur le recul des centres septentrionaux; il ne résout pas les généalogies ni les règnes après 828. Le scan d’Ibn ʿIdhārī est repéré mais aucun passage idrisside n’a été lu. Les notices restent EN VÉRIFICATION.


## Boutique — 15 décembre 2026
Collections conceptuelles existantes: objets/pins, coques, petits accessoires, vêtements et univers Femme, avec contenus fr/en/ar/es. L’audit de portée et les manques commerciaux/techniques figurent dans `ETAT_COLLECTIONS.md`. Le catalogue reste non transactionnel; aucun stock, paiement, compte sécurisé ni vente n’existe.


## Audit de clôture 15-12-2026
Résultats finaux : 19/19 tests, `npm run check:data`, syntaxe des modules, `git diff --check`, `npm run build` réussis. ZIP 43 membres, intégrité Python `testzip() = None`. Contrôle de motifs de secrets connus sans résultat; ce n’est pas un audit de sécurité exhaustif. État Git observé : branche `main` avec modifications locales non commitées; aucun commit/push. Voir `AUDIT_FINAL_COLLECTIONS.md`.


## Extension audiences — branche dédiée 15-12-2026
Collections conceptuelles filtrables homme, enfant, adolescent, famille/couple et unisexe intégrées dans `src/audiences.js`, affichées dans `index.html`, styles dans `src/styles.css`; test dans `tests/audiences.test.js`. État Git : `work/collections-finalize-2026-12-15`; modifications locales conservées, aucune commise/poussée/fusionnée. Lire `AUDIT_FINAL_COLLECTIONS.md`.


## Contrôle final Collections — 15 décembre 2026
Branche `work/collections-finalize-2026-12-15`, aucun commit/push/fusion. Ajout d’une recherche locale et de champs descriptifs aux cartes des publics; aucun prix, stock, matière, origine ou variante commerciale n’est créé. 20/20 tests, check:data (36 notices, 51 références), syntaxe modules concernés, diff check et build réussis; ZIP 45 membres, `testzip() = None`. Le catalogue reste conceptuel et non exhaustif pour plusieurs familles/subcatégories; contrôle navigateur Safari/iPhone matériel absent.
