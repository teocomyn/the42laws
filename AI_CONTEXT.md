# The42laws — Contexte du projet

Mis à jour : 2026-10-07

## Objet

Carnet de recherche en français à partir des 42 questions fournies par Teo, réparties en sept domaines. Finalité : tenter de construire des réponses argumentées et révisables.

## Classification et architecture

Projet de contenu et de recherche local avec atlas statique à la racine et sept laboratoires intégrés, dont Navier-Stokes et Relativité. Les Markdown restent la source de vérité. Construction par scripts/build-atlas.mjs (Marked 18.0.12, dépendance de développement), données générées dans atlas/data.js. Dépôt source GitHub : https://github.com/teocomyn/the42laws (public, branche main ; envoi autorisé par Teo le 2026-09-12). Projet Vercel the42laws dans t4c2s-projects, relié à main. Première tentative échouée (dossier public absent) ; correction versionnée dans vercel.json : npm run build:public puis check:public, sortie build/public, Node 22.x. Aucun service applicatif distant. Serveur local facultatif : npm run dev. Dépôt Git initialisé le 2026-09-12, premier instantané 53642f3.

## Structure

- index.html, atlas/ : accueil, recherche des 42 questions, lecteur, parcours et carnet local.
- content/ : résumés prudents des quinze synthèses, métadonnées, particules, glossaire et liens éditoriaux.
- photon/, temps/ : nouveaux modèles de la V2 ; tests/v2.test.cjs.
- PUBLICATION.md, scripts/build-public.mjs : site autonome dans build/public, sans publication.
- Branche de finalisation isolée : codex/atlas-v2 ; copie intégrée au dossier principal après comparaison des fichiers.
- scripts/ : construction et serveur local ; package.json : build/dev/test.
- README.md : entrée du projet et instructions de lancement.
- QUESTIONS.md : sommaire des 42 questions avec statuts.
- METHODE.md : cadre de recherche.
- questions/01.md à questions/42.md : fiches individuelles.
- notes/ : notes datées sur des événements en cours, publiées en HTML sous /notes/<nom>/ (page générée par scripts/build-public.mjs, métadonnées dans content/seo.json, ancienne adresse .md redirigée par un alias du registre).
- navier-stokes/ : laboratoire pédagogique sur les équations de Navier-Stokes (Claude Code, 2026-09-12) ; tests/navier-stokes.test.cjs ; intégré dans content/atlas.json.
- sources/README.md : registre des références vérifiées (S001 à S165 : neutrino S001-S008, antimatière S009-S016, question 41 S017-S073, question 23 S074-S139, note Navier-Stokes S140-S165 ; atlas V2 S200-S211).
- neutrino/ : laboratoire pédagogique sur le neutrino (Codex, 2026-09-11) ; tests/physics.test.cjs.
- antimatiere/ : laboratoire pédagogique sur l’antimatière avec notes scientifiques (Codex, 2026-09-12) ; tests/antimatter.test.cjs.

## Principes de travail

Conserver les 42 questions et leur numérotation. Distinguer résultats empiriques, modèles, arguments philosophiques et conjectures personnelles. Vérifier les références avant citation, indiquer le mode de consultation (texte, résumé, bibliographie seule) et rendre explicites les incertitudes. Le nom The42laws ne constitue pas une revendication de 42 lois démontrées.

## Décisions

- 2026-09-11 : cadre documentaire et ordre de traitement proposés par l’assistant (commencer par 01).
- 2026-09-12 : à la demande de Teo, la première synthèse porte sur la question 41, choisie initialement pour ses liens avec des théorèmes de limitation ; l’ordre « 01 d’abord » n’est plus la règle. Tri de travail retenu : 41 answerable ; 23 traitée en second parce que la fiche 41 en fournit la clé (sens (c)) ; 10, 19, 26, 29, 32 partiellement answerable ; les autres ouvertes.
- 2026-09-12 : deux outils ont écrit simultanément dans le dossier (Codex : antimatière ; Claude : fiche 41). Les identifiants de sources ont été renumérotés et la section de reprise antimatière reconstruite. Règle rappelée : un seul outil à la fois sur le même arbre.
- 2026-09-12 : V1 de l’atlas autorisée par Teo et développée. La classification précédente « answerable » est une orientation de travail, pas une preuve que seule la question 41 admet des résultats démontrés. Dossier original conservé ; lecture courte avec réserves et sources séparées.
- Les contributions originales (synthèses, dérivations, conjectures) sont admises si elles sont signalées comme telles dans la fiche.
- 2026-10-07 : les ressources référencées par le HTML publié reçoivent une empreinte (?v=12 caractères hexadécimaux) et vercel.json les met en cache un an (immutable) ; le HTML reste revalidé à chaque visite. atlas/consent.js est exclu car il se retrouve par son attribut src exact. Les paramètres physiques des scènes Navier-Stokes ont une source unique : P.SCENES dans navier-stokes/physics.js, lue par l’interface et par les tests.

## Jalon actuel

Quinze synthèses provisoires, sept laboratoires et cinq parcours (voir les jalons ci-dessous). Carnet enregistré dans localStorage (the42laws:v1), sans synchronisation. Les statuts de lecture et de recherche sont distincts ; import avec aperçu et fusion non destructive par défaut, export JSON. Site publié sur Vercel avec déploiement automatique de main. Domaine principal : https://the42laws.fr ; www redirige en 308 vers le domaine principal. DNS chez Hostinger. La construction définit SITE_URL=https://the42laws.fr. Voir AI_HANDOFF.md pour distinguer les validations locales et distantes de chaque livraison.


## 2026-09-12 — Lots 1 et 2

Huit synthèses provisoires : 10, 15, 19, 23, 25, 26, 30 et 41 ; 34 fiches à explorer. Cinq laboratoires intégrés, dont Navier-Stokes 2D. Trois parcours complets dans leurs étapes obligatoires ; la question 42 est un prolongement facultatif. Les Markdown restent la source, avec content/learning.json pour les repères pédagogiques et la transparence éditoriale. Aucune relecture scientifique humaine indépendante n’est revendiquée.

Adresses de dossiers : /dossiers/{slug}/ (registre content/seo.json ; anciennes adresses numériques redirigées), texte complet et sources présents dans le HTML public, même shell interactif. Reprise des liens historiques #/question/{id}, conservation du carnet the42laws:v1. Les fiches sans synthèse portent noindex et sont hors sitemap. Les pages nécessitent un hébergement à la racine du domaine.

Chaque laboratoire propose un guide : prédiction, manipulation, relevés A/B, explication, export JSON. Ces réponses sont temporaires dans la page et ne sont pas ajoutées au carnet. Navier démarre en pause ; son schéma auto-similaire et les forces visuelles restent explicitement distincts d’une preuve ou d’une simulation physique rigoureuse en 3D. CI GitHub : build, tests, liens/ancres locaux, cohérence du fichier généré. Axeptio est mis de côté à la demande explicite de Teo ; la branche séparée codex/analytics-consent reste non fusionnée. Ne pas reprendre ce chantier sans nouvelle demande.


## 2026-09-12 — Lot 3

Onze synthèses provisoires : ajout des dossiers 1 (existence), 32 (vie) et 36 (conscience), avec sources S320–S325 et exercices de réflexion. Six laboratoires : relativite/ compare les durées propres d’un aller-retour idéal à vitesse constante sur deux segments, sans gravitation et avec demi-tour instantané. Sources S326–S327. Le parcours temps inclut cette expérience ; nouveau parcours « Exister, vivre, ressentir » pour les trois synthèses, sans implication démontrée entre elles. Quatre parcours, 31 fiches à explorer. L’import du carnet accepte désormais relativite et conserve la version 1. Axeptio est suspendu selon la demande de Teo.

## Identité — favicon

2026-09-12 : favicon commun « 42 » blanc sur verre irisé, créé selon la référence de Teo avec image_gen. Master atlas/logo-42.png ; déclinaisons favicon-42-{16,32,48,180,512}.png et favicon.ico. Fond charbon opaque. Toutes les pages, y compris les laboratoires, partagent ces icônes ; aucun changement du logotype dans l’interface.

## 2026-09-12 — Branding cobalt et verre

Identité commune documentée dans BRANDING.md : couverture ivoire/cobalt, symbole original à sept couches, textures de points, six illustrations de laboratoires et cartes éditoriales. Le logo 42 irisé est conservé et utilisé dans la navigation. Couche atlas/brand.css commune aux sept entrées HTML et aux dossiers générés. Carte sociale atlas/brand-share.png (1200 × 630), source SVG versionnée. Les références fournies restent des inspirations ; aucun média de référence n’est publié. Aucun changement des modèles scientifiques, des données ou du stockage du carnet. Aucune dépendance de production ajoutée.

## 2026-09-12 — Septième laboratoire : Trou noir

`trou-noir/` est une île React/TypeScript compilée avec esbuild et Tailwind v4. Composant dans `components/ui/black-hole.tsx`, moteur WebGL original dans `black-hole-utils/renderer.ts`, conventions shadcn dans components.json et alias @/. Aucune migration du reste de l’atlas. `build:public` et `dev` construisent les assets générés ; le build nécessite désormais les dépendances React, TypeScript, esbuild et Tailwind verrouillées dans le lockfile. Voir REACT_COMPONENTS.md.

Vue illustrative d’un disque autour d’un trou noir : angle, zoom, luminosité, palettes, pause et plein écran. Pas de validation scientifique du shader revendiquée. Calcul indépendant du rayon de Schwarzschild pour une masse choisie, cas sans rotation ni charge. Sources S328–S329. Sept laboratoires, onze synthèses et quatre parcours ; carnet version 1 conservé, identifiant trou-noir ajouté aux imports. Rien de nouveau concernant Axeptio.

## 2026-09-12 — Gateway Flow dans les parcours

Entrée immersive de /#/parcours : canvas React chargé à la demande, lignes pointillées convergentes et carte centrale de choix. Accueil « Par où commencer ? » dirige vers les quatre parcours. Source réutilisable components/ui/gateway-flow.tsx ; montage components/gateway-entry.tsx ; styles atlas/brand.css. Le pipeline React existant génère atlas/gateway-flow.js. Pas d’iframe, CDN ou formulaire de connexion de la démo, pas de nouvelle dépendance. Pause, réduction du mouvement et nettoyage au changement de route. Les itinéraires, contenus et données du carnet restent identiques.

## 2026-09-12 — Footer partagé

Footer éditorial commun généré depuis components/ui/footer-section.tsx par scripts/build-footer.mjs, appelé dans le pipeline React. HTML versionné dans les huit entrées, repris par les dossiers publics. Source statique au chargement ; pas de React/Motion chargé pour le footer. atlas/footer.js ajoute apparition progressive et retour en haut sans changement de route. Liens existants, continuations des laboratoires, note Navier conservés ; pas de réseaux sociaux inventés. Styles préfixés t42-footer dans atlas/brand.css. Modifier le TSX puis reconstruire, sans éditer les blocs HTML à la main.

## 2026-09-12 — Hero Horizon

L’accueil utilise maintenant une scène de trou noir React/WebGL chargée à la demande : components/ui/optimized-black-hole.tsx, adaptateur optimized-black-hole-utils/renderer et montage components/hero-entry.tsx. Le renderer absent de l’extrait réutilise le moteur original existant avec un budget accueil 640 × 360 / DPR 1 / 18 images/s ; le laboratoire garde 900 × 600 / 24 images/s. Palette glacée et rendu illustratif. Poster existant, pause, réduction de mouvement, arrêt hors écran/onglet caché, démontage au changement de route. atlas/hero-scene.js est généré ; aucune nouvelle dépendance. Composition dans atlas/app.js, styles horizon dans atlas/brand.css.

## 2026-09-12 — IA et mathématiques dans la base de contenu

Enrichissement à partir de la transcription fournie par Teo : dix idées et un exercice dans le dossier 41, prolongements dans 23/36, vues courtes actualisées, huit termes de glossaire, quatre liens entre questions et sources S330–S335. La recherche indexe désormais aussi les alias du glossaire, dont Lean. Aucun service de base de données ajouté : Markdown et JSON restent les sources de vérité. Onze synthèses ; 14/39 restent à explorer. Note Navier actualisée par le communiqué Clay du 11 septembre et la réponse OpenAI du 10 septembre, sans audit de preuve revendiqué.


## 2026-09-12 — Origine et recherche de la vie

Les quatre questions du domaine Vie disposent de synthèses provisoires : 32 enrichie, 33/34/35 nouvelles. Parcours « De la chimie à la vie » (origines-vie), résumés courts, repères pédagogiques, 14 nouveaux termes de glossaire et cinq connexions transversales. Neuf références S336–S344, avec niveau réel de consultation. Les expériences, scénarios, probabilités fictives et observations astronomiques sont distingués ; aucune reconstitution complète de l’origine ni fréquence universelle affirmée. Total actuel : 14 synthèses, 28 fiches à explorer, sept laboratoires, cinq parcours. Base toujours Markdown/JSON, sans service distant ajouté. Axeptio reste suspendu.


## 2026-09-12 — Icônes de navigation

Les neuf caractères Unicode de la navigation sont remplacés par des pictogrammes SVG originaux dans atlas/app.js, avec plaques de verre cobalt communes dans atlas/brand.css. Les libellés, routes, aria-current et comportements du menu sont conservés. Voir BRANDING.md. Aucune nouvelle dépendance.

## 2026-09-13 — Open Graph autour du trou noir

Nouvelle carte sociale `atlas/brand-share-black-hole.png` (1200 × 630) et source SVG. Elle reprend le trou noir et l’accroche de la hero sur une composition sombre cobalt. Les métadonnées Open Graph/Twitter utilisent ce nouveau nom de fichier afin d’éviter l’ancien cache ; dimensions, type, URL sécurisée et textes alternatifs sont déclarés. L’ancien aperçu reste versionné pour les anciennes URL.

## 2026-09-30 — Navigation, confidentialité et carnet des expériences (local)

Métadonnées partagées entre le constructeur statique et le routeur via atlas/metadata.js. Robots, descriptions, titres sociaux et canoniques sont remis à jour à chaque rendu. GA4 passe par une bannière native avec blocage préalable, choix révocable et expiration ; Axeptio reste suspendu. Pages confidentialité et mentions légales, informations éditoriales centralisées dans content/legal.json (à compléter par Teo, sans recopier les coordonnées privées de l’historique). Les paramètres de la propriété Google et sa durée de conservation restent à confirmer à distance.

Les sept guides partagent le carnet the42laws:v1 (format export version 2), conservent réponses, paramètres et relevés A/B. La reprise ne rejoue pas les tirages ni l’état exact du fluide. Imports version 1, version 2 et anciens exports isolés acceptés avec choix explicite de conflit. Nouveau guide trou noir : 10 et 20 masses solaires, rayon 29,53 et 59,07 km. Modifications locales sur codex/navigation-carnet ; aucune publication effectuée dans ce chantier.

## 2026-09-30 — Publication continue sur main et socle SEO/GEO

Teo autorise explicitement les pushes de chaque lot validé sur `main` vers github.com/teocomyn/the42laws et demande une priorité SEO/GEO. Le lot métadonnées/consentement/carnet a été poussé en 2acf7d6 ; GitHub Actions 36753339068 a réussi. Axeptio reste suspendu.

Le lot suivant prérend l’accueil, les sept domaines, les cinq parcours, le glossaire complet, les particules, la carte des liens, la présentation, la méthode et les sources. Le HTML public et les liens utilisent de vraies adresses ; les anciens favoris hash sont repris. Accueil, parcours et catalogue partagent leur rendu avec le routeur dans atlas/public-views.js. Métadonnées et JSON-LD factuel (WebSite/WebPage/CollectionPage/BreadcrumbList) sont mis à jour au changement de page. Sitemap : 44 URL, toujours 14 synthèses et 28 fiches noindex ; pas de date lastmod de construction. Fil d’Ariane visible, en-têtes Vercel, contrôles automatiques du contenu HTML/canoniques/JSON-LD/sitemap. SEO-GEO.md et le panel CSV décrivent la mesure suivante sans résultats fictifs.

Le navigateur est de nouveau utilisable : domaine Vie → dossier 33 → retour/rechargement ; hero et recherche abiogenèse (3 résultats, noindex), parcours origines-vie à 390 px sans débordement. Consentement réel : refus = aucun script Google, acceptation = un script, retrait/rechargement = aucun script. Console sans erreur observée. Capture ignorée artifacts/seo-validation/vie-mobile.png. Les réglages GA4 distants, DebugView et les informations légales publiques restent à compléter ; aucun gain SEO ou citation IA n’est encore mesuré.

Publication SEO/GEO vérifiée : a5b6fdf sur main, CI 36755461617 et Vercel réussis ; lecture distante des 44 URL du sitemap conforme au build. Les contrôles réels du consentement et des relevés des sept guides sont complétés après déverrouillage du Mac. Réglages de propriété GA4, indexation GSC et mentions publiques restent non confirmés.

## 2026-09-30 — Réponses sourcées et matière noire

État actuel : 15 synthèses (nouveau dossier 29), 27 fiches à explorer, 41 définitions, 48 connexions éditoriales et 45 URL au sitemap. content/answers.json centralise les réponses courtes, réserves, références et descriptions des dossiers 10/29/33/41 ; atlas/dossier.js partage ces encadrés et les lectures liées entre HTML public et routeur. Les deux lettres d’un sigle majuscule du glossaire gardent leur casse : Ia (supernova) ne doit pas ouvrir IA (intelligence artificielle). Search Console exige une connexion dans le navigateur accessible ; aucun chiffre de trafic/indexation n’a été collecté.

## 2026-09-30 — URL descriptives et métadonnées par intention

Registre éditorial dans `content/seo.json` : 42 slugs stables de dossiers, 73 pages HTTP publiques avec titres et descriptions spécifiques, plus le carnet privé. Exemple : `/dossiers/matiere-noire-energie-noire/`. Les identifiants numériques restent les clés des notes et des expériences. Ne pas modifier un slug publié simplement pour changer un titre.

Le routeur, le HTML statique, les liens internes, le partage, les balises sociales, les canoniques, les fils d’Ariane et le sitemap utilisent le registre commun. Les 42 anciennes adresses numériques et leurs variantes sans barre finale ou index.html ont 126 règles permanentes Vercel (308), complétées par 145 règles pour les variantes des pages canoniques. La normalisation automatique trailingSlash est omise afin d’éviter les chaînes. Des aliases avec lien et reprise JavaScript sont fournis pour les aperçus statiques ; `_redirects` fournit les règles 301 pour les hébergeurs compatibles.

`npm run sync:seo` synchronise les règles et les huit en-têtes HTML source. Le build exige toutes les intentions, des champs non vides, uniques, et une description adaptée lorsque le dossier devient rédigé. Les budgets de longueur sont des choix éditoriaux, pas des limites techniques imposées par Google. `check:public` compare les métadonnées des 73 pages au registre et rejette les liens internes numériques. AGENTS.md conserve l’exigence SEO/GEO à chaque lot.

Validation locale : 69 tests, TypeScript et contrôle public réussis (239 fichiers, 4630 références). Navigateur : fiche vide 28 → dossier 29, retour/rechargement, ancienne adresse 33 avec mode et ancre conservés ; descriptions, robots et canoniques corrects. Publication et redirections HTTP distantes à confirmer après push. Axeptio reste suspendu ; indexation GSC et citations IA non mesurées.

Validation distante du lot URL/métadonnées : commits 55cf549 puis d367f4e poussés sur main ; GitHub Actions 36771687618 et 36772083350 réussis, Vercel réussi. Lecture des 73 pages canoniques : HTTP 200 et HTML identique au build. Les 271 règles ont été testées sans suivi automatique : chaque variante reçoit directement HTTP 308 vers la canonique exacte, paramètres conservés, aucune chaîne. Neuf ressources et sitemap identiques au build ; adresse de dossier inconnue HTTP 404/noindex. Navigateur en production : ancienne adresse 29 sans barre finale, lecture complète et ancre conservées, métadonnées et lien Markdown corrects après rechargement. Preuve ignorée artifacts/seo-validation/url-migration-production.json. Les gains SEO, l’indexation effective et les citations IA restent non mesurés.

## 2026-10-07 — Bloc 1 : corrections et cache

Décisions effectives après fusion de la branche claude/bloc-1. Registre SEO : 74 pages publiques et 274 redirections permanentes ; un champ `aliases` d’une route déclare d’anciennes adresses redirigées vers elle. Fichiers conservés dans le dépôt mais non publiés : atlas/logo-42.png (maître), atlas/favicon-42-512.png, les sources SVG des cartes de partage et notes/*.md (remplacés par leur page HTML) ; brand-share.png et share-card.png restent publiés pour les anciens partages. Scène Obstacle de Navier-Stokes : entrée par zone éponge au lieu d’une force uniforme, pénalisation de l’obstacle avant projection. Les laboratoires photon, temps et relativité respectent « réduire les animations ».

## 2026-10-07 — Bloc 2 : performance

Décisions effectives après fusion de la branche claude/bloc-2. Le texte des synthèses (corps, plan, essentiel, sources) n’est plus dans atlas/data.js : scripts/build-atlas.mjs écrit atlas/dossiers/<id>.js (fichiers générés et versionnés, comme data.js), et data.js porte pour chaque synthèse un contentVersion égal à l’empreinte du fichier. Chaque page de dossier précharge son propre fichier ; atlas/app.js charge celui d’un autre dossier à la demande. Le build complet (build()) reste en mémoire pour la construction publique. Les trois îles React sont construites en une seule passe esbuild avec découpage : React et le code commun vont dans atlas/chunks/ (généré, ignoré par Git, mis en cache un an). Le laboratoire Navier-Stokes choisit la qualité « Fluide » sur petit écran ou processeur à quatre cœurs ou moins, baisse d’un cran si une image dépasse durablement 32 ms, et affiche la divergence spectrale relative. L’image de partage n’est pas recompressée : les versions nettement plus légères altéraient visiblement le halo ou la couleur du disque.


## 2026-10-08 — Bloc 3 : sources primaires des synthèses

Les synthèses 01, 10, 15, 19, 25, 26, 30 et 35 citent désormais des publications originales en plus des présentations institutionnelles (S351-S404). Règles confirmées : vérifier les métadonnées d’une référence dans une base (INSPIRE-HEP, Crossref, PubMed, arXiv) avant de la citer ; indiquer pour chaque ligne le niveau de lecture réel (bib., résumé, texte) ; réutiliser l’identifiant existant pour une référence identique, y compris quand elle était entrée sous une autre forme (S327 = Chou et al., *Science* 329, 2010) ; ne jamais résumer un argument d’après une référence seulement bibliographique, mais d’après une source effectivement lue (par exemple van Inwagen 1996 rapporté via la SEP, S320). Prochain identifiant libre : S405. S101 et S349 désignent la même publication Planck 2018 VI ; S101 est privilégié.

## 2026-11-16 — Bloc 4 : les 42 fiches sont des synthèses provisoires

Décisions effectives après fusion de la branche claude/bloc-4. Il n’y a plus de fiche vide : « Synthèse provisoire » signifie argumentée et sourcée, pas résolue ni relue par un spécialiste. Le format de référence d’une fiche est celui des dossiers 19 à 30 (six titres de niveau 2 obligatoires, tableau « Id | Référence | Niveau de consultation | Consulté »). Le registre des sources est généré dans atlas/dossiers/registre.js et chargé seulement par la page Sources ; atlas/data.js ne porte plus ni le registre ni les copies racine de learning et answers (chaque question garde les siennes). Prochain identifiant libre : S663. Une référence citée par plusieurs fiches garde un identifiant et une cellule « Référence » uniques ; le passage lu se précise dans la colonne de consultation. Les textes de l’interface ne doivent pas supposer un nombre de fiches vides : ils affichent « N dossiers sur 42 ». Les sites qui refusent la lecture automatisée ne sont pas contournés par le coordinateur ; les chiffres qui en dépendent sont signalés pour vérification humaine.

## 2026-12-27 — Référencement technique : règles en vigueur

- Titres : `AtlasCore.pageTitle` n’ajoute « — The42laws » que si le total tient en 60 caractères. sync-seo refuse un titre de plus de 60 caractères ou une description de plus de 160. Ce sont des budgets d’écriture (éviter la coupe dans les résultats), pas des limites de Google.
- Liens vers les laboratoires : toujours `/<labo>/`. `AtlasCore.canonicalHref` normalise les formes `…/index.html` ; check:public refuse tout lien interne qui passe par une redirection.
- Images : `imageAlt` est obligatoire dans content/seo.json pour les 42 questions et les 7 laboratoires (15 à 125 caractères, décrit le dessin). Carte de partage par page : atlas/share/<clé>.png, produite par `python3 scripts/share-cards.py` sur macOS puis versionnée. À relancer si un titre de fiche, un laboratoire ou une illustration change.
- Sitemap : `lastmod` vient de la date de révision déclarée par la page (dossiers et note datée). Aucune date de construction ; les autres pages n’en ont pas.
- Données structurées : `Organization` (éditeur) et, sur chaque dossier, `Article` avec l’organisation pour auteur, le crédit visible (`creditText`), la date de première synthèse lue dans l’historique de la fiche, la date de révision et les sources citées. Jamais de personne, de relecture ni de qualification tant qu’elles n’existent pas. Le balisage Quiz n’est pas utilisé : Google ne propose pas ce résultat enrichi en français (documentation lue le 2026-12-26).
- Mots du glossaire dans un dossier (`q.terms`) : termes rattachés par content/, puis termes employés au moins deux fois hors sources et historique.
- IndexNow : scripts/indexnow.mjs et tâche `indexnow` de quality.yml. À chaque push sur main, seules les pages dont le titre, la description ou le contenu principal ont changé sont signalées, une fois visibles en ligne. La clé est publique par conception (fichier à la racine du site). Google n’utilise pas ce protocole.
