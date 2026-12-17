# Audit amélioration qualité & sécurité — VIP Marocain (17/12/2026)

Branche `amelioration-qualite-securite`, PR ouverte, **aucune fusion sans validation de Broklin**, `main` intacte, 0 €, rien supprimé.

## Audit mesuré
- Code : index.html 19 036 o, CSS 42 473 o, JS total ~231 Ko ; HTML+CSS+JS gzip ≈ 97 709 o.
- Images : 42 visuels VIP = 3 272 444 o, Volubilis 304 Ko, histoires 276 Ko ; lazy-loading déjà présent sur les cartes, aucune police externe.
- Accessibilité déjà en place : skip-link, focus-visible, prefers-reduced-motion, cibles ≥44 px mobile, champs ≥16 px anti-zoom iOS, alt sur images de contenu.
- SEO déjà en place : description, canonical, hreflang fr/en/ar/es/x-default, OG/Twitter, JSON-LD, robots Allow + sitemap.
- Sécurité : scan secrets (motifs api_key/secret/password/token) = **0 résultat** ; aucune dépendance npm (package.json sans dependencies → npm audit sans objet) ; formulaires 100 % locaux (localStorage, aucun envoi serveur) ; échappement HTML (esc/escapeHtml) dans les rendus ; target=_blank avec noopener vérifié.

## Correctifs appliqués
1. Titre SEO aligné marque : « VIP Marocain — Histoire, patrimoine et actualités du Maroc | Discover Morocco ».
2. `referrer: strict-origin-when-cross-origin`, robots `max-image-preview:large`.
3. OG image dimensionnée (800×380) + alt de partage.
4. Hero Volubilis width/height 1280×960 (anti-CLS) + decoding async ; hero VIP passé en lazy (sous le premier écran) + dimensions.
5. `decoding="async"` sur toutes les images lazy des modules (11 occurrences).
6. Sitemap dédupliqué (actualités/maroc2030 en double retirés).
7. Nouveau test `tests/qualite-securite.test.js` (4 tests : SEO, perf, sitemap unique, aucun secret).

## Écarté volontairement
- CSP en meta : risque de casser JSON-LD/modules sans bénéfice prouvé sur GitHub Pages ; en-têtes HTTP personnalisés impossibles sur GitHub Pages (limite hébergeur, documentée).
- Minification/bundling : gain gzip déjà correct, risque de casser l'architecture simple ; à reconsidérer si trafic réel mesuré.
- Refonte design : l'identité Majorelle/dorée est récente et validée ; pas de churn visuel sans retour iPhone de Broklin.

## Sauvegarde / restauration
Le dépôt GitHub `BERRY93400/MEMOIRES-DU-MAROC` (historique complet, branches + PR) + copie locale `~/workspace/manus-maroc-collections/` constituent la sauvegarde ; restauration = redéployer un commit antérieur via GitHub Pages. Aucune donnée serveur à sauvegarder (localStorage visiteurs uniquement).

## Tests réels
- `npm test` : **64/64 pass** (60 avant + 4 nouveaux).
- `npm run check:data` : OK (36 notices, 51 références, 4 langues).
- `npm run build` : OK, dist/ écrit.
- Serveur local : /, CSS, actualites.js, solidarite.js, sitemap, robots = HTTP 200.

## Limites honnêtes / gestes Broklin
- Pas de capture navigateur 390 px ni test iPhone/Safari réel dans cet audit (CSS mobile + tests couvrent le rendu).
- Pas d'outil de mesure d'audience : performances réelles visiteurs non mesurables (compte gratuit à son nom requis).
- Snapchat non connecté ; suppression Facebook restaurants/garages en attente de sa connexion sécurisée.
- Fusion de cette PR = sa validation finale.
