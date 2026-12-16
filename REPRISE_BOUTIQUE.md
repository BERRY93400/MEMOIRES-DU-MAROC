# Reprise — Mémoires du Maroc Collections

Le projet `/home/ubuntu/marocpedia` est un site statique sans backend ni base de données. Aucun paiement, stock, commande, compte admin sécurisé, déploiement, publication ou dépense n’a été engagé.

## Travail effectué dans cette reprise
- Création de `src/store.js` : catalogue conceptuel en français, anglais, arabe et espagnol, 12 idées de produits, filtres, recherche, sélection locale, liens vers quelques notices existantes, brouillon local explicitement non sécurisé.
- Aucune notice historique ni référence encyclopédique n’a été modifiée.
- La logique n’est pas encore raccordée à `index.html`; poursuivre l’intégration, les styles et les tests avant de considérer cette boutique visible ou utilisable.
- Visuel conceptuel prévu à l’URL réservée `/manus-storage/public/async-images/JKNoFJZTz2HvsYoQT4Yqjk/image-1.webp`; son achèvement n’est pas confirmé.

## Suite obligatoire
1. Raccorder `src/store.js` dans `index.html` et ajouter une section commerciale indépendante avec texte quadrilingue.
2. Créer les styles responsive, métadonnées réglementaires et notes de statut « concept — non disponible ».
3. Inscrire les sources officielles françaises/UE dans une note dédiée, avec liens et limites de consultation; traiter médiation, RGPD/cookies, emballages/REP, droits de propriété intellectuelle et obligations export/TVA sans conclure à une conformité réelle.
4. Ajouter tests pour filtrage, échappement HTML, langues, liens historiques et absence de vente/stock réel.
5. Lire les instructions projet au début; exécuter `npm run check:data`, `npm test`, `node --check src/store.js`, `git diff --check`, `npm run build`; reconstruire/contrôler ZIP et actualiser les registres/instructions de reprise.
6. Ne pas publier, déployer, fusionner, créer un checkpoint ni engager de frais.


## Contact officiel — 15 décembre 2026
- Coordonnée privée masquée ici et dans les ressources livrées; `src/store-contact-config.js` reste vide et désactivé.
- `publicDisplayEnabled` reste `false`. Conformément à la consigne de confidentialité, aucun mailto ni affichage de l’adresse n’est rendu public; la section « Nous contacter » s’affiche dans les quatre langues avec un avis d’attente d’autorisation.
- Pour afficher le courriel publiquement, il faudra une autorisation explicite, puis activer le drapeau et ajouter un test dédié. Aucun courriel envoyé, aucun compte Gmail créé, aucun secret enregistré.
- Contrôles de ce lot : `node --check` des deux modules, `npm run check:data`, `npm test` (15/15), `git diff --check`, `npm run build`; ZIP reconstruit (36 membres), `unzip` Python `testzip()` = `None`. Pas de test réel Safari/iPhone; affichage public du courriel volontairement empêché.


## Extension textile — 15 décembre 2026
Le site reçoit trois liens d’univers (encyclopédie, pins/collections, vêtements/accessoires) et une section textile quadrilingue dans `index.html`, avec logique dans `src/textiles.js` et styles responsive dans `src/styles.css`. Sept catégories conceptuelles offrent des vues de détail en dialogue, statuts « concept — non disponible », prix non défini, tailles/matières/livraison explicitement à déterminer. Maquettes typographiques/CSS uniquement; aucune photographie de vêtement réelle ni prototype physique. Les visuels de personnes royales et emblèmes protégés ne sont pas employés. Contact public reste désactivé.
Contrôles: syntaxe JS des modules, `npm run check:data`, `npm test` (15/15, sans suite spécifique textile), `git diff --check`, `npm run build`; ZIP 37 membres et intégrité `testzip() = None`. Aucun test de navigateur iPhone/Safari n’a été exécuté. Pas de publication, déploiement, fusion ou dépense.


## Collection de coques — 15 décembre 2026
Dans `src/store.js`, ajout de la catégorie « Coques de téléphone » et sept concepts quadrilingues : zellige inspiré de Fès, palette/drapeau (autorisations en attente), villes, patrimoine, dynasties sans portrait, Prestige, calligraphie à créer/relire. `index.html` ajoute un choix informatif de famille iPhone / Samsung Galaxy / autre Android, sans génération exacte ni allégation de compatibilité; les dimensions et découpes caméra/boutons n’ont pas été vérifiées. Aucun prix, matériau, stock, fournisseur ou date de fabrication annoncé. Maquettes rendues par styles/CSS, pas de mockups photo spécifiques aux coques.
Tests: syntaxe JS, contrôle data, 15/15 tests historiques, diff check, build et ZIP 37 membres, `testzip() = None`. Tests automatisés spécifiques aux coques et inspection sur appareils réels restent à ajouter. Fabrication à la demande non évaluée auprès d’un fournisseur et aucune publication/dépense effectuée.


## Extension petits accessoires — 15 décembre 2026
Catégorie « Petits accessoires » quadrilingue ajoutée dans `src/store.js` avec dix pistes : aimant Zellige de Fès, stickers Villes impériales, bracelet géométrique, marque-page Fès, carte postale patrimoine, écusson étoile abstraite, étiquette Prestige, porte-clés villes, badge/pin zellige et coffret Traditions marocaines. Liens historiques uniquement pour Fès, Volubilis et Idrissides déjà présents. Les descriptions signalent que ces éléments sont conceptuels, sans prix, stock, fournisseur ou fabrication confirmés. Les ensembles Zellige, villes, symboles, patrimoine, traditions et Prestige restent des orientations de collection plutôt que des produits manufacturés. Fabrication à la demande non étudiée par aucun fournisseur (aucun n’a été contacté/validé).
Nouveau test `tests/accessories.test.js` : présence des dix concepts, données fr/en/ar/es et statut catalogue; lancer `npm test`. Préserver les 36 notices historiques sans modification. Aucun déploiement/publication ni dépense.


## Collection « Mémoires du Maroc Femme » — 15 décembre 2026
Section dédiée intégrée à `index.html`, avec rendu quadrilingue, filtres de familles et détails de concepts dans `src/womens.js`; identité illustrative CSS responsive ajoutée à `src/styles.css`. 28 pistes couvrent mode, maroquinerie, accessoires, beauté/cadeaux. Les matières, origines, formules, prix, tailles et disponibilité sont volontairement non renseignés/non vérifiés. Aucun cosmétique n’est proposé; bijoux non commercialisables avant examen réglementaire. Maquettes stylisées CSS, pas de photographie de produits ni de prototypes réels. Test ajouté `tests/womens.test.js`. Dernier contrôle: 16 tests au moment de la mise à jour, syntaxe modules, check:data, diff check, build et ZIP 39 entrées intègre. Rejouer toute la suite après ce test ajouté, puis reconstruire le ZIP. Aucune publication, dépense ou modification du corpus historique.


## Reprise — publics manquants intégrés — 15 décembre 2026
État contrôlé avant modification : branche `main` avec nombreuses modifications et fichiers non suivis. Branche dédiée créée sans commit : `work/collections-finalize-2026-12-15`; tous les fichiers sont conservés. Les changements restent uniquement locaux, aucun push/fusion.
Nouveau module `src/audiences.js` intégré à `index.html` : concepts filtrables avec fiches de détail pour hommes, enfants, adolescents, familles/couples et unisexe, libellés et noms de produits en français, anglais, arabe et espagnol. Nouveaux styles responsives dans `src/styles.css`, test `tests/audiences.test.js`. Toutes les cartes sont des concepts uniquement, aucun tarif, disponibilité, matière, origine ou stock n’est revendiqué.
Faire suite aux contrôles par `node --check src/audiences.js`, `npm run check:data`, `npm test`, `git diff --check`, `npm run build`; reconstruire ZIP et confirmer la branche. Toujours pas de Safari/iPhone matériel; les données commerciaux/fournisseurs, variantes exactes, panier transactionnel, backend, admin sécurisé, règles commerciales complètes et autres sous-collections demandées dans `AUDIT_FINAL_COLLECTIONS.md` restent à traiter. Contact non publié. Ne pas commiter, pousser, fusionner, déployer ou dépenser.


## Clôture du lot conceptuel — 15 décembre 2026
Recherche locale ajoutée au bloc audiences, avec description, public/catégorie, style, variantes non définies, rappel de tranches d’âge et statut conceptuel. Contrôles: 20/20 tests; check:data OK; syntaxe audiences/tests, diff check et build OK; ZIP 45 membres intègre. Le brief exhaustif n’est pas complètement satisfait: plusieurs sous-collections (Marocco Leather, bijoux, maison/artisanat, tranches d’âge précises et autres) restent non individualisées. Pas de Safari/iPhone physique, pas de vraie photographie/maquette par article, pas de backend ni d’opérations commerciales.


## Recherche fournisseurs internationaux — 15 décembre 2026
- Rapport créé : `RAPPORT_FOURNISSEURS_INTERNATIONAUX_2026-12-15.md` (17 références web, candidats Alibaba/Made-in-China, 1688, POD, piste marocaine, matrice des familles, règles d’import et exigences UE).
- Pages d’offres consultées : Zhongshan Rich Gift Co., Ltd. (Alibaba, pins), Pinbadgestore Co., Ltd. (Made-in-China, pins; profil indique « Trading Company »), Guangzhou Champion’s Tech Ltd. (Made-in-China, coques). Aucun de ces vendeurs n’est validé ou audité par le projet; aucun contact, devis, échantillon, achat ou paiement.
- Piste textile Maroc : ATLL, Casablanca, annonce une production private-label à partir de 200 pièces par modèle; tarif sur devis. Pas de commande, contact ni audit indépendant.
- POD : Printful et Gelato présentent des options sans stock d’invendus, mais le produit et le transport restent à financer à chaque commande. Pas de SKU ni coût France fixés.
- 1688 : pages officielles transfrontalières consultées, mais aucun vendeur, prix, transport vers France ou accès opérationnel vérifié.
- Coût rendu laissé sans total/marge, faute de fret, Incoterm, SKU exact, classification TARIC, transporteur et traitement TVA. Le rapport distingue le droit temporaire UE de 3 € sur certaines ventes à distance importées de faible valeur (en vigueur depuis le 1er juillet 2026) de l’importation en lot B2B.
- Produits restent des CONCEPTS. Familles bijoux, cuir, zellige artisanal, céramique, accessoires, coffrets et enfants restent à rechercher/qualifier. Aucune modification du corpus historique, aucun changement de site ou de branche, aucune publication et aucune dépense.
- Reprise : poursuivre uniquement les recherches ciblées et gratuites; demander l’autorisation avant toute sollicitation fournisseur, échantillon ou paiement. Valider tarifs, certificats et origines depuis pièces propres au SKU avant de modifier les statuts du catalogue.
