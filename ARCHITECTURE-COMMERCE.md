# Mémoires du Maroc Collections — Architecture commerce et paiements

> **Document de préparation uniquement. Aucune vente n'est ouverte.**
> État au 16 décembre 2026 : encyclopédie gratuite + boutique de **concepts**
> étiquetés « non disponibles ». Aucun produit réel, aucun fournisseur,
> aucun prix de vente, aucun stock, aucune commande possible.
> Budget strict : **0 €** — aucun abonnement, aucune carte bancaire exigée
> pour démarrer, aucun essai qui devient payant automatiquement.
> Rien dans ce document ne promet un revenu, une vente ou un délai.
> Toute ouverture de vente exige l'autorisation explicite de Broklin,
> après vérification des obligations légales ci-dessous.

## 1. État actuel du site (point de départ)

- Site **statique** hébergé gratuitement (GitHub Pages) : HTML/CSS/JS,
  aucun serveur applicatif, aucune base de données distante.
- Encyclopédie : notices en 4 langues (français, anglais, arabe RTL,
  espagnol), gratuite, consultable hors ligne après une première visite.
- Collections : fiches de **concepts** inspirés du patrimoine marocain,
  étiquetées non disponibles. Ce ne sont pas des produits à vendre.
- Panier **local** : il vit dans le navigateur de l'appareil
  (`localStorage`). Il ne crée aucune commande, n'envoie rien à un
  serveur et ne permet aucun paiement.
- Admin **locale** : réglages et données conservés sur l'appareil
  (`localStorage`), avec export/import JSON. Voir §5 pour ses limites.
- Conséquence : aujourd'hui, il est techniquement **impossible**
  d'acheter, de payer, de réserver ou de recevoir quoi que ce soit
  depuis le site. C'est voulu tant que les conditions de vente ne sont
  pas réunies.

## 2. Principe directeur si une vente était un jour autorisée

Ne jamais manipuler de numéro de carte sur le site statique. Le paiement
serait confié à une **page de paiement hébergée** par un prestataire
reconnu : le client quitte le site, paie chez le prestataire (qui gère
la sécurité bancaire, l'authentification forte 3-D Secure et les
remboursements techniques), puis revient sur une page de remerciement.
Le site statique n'aurait qu'à afficher un lien — aucun secret, aucune
clé privée dans le code public.

Ordre logique, sans sauter d'étape :

1. Produit réel, fournisseur réel, prix réel, stock réel — prouvés.
2. Statut de vendeur et obligations légales en règle (§6).
3. Compte marchand chez un prestataire, vérifié (§3).
4. Test de paiement complet (petit montant, remboursement) avant
   toute annonce publique.
5. Ouverture seulement après autorisation explicite de Broklin.

## 3. Options de paiement sans abonnement ni carte pour démarrer

Frais relevés par recherche web le 16 décembre 2026 sur des pages
tarifaires et comparatifs datés de novembre–décembre 2026.
**Tous ces frais sont à revérifier au moment de l'inscription** sur la
page officielle du prestataire : ils changent et varient selon le pays
de l'acheteur, le type de carte et la devise.

### 3.1 Stripe Payment Links (liens de paiement hébergés)

- Principe : créer un lien de paiement depuis le tableau de bord Stripe
  (sans code), le coller derrière un bouton du site. Page hébergée par
  Stripe, reçu par e-mail possible.
- Coût d'entrée : 0 €/mois, pas de frais d'installation selon les
  grilles publiées pour la France relevées fin 2026.
- Frais par transaction relevés : **1,5 % + 0,25 €** pour une carte
  standard de l'Espace économique européen ; plus cher pour les cartes
  premium, britanniques ou internationales, et frais de conversion de
  devise possibles. À revérifier au moment de l'inscription.
- Compte marchand : oui. Ouverture d'un compte Stripe au nom du vendeur,
  avec **vérification d'identité** (pièce d'identité, informations sur
  l'activité, IBAN pour recevoir les virements). Stripe peut demander
  des justificatifs supplémentaires et retarder les premiers virements.
- Limites : Stripe est un prestataire de paiement, pas le vendeur.
  Factures, TVA, CGV, livraison et service client restent à la charge
  du vendeur. Les options Stripe Tax / facturation automatique sont des
  produits distincts, payants à l'usage — hors budget 0 €, à écarter
  sauf décision contraire. En cas de remboursement, les frais initiaux
  ne sont en général pas rendus ; un litige bancaire entraîne des frais
  propres (montant à revérifier).
- Adéquation : adapté à des produits physiques **si** un jour un produit
  réel existe, car le lien ne gère ni stock fin, ni étiquettes
  d'expédition, ni suivi colis (voir §4).

### 3.2 PayPal (lien PayPal.Me / demande de paiement / boutons)

- Principe : lien personnel PayPal.Me ou demande de paiement envoyée au
  client ; le client paie avec son compte PayPal ou par carte selon les
  options activées.
- Coût d'entrée : pas d'abonnement pour recevoir des paiements.
- Frais par transaction relevés (grille marchands France, mise à jour
  2026) : **2,90 % + 0,35 €** pour une transaction commerciale reçue
  d'un acheteur en France/EEE ; suppléments pour le Royaume-Uni et le
  reste du monde ; frais de conversion de devise possibles. Toute vente
  de biens ou services est une « transaction commerciale » facturée à
  cette grille, même pour un particulier. À revérifier au moment de
  l'inscription.
- Compte marchand : un compte PayPal vérifié est nécessaire ; PayPal
  peut demander une vérification d'identité, limiter ou geler
  temporairement des fonds (réserves, contrôles anti-fraude), surtout
  sur un compte nouveau ou en cas de litiges.
- Limites : PayPal.Me seul ne constitue pas une boutique : pas de
  catalogue, pas de gestion de stock, pas de calcul de frais de port
  fin, pas de confirmation de commande structurée. Utile comme moyen
  de paiement d'appoint, pas comme architecture principale.
- Adéquation : appoint éventuel, à décider seulement si une vente
  réelle est autorisée.

### 3.3 Gumroad

- Principe : plateforme de vente pensée d'abord pour les **produits
  numériques** (fichiers, e-books, packs). Gumroad agit comme vendeur
  officiel (*merchant of record*) et gère la TVA/sales tax à la place
  du créateur selon ses conditions.
- Coût d'entrée : aucun abonnement.
- Frais relevés fin 2026 : **10 % + 0,50 $** par vente directe, plus
  frais de traitement de carte (relevés à 2,9 % + 0,30 $) ; **30 %**
  pour les ventes via sa marketplace Discover. À revérifier au moment
  de l'inscription.
- Compte marchand : compte Gumroad + **méthode d'encaissement connectée**
  (compte bancaire/PayPal selon pays) et vérifications d'identité
  demandées par Gumroad et ses partenaires de paiement. Sans
  encaissement connecté, rien ne peut être publié ni vendu — blocage
  déjà constaté sur ce projet par le passé, à ne pas contourner.
- Limites : mal adapté aux objets physiques (expédition, retours,
  douane restent au vendeur). Commissions élevées. Conditions, pays
  acceptés et délais de reversement à vérifier avant tout engagement.
- Adéquation : seulement pour un éventuel produit **numérique** futur,
  si Broklin l'autorise ; pas pour les concepts physiques actuels.

### 3.4 Payhip

- Principe : plateforme de vente de produits numériques (et, selon ses
  fonctions, physiques simples), avec boutique hébergée. Le paiement
  passe par le compte Stripe ou PayPal du vendeur, connecté à Payhip.
- Coût d'entrée : plan **Free Forever à 0 $/mois**.
- Frais relevés fin 2026 : **5 %** de commission Payhip par vente sur le
  plan gratuit, **en plus** des frais Stripe ou PayPal du vendeur.
  Les plans payants (qui baissent la commission) sont hors budget 0 €.
  À revérifier au moment de l'inscription.
- Compte marchand : compte Payhip **plus** compte Stripe ou PayPal
  vérifié (donc vérification d'identité chez le prestataire de
  paiement). Payhip annonce gérer la TVA numérique UE/Royaume-Uni
  selon ses conditions — portée exacte à revérifier, elle ne couvre
  pas automatiquement les biens physiques.
- Limites : commission cumulée (plateforme + paiement), dépendance à
  deux comptes, gestion physique limitée (stock, expédition, retours).
- Adéquation : alternative numérique à Gumroad, même réserve que §3.3.

### 3.5 Ce qui est écarté par le budget 0 €

- Toute boutique à abonnement mensuel (même « essai gratuit » qui
  devient payant), tout terminal de paiement à acheter, toute option
  payante de calcul de taxes, facturation ou anti-fraude avancée.
- Tout prestataire exigeant une carte bancaire pour simplement ouvrir
  le compte gratuit.
- Tout montage « dropshipping » sans fournisseur vérifié, sans
  échantillon contrôlé et sans autorisation : aucun fournisseur n'est
  retenu dans ce document, et aucun ne doit être présenté comme tel.

## 4. Commandes, stock, livraison, confirmation, suivi

Si — et seulement si — une vente réelle était autorisée un jour,
l'architecture minimale honnête serait :

- **Commande** : créée chez le prestataire de paiement (référence,
  montant, acheteur) ; le site statique ne stocke aucune commande.
  Un registre simple (tableur local tenu par Broklin) recouperait
  chaque paiement avec l'expédition. Aucune commande ne doit être
  considérée comme payée sur la seule foi d'une capture d'écran :
  seule la confirmation du prestataire fait foi.
- **Stock** : compté physiquement, jamais inventé. Un lien de paiement
  peut être désactivé quand le stock réel tombe à zéro ; tant qu'il
  n'y a pas de backend, cette désactivation est manuelle — risque de
  survente à assumer et à limiter (petites quantités, désactivation
  immédiate). Ne jamais afficher un stock fictif.
- **Livraison internationale** : tarifs, délais et zones desservies
  doivent venir d'un transporteur réel, chiffrés avant l'ouverture.
  Hors UE : déclaration douanière, droits et taxes à la charge de
  l'acheteur ou du vendeur selon l'offre affichée (DDP/DDU) — à
  écrire noir sur blanc dans les CGV. Certains pays/produits sont
  restreints : vérifier avant de promettre une destination.
- **Confirmation** : e-mail de confirmation du prestataire + message
  du vendeur reprenant produit, prix total, frais de port, délai
  estimé (sans garantie inventée), droit de rétractation et contact.
- **Suivi** : numéro de suivi du transporteur transmis à l'acheteur
  dès l'expédition ; sans transporteur réel, aucun suivi ne peut être
  promis.
- **Retours et remboursements** : procédure écrite avant la première
  vente (adresse de retour, état du produit, délai et moyen de
  remboursement, qui paie le retour selon le cas). Voir §6.

Aujourd'hui, aucune de ces briques n'existe : c'est normal, il n'y a
rien à vendre.

## 5. Administration : pourquoi `localStorage` ne suffit pas

L'admin actuelle est **locale** : les données vivent dans le navigateur
d'un seul appareil.

- Pas d'authentification réelle : quiconque tient l'appareil déverrouillé
  peut ouvrir l'admin. Un « mot de passe » vérifié en JavaScript dans
  une page publique n'est pas une protection (le code est visible).
- Pas de partage ni de sauvegarde automatique : changer d'appareil,
  vider le navigateur ou perdre le téléphone peut effacer les données.
  L'export/import JSON sert de sauvegarde manuelle — à faire
  régulièrement et à conserver hors de l'appareil.
- Pas de source de vérité commune : prix, stock ou commandes modifiés
  localement ne sont visibles ni par les visiteurs ni par un autre
  appareil. Une vraie boutique exige des données côté serveur.
- Aucune donnée sensible ne doit y être mise : pas de coordonnées
  clients, pas de secrets, pas de clés d'API.

### Options backend gratuites, si un jour nécessaire (à autoriser)

- **Supabase Free** : base de données hébergée, authentification,
  règles d'accès par ligne (Row Level Security). Limites du plan
  gratuit (espace, bande passante, pause après inactivité, nombre de
  projets) à revérifier au moment de l'inscription ; les clés
  publiques côté navigateur n'autorisent que ce que les règles
  permettent, les clés secrètes restent côté serveur.
- **Cloudflare Workers (plan gratuit)** : petites fonctions serveur
  (par exemple recevoir la notification de paiement d'un prestataire
  et l'enregistrer), quotas quotidiens gratuits à revérifier au moment
  de l'inscription ; exige un compte Cloudflare et une gestion soigneuse
  des secrets.
- Dans les deux cas : compte à créer par Broklin (geste propriétaire),
  aucune carte à engager sans son accord, et conception « secrets côté
  serveur » obligatoire. Tant qu'il n'y a pas de vente, ce backend est
  **inutile** : le site statique + admin locale suffisent pour des
  concepts.

## 6. Obligations légales FR/UE avant toute vente (à vérifier, pas un avis juridique)

Ce résumé signale les sujets à traiter avec les sources officielles
(service-public.fr, economie.gouv.fr, CNIL, DGCCRF) et, si besoin, un
professionnel, **avant** la première vente. Il ne remplace pas un
conseil juridique ou comptable.

- **Identité du vendeur** : statut d'activité déclaré (par exemple
  micro-entreprise) avec numéro SIREN/SIRET, mentions légales complètes
  sur le site (identité, adresse, contact, hébergeur), immatriculation
  et obligations selon l'activité. Vendre régulièrement sans statut
  déclaré n'est pas une option.
- **Information précontractuelle et CGV** : caractéristiques du
  produit, prix total TTC, frais et délais de livraison, modalités de
  paiement, garanties légales (conformité, vices cachés), conditions
  générales de vente accessibles et acceptées avant paiement.
- **Droit de rétractation** : pour la vente à distance aux
  consommateurs dans l'UE, délai de **14 jours** en principe, avec
  formulaire type, remboursement et règles de retour ; exceptions
  limitées et encadrées (par exemple certains contenus numériques
  après renoncement exprès). À appliquer exactement, pas à contourner.
- **Médiation de la consommation** : adhésion à un médiateur agréé et
  mention de ses coordonnées pour les litiges avec les consommateurs
  (souvent payant : à intégrer au budget avant d'ouvrir, ce qui peut
  entrer en conflit avec le 0 € strict — point de décision pour
  Broklin).
- **TVA et ventes UE (OSS)** : régime de TVA selon le statut (franchise
  en base éventuelle avec seuils), et pour les ventes de biens aux
  consommateurs dans d'autres pays de l'UE, guichet unique **OSS**
  au-delà du seuil européen applicable ; produits numériques : règles
  spécifiques du pays de l'acheteur. Seuils et taux à revérifier au
  moment de l'ouverture.
- **RGPD** : données clients limitées au nécessaire (commande,
  livraison, facturation), base légale, durée de conservation, droits
  des personnes, sécurité, sous-traitants (prestataire de paiement,
  transporteur, hébergeur), politique de confidentialité et gestion
  des cookies/traceurs conforme (consentement préalable si traceurs
  non essentiels).
- **REP emballages** : responsabilité élargie du producteur pour les
  emballages ménagers mis sur le marché français : adhésion à un
  éco-organisme, identifiant unique (IDU) et éco-contributions selon
  les règles en vigueur (souvent un coût : autre point de décision
  budget). D'autres filières REP peuvent s'appliquer selon le produit.
- **Autres vérifications selon le produit** : sécurité et conformité
  des produits, étiquetage en français, règles douanières et
  d'importation si le produit vient de hors UE, droits de propriété
  intellectuelle (motifs, photos, marques : ne rien vendre qui
  reproduise une œuvre ou une marque sans droit), interdiction des
  pratiques commerciales trompeuses (faux prix barrés, faux stock,
  fausses certifications).

## 7. Décision à prendre avant tout chantier commerce

Aucune brique de ce document ne doit être construite ou activée sans
décision explicite de Broklin répondant, dans l'ordre, à :

1. Quel produit réel, de quel fournisseur vérifié, à quel prix réel ?
2. Quel statut de vendeur et quelles obligations (§6) sont en règle,
   y compris les coûts incompressibles éventuels (médiation, REP) ?
3. Quel prestataire de paiement (§3), compte vérifié par Broklin ?
4. Quel test de paiement/remboursement prouve que tout fonctionne ?

Tant que ces réponses n'existent pas, le site reste ce qu'il est :
une encyclopédie gratuite et des concepts étiquetés non disponibles.
