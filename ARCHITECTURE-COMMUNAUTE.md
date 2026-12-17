# VIP MAROC — Architecture communauté (0 €)

**VIP MAROC — THE WORLD LOVES MOROCCO**
« Un pays, mille histoires, une communauté sans frontières. »

## État réel aujourd'hui (site statique, branche `collections-boutique-finale`)

- Page « Rejoignez la famille VIP MAROC » intégrée au site existant (`#vip-maroc`),
  identité Majorelle / vert profond / turquoise / dorures, interface FR/EN/AR (RTL)/ES.
- Profil membre **local** : nom affiché, pays, photo facultative, lien avec le Maroc,
  consentement explicite, affichage public uniquement si le membre l'accepte.
- Contributions locales : proposer l'histoire de son village, souvenir/témoignage,
  connaissance locale, commentaire sur une histoire — file de modération locale
  (en attente → approuvée/rejetée), anti-spam basique (liens multiples, répétitions).
- Favoris d'histoires, distinctions symboliques selon critères transparents publiés
  (Ambassadeur du patrimoine, Gardien de la mémoire, Explorateur du Maroc,
  Contributeur historique), export JSON des données, suppression locale complète.
- Lecture des histoires sans compte, toujours.
- **Aucun mot de passe demandé ni stocké** : pas de faux système d'authentification.
- Aucun membre, aucune statistique, aucun témoignage, aucun événement inventés :
  état vide honnête au départ.

## Limite honnête

Un site statique GitHub Pages ne peut pas offrir de comptes multi-appareils,
de commentaires publics partagés entre visiteurs, ni de modération centralisée :
les données restent dans le navigateur de chaque appareil.

## Backend gratuit à configurer par Broklin (non activé, 0 €)

Recommandation : **Supabase Free** (déjà validé pour One Life), sans carte bancaire.

1. Broklin crée le projet Supabase (compte à lui, geste propriétaire).
2. Tables : `profiles` (id, display_name, country, link, share_public, created_at),
   `contributions` (id, author_id, type, title, place, body, story_ref, status,
   lang, created_at), `story_favorites` (user_id, story_ref),
   `distinctions` (user_id, distinction_id, awarded_at, reason).
3. Authentification Supabase Auth (e-mail + lien magique ou mot de passe haché
   par Supabase, jamais en clair, jamais dans le code du site).
4. Row Level Security : lecture publique uniquement des contributions `approved`
   et des profils `share_public` ; écriture limitée à son propre compte ;
   modération réservée au rôle modérateur.
5. Anti-spam : Turnstile gratuit + limite de fréquence + file de modération
   obligatoire avant affichage public.
6. RGPD : consentement explicite à l'inscription, export des données,
   suppression du compte en libre-service, aucune donnée affichée sans consentement,
   mentions de confidentialité à jour.
7. Migration : le code local actuel (`src/communaute-core.js`) garde les mêmes
   règles de validation ; seuls le stockage et la modération deviennent partagés.

Rien de tout cela n'est activé : aucun compte créé, aucune clé dans le dépôt,
aucun contact extérieur. Activation uniquement sur autorisation de Broklin.
