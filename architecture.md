# Architecture et direction visuelle

## Architecture
Application client statique, en HTML/CSS/JavaScript natifs, sans dépendance serveur au runtime ni service externe. Python sert les fichiers pour le développement local; `scripts/build.js` produit `dist/` pour un hébergement statique HTTPS. Les notices sont conservées dans `src/data/entries.json`; recherche, filtres, chronologie, navigation, favoris et export s’exécutent dans le navigateur. `localStorage` conserve les favoris, la langue et l’historique. Le service worker met en cache l’interface et le corpus pour l’usage hors ligne après une première visite.

### Arborescence prévue

```text
index.html, package.json
manifest.webmanifest, sw.js, manus-routes.json, icons/
src/{app.js,styles.css,search.js,data/entries.json,assets/}
scripts/{build.js,check-data.js}, tests/
dist/ (généré)
README.md, requirements.md, INVENTAIRE.md, SOURCES.md, ASSETS.md
```

### Données
Chaque notice a un identifiant stable, une catégorie, une période, une borne chronologique, quatre versions linguistiques complètes (fr, en, ar, es), une liste de références et des identifiants de notices associées. Les dates incertaines sont décrites dans la notice; elles ne sont pas normalisées comme des faits certains. Références avec titre, auteur/institution, URL et type de source.

## Direction visuelle
Direction : revue muséale contemporaine, chaleureuse et documentaire. Le bandeau d’accueil associe une photographie locale, une typographie de lecture longue et une mise en page asymétrique; les crédits et la licence de l’image restent visibles. Les composants de navigation et de recherche forment un parcours clair du bandeau vers la collection, sans sacrifier les fonctions existantes.

- **Mouvement :** mise en page de revue muséale, entre catalogue d’exposition et atlas éditorial.
- **Principes :** priorité à la lisibilité, contextualisation, provenance explicite des images et parcours cohérent entre recherche, repères et notices.
- **Couleurs :** fond ivoire, encre bleu profond et accent terre cuite; contrastes soutenus sans ornement excessif.
- **Mise en page :** grand bandeau d’ouverture illustré, données de collection en repères compacts, puis exploration en deux colonnes sur ordinateur et en pile verticale sur mobile.
- **Motifs :** filets éditoriaux, petites capitales, repères chronologiques et cadres fins autour des images.
- **Interactions :** onglets, filtres, favoris et détails conservent leur état; les contrôles sont visibles, lisibles et utilisables au clavier ou au toucher.
- **Animation :** transitions courtes et discrètes, désactivées via `prefers-reduced-motion`; aucune animation décorative continue.
- **Typographie :** empattements système pour les titres et le texte long; sans-serif système pour les commandes; aucune police distante afin de préserver l’usage hors ligne; pile compatible arabe avec `Noto Naskh Arabic`, `Noto Sans Arabic` et police système en repli.
- **Positionnement :** une bibliothèque historique progressive et référencée pour lecteurs francophones, anglophones, arabophones et hispanophones. Personnalité : calme, précise, accueillante.
- **Voix :** titres factuels et microtextes concis. Exemples : « Parcourir la chronologie »; « Ouvrir les références ».
- **Signe :** médaillon géométrique de zellige et marque typographique « M / M » dessinés en SVG original.
- **Couleur de marque :** bleu encre `#183246`.

## Hors périmètre de ce jalon
Pas de backend, comptes, synchronisation cloud, cartes politiques ou géolocalisation approximative. Le corpus fourni est un premier état vérifié et traduit, pas un inventaire complet de tous les souverains, lieux, événements et patrimoines.
