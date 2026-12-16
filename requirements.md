# Exigences produit — Mémoires du Maroc

## But
Créer une encyclopédie historique progressive du territoire marocain, des premières occupations humaines à l’époque contemporaine, accessible sur iPhone, tablette et ordinateur. Le produit doit privilégier une narration pédagogique, une navigation reliée et des références vérifiables.

## Exigences fonctionnelles
- PWA installable, responsive, avec cache hors ligne du corpus embarqué.
- Quatre langues de l’interface : français, anglais, arabe (RTL), espagnol.
- Notices détaillées, chronologie, recherche plein texte et filtres par catégorie/période.
- Liens entre notices, bibliographie par notice, favoris persistés localement et export JSON. Les fiches affichent le type et le niveau de consultation documentés pour chaque référence dans la langue active, sans présenter les métadonnées seules comme une lecture intégrale. Les libellés sont stockés séparément; les valeurs bibliographiques originales de `source.type` restent inchangées.
- Références institutionnelles/universitaires ; aucun lien ou fait fabriqué.
- Aucune API, clé secrète, connexion, abonnement ou base gérée nécessaire à l’usage.
- Liens facultatifs de recherche Google Maps uniquement pour les lieux explicitement identifiés dans une notice; ils ne constituent ni une carte exhaustive des localités ni des coordonnées validées, et ne nécessitent aucune clé API ni géocodage en masse.

## Exigences éditoriales
- Distinguer repères établis et incertitudes historiographiques dans les notices concernées.
- Contextualiser les dynasties par les sociétés, les villes, les échanges, les langues, les religions, les institutions et les cultures.
- Ne pas présenter le corpus initial comme exhaustif.
- Chaque notice est publiée uniquement si son contenu est traduit dans les quatre langues disponibles et porte au moins une référence.

## Exigences de livraison
Code source complet, archive ZIP autonome, documentation, inventaire des notices, bibliographie, rapport des tests et instructions d’installation iPhone. Ne pas publier sur des comptes personnels ni connecter un dépôt sans autorisation explicite.

## Choix d’implémentation
Application statique en HTML/CSS/JavaScript natifs. Python sert les fichiers en développement local; un script Node sans dépendances compile la version `dist/`. Contenu en JSON, sauvegarde locale dans le navigateur. Aucune infrastructure distante ou payante. Une carte exhaustive des localités et les tracés politiques restent différés tant que des données spatiales fiables et réutilisables ne sont pas disponibles; seuls des liens de recherche externes peuvent être affichés pour des lieux identifiés.
