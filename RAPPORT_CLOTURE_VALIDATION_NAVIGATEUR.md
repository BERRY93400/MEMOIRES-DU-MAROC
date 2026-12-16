# Rapport de clôture — validation navigateur de Mémoires du Maroc

Date : 15 décembre 2026. Projet existant : `/home/ubuntu/marocpedia`. Branche vérifiée : `work/collections-finalize-2026-12-15`.

## Défaut identifié et correction

La modification de langue déclenchait `Uncaught ReferenceError: false$ is not defined`. La cause était dans `src/store.js`, dans `render()`: l’expression `$('store-contact-pending').hidden=false` était immédiatement suivie de `$('store-search-label')` sans point-virgule ni séparation. Le parseur interprétait donc `false$` comme un identifiant. Le correctif ciblé ajoute le point-virgule entre les instructions; aucune autre logique n’a été changée.

Les captures pleine page antérieures montrent la page unique et ses sections étroites, mais ne révèlent pas cette erreur JavaScript. La console a permis de la reproduire au changement de langue. Après correction, un rechargement du serveur local puis les mêmes changements ont produit `errors: []`.

## Vérifications navigateur après correction

Le navigateur Sandbox a ouvert `http://127.0.0.1:3000/`, servi par le serveur de développement déjà actif après le build. Les sections `explorer`, `collections`, `textiles`, `women` et `audiences` étaient présentes.

Les changements successifs fr/en/ar/es ont actualisé le titre et les cartes Collections sans exception. L’arabe a défini `dir=rtl`; les trois autres langues ont défini `dir=ltr`. Les 12 filtres de catégories ont tous été activés dans chaque langue. Le catalogue complet affiche 43 concepts; les filtres ont renvoyé respectivement 3 symboles, 2 dynasties, 4 villes, 3 concepts culturels, 7 coques, 10 petits accessoires, 4 articles Marocco Leather, 2 Zellige, 3 bijoux, 3 artisanat/maison et 2 patrimoine/cadeaux. Les libellés correspondants ont été lus dans chacune des quatre langues.

La recherche encyclopédique « Volubilis » a renvoyé 12 boutons/notices correspondants au terme. Le filtre Zellige a affiché 2 concepts. Une sélection de favori a été activée puis la clé locale de test a été retirée et la page rechargée. Une fiche Textile, une fiche Femme et une fiche Public ont été ouvertes et refermées avec leur bouton de fermeture. Aucune erreur n’a été capturée pendant cette séquence. Les onglets Parcourir, Chronologie et Favoris avaient également été activés lors de la passe précédente.

Ces essais exercés par scripts DOM vérifient le comportement des contrôles, mais ne remplacent pas une campagne manuelle exhaustive clavier/tactile. Ils n’ont pas exécuté une commande, un paiement ou une transaction réelle; aucun parcours de vente n’existe.

## Captures responsive

Captures avant correction :

- Petit écran 375 × 812 : `/home/ubuntu/.addon-screenshots/wdp_d575116b5c6afc0725ef220b/20261215-121438-OM_JSw/0-root.png`
- Grand écran mobile 430 × 932 : `/home/ubuntu/.addon-screenshots/wdp_d575116b5c6afc0725ef220b/20261215-121449-dlVGmw/0-root.png`
- Tablette 768 × 1024 : `/home/ubuntu/.addon-screenshots/wdp_d575116b5c6afc0725ef220b/20261215-121458-loaqrA/0-root.png`
- Ordinateur 1440 × 900 : `/home/ubuntu/.addon-screenshots/wdp_d575116b5c6afc0725ef220b/20261215-121506-_H1v7Q/0-root.png`

Captures après correction :

- Petit écran 375 × 812 : `/home/ubuntu/.addon-screenshots/wdp_d575116b5c6afc0725ef220b/20261215-123517-kW-y7Q/0-root.png`
- Ordinateur 1440 × 900 : `/home/ubuntu/.addon-screenshots/wdp_d575116b5c6afc0725ef220b/20261215-123530-_VEthA/0-root.png`

Les captures de page complète sont produites par l’outil de capture; elles ont une hauteur de 7 500 pixels et sont redimensionnées à l’affichage. Inspection visuelle générale faite. Safari sur un iPhone physique n’est pas disponible, et les captures ne certifient pas l’absence de tout débordement ou texte coupé à chaque appareil.

## Tests automatisés, build et ZIP

Après la correction, commandes réellement exécutées :

- `npm test` : 22 réussis, 0 échoué.
- `npm run check:data` : OK, 36 notices, 51 références, 37 types de sources localisés, 4 langues, 10 périodes et 7 catégories.
- `node --check` pour chaque fichier JavaScript sous `src/`, `tests/` et `scripts/`, plus `sw.js` : OK.
- `git diff --check` : OK.
- `npm run build` : OK; `dist/` généré.
- Reconstruction de `memoires-du-maroc.zip` hors `.git`, `node_modules`, `dist`, `research` et `__pycache__`; contrôle `ZipFile.testzip()` : `None`; 45 membres. Les fichiers `src/store.js`, `tests/shop-audit.test.js`, `index.html` et `src/data/entries.json` sont présents. Recherche de l’adresse privée connue dans les textes livrés : aucun résultat.

## État et limites

Fichier source corrigé : `src/store.js`. Fichier de rapport : `RAPPORT_CLOTURE_VALIDATION_NAVIGATEUR.md`. Archive finale : `/home/ubuntu/marocpedia/memoires-du-maroc.zip`.

La navigation est une page unique à ancres, pas un ensemble de routes indépendantes. Les catégories et fiches restent conceptuelles. La boutique ne possède ni backend, ni commandes, ni paiement, ni administration sécurisée. Aucun produit n’est disponible à la vente. Les vérifications sur iPhone/Safari réel, sur autres moteurs réels, sur appareils tactiles et par audit d’accessibilité spécialisé restent non effectuées.

État Git : branche dédiée demandée, modifications locales non commitées. `main` non modifiée; aucun commit, push, merge, déploiement ou publication effectué.

## Verdicts

- **SITE DE DÉMONSTRATION : TERMINÉ** pour le périmètre de démonstration statique et les interactions contrôlées ci-dessus; essais physiques Safari/iPhone et audit accessibilité spécialisés non réalisés.
- **BOUTIQUE COMMERCIALE : NON PRÊTE À VENDRE.**
