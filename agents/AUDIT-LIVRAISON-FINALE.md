# Audit livraison finale — VIP Marocain (17/12/2026, lecture seule)

Audit réalisé le jeudi 17/12/2026 vers 18 h 53 (Europe/Paris), en lecture seule :
rien publié, aucun fichier modifié sauf ce rapport. Projet :
`~/workspace/manus-maroc-collections/`. Chaque affirmation ci-dessous est
adossée à une vérification réelle faite pendant l'audit (lecture de fichier,
commande CLI en lecture seule, requête HTTP, scan par motifs). Les limites
sont dites telles quelles.

## Verdict chiffré

| Domaine | État prouvé | Non opérationnel / limite |
|---|---|---|
| Automatisations | 3/3 crons activés, règle branche+PR+brouillons présente dans 3/3 | Prochaines exécutions déduites des schedules, pas observées |
| Connexions | Instagram 1 compte, Facebook personnel 1 compte, site HTTP 200 | 0 Page Facebook gérée, Snapchat non connecté, compte Instagram non professionnel |
| Communauté | Fonctionnelle en local (4 langues), consentement, export, suppression | 0 compte multi-appareils, 0 commentaire public partagé, backend non activé |
| Dons / solidarité | Rubrique en ligne, charte publiée, 0 collecte | Aucun don possible (volontaire), aucun bénéficiaire validé |
| Sécurité | 0 secret détecté sur 188 fichiers texte, 4/4 formulaires 100 % locaux | Pas de CSP, sauvegarde manuelle, scan par motifs seulement |

## 1. Automatisations (crons)

Définitions lues dans `~/workspace/goals/m-moires-du-maroc-collections/crons/` :
exactement 3 fichiers, tous `enabled: true`, fuseau `Europe/Paris`.

| Cron | Schedule lu | Prochaine exécution déduite* |
|---|---|---|
| `maroc-histoire-par-jour` (quotidien 9 h) | `daily`, 09:00:00 | vendredi 18/12/2026 à 9 h 00 |
| `vip-marocain-bilan-hebdo` (dimanche 18 h) | `weekly`, `dow: [Sun]`, 18:00:00 | dimanche 20/12/2026 à 18 h 00 |
| `vip-marocain-maj-hebdo-site` (lundi 10 h) | `weekly`, `dow: [Mon]`, 10:00:00 | lundi 21/12/2026 à 10 h 00 |

\* Déduite du schedule et du jour d'audit (jeudi 17/12/2026, vérifié par
`date`) ; l'exécution réelle future n'est pas observable en lecture seule.

**Règle fixe du 17/12/2026 18 h 42 : présente mot pour mot dans les 3/3
définitions** — branche dédiée pour toute modification du site, tests
complets avant proposition de fusion, Pull Request avec liste des fichiers
modifiés et preuves, aucune fusion dans `main` sans l'autorisation de
Broklin, aucune publication sur les réseaux sans autorisation explicite
(brouillons seulement). Le cron quotidien ajoute : aucune collecte de dons
sans cadre vérifié, 0 €, aucun contact externe sans autorisation, jamais
inventer fait/statistique/publication.

## 2. Connexions réseaux (lecture seule) et site public

- **Instagram** — `instagram-cli accounts` : code retour 0, **1 compte**
  connecté, `@broklinsucre`, `is_professional: false` (compte non
  professionnel, confirmé par la CLI).
- **Facebook** — `facebook-cli me` : code retour 0, compte personnel
  « Broklin Sucre Sucre Broklin », `page_id: null`.
  `facebook-cli pages list` : `data: []`, soit **0 Page Facebook gérée**
  divulguée par le connecteur.
- **Site public** — `curl https://berry93400.github.io/MEMOIRES-DU-MAROC/` :
  **HTTP 200**, 19 036 octets, `Last-Modified: Thu, 17 Dec 2026 17:39:44 GMT`
  (18 h 39 à Paris), en-tête `Strict-Transport-Security` présent. Aucun
  en-tête CSP observé (voir §4). Preuve HTTP seulement : le rendu visuel
  n'a pas été revérifié dans un navigateur pendant cet audit.
- **X / TikTok / YouTube** : non vérifiés par CLI dans cet audit (pas de CLI
  en lecture seule utilisée ici) ; les identifiants cités dans les crons
  (X `@MustaphaJebbo10`, TikTok `@zoogataga93400`, YouTube `@VIPMarocain`)
  sont donc rapportés comme déclarés, pas comme prouvés ce jour.
- **Snapchat** — `SNAPCHAT-VIP-MAROC.md` (34 lignes) + dossier `snapchat/` :
  **non connecté, aucun compte créé, 0 publication** (registre
  `snapchat/REGISTRE-PUBLICATIONS.md` vide). Préparé : calendrier 96 jours
  (`CALENDRIER-SNAPCHAT.md`, 104 lignes), modèles, pack jour 01 Fès
  (5 Stories 9:16 + 1 vidéo `fes-short.mp4`). La doc Snap citée indique que
  la Public Profile API est « allowlist only » : aucune publication
  automatique officielle à 0 € sans contact Snap.
  **Action exacte de Broklin (geste propriétaire, dans l'app Snapchat)** :
  1. créer le compte Snapchat VIP MAROC ;
  2. activer le Public Profile (16 ans et plus, pays éligible) ;
  3. autoriser chaque publication (ou un lot nommé) avant envoi ;
  4. publier depuis l'app à partir du pack préparé.
  Optionnel plus tard : compte business Ads Manager + demande d'allowlist
  Public Profile API via un contact Snap (accès non garanti).

## 3. Communauté et dons : préparé vs opérationnel

Sources lues : `src/communaute.js` (117 lignes), `src/communaute-core.js`,
`src/solidarite.js` (111 lignes), `ARCHITECTURE-COMMUNAUTE.md` (52 lignes),
`SOLIDARITE-MAROC.md` (46 lignes).

### Communauté (`#vip-maroc`)

Opérationnel **en local uniquement** (vérifié dans le code) :

- Profil membre local (nom affiché, pays, lien avec le Maroc), 4 langues
  FR/EN/AR/ES, consentement explicite obligatoire (`validateProfile` rejette
  sans consentement), affichage public seulement si accepté.
- Contributions locales (4 types : village, souvenir, connaissance,
  commentaire), file de modération locale (pending/approved/rejected),
  anti-spam basique (`spamScore`, liens multiples bloqués), texte ≥ 10
  caractères, consentement de modération.
- Favoris d'histoires, 4 distinctions symboliques à critères publiés,
  export JSON des données, suppression locale complète (3 clés
  `localStorage` retirées : profil, contributions, favoris).
- **Aucun mot de passe demandé ni stocké**, aucun envoi serveur : les
  données restent dans le navigateur de l'appareil. État vide honnête :
  0 membre, 0 statistique, 0 témoignage inventés.

Préparé mais **non opérationnel** :

- Comptes multi-appareils, commentaires publics partagés entre visiteurs,
  modération centralisée : impossibles sur GitHub Pages statique, limite
  écrite dans le code et dans `ARCHITECTURE-COMMUNAUTE.md`.
- Backend Supabase Free : architecture documentée (4 tables, Auth, RLS,
  Turnstile, RGPD) mais **non activé** — aucun projet créé, aucune clé dans
  le dépôt, activation = geste propriétaire de Broklin + son autorisation.

### Solidarité / dons (`#solidarite`)

- Rubrique affichée en 4 langues : vision, charte de transparence, bilan
  public vide honnête (« aucun projet soutenu à ce jour »), liens de partage
  (WhatsApp/Facebook/X/e-mail), participation gratuite via `#vip-maroc`.
- **Aucune collecte, prouvé dans le code** : constante
  `ETAT_COLLECTE = 'aucune'` dans `src/solidarite.js` ; aucun formulaire,
  aucun lien de paiement (scan `stripe.com|paypal.com|helloasso|leetchi|
  gofundme` dans `src/` + `index.html` : 0 résultat), aucun IBAN (scan §4 :
  0), aucun bénéficiaire présenté, VIP Marocain déclaré « média culturel,
  pas une association caritative ».
- Préparé documentairement : étude de 6 solutions (HelloAsso, Leetchi,
  GoFundMe, PayPal Giving, Stripe du bénéficiaire, virement direct) avec
  frais « à revérifier », et cadre légal en 5 points à valider avant toute
  ouverture. **Aucun compte de dons créé ni activé** ; principe retenu : le
  don irait directement à l'organisme via sa propre solution.

## 4. Sécurité

### Scan de secrets (sans afficher aucune valeur)

Scan par motifs sur **188 fichiers texte** du projet (binaires image/vidéo/
audio exclus, `dist/` inclus) : **0 fichier touché** pour chacune des
8 familles testées — bloc de clé privée, clé d'accès AWS, token GitHub,
assignation `api_key/secret/token/password` avec valeur entre guillemets,
en-tête Bearer, JWT type clé Supabase, clé Stripe live, IBAN. **0 fichier**
`.env*` ou `credentials.json`. Limite honnête : scan par expressions
régulières, pas un audit cryptographique ; un secret au format inhabituel
pourrait échapper aux motifs.

### Formulaires

**4 formulaires** au total (`vip-form`, `contact-form` dans `index.html` ;
profil et contribution communauté générés par `src/communaute.js`) :

- 0 attribut `action`, 0 champ `type="password"`, 4/4 handlers en
  `preventDefault()` : **aucun envoi serveur**, stockage `localStorage`
  uniquement (liste VIP, messages contact plafonnés aux 20 derniers,
  profil/contributions communauté).
- Consentement obligatoire pour la liste VIP et la communauté ; longueurs
  plafonnées (`maxlength` 80/100/200/2000 et `slice` côté JS).
- Seuls appels réseau du code : 2 `fetch` vers des JSON locaux du site
  (`src/data/entries.json`, `src/data/source-type-labels.json` dans
  `src/app.js`). Aucun WebSocket, aucun `sendBeacon`, aucun endpoint tiers.
- Échappement HTML systématique (`esc`/`escapeHtml` dans les modules de
  rendu, y compris communauté et solidarité), `target="_blank"` avec
  `rel="noopener noreferrer"`, méta `referrer: strict-origin-when-cross-origin`.
- Import JSON admin : limite 256 Ko, contrôle de forme, sanitisation avant
  application. Aucune dépendance npm (`package.json` sans `dependencies`
  ni `devDependencies`) : surface d'attaque supply-chain nulle à ce jour.
- Limites : pas de CSP (choix documenté dans
  `AUDIT-AMELIORATION-2026-12-17.md` : risque de casse, en-têtes HTTP
  personnalisés impossibles sur GitHub Pages) ; section « admin » locale
  sans authentification — acceptable tant que les données (liste VIP,
  réglages) ne vivent que sur l'appareil du visiteur, mais toute personne
  ayant l'appareil en main peut les exporter.

### Sauvegarde / restauration (documentée)

- Site : dépôt GitHub `BERRY93400/MEMOIRES-DU-MAROC` (historique, branches,
  PR) + copie locale `~/workspace/manus-maroc-collections/` ; restauration =
  redéployer un commit antérieur via GitHub Pages
  (`AUDIT-AMELIORATION-2026-12-17.md`, § Sauvegarde/restauration ;
  `agents/ARCHITECTURE-MULTI-AGENTS.md`).
- Données visiteur : export/import JSON manuel documenté pour l'iPhone
  (`GUIDE-IPHONE.md` étape 8), export/suppression communauté, export
  JSON/CSV liste VIP. `ARCHITECTURE-COMMERCE.md` dit honnêtement : pas de
  sauvegarde automatique, l'export manuel est à faire par l'utilisateur.
- Limites : aucune sauvegarde automatique, aucune donnée serveur à
  sauvegarder (localStorage visiteurs uniquement, perdu si l'appareil est
  effacé sans export), restauration du site non testée pendant cet audit
  lecture seule.

## Ce qui reste entre les mains de Broklin

1. Snapchat : créer le compte + Public Profile, autoriser, publier (§2).
2. Autoriser (ou non) chaque fusion de PR et chaque publication réseau —
   les 3 crons préparent, ils ne publient pas.
3. Communauté multi-appareils : créer le projet Supabase Free si et quand
   il le décide (§3).
4. Dons : valider un organisme bénéficiaire et le cadre légal avant toute
   collecte — rien n'est ouvert (§3).
5. Optionnel : passer Instagram en compte professionnel et créer une Page
   Facebook (0 Page gérée prouvée ce jour, §2).

Budget constaté : 0 € (aucun service payant, aucune collecte, aucune
publicité dans le code ni les définitions lues).
