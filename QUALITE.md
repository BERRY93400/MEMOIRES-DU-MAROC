# Registre qualité — Mémoires du Maroc

Mis à jour le 15 décembre 2026 après la localisation quadrilingue des types de références et la mise à jour documentaire idrisside. Ce registre ne certifie pas l’exactitude scientifique de l’ensemble du corpus.

## Statuts éditoriaux

| Domaine | Statut | Éléments disponibles | Travail restant |
|---|---|---|---|
| Notices historiques (36) | EN VÉRIFICATION | Quatre traductions, sources attachées et état éditorial affiché dans les fiches. Les notices ajoutées lors des lots préhistoriques, antiques et idrissides sont explicitement EN VÉRIFICATION. | Contrôle assertion par assertion, sources primaires/secondaires distinguées, pages ou chapitres, relecture par spécialistes. Aucune notice n’est certifiée VALIDÉE dans ce registre. |
| Traductions | EN VÉRIFICATION | Les 36 notices comportent français, anglais, arabe et espagnol; l’interface passe l’arabe en RTL. | Relecture par locuteurs spécialistes; fidélité des noms historiques, translittération et terminologie; elle n’est pas attestée pour les traductions présentes. |
| Références | EN VÉRIFICATION | 50 références répertoriées; les 47 références antérieures ont été auditées individuellement, puis Bosworth a été contrôlé partiellement et deux références idrissides ajoutées (une étude intégrale et un passage de traduction transcrite). Les 36 valeurs distinctes de `source.type` disposent de libellés français, anglais, arabes et espagnols dans une ressource séparée. Le DOI Nature de Thomas Quarry I est confirmé; l’étude Bizmoune a été ajoutée après consultation de son texte intégral. | Vérifier systématiquement l’accès URL et les métadonnées, rattacher pages et sections aux affirmations. Les 21 références initiales n’ont pas encore toutes été contrôlées individuellement. L’article de Lixus a été consulté pour ses métadonnées et son cadrage, mais pas en texte intégral. |
| Images et droits | PARTIELLEMENT DOCUMENTÉ | Image de Volubilis créditée et licenciée dans `ASSETS.md`. | Contrôler provenance et réutilisation à chaque ajout; ne pas intégrer de documents sans droits établis. |
| Cartographie | PARTIELLEMENT DISPONIBLE | Cinq liens de recherche Google Maps sans clé API, seulement sur les notices explicitement localisées. | Pas de coordonnées validées, de carte exhaustive des localités ni de cartes historiques; obtenir un jeu de données réutilisable et en documenter couverture/licence. |
| Tests logiciels | TESTS AUTOMATISÉS RÉUSSIS | `npm test`: 15 réussis, 0 échec; `npm run check:data`: 36 notices, 50 références, 37 types localisés en quatre langues, 10 périodes et 7 catégories; `node --check` réussi pour l’application, le module de localisation, les modules auxiliaires, les tests et le service worker; `git diff --check` et `npm run build` réussis. Les tests contrôlent la couverture, la langue active et l’échappement. Le rendu en navigateur et le contrôle iPhone physique restent à effectuer. | Revalider le rendu en navigateur après nouvelles entrées, contrôle réel Safari/iPhone, lecteurs d’écran, sécurité et performance approfondies. |
| Publication | AUCUNE PUBLICATION DANS CE LOT | Le projet possède un historique de publication antérieure; cette continuation a seulement modifié le corpus de travail et le build local. | Ne pas republier ni créer de checkpoint sans autorisation explicite. |

## Règles de validation

- Une notice devient `VALIDÉE` seulement après contrôle documenté de ses affirmations et de ses citations par une personne qualifiée; une URL seule ne suffit pas.
- Les dates incertaines restent attribuées à leur source et qualifiées; ne pas combler les lacunes par supposition.
- Une traduction présente dans le JSON n’est pas automatiquement une traduction humaine révisée.
- Une recherche Google Maps n’est ni une coordonnée validée ni une preuve historique de localisation.
- Rapporter les résultats de test avec le nombre réellement observé.


Les fiches antiques Baga, Bocchus Ier et II, Juba II, Ptolémée, les réseaux méditerranéens, Lixus et les villes de Tingitane demeurent EN VÉRIFICATION. Les sources primaires sont distinguées des études modernes. Les filiations non documentées ne sont pas extrapolées; les dates attribuées à des synthèses sont qualifiées.


Le contrôle des notices antérieures demeure incomplet sur le plan historique assertion par assertion; l’audit individuel des 47 références porte sur différents niveaux d’accès et ne signifie pas que tous les textes aient été consultés intégralement. La synthèse des nouvelles sources, les passages directement lus et les incertitudes relatives à Dion/Aedemon et aux récits idrissides figurent dans `SOURCES.md` et le dossier de recherche.

## Audit bibliographique achevé le 15 décembre 2026

Les 47 références antérieures ont été examinées individuellement selon le niveau d’accès disponible : 28 textes ou passages directement consultés, 17 vérifications de métadonnées/résumés/extraits et 2 signalements d’anomalie. Voir `AUDIT_REFERENCES.md` pour les constats séparés par ID. Le contrôle de référence ne constitue pas une revue exhaustive des 36 notices : plusieurs sources ne soutiennent qu’une partie des assertions liées, et les textes verrouillés ou les résumés sont explicitement distingués du texte intégral.

Les corrections prioritaires fondées sur l’audit ont été appliquées aux métadonnées et aux traductions concernées. Aucune notice n’a été déclarée validée; toutes restent EN VÉRIFICATION. La référence Bosworth ajoutée ensuite est contrôlée séparément et partiellement, sans lecture intégrale. Le travail restant comprend la vérification assertion par assertion, l’obtention/consultation de textes intégraux non accessibles, les pages précises pour les citations, et la relecture spécialisée des quatre langues.


La nouvelle référence Bosworth sur la succession idrisside n’est contrôlée que par ses métadonnées et le tableau visible dans l’aperçu éditeur; le chapitre intégral n’a pas été consulté. La fiche distingue explicitement les divergences de périodisation et ne date pas les règnes individuellement lorsque les colonnes OCR ne permettent pas de le faire.


## Contrôle complémentaire idrisside — 15 décembre 2026

Benchekroun (2014) a été lu intégralement; l’article documente les controverses historiographiques du premier âge idrisside, mais ne fournit pas une succession complète et datée après 828. Un passage d’al-Bakrī a été consulté dans une transcription secondaire de la traduction française de Mac Guckin de Slane. La BnF confirme les métadonnées du titre et du traducteur; ni l’arabe ni le fac-similé Gallica n’ont été contrôlés. La fiche distingue ce récit de la chronologie Bosworth, dont le chapitre est restreint. Les dates individuelles ambiguës n’ont pas été attribuées. Toutes les notices demeurent EN VÉRIFICATION.


## Qualité du catalogue commercial — 15 décembre 2026
Les libellés et fiches de concepts ont des versions fr/en/ar/es; les mentions concept/prix non défini évitent de présenter ces concepts comme disponibles. Contact public fermé. Les tests ne simulent pas tous les gestes clavier/tactiles ni les navigateurs réels. Maquettes CSS non équivalentes à des photos ou prototypes. Aucune conformité commerciale déclarée. Détails : `ETAT_COLLECTIONS.md`.


## Audit de clôture 15-12-2026
Résultats finaux : 19/19 tests, `npm run check:data`, syntaxe des modules, `git diff --check`, `npm run build` réussis. ZIP 43 membres, intégrité Python `testzip() = None`. Contrôle de motifs de secrets connus sans résultat; ce n’est pas un audit de sécurité exhaustif. État Git observé : branche `main` avec modifications locales non commitées; aucun commit/push. Voir `AUDIT_FINAL_COLLECTIONS.md`.


## Extension audiences — branche dédiée 15-12-2026
Collections conceptuelles filtrables homme, enfant, adolescent, famille/couple et unisexe intégrées dans `src/audiences.js`, affichées dans `index.html`, styles dans `src/styles.css`; test dans `tests/audiences.test.js`. État Git : `work/collections-finalize-2026-12-15`; modifications locales conservées, aucune commise/poussée/fusionnée. Lire `AUDIT_FINAL_COLLECTIONS.md`.


## Contrôle de clôture — 15 décembre 2026
`npm test`: 20/20; `npm run check:data`: OK; `node --check src/audiences.js` et `tests/audiences.test.js`: OK; `git diff --check`: OK; `npm run build`: OK; ZIP: 45 membres, testzip None. Empreinte corpus avant/après identique : `ba4573c5e74d071fa050abb79b7320772c192c82fbb54dcd882084d3cb46a734`. La couverture des champs d’audience n’est pas preuve d’exhaustivité du catalogue complet. Les tests ne simulent pas tous les parcours du navigateur. Safari/iPhone physique, traduction par locuteurs spécialistes, sécurité/RGPD professionnelle, fournisseurs et backend commercial non audités.
