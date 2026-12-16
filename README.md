# Mémoires du Maroc

Encyclopédie historique progressive, gratuite et statique. Elle propose une collection de notices référencées, consultable en français, anglais, arabe (RTL) et espagnol, sans compte, API payante ni clé côté navigateur.

## Ce que contient le site

- 36 notices historiques et 51 références documentaires;
- recherche, filtres par période et thème, chronologie et notices reliées;
- favoris et historique conservés sur l’appareil, avec export JSON;
- mise en page responsive et service worker pour retrouver le corpus après une première visite en ligne.

Le corpus constitue un point de départ documenté, pas une encyclopédie exhaustive. Les notices présentent leurs limites et les incertitudes pertinentes; leur statut éditorial reste visible dans les fiches. Les cinq liens Google Maps sont des recherches de lieu, pas une carte exhaustive ni des coordonnées vérifiées.

## Lancer le site sur un ordinateur

Prérequis : Python 3. Depuis le dossier du projet, lancer un serveur HTTP local :

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Puis ouvrir <http://127.0.0.1:3000>. Le site n’a pas besoin de `npm install` pour fonctionner.

Pour vérifier les données, exécuter les tests et reconstruire la version hébergeable (Node.js et npm requis) :

```sh
npm run check:data
npm test
npm run build
```

Le site compilé se trouve dans `dist/`. Pour l’héberger, téléverser le **contenu** de ce dossier vers un hébergement statique HTTPS. Il n’y a pas de serveur applicatif à financer.

## Installation sur iPhone

Ouvrir l’adresse HTTPS dans Safari, toucher **Partager**, puis **Sur l’écran d’accueil**. Une adresse HTTPS est nécessaire pour l’installation PWA et les fonctions hors ligne. L’archive est un paquet de fichiers; l’installation suppose donc que le site soit hébergé.

## Organisation

- `index.html`, `src/app.js`, `src/styles.css` : interface et interactions;
- `src/data/entries.json` : notices, traductions, statuts éditoriaux et références structurées;
- `src/search.js` : recherche et sélection des notices;
- `src/assets/volubilis.jpg` et `ASSETS.md` : image du bandeau et crédits/licence;
- `manifest.webmanifest`, `sw.js`, `icons/` : installation et cache hors ligne;
- `SOURCES.md`, `AUDIT_REFERENCES.md`, `INVENTAIRE.md`, `CHRONOLOGIE.md`, `QUALITE.md`, `AVANCEMENT.md`, `REPRISE.md`, `TODO.md` : documentation éditoriale et de suivi;
- `dist/` : copie prête à déployer, produite par `npm run build`;
- `tests/`, `scripts/` : tests et contrôles du corpus.

Le ZIP réunit les sources du site, les registres et le corpus; il exclut l’historique Git, les notes de travail internes, les dépendances et le répertoire de build. Pour produire les fichiers compilés, exécuter `npm run build`.

## Licence et attribution

L’image de Volubilis est créditée dans le site et décrite dans `ASSETS.md`; sa licence CC BY-SA 4.0 impose de conserver l’attribution en cas de réutilisation. Les notices sont des synthèses factuelles associées aux références indiquées. Vérifier les licences des ressources avant toute republication.
