# Rapport — Mission finale Mémoires du Maroc Collections

Date : 16 décembre 2026. Branche : `collections-boutique-finale` (depuis `main`, non fusionnée — fusion sur autorisation de Broklin).
Budget : 0 €. Aucune dépense, aucun contact, aucune publication sociale, aucun domaine acheté.

## Bug corrigé au passage
Le site importé de Manus utilisait des chemins absolus (`/src/...`) et des images `/manus-storage/...` :
sur GitHub Pages en sous-dossier, CSS/JS/données/images renvoyaient 404 (vérifié par curl).
Tous les chemins sont maintenant relatifs ; les images Manus inaccessibles sont remplacées par
une illustration SVG originale étiquetée « CONCEPT » (`src/assets/concept.svg`).

## Réalisé
- Boutique unifiée quadrilingue FR/EN/AR (RTL)/ES : 9 collections (femmes, hommes, enfants,
  adolescents, familles & couples, unisexe, maison & décoration, artisanat, maroquinerie),
  38 concepts dont 6 maroquinerie cuir (sac à main, bandoulière, pochette, portefeuille,
  porte-cartes, ceinture). Tous étiquetés « Concept — non disponible à la vente »,
  prix non défini, aucun stock, aucune matière/origine/fabricant/certification affirmée.
- Recherche multilingue, filtres par collection, favoris, fiches produits détaillées (dialogue),
  panier local fonctionnel (quantités, retrait, vidage) avec commande/paiement explicitement
  indisponibles. Fiches cadeaux (concepts), artisans & savoir-faire (sans atelier inventé),
  pages livraison/retours/confidentialité/CGV honnêtes, contact local (message enregistré sur
  l'appareil, non envoyé), administration locale (masquer/note/export-import JSON, statistiques
  locales, aucun secret dans le code, aucun prix publiable).
- SEO : titre/description, canonical, Open Graph, Twitter card, JSON-LD WebSite (sans fausses
  offres), robots.txt, sitemap.xml. PWA : manifest et service worker en chemins relatifs.
- Documents : `ARCHITECTURE-COMMERCE.md` (paiements/commandes/stock/livraison/admin, limites
  compte marchand/vérification/frais, obligations FR/UE), `CONTENUS-RESEAUX-SOCIAUX.md`
  (Instagram/Facebook/X/Snapchat, rien publié, aucun TikTok), `GUIDE-IPHONE.md`.
- Préservé : 36 notices, 51 références, sections existantes (collections, textiles, femme,
  audiences), aucun fichier supprimé.

## Tests réellement exécutés
- `npm test` : 35/35 (22 existants + 13 nouveaux boutique/panier/i18n/sécurité/responsive/SEO).
- `npm run check:data` : OK (36 notices, 51 références, 4 langues).
- `npm run build` : OK, `dist/` produit.
- Serveur local en sous-dossier `/MEMOIRES-DU-MAROC/` : 13/13 URL en 200 (page, CSS, JS,
  données, images, manifest, SW, robots, sitemap).
- Scan de motifs de secrets : aucun résultat. Syntaxe JS vérifiée (`node --check`).
- Archive ZIP de sauvegarde créée et intégrité vérifiée (voir rapport de mission).
- NON exécuté : test iPhone/Safari réel, lecteur d'écran, relecture arabe par locuteur natif,
  validation juridique des pages légales, test de paiement (aucun paiement n'existe).

## Nécessite un compte externe / service (documenté, non activé)
Paiement réel (compte marchand + vérification d'identité + frais par transaction),
commandes/stock/suivi multi-appareils et admin multi-utilisateurs (backend),
envoi d'e-mails de confirmation, domaine personnalisé (payant), fournisseurs réels
(produits, prix, matières, origines à prouver avant toute vente).
