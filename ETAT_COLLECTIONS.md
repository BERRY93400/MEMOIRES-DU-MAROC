# État audité — Mémoires du Maroc Collections

Mise à jour : 15 décembre 2026. Audit du dépôt existant `/home/ubuntu/marocpedia`; aucune fiche ou source du corpus historique n’a été modifiée par les changements commerciaux recensés ci-dessous.

## Intégré au prototype statique

- Univers de marque commercial séparé de l’encyclopédie; navigation vers l’encyclopédie, la collection de pins/objets et les vêtements/accessoires.
- Catalogue de concepts en fr/en/ar/es (`src/store.js`) : objets de collection, coques conceptuelles, dix petits accessoires, filtres de catégories, recherche, sélection enregistrée en `localStorage`, liens vers notices existantes quand leur identifiant est connu.
- Familles de vêtements avec fiches de concepts et détails quadrilingues (`src/textiles.js`), ainsi qu’une section « Mémoires du Maroc Femme » de 28 propositions (`src/womens.js`).
- Catégorie coques : sept axes de design et choix informatif de famille iPhone / Galaxy / autre Android. Pas de modèle/génération exact et aucune compatibilité revendiquée.
- Contact stocké centralement (`src/store-contact-config.js`) et affichage désactivé (`publicDisplayEnabled:false`), sans lien mailto visible tant qu’il n’y a pas d’autorisation explicite.
- Maquettes CSS illustratives et règles responsive; textes statut « concept », prix non défini, matières/origines/dimensions inconnues lorsque c’est le cas.

## Préparé seulement ou non disponible

- Pas de comptes, panier de paiement, commande, confirmation, suivi, stock réel, gestion d’inventaire ou interface d’administration sécurisée. Le formulaire d’administration local déjà présent est une démonstration non sécurisée et ne doit pas servir à gérer des opérations réelles.
- Aucun fournisseur ou service POD étudié/validé, aucune commande test, aucun prix, commission, délai ou zone de livraison confirmés. Aucun service souscrit.
- Les visuels des vêtements/accessoires sont des créations CSS/typographiques, pas des photographies produit, prototypes ou fichiers d’impression industriels.
- Pas de variantes vérifiées par tailles/couleurs/matières, pas de données de composition ou d’origine. Aucune allégation cuir véritable, fabrication marocaine, certification ou conformité cosmétique.
- Pages légales commerciales et livraison/retours ne sont pas constituées comme documents juridiquement prêts; notes d’orientation ne valent pas conformité.
- Avis clients, promotions, personnalisation client et achat sont absents. Tests Safari/iPhone réels, tests utilisateurs et audit complet d’accessibilité non effectués.
- La mission jointe étend encore le catalogue à hommes, enfants, adolescents, familles/couples/unisexe, maroquinerie, maison/décoration et collections thématiques complètes; les fiches correspondantes ne sont pas toutes intégrées. Ne pas confondre catégories envisagées et produits publiables.

## Contrôles techniques

Dernier jeu connu : 17 tests Node réussis (incluant tests de présence du catalogue accessoire et Femme, mais pas de simulation DOM/navigateur pour toutes les interactions); `node --check src/store.js` et `src/womens.js`, `npm run check:data`, `git diff --check`, `npm run build` passés. Archive reconstruite à 40 membres, `zipfile.testzip()` = `None`; contenu final doit être recontrôlé après tout changement de registre.

## Conditions avant toute vente ou publication

Obtenir autorisation explicite de publication/affichage du contact; recueillir preuves de droits sur marques/emblèmes/visuels; identifier vendeur et responsabilités; établir produits réellement prototypés et fiches sécurité/matières/origine; valider fournisseurs, prix, taxes, livraisons, retours, CGV, médiation, protection des données et REP emballages; construire backend/admin sécurisé et intégration paiement seulement après autorisation spécifique. Rester hors ligne et sans dépense d’ici là.
