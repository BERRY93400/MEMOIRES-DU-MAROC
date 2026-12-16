# Inventaire du corpus

Règle : une notice est comptée si elle contient les quatre versions linguistiques, au moins une source et une entrée JSON. Le statut éditorial figure dans les données et sur la fiche ouverte; « EN VÉRIFICATION » n’est pas une validation scientifique.

## Notices incluses

36 notices au 15 décembre 2026. Le corpus comprend les six notices préhistoriques déjà citées et les notices suivantes : Baga; Bocchus Ier; Bocchus II; contacts entre Maurétanie, Carthage et Rome; Juba II; Ptolémée de Maurétanie; Lixus; villes de Maurétanie Tingitane (Volubilis, Banasa, Sala et Lixus), ainsi que Volubilis et urbanisation locale. Les notices des périodes postérieures sont conservées : Idrissides; Fès; Almoravides; Almohades; Mérinides et Wattassides; bataille des Trois Rois; expédition saadienne vers le Songhaï; Moulay Ismaïl et Meknès; Protectorat et zones; séquence de l’indépendance; règnes de Mohammed V, Hassan II et Mohammed VI; Constitution de 2011.

Le corpus comporte 50 références, 10 périodes et 7 catégories. Cinq notices préhistoriques couvrent Thomas Quarry I, Taforalt, les parures de Bizmoune, la transition néolithique et le complexe agricole d’Oued Beht.

## Statuts de vérification

Les notices sont marquées « EN VÉRIFICATION » dans les données tant que le contrôle historiographique assertion par assertion n’est pas consigné. Aucune notice n’est déclarée VALIDÉE dans ce lot. Les quatre versions linguistiques existent mais ne sont pas attestées comme révisées par des traducteurs spécialistes.

Dans les fiches détaillées, chaque référence affiche son type et son niveau de consultation dans la langue active. Les 36 valeurs originales de `source.type` sont conservées dans `entries.json`; leurs descriptions françaises, anglaises, arabes et espagnoles sont séparées dans `src/data/source-type-labels.json`. Le rendu échappe le libellé avant insertion HTML, et les tests contrôlent couverture, localisation et échappement. L’interface ne remplace pas les limites consignées dans `SOURCES.md` et `AUDIT_REFERENCES.md`.

## Périmètre toujours absent ou partiel

Le corpus ne couvre toujours pas toutes les périodes, dynasties, lignées de souverains, conflits, personnages, villes, régions, religions, langues, sociétés, économies et monuments. Les âges du Bronze et du Fer restent à développer. L’Antiquité est amorcée, mais la chronologie royale, les sites, les relations méditerranéennes et la présence romaine restent partiels; l’islamisation reste à documenter. Il n’existe pas de carte exhaustive des localités ni de cartes historiques à frontières sourcées. Les cinq recherches externes Google Maps ne constituent pas ces cartes.

## Lot ajouté le 14 décembre 2026

Sept notices supplémentaires portent le corpus à 35 : annexion romaine et organisation provinciale, révolte attribuée à Aedemon, vie civique en Tingitane, Sala/Chellah, conquête et islamisation du Maghreb occidental, Idris Ier et Idris II. Chacune possède les versions française, anglaise, arabe et espagnole et reste `EN VÉRIFICATION`. Le total de références distinctes est 47. Les liens de notices et les identifiants de références sont contrôlés par les tests automatisés.

## Registre d’audit ajouté

`AUDIT_REFERENCES.md` contient les résultats individuels des 47 références, avec le niveau de consultation et les limites de chaque source. Il est inclus dans l’archive livrable; les pièces de recherche détaillées de `research/` restent exclues de l’archive. Le registre n’affirme pas que les 35 notices sont validées.

## Lot du 15 décembre 2026 — suite idrisside

Une notice quadrilingue sur la succession après Idris II et les pouvoirs régionaux ultérieurs est ajoutée (`idrisid-succession`), portant le corpus à 36 notices et 48 références. Elle s’appuie sur le tableau de Bosworth consulté dans un aperçu éditeur, distingue la chronologie 789–921 de Britannica de la séquence jusqu’à 985 dans Bosworth, et reste EN VÉRIFICATION.

## Mise à jour documentaire — continuation idrisside

La notice `idrisid-succession` existante a été enrichie sans créer de nouvelles notices souveraines. Deux références ont été ajoutées, portant le corpus à 50 : l’étude de Benchekroun (texte intégral consulté) et le récit d’al-Bakrī en traduction française (passage lu dans une transcription en ligne secondaire; édition/traducteur contrôlés par la BnF). Les quatre versions linguistiques détaillent désormais le partage territorial rapporté après 828 et distinguent les pouvoirs régionaux. Toutes les notices restent EN VÉRIFICATION.

## Ressource de métadonnées multilingues — 15 décembre 2026

`src/data/source-type-labels.json` traduit les 36 valeurs distinctes de `source.type` en quatre langues. Les chaînes bibliographiques sources restent intactes et séparées. Le module de rendu échappe le texte, et la ressource est incluse dans le cache hors ligne et le ZIP contrôlé. Les tests confirment que toutes les références disposent de libellés et que les versions anglaise, arabe et espagnole ne retombent pas sur le texte français.


Mise à jour du lot idrisside : la notice `idrisid-succession` renvoie à une nouvelle référence (García-Arenal et Manzano Moreno, 1998), dont certaines pages ont été directement consultées. Voir `SOURCES.md`, `AUDIT_REFERENCES.md` et `research/idrisid-succession-followup-2026-12-15.md`.


## Boutique Mémoires du Maroc Collections — audit 15-12-2026
Fichiers d’interface catalogue: `src/store.js`, `src/textiles.js`, `src/womens.js`, `src/store-contact-config.js`, `index.html`, `src/styles.css`. Tests catalogue: `tests/accessories.test.js`, `tests/womens.test.js`. État de portée et limites: `ETAT_COLLECTIONS.md`. Données historiques conservées séparément dans `src/data/entries.json`.


## Audit de clôture 15-12-2026
Résultats finaux : 19/19 tests, `npm run check:data`, syntaxe des modules, `git diff --check`, `npm run build` réussis. ZIP 43 membres, intégrité Python `testzip() = None`. Contrôle de motifs de secrets connus sans résultat; ce n’est pas un audit de sécurité exhaustif. État Git observé : branche `main` avec modifications locales non commitées; aucun commit/push. Voir `AUDIT_FINAL_COLLECTIONS.md`.


## Extension audiences — branche dédiée 15-12-2026
Collections conceptuelles filtrables homme, enfant, adolescent, famille/couple et unisexe intégrées dans `src/audiences.js`, affichées dans `index.html`, styles dans `src/styles.css`; test dans `tests/audiences.test.js`. État Git : `work/collections-finalize-2026-12-15`; modifications locales conservées, aucune commise/poussée/fusionnée. Lire `AUDIT_FINAL_COLLECTIONS.md`.


## Clôture du catalogue conceptuel — 15 décembre 2026
Le module audiences affiche désormais catégorie/public, une description quadrilingue, style éditorial, variantes explicitement non définies et statut conceptuel; une recherche locale a été ajoutée à la section. Les tranches d’âge enfants restent à déterminer. Les collections des publics ne constituent pas un inventaire exhaustif de chaque sous-catégorie. Les 36 notices historiques n’ont pas changé (SHA-256 `ba4573c5e74d071fa050abb79b7320772c192c82fbb54dcd882084d3cb46a734`). Les familles maison/artisanat/bijoux/Marocco Leather et certaines sous-catégories demandées ne sont pas toutes individualisées dans le catalogue: clôture honnête = couverture partielle, pas catalogue exhaustif.
