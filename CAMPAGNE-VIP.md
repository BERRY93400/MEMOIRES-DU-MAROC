# Campagne de lancement VIP — Mémoires du Maroc Collections

Branche `collections-boutique-finale` uniquement. Aucune fusion, aucune
publication publique, aucun contact client sans autorisation de Broklin.
Budget 0 €.

## Ce qui est en place

- Hero VIP luxueux (identité marocaine contemporaine, vert profond / or),
  grille des 9 collections avec visuels.
- **18 visuels de présentation générés par IA** (`src/assets/vip/*.webp`,
  optimisés web, ~16 à 85 Ko) : maroquinerie cuir complète (6), caftan,
  foulard zellige, djellaba, babouches, peluche lion de l'Atlas, hoodie,
  coffret famille, tote calligraphie, lanterne, coussin, poterie, zellige.
  Chaque visuel est étiqueté en 4 langues « Visuel de présentation —
  produit en préparation ». Ce ne sont **pas** des photos de produits
  fabriqués. Les concepts sans visuel dédié affichent le visuel de leur
  collection, avec la même étiquette.
- Mention visible en 4 langues : « Collection en préparation —
  disponibilité prévisionnelle sous 2 mois, à confirmer » (hero VIP,
  cartes produits, fiches détaillées).
- Bouton « Rejoindre la liste VIP » + bouton « Je le souhaite » sur chaque
  carte (pré-coche le produit dans le formulaire).
- Formulaire VIP : prénom, e-mail validé, produits souhaités
  (multi-sélection parmi les 38 concepts, groupés par collection),
  **consentement explicite obligatoire** (case à cocher, texte clair :
  ni commande ni paiement, retrait possible à tout moment).
- Aucune commande payante, aucun encaissement, aucun faux prix/stock/
  fournisseur. Bouton commande toujours désactivé.
- Gestion privée locale : inscriptions stockées sur l'appareil
  (`localStorage`, clé `mm-vip-list`), statistiques admin locale
  (total + produits les plus demandés), export JSON et CSV depuis
  l'administration locale.
- Confidentialité mise à jour en 4 langues (finalité, consentement,
  retrait, aucun envoi serveur dans cette version).

## Limite honnête : inscriptions locales, pas centralisées

Sans backend, les inscriptions VIP des visiteurs restent **sur leur propre
appareil** : elles ne remontent pas à Broklin. L'export JSON/CSV ne
concerne que les inscriptions faites sur l'appareil où l'admin est ouverte.
C'est un outil de démonstration et de mesure locale, pas encore une vraie
collecte de demandes.

## Architecture gratuite future (à activer par Broklin, non activée)

Pour centraliser les demandes gratuitement, sans carte bancaire :

1. **Formulaire hébergé gratuit** (compte de Broklin requis) : Tally
   (plan gratuit), Google Forms (compte Google existant) ou Brevo
   (formulaires + liste de contacts, plan gratuit avec limites d'envoi).
   Le bouton VIP pointerait vers ce formulaire ; les réponses arrivent
   dans le compte de Broklin (tableau de bord + export CSV).
2. **RGPD** : consentement explicite dans le formulaire hébergé, finalité
   unique (information de lancement), lien de désinscription, durée de
   conservation définie, mentions légales complètes avant collecte réelle.
3. **Mesure de la demande** : comptage par produit dans le tableur
   d'export, décision de production sur les produits les plus demandés.
4. Aucun paiement avant : identité du vendeur, prix TTC, TVA, livraison,
   rétractation, compte marchand vérifié (voir ARCHITECTURE-COMMERCE.md).

Aucun compte n'a été créé, aucun service contacté.
