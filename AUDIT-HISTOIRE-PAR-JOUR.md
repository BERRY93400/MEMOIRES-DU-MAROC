# Audit factuel — Mémoires du Maroc, en vue de « Le Maroc, une histoire par jour »

Audit réalisé le 2026-12-17 au matin sur la copie locale `~/workspace/manus-maroc-collections/`
(site Mémoires du Maroc, branche `collections-boutique-finale`, PR #1 non fusionnée).
Aucun accès GitHub, aucun fichier du site modifié ou supprimé pour cet audit.
**Avertissement d'instantané** : pendant l'audit, la copie locale a évolué en parallèle
(ajout d'une section « VIP MAROC » : `src/communaute.js`, `src/communaute-core.js`,
meta/hreflang/JSON-LD dans `index.html`, horodatés 2026-12-17 vers 09 h 53 UTC).
Les constats ci-dessous décrivent l'état observé pendant l'audit ; revérifier avant
toute décision de fusion ou de publication.

## 1. Structure

- Site **statique monopage** (aucun framework, aucun backend) : `index.html` (~18 Ko,
  18 sections) + `src/` (JavaScript vanilla en modules, `styles.css`), `src/data/`
  (données JSON), `src/assets/` (images), `icons/mark.svg`, `manifest.webmanifest`,
  `sw.js`, `robots.txt`, `sitemap.xml`, `scripts/` (build + contrôle des données),
  `tests/` (8 fichiers), `dist/` (copie prête à déployer produite par `npm run build`,
  ~4,1 Mo), documentation éditoriale abondante à la racine (`SOURCES.md`, `ASSETS.md`,
  `CAMPAGNE-VIP.md`, `DIRECTION-ARTISTIQUE.md`, rapports d'audit antérieurs, `preuves/`).
- Modules JS principaux : `app.js` (encyclopédie : recherche, filtres période/thème,
  chronologie, favoris, détail), `store.js`, `textiles.js`, `womens.js`, `audiences.js`,
  `boutique.js` + `boutique-core.js` (boutique/VIP), `search.js`, `source-types.js`,
  `maps.js`, `store-contact-config.js`, et depuis ce matin `communaute.js` +
  `communaute-core.js` (section VIP MAROC, travail parallèle non audité en détail ici).
- Sections de la page : encyclopédie (`#explorer`), collections/pins, textiles,
  collection Femme, autres publics, liste VIP (`#vip`), VIP MAROC (`#vip-maroc`,
  nouveau), boutique Collections (`#boutique`), artisans, livraison & conditions,
  contact, administration locale.
- Lancement local : `python3 -m http.server` (script `npm run dev`), aucun
  `npm install` nécessaire pour consulter le site.

## 2. Contenu encyclopédique — vérifié dans `src/data/entries.json`

- **36 notices, 51 références** : confirmé par lecture directe du JSON et par
  `npm run check:data` → « OK: 36 entries, 51 references, 37 localized source types,
  4 languages, 10 periods, 7 categories. »
- 78 liens notice→source au total (chaque notice cite au moins une source ;
  `sourceIds` contrôlés par `scripts/check-data.js` : sources connues, chronologie
  valide, traductions complètes).
- 10 périodes (préhistoire → contemporain), 7 catégories (archéologie 6, société 5,
  dynastie 14, ville 4, conflit 3, diplomatie 2, institutions 2).
  Répartition par période : antiquité 14, préhistoire 6, début de l'islam 6,
  almoravide-almohade 2, saadienne 2, contemporaine 2, mérinide-wattasside 1,
  alaouite 1, protectorats 1, indépendance 1. Le corpus est donc **fortement
  antique et dynastique**, peu géographique : c'est précisément ce que
  « une histoire par jour » (lieux, toutes régions) peut compléter.
- Statut éditorial : **les 36 notices sont toutes « EN VÉRIFICATION »** — aucune
  n'est marquée comme validée définitivement. À garder en tête avant de les
  présenter comme un corpus achevé.
- Les 36 identifiants : jebel-irhoud, volubilis, local-urbanisation, idrisids, fez,
  almoravids, almohads, marinids-wattasids, three-kings, songhai, alaouites,
  protectorate, independence, modern-rulers, constitution-2011, thomas-quarry,
  taforalt, neolithic-transition, oued-beht, bizmoune-cave, baga-mauri, bocchus-i,
  bocchus-ii, mauretania-punic-rome, juba-ii, ptolemy-mauretania, lixus,
  tingitana-cities, mauretania-annexation, aedemon-revolt, tingitana-civic-life,
  sala-chellah-roman, islamization-western-maghrib, idris-i, idris-ii,
  idrisid-succession.
- Sources : articles scientifiques évalués par les pairs, notices patrimoniales
  institutionnelles (dont UNESCO), encyclopédies de référence, textes antiques en
  traduction, archives ; 37 libellés de types de sources localisés en 4 langues
  (`src/data/source-type-labels.json`).

## 3. Langues

- **4 langues complètes pour les 36 notices** : français, anglais, arabe (RTL),
  espagnol — titre, résumé, corps et libellé de date présents dans les 4 langues
  pour chaque notice (36/36 dans chaque langue, vérifié par script et par
  `check-data`). Sélecteur de langue dans l'en-tête, choix conservé sur l'appareil
  (`mm-language`). Aucune relecture indépendante des traductions n'est documentée
  dans la copie auditée : qualité à considérer comme « à relire », surtout en arabe.

## 4. Boutique et liste VIP

- **38 concepts** (produits en préparation, non fabriqués, aucun prix/stock/
  fournisseur inventé), **9 collections**, chacun des 38 concepts avec son visuel
  dédié ; mention « disponibilité prévisionnelle sous 2 mois, à confirmer » en
  4 langues ; bouton de commande désactivé, aucun paiement.
- **Liste VIP** : formulaire (prénom, e-mail validé, produits souhaités,
  consentement explicite obligatoire), bouton « Je le souhaite » par carte.
  **Limite majeure : inscriptions stockées uniquement sur l'appareil du visiteur**
  (`localStorage`, clé `mm-vip-list`) — elles ne remontent pas à Broklin.
  Export JSON/CSV et statistiques uniquement depuis l'administration locale de
  l'appareil où l'inscription a été faite. Centralisation gratuite documentée
  dans `CAMPAGNE-VIP.md` (Tally/Google Forms/Brevo) mais **non activée** ;
  aucun compte créé.
- Panier, favoris, sélection, contact : également **locaux uniquement**
  (`mm-cart`, `mm-favorites`, `mm-recent`, `mm-collections-selection`,
  `mm-contact-local`, etc.). Aucun backend, aucune base de données, aucune API.
- Conséquence pour « une histoire par jour » : le site ne peut pas, en l'état,
  collecter d'abonnés ni mesurer l'audience ; la diffusion quotidienne devra
  passer par les réseaux sociaux / canaux de Broklin, le site servant de
  bibliothèque de référence.

## 5. SEO et partage

- Présents dans `index.html` : `title`, meta description, meta keywords, meta
  robots, **canonical** vers `https://berry93400.github.io/MEMOIRES-DU-MAROC/`,
  Open Graph complet (type, site_name, title, description, url, image, locales
  fr/en/ar/es), Twitter Card `summary_large_image` avec titre/description/image.
- Ajoutés pendant l'audit (travail parallèle) : **hreflang** fr/en/ar/es/x-default
  et **JSON-LD** `WebSite` (VIP MAROC). Limites : les 5 hreflang pointent tous
  vers la **même URL** (pas d'URL par langue, donc signal faible pour Google) ;
  le `<title>` (« Mémoires du Maroc — Encyclopédie & Collections ») ne correspond
  plus exactement au titre Open Graph (« VIP MAROC — THE WORLD LOVES MOROCCO… »).
- `robots.txt` : `Allow: /` + lien sitemap. `sitemap.xml` : **une seule URL**
  (la page d'accueil, `changefreq weekly`, priorité 1.0).
- Limite structurelle : **monopage sans URL par notice ni par lieu** — les 36
  notices (et les futures histoires quotidiennes) ne sont pas indexables
  individuellement par les moteurs. Pour « une histoire par jour », prévoir soit
  des pages statiques par histoire, soit accepter que le référencement repose
  sur la page unique et les réseaux sociaux.
- L'image de partage (`og:image`) pointe vers `src/assets/vip/hero-vip.webp`
  (visuel généré) sur l'URL GitHub Pages : elle ne répondra correctement qu'une
  fois la PR fusionnée et le site public réparé (voir §8).

## 6. Photos et crédits

- **Une seule vraie photo** dans l'encyclopédie : `src/assets/volubilis.jpg`
  (303 Ko), colonnes du Capitole de Volubilis, auteur Marcin Sochacki,
  Wikimedia Commons, **CC BY-SA 4.0**, crédit et lien de licence affichés dans le
  bandeau et documentés dans `ASSETS.md`. Cadrage CSS, pas de retouche.
- `src/assets/concept.svg` : visuel de concept (illustration, pas une photo).
- `src/assets/vip/` : **42 images WebP (~3,2 Mo)** = 38 visuels produits + hero VIP
  + 3 univers. Ce sont des **visuels de présentation générés par IA**, étiquetés
  comme tels en 4 langues (« Visuel de présentation — produit en préparation »),
  documentés dans `DIRECTION-ARTISTIQUE.md` et `CAMPAGNE-VIP.md`. Aucun ancien
  visuel « ChatGPT » retrouvé localement (53 images examinées, photos personnelles
  et captures exclues).
- Pour « une histoire par jour » : il faudra une photo libre de droits par lieu
  (Wikimedia Commons, licence vérifiée fichier par fichier, crédit affiché) ou un
  visuel généré étiqueté. Le site n'a aujourd'hui **aucune banque de photos de
  lieux** : c'est le principal travail de production quotidien, avec la vérification
  des sources.

## 7. PWA / service worker

- `manifest.webmanifest` : nom « Mémoires du Maroc — Encyclopédie & Collections »,
  `display: standalone`, `start_url`/`scope` relatifs (`./`), thème `#172d3b`,
  fond `#f4f1e9`, langue fr. **Une seule icône** : `icons/mark.svg` (SVG,
  `purpose: any maskable`) — pas d'icônes PNG 192/512, ce qui peut limiter
  l'installabilité sur certains Android/Chrome.
- `sw.js` : cache versionné, précache de l'app-shell (page, CSS, JS, données JSON,
  images du bandeau, manifest, icône), stratégie **network-first** pour le code et
  les données, cache-first pour le reste, repli sur `index.html` hors ligne.
  Enregistrement dans `src/app.js` uniquement en HTTP(S). Hors ligne disponible
  après une première visite en ligne.
- Point de vigilance : les 42 images VIP ne sont pas toutes précachées (normal,
  poids), et tout ajout de module JS doit être ajouté aux listes du service
  worker (fait pour `communaute.js` pendant l'audit) sous peine de version
  hors ligne incomplète ; penser aussi à incrémenter le nom du cache à chaque
  livraison pour éviter de servir une ancienne version.

## 8. Tests existants

- 8 fichiers dans `tests/` (corpus, boutique, VIP, visuels, audiences, femmes,
  accessoires, audit boutique), **44 tests** au total, lancés par `npm test`
  (runner natif Node, aucune dépendance).
- Au début de cet audit : **44/44 verts**, et `npm run check:data` OK.
- Après la modification parallèle de ce matin (meta/JSON-LD VIP MAROC) :
  **43/44** — le test « private contact is absent from browser-delivered code »
  échoue, vraisemblablement parce que sa regex d'e-mail matche le `@context` /
  `@type` du JSON-LD nouvellement ajouté. **Non corrigé ici** (hors périmètre de
  cet audit, travail d'un autre chantier en cours) : à traiter par l'auteur de la
  modification avant toute fusion, soit en ajustant le test, soit le balisage.
- Couverture : données, logique boutique/VIP pure, présence des visuels, absence
  de contact privé dans le code livré. Pas de test navigateur réel ni de test
  iPhone/Safari dans la copie auditée (les preuves de `preuves/` sont des
  rapports, pas des captures d'appareil).

## 9. Limites et risques (résumé honnête)

1. **Site public cassé tant que la PR #1 n'est pas fusionnée** : l'URL GitHub
   Pages sert encore l'ancienne version Manus aux chemins absolus (404 sur les
   assets en sous-dossier). Rien de ce qui est décrit ici n'est visible du public
   avant la décision de fusion de Broklin, après son test iPhone de l'aperçu privé.
2. **Aucun backend** : VIP, panier, favoris, contact et communauté sont locaux à
   chaque appareil ; pas de collecte d'abonnés, pas de mesure d'audience, pas de
   paiement, pas de compte utilisateur.
3. **Corpus en vérification** : 36 notices toutes « EN VÉRIFICATION », traductions
   sans relecture indépendante documentée, répartition très antique/dynastique.
4. **SEO monopage** : une seule URL indexable, hreflang sans URL par langue,
   sitemap à une entrée ; les histoires quotidiennes n'auront pas d'URL propre
   sans travail supplémentaire.
5. **Photos** : une seule photo réelle créditée ; tout le reste est généré et
   étiqueté. Le rythme « un lieu par jour » exige une discipline photo/licence
   quotidienne.
6. **PWA** : icône SVG unique, pas de PNG ; cache à versionner à chaque livraison.
7. **Copie locale en mouvement** : des modifications parallèles (VIP MAROC) ont
   eu lieu pendant l'audit et ont fait passer un test au rouge ; stabiliser et
   retester (44/44) avant fusion.
8. Budget 0 € respecté : aucun service payant, aucune clé API dans le code livré
   (test dédié), hébergement statique gratuit visé (GitHub Pages).

## 10. Ce que « Le Maroc, une histoire par jour » peut s'appuyer dessus

- Un socle propre et testé : données structurées sourcées, 4 langues, hors ligne,
  design déjà en place, mentions honnêtes (produits en préparation, visuels
  étiquetés).
- Un calendrier de 96 lieux distincts prêt à produire : voir
  `CALENDRIER-EDITORIAL.md` (jour 1 = Fès, 12 régions couvertes, jamais deux
  jours de suite dans la même région, recoupements avec les 36 notices signalés).
- Un suivi de production : voir `HISTORIQUE-PUBLICATIONS.md` (jour 1 Fès
  « en préparation »).
- Manques à combler pour le rythme quotidien, par ordre d'utilité : photos libres
  de droits par lieu avec crédits ; URL propre par histoire (SEO/partage) ;
  canal de diffusion et mesure (réseaux sociaux de Broklin, autorisation sur
  chaque texte) ; centralisation gratuite de la liste VIP si Broklin la valide.
